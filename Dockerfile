FROM node:24-alpine AS builder
WORKDIR /app

RUN corepack enable && corepack prepare pnpm@10 --activate

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile --ignore-scripts

COPY . .
RUN pnpm build

FROM node:24-alpine
WORKDIR /app

COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

RUN corepack enable && corepack prepare pnpm@10 --activate && \
    pnpm rebuild sharp

EXPOSE 3000
ENV PORT=3000
ENV HOST=0.0.0.0
CMD ["node", "server.js"]
