FROM oven/bun:1.3.0-alpine AS builder
WORKDIR /app

RUN apk add --no-cache curl bash && \
    curl -fsSL https://get.pnpm.io/install.sh | sh -
ENV PATH="/root/.local/share/pnpm:${PATH}"

COPY package.json ./
RUN pnpm install --prod

COPY . .

RUN bun build:prod


FROM oven/bun:1.3.0-alpine AS runtime
WORKDIR /app

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/drizzle ./drizzle
COPY --from=builder /app/drizzle.config.ts .

ENV NODE_ENV=production

CMD ["bun", "dist/index.js"]
