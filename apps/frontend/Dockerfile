FROM oven/bun:1.3.0-slim AS builder
WORKDIR /app

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN apt-get update && apt-get install -y curl && curl -fsSL https://get.pnpm.io/install.sh | sh -

COPY package.json ./
RUN pnpm install

COPY . .

ENV VITE_API_BASE_URL=/api
RUN bun build:prod


FROM caddy:2-alpine AS runner

COPY --from=builder /app/dist /srv
COPY Caddyfile /etc/caddy/Caddyfile

EXPOSE 80
