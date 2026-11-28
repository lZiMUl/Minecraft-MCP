# syntax=docker/dockerfile:1

# ---- build stage: compile TypeScript (build/ is gitignored, so it must be built here) ----
FROM node:26-slim AS build

WORKDIR /workspace

COPY package.json package-lock.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src ./src
RUN npx tsc -p ./tsconfig.json

# ---- runtime stage: production dependencies + compiled output only ----
FROM node:26-slim

ENV NODE_ENV=production

WORKDIR /workspace

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=build /workspace/build ./build
COPY LICENSE README.md SECURITY.md ./

# Run as the unprivileged user shipped with the official Node image.
USER node

# WebSocket fan-out service (MCP_WS_PORT). Bound to loopback by default, so pass
# MCP_WS_HOST=0.0.0.0 when the service must be reachable from outside the container.
EXPOSE 8765

# MCP speaks over stdio: run with `docker run -i` so stdin stays open.
ENTRYPOINT ["node", "build/index.js"]
