# syntax=docker/dockerfile:1

# KitchenMate — the static Vite build served by nginx (REQ-103, DEC-007).
#
# The build context is the app directory (`Home&Food/`), which is where the Vite
# manifest lives — not the repository root. Build it with:
#
#   docker build --platform linux/arm64 -t kitchenmate ./Home&Food
#
# Two stages keep the shipped image small and secret-free: the Node toolchain
# and every source file stay in the throwaway build stage, and only the built
# `dist/` crosses into the nginx runtime image.

# --- Stage 1 — build the Vite bundle -----------------------------------------
FROM node:22-alpine AS build
WORKDIR /app

# Install from the lockfile first, so this layer is cached across source edits.
COPY package.json package-lock.json ./
RUN npm ci

# `.dockerignore` keeps node_modules, dist, .git, docs, env files and *.local
# out of the context — no secret and no stale artefact reaches the build.
COPY . .

# tsc -b && vite build -> /app/dist
RUN npm run build

# --- Stage 2 — serve the static output ---------------------------------------
FROM nginx:alpine AS runtime

# Only the built assets cross the stage boundary: no source, no node_modules,
# no environment file, no build toolchain.
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
