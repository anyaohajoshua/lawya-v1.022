# Build stage
FROM node:18-alpine as builder

WORKDIR /app

# Copy root package files
COPY package.json package-lock.json* ./

# Copy packages
COPY packages/interfaces ./packages/interfaces

# Copy web app
COPY apps/web ./apps/web

# Install dependencies and build
RUN npm ci
RUN npm --workspace=packages/interfaces run build
RUN npm --workspace=web run build

# Runtime stage
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./

# Copy packages
COPY packages/interfaces ./packages/interfaces

# Copy web app
COPY apps/web ./apps/web

# Copy built artifacts from builder
COPY --from=builder /app/packages/interfaces/dist ./packages/interfaces/dist
COPY --from=builder /app/apps/web/.next ./apps/web/.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/web/node_modules ./apps/web/node_modules

WORKDIR /app/apps/web

EXPOSE 3000

CMD ["npm", "start"]
