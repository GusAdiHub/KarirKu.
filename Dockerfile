FROM node:26.13.0-bookworm-slim AS build

WORKDIR /app
COPY package.json package-lock.json ./
COPY scripts/patch-react-pdf-types.mjs ./scripts/
RUN npm ci

COPY next.config.ts postcss.config.mjs tsconfig.json ./
COPY src/ ./src/
COPY public/ ./public/
COPY scripts/write-nginx-csp.mjs ./scripts/

ARG KARIRKU_SITE_ORIGIN
ENV NEXT_TELEMETRY_DISABLED=1 KARIRKU_STATIC_EXPORT=1
RUN KARIRKU_SITE_ORIGIN="${KARIRKU_SITE_ORIGIN}" npm run build \
    && node scripts/write-nginx-csp.mjs

FROM nginx/nginx-unprivileged:1.31.10-alpine3.24 AS runtime

COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/karirku-csp.map /etc/nginx/karirku-csp.map
COPY --from=build /app/out/ /srv/karirku/

USER 101:101
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
    CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
