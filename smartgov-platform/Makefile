# ============================================================================
# SmartGov Platform - Makefile
# ============================================================================
# Development and deployment automation
# Usage: make [target]
# ============================================================================

.PHONY: help setup dev stop logs clean build test lint format deploy-dev deploy-staging deploy-prod db-migrate db-seed db-reset health-check

# Default target
.DEFAULT_GOAL := help

# ============================================================================
# HELP
# ============================================================================
help:
	@echo "SmartGov Platform - Available Commands"
	@echo ""
	@echo "Setup & Development:"
	@echo "  make setup              - First-time setup (installs dependencies, creates .env)"
	@echo "  make dev                - Start full stack with docker-compose"
	@echo "  make stop               - Stop all containers"
	@echo "  make logs               - View logs from all services"
	@echo "  make clean              - Remove containers, volumes, and build artifacts"
	@echo ""
	@echo "Testing & Code Quality:"
	@echo "  make test               - Run all tests (frontend + backend)"
	@echo "  make test-frontend      - Run frontend tests only (Vitest)"
	@echo "  make test-backend       - Run backend tests only (Jest)"
	@echo "  make lint               - Run linters (ESLint)"
	@echo "  make format             - Auto-format code (Prettier)"
	@echo ""
	@echo "Building:"
	@echo "  make build              - Build all Docker images"
	@echo "  make build-frontend     - Build frontend image"
	@echo "  make build-backend      - Build backend image"
	@echo ""
	@echo "Database:"
	@echo "  make db-migrate         - Run database migrations"
	@echo "  make db-seed            - Seed database with sample data"
	@echo "  make db-reset           - Reset database (drops and recreates)"
	@echo ""
	@echo "Deployment:"
	@echo "  make deploy-dev         - Deploy to development Kubernetes cluster"
	@echo "  make deploy-staging     - Deploy to staging Kubernetes cluster"
	@echo "  make deploy-prod        - Deploy to production Kubernetes cluster"
	@echo ""
	@echo "Utilities:"
	@echo "  make health-check       - Check service health"
	@echo "  make help               - Show this help message"

# ============================================================================
# SETUP
# ============================================================================

setup:
	@echo "🚀 Setting up SmartGov Platform..."
	@if [ ! -f .env ]; then \
		echo "📋 Creating .env from .env.example..."; \
		cp .env.example .env; \
		echo "✅ .env created. Please review and update with your configuration."; \
	else \
		echo "✅ .env already exists"; \
	fi
	@echo "📦 Installing frontend dependencies..."
	@cd frontend && npm install
	@echo "📦 Installing backend dependencies..."
	@cd backend && npm install
	@echo "✅ Setup complete! Run 'make dev' to start the application."

# ============================================================================
# LOCAL DEVELOPMENT
# ============================================================================

dev:
	@echo "🚀 Starting SmartGov Platform (docker-compose)..."
	@docker-compose up --build

dev-detached:
	@echo "🚀 Starting SmartGov Platform in detached mode..."
	@docker-compose up -d --build
	@echo "✅ Services started in background"
	@echo "📍 Frontend: http://localhost:3000"
	@echo "📍 Backend:  http://localhost:5000/api"
	@echo "📍 Database: postgres://localhost:5432"

stop:
	@echo "⛔ Stopping all services..."
	@docker-compose down
	@echo "✅ Services stopped"

logs:
	@echo "📋 Viewing logs (Ctrl+C to exit)..."
	@docker-compose logs -f

logs-frontend:
	@docker-compose logs -f frontend

logs-backend:
	@docker-compose logs -f backend

logs-postgres:
	@docker-compose logs -f postgres

clean:
	@echo "🧹 Cleaning up containers, volumes, and artifacts..."
	@docker-compose down -v
	@rm -rf frontend/dist backend/dist
	@rm -rf frontend/coverage backend/coverage
	@echo "✅ Cleanup complete"

# ============================================================================
# TESTING
# ============================================================================

test: test-frontend test-backend
	@echo "✅ All tests passed!"

test-frontend:
	@echo "🧪 Running frontend tests (Vitest)..."
	@cd frontend && npm test -- --run
	@echo "✅ Frontend tests passed"

test-backend:
	@echo "🧪 Running backend tests (Jest)..."
	@cd backend && npm test -- --testTimeout=10000
	@echo "✅ Backend tests passed"

test-coverage: test-frontend-coverage test-backend-coverage
	@echo "✅ Coverage reports generated"

test-frontend-coverage:
	@echo "📊 Generating frontend coverage report..."
	@cd frontend && npm test -- --coverage --run

test-backend-coverage:
	@echo "📊 Generating backend coverage report..."
	@cd backend && npm test -- --coverage

# ============================================================================
# CODE QUALITY
# ============================================================================

lint: lint-frontend lint-backend
	@echo "✅ Linting complete"

lint-frontend:
	@echo "🔍 Linting frontend code (ESLint)..."
	@cd frontend && npm run lint

lint-backend:
	@echo "🔍 Linting backend code (ESLint)..."
	@cd backend && npm run lint

format: format-frontend format-backend
	@echo "✅ Code formatting complete"

format-frontend:
	@echo "💅 Formatting frontend code (Prettier)..."
	@cd frontend && npm run format

format-backend:
	@echo "💅 Formatting backend code (Prettier)..."
	@cd backend && npm run format

# ============================================================================
# BUILDING
# ============================================================================

build: build-frontend build-backend
	@echo "✅ All images built successfully"

build-frontend:
	@echo "🔨 Building frontend image..."
	@docker build -f frontend/Dockerfile -t smartgov-frontend:latest ./frontend

build-backend:
	@echo "🔨 Building backend image..."
	@docker build -f backend/Dockerfile -t smartgov-backend:latest ./backend

push-images: build
	@echo "📤 Pushing images to registry..."
	@docker push smartgov-frontend:latest
	@docker push smartgov-backend:latest
	@echo "✅ Images pushed"

# ============================================================================
# DATABASE
# ============================================================================

db-migrate:
	@echo "🗄️  Running database migrations..."
	@cd backend && npm run migrate
	@echo "✅ Migrations complete"

db-seed:
	@echo "🌱 Seeding database with sample data..."
	@cd backend && npm run seed
	@echo "✅ Database seeded"

db-reset:
	@echo "⚠️  WARNING: This will delete all data!"
	@read -p "Are you sure? (y/n) " confirm && [ "$$confirm" = "y" ] || exit 1
	@echo "🗑️  Resetting database..."
	@docker-compose exec postgres psql -U smartgov -d smartgov -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public;"
	@make db-migrate
	@make db-seed
	@echo "✅ Database reset complete"

# ============================================================================
# KUBERNETES DEPLOYMENT
# ============================================================================

deploy-dev:
	@echo "🚀 Deploying to development Kubernetes cluster..."
	@echo "📦 Building and pushing Docker images..."
	@make build push-images
	@echo "🎯 Deploying with Helm..."
	@helm install smartgov-dev ./helm/smartgov/ -n smartgov-dev --create-namespace -f helm/smartgov/values-dev.yaml
	@echo "✅ Deployment to development complete"
	@echo "📍 Access at: https://dev.smartgov.gov"

deploy-staging:
	@echo "🚀 Deploying to staging Kubernetes cluster..."
	@echo "📦 Building and pushing Docker images..."
	@make build push-images
	@echo "🎯 Deploying with Helm..."
	@helm install smartgov-staging ./helm/smartgov/ -n smartgov-staging --create-namespace -f helm/smartgov/values-staging.yaml
	@echo "✅ Deployment to staging complete"
	@echo "📍 Access at: https://staging.smartgov.gov"

deploy-prod:
	@echo "🚀 Deploying to PRODUCTION Kubernetes cluster..."
	@echo "⚠️  This will update the live production environment!"
	@read -p "Enter 'DEPLOY' to continue: " confirm && [ "$$confirm" = "DEPLOY" ] || exit 1
	@echo "📦 Building and pushing Docker images..."
	@make build push-images
	@echo "🎯 Deploying with Helm..."
	@helm install smartgov ./helm/smartgov/ -n smartgov --create-namespace -f helm/smartgov/values-prod.yaml
	@echo "✅ Production deployment complete"
	@echo "📍 Access at: https://smartgov.gov"

upgrade-dev:
	@echo "🔄 Upgrading development deployment..."
	@make build push-images
	@helm upgrade smartgov-dev ./helm/smartgov/ -n smartgov-dev -f helm/smartgov/values-dev.yaml
	@echo "✅ Development upgrade complete"

upgrade-staging:
	@echo "🔄 Upgrading staging deployment..."
	@make build push-images
	@helm upgrade smartgov-staging ./helm/smartgov/ -n smartgov-staging -f helm/smartgov/values-staging.yaml
	@echo "✅ Staging upgrade complete"

upgrade-prod:
	@echo "🔄 Upgrading PRODUCTION deployment..."
	@read -p "Enter 'UPGRADE' to continue: " confirm && [ "$$confirm" = "UPGRADE" ] || exit 1
	@make build push-images
	@helm upgrade smartgov ./helm/smartgov/ -n smartgov -f helm/smartgov/values-prod.yaml
	@echo "✅ Production upgrade complete"

# ============================================================================
# UTILITIES
# ============================================================================

health-check:
	@echo "🏥 Checking service health..."
	@echo "🔍 Frontend: "
	@curl -s http://localhost:3000 | head -c 50 && echo "..." || echo "❌ Frontend not responding"
	@echo ""
	@echo "🔍 Backend: "
	@curl -s http://localhost:5000/health | jq . || echo "❌ Backend not responding"
	@echo ""
	@echo "🔍 Database: "
	@docker-compose exec -T postgres pg_isready -U smartgov -d smartgov || echo "❌ Database not responding"

install-hooks:
	@echo "🪝 Installing git hooks..."
	@./scripts/setup-hooks.sh
	@echo "✅ Git hooks installed"

# ============================================================================
# DEVELOPMENT HELPERS
# ============================================================================

shell-backend:
	@docker-compose exec backend sh

shell-postgres:
	@docker-compose exec postgres psql -U smartgov -d smartgov

# Watch for file changes and rebuild
watch-frontend:
	@cd frontend && npm run dev

watch-backend:
	@cd backend && npm run dev

# ============================================================================
# CI/CD & AUTOMATION
# ===========================================================================

ci-test: lint test
	@echo "✅ CI tests passed"

ci-build: build
	@echo "✅ CI build complete"

# ============================================================================
