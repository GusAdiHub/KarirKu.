FROM node:26.13.0-bookworm-slim AS build

WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1 KARIRKU_STATIC_EXPORT=1

COPY package.json package-lock.json ./
COPY scripts/patch-react-pdf-types.mjs ./scripts/
RUN npm ci --no-audit --no-fund

COPY next.config.ts postcss.config.mjs tsconfig.json ./
COPY src/ ./src/
COPY public/ ./public/
COPY scripts/write-nginx-csp.mjs ./scripts/

ARG KARIRKU_SITE_ORIGIN
RUN npm run build \
    && node scripts/write-nginx-csp.mjs

# Runtime hanya menyajikan hasil ekspor statis dan peta CSP.
FROM nginx/nginx-unprivileged:1.31.10-alpine3.24 AS runtime

COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/karirku-csp.map /etc/nginx/karirku-csp.map
COPY --from=build /app/out/ /srv/karirku/

USER 101:101
# Image dasar juga mendeklarasikan 8080, tetapi NGINX hanya mendengarkan di 3000.
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:3000/healthz"]
