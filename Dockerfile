# ---------- Base Builder ----------
FROM node:22-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./
RUN npm ci

# Copy project files
COPY . .

# Build NestJS project
RUN npm run build


# ---------- Production Image ----------
FROM node:22-alpine AS production

ENV NODE_ENV=production

WORKDIR /app

# Install only production dependencies
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Copy build output from builder
COPY --from=builder /app/dist ./dist

# Optionally copy any required assets
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000

# Healthcheck (optional but recommended)
HEALTHCHECK --interval=10s --timeout=3s \
  CMD wget -qO- http://localhost:3000/health || exit 1

CMD ["node", "dist/main"]
