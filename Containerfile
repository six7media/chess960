# Static site served by nginx. Lindblum's demo deployer builds this from main and sets PORT and LINDBLUM_BASE_PATH;
# the site is built for one path, so BASE_PATH here must match the path it is served at.
FROM docker.io/library/node:26-slim@sha256:162e49f454d1aae9f0eaf79a79b81d26bb1adc3f0a8d696c1edeee2247bd5ca3 AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ARG BASE_PATH=/960/
RUN npm run build -- --base="$BASE_PATH"

FROM docker.io/library/alpine:3.24@sha256:0f49f331d9212aff11b932863be4eb01cdf962969aa86dab7d1ee21ac6f5f52b
# `upgrade` brings security fixes newer than the pinned base image.
RUN apk upgrade --no-cache && apk add --no-cache nginx
COPY deploy/nginx.conf /etc/nginx/site.conf
COPY --from=build /app/dist /srv
ENV PORT=8080 LINDBLUM_BASE_PATH=/960/
USER 1000
CMD ["sh", "-c", "sed \"s|@PORT@|$PORT|g; s|@BASE@|$LINDBLUM_BASE_PATH|g\" /etc/nginx/site.conf > /tmp/nginx.conf && exec nginx -e /dev/stderr -c /tmp/nginx.conf -g 'daemon off;'"]
