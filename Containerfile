# Static site served by Caddy. Lindblum's demo deployer builds this from main and sets PORT and LINDBLUM_BASE_PATH;
# the site is built for one path, so BASE_PATH here must match the path it is served at.
FROM docker.io/library/node:26-slim@sha256:162e49f454d1aae9f0eaf79a79b81d26bb1adc3f0a8d696c1edeee2247bd5ca3 AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ARG BASE_PATH=/960/
RUN npm run build -- --base="$BASE_PATH"

FROM docker.io/library/caddy:2-alpine@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0
# Security fixes newer than the pinned base image.
RUN apk upgrade --no-cache
COPY deploy/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
ENV PORT=8080 LINDBLUM_BASE_PATH=/960/
USER 1000
