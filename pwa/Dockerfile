#syntax=docker/dockerfile:1

# Base stage
FROM node:20-alpine AS base
WORKDIR /srv/app

# Install dependencies needed for build
RUN apk add --no-cache libc6-compat

ENV NEXT_TELEMETRY_DISABLED 1

# Dependencies stage
FROM base AS deps
COPY package.json package-lock.json* ./
RUN npm ci

# Development stage
FROM base AS dev
ENV PORT 3000
ENV HOSTNAME localhost
COPY . .
COPY --from=deps /srv/app/node_modules ./node_modules
CMD ["npm", "run", "dev"]

# Builder stage
FROM base AS builder
COPY --from=deps /srv/app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production stage
FROM node:20-alpine AS prod
WORKDIR /srv/app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1
ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

# Create non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy built assets
COPY --from=builder /srv/app/public ./public
COPY --from=builder --chown=1001:1001 /srv/app/.next/standalone ./
COPY --from=builder --chown=1001:1001 /srv/app/.next/static ./.next/static

# Set up permissions
RUN mkdir .next && \
    chown nextjs:nodejs .next

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"] 