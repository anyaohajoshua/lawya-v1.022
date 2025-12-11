# Build stage
FROM node:18-alpine as builder

WORKDIR /app

# Copy root package files
COPY package.json package-lock.json* ./

# Copy packages
COPY packages/interfaces ./packages/interfaces

# Copy api app
COPY apps/api ./apps/api

# Install dependencies and build
RUN npm ci
RUN npm --workspace=packages/interfaces run build
RUN npm --workspace=api run build

# Runtime stage
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./

# Copy packages
COPY packages/interfaces ./packages/interfaces

# Copy api app
COPY apps/api ./apps/api

# Copy built artifacts from builder
COPY --from=builder /app/packages/interfaces/dist ./packages/interfaces/dist
COPY --from=builder /app/apps/api/dist ./apps/api/dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/api/node_modules ./apps/api/node_modules

WORKDIR /app/apps/api

EXPOSE 3001

CMD ["npm", "start"]
