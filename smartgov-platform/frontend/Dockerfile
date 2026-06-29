# ============================================================================
# Frontend Dockerfile - React + Vite
# ============================================================================
# Multi-stage build: development and production
# Usage: docker build -f frontend/Dockerfile -t smartgov-frontend:latest ./frontend
# ============================================================================

# ====================
# Stage 1: Development
# ====================
FROM node:18-alpine AS development

WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./
RUN npm ci

# Copy source code
COPY . .

# Expose dev server port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD wget --quiet --tries=1 --spider http://localhost:3000 || exit 1

# Start dev server
CMD ["npm", "run", "dev"]

# ====================
# Stage 2: Builder
# ====================
FROM node:18-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./
RUN npm ci

# Copy source code
COPY . .

# Build React app
RUN npm run build

# ====================
# Stage 3: Production
# ====================
FROM nginx:alpine AS production

# Remove default Nginx configuration
RUN rm -rf /etc/nginx/conf.d/*

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built React app from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Create nginx cache directory
RUN mkdir -p /var/cache/nginx && \
    chmod -R 755 /var/cache/nginx

# Expose port
EXPOSE 80

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD wget --quiet --tries=1 --spider http://localhost/health || exit 1

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]

# ====================
# Labels
# ====================
LABEL maintainer="SmartGov Platform Team"
LABEL description="SmartGov Frontend - React SPA"
