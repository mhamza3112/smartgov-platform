# ============================================================================
# Backend Dockerfile - Node.js + Express
# ============================================================================
# Multi-stage build: development and production
# Usage: docker build -f backend/Dockerfile -t smartgov-backend:latest ./backend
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

# Expose API port and metrics port
EXPOSE 5000 9090

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD wget --quiet --tries=1 --spider http://localhost:5000/health || exit 1

# Start dev server
CMD ["npm", "run", "dev"]

# ====================
# Stage 2: Production
# ====================
FROM node:18-alpine AS production

WORKDIR /app

# Install production dependencies only
COPY package.json package-lock.json ./
RUN npm ci --only=production && npm cache clean --force

# Copy source code
COPY . .

# Expose API port and metrics port
EXPOSE 5000 9090

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD wget --quiet --tries=1 --spider http://localhost:5000/health || exit 1

# Start server
CMD ["npm", "start"]

# ====================
# Labels
# ====================
LABEL maintainer="SmartGov Platform Team"
LABEL description="SmartGov Backend - Express API"
