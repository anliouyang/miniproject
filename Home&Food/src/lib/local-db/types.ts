/**
 * The typed surface of the local database.
 *
 * Declared here rather than pulled from a client library, so the app depends on
 * nothing but its own code. `local-db/client.ts` is the implementation and
 * `@/lib/db` hands it to the hooks wearing this shape.
 */
import type {
  Database,
  Tables,
  TablesInsert,
  TablesUpdate,
} from "@/types/database";

export type TableName = keyof Database["public"]["Tables"];

/** Shaped like a Postgres error, because the app branches on `code`. */
export type DbError = {
  message: string;
  details: string;
  hint: string;
  code: string;
};

export type DbResult<T> = {
  data: T;
  error: DbError | null;
  count: number | null;
  status: number;
  statusText: string;
};

type Column<T extends TableName> = keyof Tables<T> & string;

/**
 * A query that will return rows. `R` is what lands in `data` — an array, or a
 * single row once `single()`/`maybeSingle()` has narrowed it.
 */
export interface SelectQuery<T extends TableName, R>
  extends PromiseLike<DbResult<R>> {
  eq(column: Column<T>, value: unknown): SelectQuery<T, R>;
  neq(column: Column<T>, value: unknown): SelectQuery<T, R>;
  gt(column: Column<T>, value: unknown): SelectQuery<T, R>;
  gte(column: Column<T>, value: unknown): SelectQuery<T, R>;
  lt(column: Column<T>, value: unknown): SelectQuery<T, R>;
  lte(column: Column<T>, value: unknown): SelectQuery<T, R>;
  is(column: Column<T>, value: null): SelectQuery<T, R>;
  in(column: Column<T>, values: readonly unknown[]): SelectQuery<T, R>;
  match(spec: Partial<Tables<T>>): SelectQuery<T, R>;
  order(
    column: Column<T>,
    opts?: { ascending?: boolean },
  ): SelectQuery<T, R>;
  limit(n: number): SelectQuery<T, R>;
  range(from: number, to: number): SelectQuery<T, R>;
  /** Exactly one row, or an error. */
  single(): SelectQuery<T, Tables<T>>;
  /** One row or none. */
  maybeSingle(): SelectQuery<T, Tables<T> | null>;
}

/**
 * A write. Awaiting it returns no rows; call `select()` first to get them back
 * (which is also how a delete hands over what it removed, for undo).
 */
export interface WriteQuery<T extends TableName>
  extends PromiseLike<DbResult<null>> {
  eq(column: Column<T>, value: unknown): WriteQuery<T>;
  neq(column: Column<T>, value: unknown): WriteQuery<T>;
  gt(column: Column<T>, value: unknown): WriteQuery<T>;
  gte(column: Column<T>, value: unknown): WriteQuery<T>;
  lt(column: Column<T>, value: unknown): WriteQuery<T>;
  lte(column: Column<T>, value: unknown): WriteQuery<T>;
  is(column: Column<T>, value: null): WriteQuery<T>;
  in(column: Column<T>, values: readonly unknown[]): WriteQuery<T>;
  match(spec: Partial<Tables<T>>): WriteQuery<T>;
  select(columns?: string): SelectQuery<T, Tables<T>[]>;
}

export interface TableQuery<T extends TableName> {
  /**
   * `columns` follows PostgREST's syntax, including embeds —
   * `"*, recipe_tags(tags(*))"`. Embedded rows are not reflected in the type;
   * the two call sites that use them cast the result.
   */
  select(
    columns?: string,
    opts?: { count?: "exact"; head?: boolean },
  ): SelectQuery<T, Tables<T>[]>;
  insert(values: TablesInsert<T> | TablesInsert<T>[]): WriteQuery<T>;
  upsert(
    values: TablesInsert<T> | TablesInsert<T>[],
    opts?: { onConflict?: string },
  ): WriteQuery<T>;
  update(patch: TablesUpdate<T>): WriteQuery<T>;
  delete(): WriteQuery<T>;
}

/** Row counts per table, for the boot banner and the console helpers. */
export type TableCounts = Record<string, number>;

export interface LocalDatabase {
  from<T extends TableName>(table: T): TableQuery<T>;
  /** Console escape hatches; also mirrored on `window.kitchenmate`. */
  local: {
    reset(): void;
    counts(): TableCounts;
    seedCounts: TableCounts;
    /** Bumped on every write; lets caches tell whether the data moved. */
    revision(): number;
    /** Additively copy in backup rows this store is missing. */
    syncFromSeed(): Record<string, number>;
    /** A store that failed to load, kept aside instead of being discarded. */
    rescue(): unknown;
    /** The whole store as JSON, to be written to a file. */
    snapshot(): string;
    /** Replace the store from such a file. Destructive; confirm first. */
    restore(text: string): TableCounts;
    /** Row counts a file holds, without touching the store. */
    inspect(text: string): TableCounts;
  };
}
