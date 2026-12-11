/**
 * The query engine: an in-browser database over the rows in `backup/data`.
 *
 * It speaks the PostgREST dialect the hooks are written in — chained filters,
 * embedded selects like `recipe_tags(tags(*))`, upserts with a conflict target,
 * deletes that return what they removed — and enforces the parts of the schema
 * the app leans on: defaults, foreign-key cascades, and the unique indexes whose
 * `23505` the pantry and shopping-list code catches on purpose.
 *
 * Rows live in memory and are mirrored to localStorage, so edits survive a
 * reload; `reset()` puts the backup rows back.
 */
import {
  CASCADES,
  RELATIONS,
  TABLES,
  materialize,
  normalize,
  rowIdentity,
  validateRow,
  DamagedBackupError,
  type Row,
} from "./schema";
import { SEED_COUNTS, seedTables } from "./seed";
import {
  migrateShoppingListKeys,
  migrateShoppingDismissalKeys,
} from "./migrations";
import { clearStorageError, reportStorageError } from "./storage-error";

const STORE_KEY = "kitchenmate.local-db.v1";
/** Where a store that could not be read is put, rather than thrown away. */
const RESCUE_KEY = `${STORE_KEY}.rescue`;
/** Stamped into saved files so a stray JSON cannot be restored by accident. */
const SNAPSHOT_APP = "kitchenmate";
const SNAPSHOT_FORMAT = 1;

export type PostgrestError = {
  message: string;
  details: string;
  hint: string;
  code: string;
};

export type Result<T> = {
  data: T;
  error: PostgrestError | null;
  count: number | null;
  status: number;
  statusText: string;
};

const err = (code: string, message: string, details = ""): PostgrestError => ({
  message,
  details,
  hint: "",
  code,
});

const clone = <T>(v: T): T => (v == null ? v : JSON.parse(JSON.stringify(v)));

/* ------------------------------------------------------------------ store */

type Tables = Record<string, Row[]>;

/** Rejection messages, written for the person who picked the file. */
const PLAIN = {
  unreadable: "This file can't be used — it isn't a readable backup.",
  notOurs: "This file can't be used — it isn't a KitchenMate backup.",
  foreign: "This file can't be used — it is a backup from a different app.",
  damaged:
    "This file can't be used — its saved data is damaged. Nothing has been changed.",
};

/**
 * Parse a backup and check it end to end **without touching the store**.
 *
 * `inspect` (before restoring) and `restore` (before writing) both come through
 * here, so the guard cannot be bypassed by a caller that skips the dialog, and
 * a rejected file leaves every row exactly as it was (REQ-007 / DEC-013).
 */
function readBackup(text: string): { tables: Tables; delivered: string[] } {
  let parsed: { app?: string; tables?: unknown; delivered?: unknown };
  try {
    parsed = JSON.parse(text) as typeof parsed;
  } catch {
    throw new Error(PLAIN.unreadable);
  }
  if (
    !parsed ||
    typeof parsed !== "object" ||
    Array.isArray(parsed) ||
    !parsed.tables ||
    typeof parsed.tables !== "object" ||
    Array.isArray(parsed.tables)
  ) {
    throw new Error(PLAIN.notOurs);
  }
  if (parsed.app != null && parsed.app !== SNAPSHOT_APP) {
    throw new Error(PLAIN.foreign);
  }
  const source = parsed.tables as Record<string, unknown>;
  const tables: Tables = {};
  for (const t of Object.keys(TABLES)) {
    const rows = source[t];
    if (rows == null) {
      tables[t] = [];
      continue;
    }
    if (!Array.isArray(rows)) throw new Error(PLAIN.damaged);
    // Validate every row before normalising any of them. A row-level rejection
    // carries its own plain sentence (schema.ts); surface it through the one
    // message family this module owns (RVW-158), so the class is load-bearing
    // rather than decorative (RVW-225).
    for (const r of rows) {
      try {
        validateRow(t, r);
      } catch (e) {
        if (e instanceof DamagedBackupError) throw new Error(PLAIN.damaged);
        throw e;
      }
    }
    tables[t] = rows.map((r) => normalize(t, r as Row));
  }
  return {
    tables,
    delivered: Array.isArray(parsed.delivered)
      ? parsed.delivered.filter((d): d is string => typeof d === "string")
      : [],
  };
}

type Stored = {
  tables: Tables;
  /**
   * Every backup row this browser has already been offered, as
   * `table\0<primary key>`. It is what separates "never had it" from "deleted
   * it on purpose": a row in here is never re-added, so deletions stick, while
   * a row added to the backup later is not in here yet and arrives on load.
   */
  delivered: Set<string>;
};

function load(): Stored {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as {
        tables?: Tables;
        delivered?: string[];
      };
      if (parsed?.tables) {
        // Pad against the schema so a store written before a column existed
        // still hands the UI a complete row.
        const out: Tables = {};
        for (const t of Object.keys(TABLES)) {
          out[t] = (parsed.tables[t] ?? []).map((r) => normalize(t, r));
        }
        return { tables: out, delivered: new Set(parsed.delivered ?? []) };
      }
      // Parsed, but not a store we recognise — same rule: keep the bytes.
      quarantine(raw, new Error("stored value has no `tables`"));
    }
  } catch (e) {
    // Unreadable store. Re-seeding keeps the app up, but the bytes we could
    // not read are the user's only copy of everything they typed, so they are
    // put aside instead of being overwritten by the first save that follows.
    quarantine(raw, e);
  }
  return { tables: seedTables(), delivered: new Set() };
}

/**
 * Set the unreadable store aside under its own key and say so loudly.
 *
 * Without this, a single bad read silently reseeds from the backup and the
 * next write overwrites the only copy of everything the user had entered —
 * the store simply looks brand new. Now the bytes survive under
 * `<STORE_KEY>.rescue`, and `kitchenmate.rescue()` prints them out.
 */
function quarantine(raw: string | null, cause: unknown) {
  if (!raw) return;
  try {
    localStorage.setItem(RESCUE_KEY, raw);
  } catch {
    /* no room to copy it — the warning below is all we can offer */
  }
  console.error(
    "[local-db] the saved data in this browser could not be read, so the app " +
      `started from the backup instead. Your copy was kept under "${RESCUE_KEY}" ` +
      "— run kitchenmate.rescue() before making changes.",
    cause,
  );
}

/** The ledger key for one backup row. */
const deliveryKey = (table: string, row: Row) =>
  `${table}\u0000${rowIdentity(table, row)}`;

/* ---------------------------------------------------------- select parsing */

type SelectNode = { name: string; children?: SelectNode[] };

/** `"*, recipe_tags(tags(*))"` -> a tree. Commas inside parens stay put. */
function parseSelect(select: string): SelectNode[] {
  const nodes: SelectNode[] = [];
  let depth = 0;
  let start = 0;
  const parts: string[] = [];
  for (let i = 0; i < select.length; i++) {
    const c = select[i];
    if (c === "(") depth++;
    else if (c === ")") depth--;
    else if (c === "," && depth === 0) {
      parts.push(select.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(select.slice(start));

  for (const raw of parts) {
    const part = raw.trim();
    if (!part) continue;
    const open = part.indexOf("(");
    if (open === -1) {
      nodes.push({ name: part });
    } else {
      const name = part.slice(0, open).trim();
      const inner = part.slice(open + 1, part.lastIndexOf(")"));
      nodes.push({ name, children: parseSelect(inner) });
    }
  }
  return nodes;
}

/* -------------------------------------------------------------- filtering */

type Filter = {
  op: "eq" | "neq" | "in" | "is" | "gt" | "gte" | "lt" | "lte";
  column: string;
  value: unknown;
};

function compare(a: unknown, b: unknown): number {
  if (a === b) return 0;
  // Postgres sorts NULLs last on ASC, which is what the app's lists expect.
  if (a == null) return 1;
  if (b == null) return -1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  if (typeof a === "boolean" && typeof b === "boolean") {
    return (a ? 1 : 0) - (b ? 1 : 0);
  }
  return String(a).localeCompare(String(b));
}

function matches(row: Row, f: Filter): boolean {
  const v = row[f.column];
  switch (f.op) {
    case "is":
      // `.is(col, null)` — the only form the app uses.
      return f.value === null ? v === null : v === f.value;
    case "in":
      return v !== null && (f.value as unknown[]).some((x) => x === v);
    case "neq":
      return v !== null && v !== f.value;
    case "eq":
      // SQL: `col = <x>` is never true for NULL.
      return v !== null && (v === f.value || String(v) === String(f.value));
    case "gt":
      return v !== null && compare(v, f.value) > 0;
    case "gte":
      return v !== null && compare(v, f.value) >= 0;
    case "lt":
      return v !== null && compare(v, f.value) < 0;
    case "lte":
      return v !== null && compare(v, f.value) <= 0;
  }
}

/* ------------------------------------------------------------------ engine */

export class LocalDb {
  tables: Tables;
  /** Bumped on every write, so a caller can tell something changed. */
  revision = 0;

  /** Backup rows already offered to this browser — see `Stored.delivered`. */
  delivered: Set<string>;

  constructor() {
    const stored = load();
    this.tables = stored.tables;
    this.delivered = stored.delivered;
    this.absorbNewSeedRows();
    // Backfill the shopping list's canonical identity and fold any collisions
    // (DEC-009 / RVW-085). Runs after the seed catch-up so newly added rows are
    // covered too; a no-op once the store has been migrated.
    if (migrateShoppingListKeys(this)) this.persist();
    // Re-key old `<name>|<unit>` refusals onto the canonical key instead of
    // letting the next regeneration sweep them as stale (DEC-009 / RVW-105).
    if (migrateShoppingDismissalKeys(this)) this.persist();
  }

  /**
   * Bring in backup rows this browser has never been offered.
   *
   * Runs on every boot, but only ever adds — your own recipes and edits are
   * untouched, and anything already in the ledger stays out, so a recipe you
   * deleted does not reappear. On a store written before the ledger existed
   * the ledger is empty, so that first boot catches up on everything added to
   * the backup while this browser wasn't looking.
   */
  private absorbNewSeedRows() {
    const seed = seedTables();
    let added = 0;

    for (const table of Object.keys(TABLES)) {
      const present = new Set(
        (this.tables[table] ?? []).map((r) => rowIdentity(table, r)),
      );
      for (const row of seed[table] ?? []) {
        const key = deliveryKey(table, row);
        if (this.delivered.has(key)) continue;
        this.delivered.add(key);
        if (present.has(rowIdentity(table, row))) continue;
        this.tables[table].push(row);
        added++;
      }
    }

    // Always persist: even with nothing added, the ledger is now written, so
    // this catch-up cannot repeat on the next boot.
    this.persist();
    if (added) {
      console.info(
        `[local-db] added ${added} new row(s) from the backup. ` +
          "Nothing was removed.",
      );
    }
  }

  rows(table: string): Row[] {
    const t = this.tables[table];
    if (!t) throw new Error(`Unknown table "${table}"`);
    return t;
  }

  persist() {
    this.revision++;
    try {
      localStorage.setItem(
        STORE_KEY,
        JSON.stringify({
          savedAt: new Date().toISOString(),
          tables: this.tables,
          delivered: [...this.delivered],
        }),
      );
      // A write that reached the store resolves an earlier failure: the whole
      // store is written every time, so once one lands nothing is at risk.
      clearStorageError();
    } catch (e) {
      // Almost certainly the ~5 MB quota, hit by uploading big photos. Staying
      // up with an in-memory-only store beats failing hard mid-edit, but the
      // cook must see it: the failure is reported to the app shell (DES-006 /
      // REQ-104), which renders a persistent banner — never console-only.
      reportStorageError("write-failed", e);
      console.warn(
        "[local-db] could not save to localStorage; changes made in this " +
          "session will be lost on reload.",
        e,
      );
    }
  }

  /**
   * The whole store as one JSON document, for saving to a file.
   *
   * This is the only way data leaves the browser. `localStorage` is a single
   * key that a reset, a failed read or a cleared profile can take out in one
   * go, so a copy on disk is the difference between an accident and a loss.
   */
  snapshot(): string {
    return JSON.stringify({
      app: SNAPSHOT_APP,
      format: SNAPSHOT_FORMAT,
      savedAt: new Date().toISOString(),
      tables: this.tables,
      delivered: [...this.delivered],
    });
  }

  /**
   * Replace everything from a document written by `snapshot()`.
   *
   * Deliberately strict about what it will accept — restoring is destructive,
   * and quietly loading half a file would be worse than refusing it. Unknown
   * tables are ignored and missing ones come back empty, so a snapshot taken
   * before a table existed still restores.
   */
  restore(text: string): Record<string, number> {
    // Parse and validate fully *before* touching the store: a rejected file
    // changes nothing, so a bad restore can never leave a state a reload
    // cannot clear (REQ-007 criterion 1 / DEC-013).
    const { tables, delivered } = readBackup(text);

    this.tables = tables;
    this.delivered = new Set(delivered);
    this.persist();
    return Object.fromEntries(
      Object.keys(TABLES).map((t) => [t, tables[t].length]),
    );
  }

  /** What a file holds, without touching the store — shown before restoring. */
  static inspect(text: string): Record<string, number> {
    const { tables } = readBackup(text);
    return Object.fromEntries(
      Object.keys(TABLES).map((t) => [t, tables[t].length]),
    );
  }

  /** Throw the rows back to the backup copy, discarding everything since. */
  reset() {
    const seed = seedTables();
    this.tables = seed;
    this.delivered = new Set(
      Object.keys(TABLES).flatMap((t) =>
        (seed[t] ?? []).map((r) => deliveryKey(t, r)),
      ),
    );
    this.persist();
  }

  /**
   * Copy in anything that is in `backup/data` but not in this browser yet.
   *
   * Strictly additive: rows already here are left exactly as they are, and
   * nothing is ever removed. That matters because a store that has been used
   * for a while holds recipes the backup has never seen — reseeding would throw
   * them away, which is the one thing this must not do.
   *
   * Unlike the automatic catch-up on boot, this ignores the delivery ledger,
   * so it will bring back a backup recipe that was deleted here. That is the
   * point of having it: it is the "give me everything again" escape hatch.
   */
  syncFromSeed(): Record<string, number> {
    const seed = seedTables();
    const added: Record<string, number> = {};

    for (const table of Object.keys(TABLES)) {
      const present = new Set(
        this.rows(table).map((r) => rowIdentity(table, r)),
      );
      let count = 0;
      for (const row of seed[table] ?? []) {
        if (present.has(rowIdentity(table, row))) continue;
        this.rows(table).push(row);
        this.delivered.add(deliveryKey(table, row));
        count++;
      }
      if (count) added[table] = count;
    }

    if (Object.keys(added).length) this.persist();
    return added;
  }

  /** Enforce the unique indexes, returning a 23505 the way Postgres would. */
  checkUnique(table: string, row: Row, ignoreRow?: Row): PostgrestError | null {
    const defs = TABLES[table]?.unique ?? [];
    const key = (r: Row, cols: string[], lower?: boolean) =>
      cols
        .map((c) => {
          const v = r[c];
          if (v == null) return " ";
          return lower ? String(v).toLowerCase() : String(v);
        })
        .join("");

    for (const u of defs) {
      // A NULL never collides in a Postgres unique index.
      if (u.columns.some((c) => row[c] == null)) continue;
      const k = key(row, u.columns, u.lower);
      const clash = this.rows(table).some(
        (r) => r !== ignoreRow && key(r, u.columns, u.lower) === k,
      );
      if (clash) {
        return err(
          "23505",
          `duplicate key value violates unique constraint "${u.name}"`,
          `Key (${u.columns.join(", ")}) already exists.`,
        );
      }
    }
    return null;
  }

  /** Delete rows and follow the foreign keys, as `on delete` would. */
  removeRows(table: string, victims: Row[]) {
    if (!victims.length) return;
    const set = new Set(victims);
    this.tables[table] = this.rows(table).filter((r) => !set.has(r));

    for (const fk of CASCADES[table] ?? []) {
      const ids = new Set(victims.map((v) => v.id));
      if (fk.action === "cascade") {
        const children = this.rows(fk.table).filter((c) =>
          ids.has(c[fk.column] as string),
        );
        this.removeRows(fk.table, children);
      } else {
        for (const c of this.rows(fk.table)) {
          if (ids.has(c[fk.column] as string)) c[fk.column] = null;
        }
      }
    }
  }

  /** Build the response row for one source row, resolving embeds. */
  project(table: string, row: Row, nodes: SelectNode[] | null): Row {
    if (!nodes) return clone(row);
    const out: Row = {};
    for (const node of nodes) {
      if (node.name === "*") {
        for (const col of TABLES[table]?.columns ?? Object.keys(row)) {
          out[col] = clone(row[col]);
        }
        continue;
      }
      const rel = RELATIONS[table]?.[node.name];
      if (rel && node.children) {
        if (rel.kind === "many") {
          out[node.name] = this.rows(rel.table)
            .filter((c) => c[rel.column] === row.id)
            .map((c) => this.project(rel.table, c, node.children!));
        } else {
          const target =
            row[rel.column] == null
              ? null
              : (this.rows(rel.table).find((t) => t.id === row[rel.column]) ??
                null);
          out[node.name] = target
            ? this.project(rel.table, target, node.children!)
            : null;
        }
        continue;
      }
      out[node.name] = clone(row[node.name]);
    }
    return out;
  }
}

/* ----------------------------------------------------------------- builder */

type Op = "select" | "insert" | "update" | "delete" | "upsert";

class QueryBuilder<T = Row[]> implements PromiseLike<Result<T>> {
  private filters: Filter[] = [];
  private orders: { column: string; ascending: boolean }[] = [];
  private selectStr: string | null = null;
  private wantsReturn = false;
  private countMode: string | null = null;
  private headOnly = false;
  private rowMode: "many" | "one" | "maybe" = "many";
  private limitN: number | null = null;
  private conflictCols: string[] | null = null;

  constructor(
    private db: LocalDb,
    private table: string,
    private op: Op,
    private payload: Row[] = [],
  ) {}

  /* -- filters -- */
  private add(op: Filter["op"], column: string, value: unknown) {
    this.filters.push({ op, column, value });
    return this;
  }
  eq(column: string, value: unknown) {
    return this.add("eq", column, value);
  }
  neq(column: string, value: unknown) {
    return this.add("neq", column, value);
  }
  gt(column: string, value: unknown) {
    return this.add("gt", column, value);
  }
  gte(column: string, value: unknown) {
    return this.add("gte", column, value);
  }
  lt(column: string, value: unknown) {
    return this.add("lt", column, value);
  }
  lte(column: string, value: unknown) {
    return this.add("lte", column, value);
  }
  is(column: string, value: unknown) {
    return this.add("is", column, value);
  }
  in(column: string, values: unknown[]) {
    return this.add("in", column, values);
  }
  match(spec: Row) {
    for (const [k, v] of Object.entries(spec)) this.add("eq", k, v);
    return this;
  }

  /* -- shaping -- */
  select(select = "*", opts?: { count?: string; head?: boolean }) {
    this.selectStr = select;
    this.wantsReturn = true;
    if (opts?.count) this.countMode = opts.count;
    if (opts?.head) this.headOnly = true;
    return this as unknown as QueryBuilder<Row[]>;
  }
  order(column: string, opts?: { ascending?: boolean }) {
    this.orders.push({ column, ascending: opts?.ascending ?? true });
    return this;
  }
  limit(n: number) {
    this.limitN = n;
    return this;
  }
  range(from: number, to: number) {
    this.limitN = to - from + 1;
    return this;
  }
  single() {
    this.rowMode = "one";
    return this as unknown as QueryBuilder<Row>;
  }
  maybeSingle() {
    this.rowMode = "maybe";
    return this as unknown as QueryBuilder<Row | null>;
  }

  /** Only meaningful on upsert; mirrors `{ onConflict: "date,meal_type" }`. */
  onConflict(cols: string) {
    this.conflictCols = cols.split(",").map((c) => c.trim());
    return this;
  }

  /* -- execution -- */
  private find(): Row[] {
    return this.db
      .rows(this.table)
      .filter((r) => this.filters.every((f) => matches(r, f)));
  }

  private sort(rows: Row[]): Row[] {
    if (!this.orders.length) return rows;
    return [...rows].sort((a, b) => {
      for (const o of this.orders) {
        const c = compare(a[o.column], b[o.column]);
        if (c !== 0) return o.ascending ? c : -c;
      }
      return 0;
    });
  }

  private ok<V>(data: V, count: number | null = null): Result<V> {
    return { data, error: null, count, status: 200, statusText: "OK" };
  }

  private fail(error: PostgrestError): Result<T> {
    return {
      data: null as T,
      error,
      count: null,
      status: 400,
      statusText: "Bad Request",
    };
  }

  private notAcceptable(n: number): Result<T> {
    return {
      data: null as T,
      error: err(
        "PGRST116",
        "JSON object requested, multiple (or no) rows returned",
        `Results contain ${n} rows`,
      ),
      count: null,
      status: 406,
      statusText: "Not Acceptable",
    };
  }

  private shape(rows: Row[]): Result<T> {
    const nodes = this.selectStr ? parseSelect(this.selectStr) : null;
    const projected = rows.map((r) => this.db.project(this.table, r, nodes));

    if (this.rowMode === "many") return this.ok(projected as T);
    if (projected.length > 1) return this.notAcceptable(projected.length);
    if (projected.length === 0) {
      return this.rowMode === "maybe"
        ? this.ok(null as T)
        : this.notAcceptable(0);
    }
    return this.ok(projected[0] as T);
  }

  private run(): Result<T> {
    const db = this.db;

    if (this.op === "select") {
      const found = this.find();
      if (this.countMode) {
        const count = found.length;
        if (this.headOnly) return this.ok(null as T, count);
        return { ...this.shape(this.applyLimit(this.sort(found))), count };
      }
      return this.shape(this.applyLimit(this.sort(found)));
    }

    if (this.op === "insert") {
      const inserted: Row[] = [];
      for (const input of this.payload) {
        const row = materialize(this.table, input);
        const clash = db.checkUnique(this.table, row);
        if (clash) return this.fail(clash);
        db.rows(this.table).push(row);
        inserted.push(row);
      }
      db.persist();
      if (!this.wantsReturn) {
        return {
          data: null as T,
          error: null,
          count: null,
          status: 201,
          statusText: "Created",
        };
      }
      return this.shape(this.sort(inserted));
    }

    if (this.op === "upsert") {
      const affected: Row[] = [];
      for (const input of this.payload) {
        const cols = this.conflictCols ?? ["id"];
        const existing = cols.every((c) => input[c] != null)
          ? db.rows(this.table).find((r) => cols.every((c) => r[c] === input[c]))
          : undefined;

        if (existing) {
          const merged = { ...existing, ...input };
          const clash = db.checkUnique(this.table, merged, existing);
          if (clash) return this.fail(clash);
          Object.assign(existing, merged);
          for (const c of TABLES[this.table]?.touch ?? []) {
            if (input[c] === undefined) existing[c] = new Date().toISOString();
          }
          affected.push(existing);
        } else {
          const row = materialize(this.table, input);
          const clash = db.checkUnique(this.table, row);
          if (clash) return this.fail(clash);
          db.rows(this.table).push(row);
          affected.push(row);
        }
      }
      db.persist();
      if (!this.wantsReturn) return this.ok(null as T);
      return this.shape(this.sort(affected));
    }

    if (this.op === "update") {
      const patch = this.payload[0] ?? {};
      const targets = this.find();
      for (const row of targets) {
        const merged = { ...row, ...patch };
        const clash = db.checkUnique(this.table, merged, row);
        if (clash) return this.fail(clash);
        Object.assign(row, patch);
        for (const c of TABLES[this.table]?.touch ?? []) {
          if (patch[c] === undefined) row[c] = new Date().toISOString();
        }
      }
      db.persist();
      if (!this.wantsReturn) {
        return {
          data: null as T,
          error: null,
          count: null,
          status: 204,
          statusText: "No Content",
        };
      }
      return this.shape(this.sort(targets));
    }

    // delete
    const victims = this.find();
    // Copy before the rows leave the table — `.select()` after a delete has to
    // hand back what was removed (the shopping list's undo depends on it).
    const snapshot = victims.map((v) => clone(v));
    db.removeRows(this.table, victims);
    db.persist();
    if (!this.wantsReturn) {
      return {
        data: null as T,
        error: null,
        count: null,
        status: 204,
        statusText: "No Content",
      };
    }
    const nodes = this.selectStr ? parseSelect(this.selectStr) : null;
    const projected = this.sort(snapshot).map((r) =>
      nodes ? this.projectDetached(r, nodes) : r,
    );
    return this.ok(projected as T);
  }

  /** Column-only projection for rows that no longer exist (post-delete). */
  private projectDetached(row: Row, nodes: SelectNode[]): Row {
    const out: Row = {};
    for (const node of nodes) {
      if (node.name === "*") {
        for (const col of TABLES[this.table]?.columns ?? Object.keys(row)) {
          out[col] = row[col];
        }
      } else if (!node.children) {
        out[node.name] = row[node.name];
      }
    }
    return out;
  }

  private applyLimit(rows: Row[]): Row[] {
    return this.limitN == null ? rows : rows.slice(0, this.limitN);
  }

  then<R1 = Result<T>, R2 = never>(
    onfulfilled?: ((value: Result<T>) => R1 | PromiseLike<R1>) | null,
    onrejected?: ((reason: unknown) => R2 | PromiseLike<R2>) | null,
  ): PromiseLike<R1 | R2> {
    let result: Result<T>;
    try {
      result = this.run();
    } catch (e) {
      return Promise.reject(e).then(onfulfilled, onrejected);
    }
    return Promise.resolve(result).then(onfulfilled, onrejected);
  }
}

/* ------------------------------------------------------------------ client */

export function createLocalClient() {
  const db = new LocalDb();

  return {
    from(table: string) {
      return {
        select: (select = "*", opts?: { count?: string; head?: boolean }) =>
          new QueryBuilder(db, table, "select").select(select, opts),
        insert: (values: Row | Row[]) =>
          new QueryBuilder(
            db,
            table,
            "insert",
            Array.isArray(values) ? values : [values],
          ),
        upsert: (values: Row | Row[], opts?: { onConflict?: string }) => {
          const b = new QueryBuilder(
            db,
            table,
            "upsert",
            Array.isArray(values) ? values : [values],
          );
          return opts?.onConflict ? b.onConflict(opts.onConflict) : b;
        },
        update: (patch: Row) => new QueryBuilder(db, table, "update", [patch]),
        delete: () => new QueryBuilder(db, table, "delete"),
      };
    },
    /** Escape hatches, also exposed as `window.kitchenmate`. */
    local: {
      db,
      reset: () => db.reset(),
      counts: () =>
        Object.fromEntries(
          Object.keys(TABLES).map((t) => [t, db.rows(t).length]),
        ),
      seedCounts: SEED_COUNTS,
      revision: () => db.revision,
      syncFromSeed: () => db.syncFromSeed(),
      /** The whole store as JSON, to be written to a file. */
      snapshot: () => db.snapshot(),
      /** Replace the store from such a file. Destructive; confirm first. */
      restore: (text: string) => db.restore(text),
      /** Row counts a file holds, without touching the store. */
      inspect: (text: string) => LocalDb.inspect(text),
      /**
       * The set-aside copy of a store that failed to load, if there is one, so
       * whatever is still legible in it can be recovered by hand.
       */
      rescue: () => {
        // A read can fail too (storage denied or unavailable). Catch it rather
        // than throwing out of a rescue helper — there is simply nothing to
        // hand back (DES-006).
        let raw: string | null = null;
        try {
          raw = localStorage.getItem(RESCUE_KEY);
        } catch {
          return null;
        }
        if (!raw) return null;
        try {
          return JSON.parse(raw) as unknown;
        } catch {
          return raw;
        }
      },
    },
  };
}

export type LocalClient = ReturnType<typeof createLocalClient>;
