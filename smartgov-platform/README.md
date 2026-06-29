# SmartGov Platform

A comprehensive, production-ready government services platform built with modern cloud-native technologies. SmartGov enables citizens to access integrated government services, submit applications, track requests, and access public information through a single unified interface.

## Features

- **Citizen Services Portal**: Unified access to multiple government services
- **Authentication & Authorization**: Secure JWT-based auth with role-based access control (RBAC)
- **Application Tracking**: Real-time status updates on submitted requests
- **Multi-Language Support**: Internationalization-ready architecture
- **Responsive Design**: Mobile-first frontend for accessibility
- **Audit Logging**: Complete change history and compliance tracking
- **Scalable Architecture**: Cloud-native, container-orchestrated deployment
- **Production Monitoring**: Prometheus metrics and Grafana dashboards

---

## Technology Stack

### Frontend
- **Framework**: React 18+ with Vite
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **State Management**: TanStack Query + React Context
- **HTTP Client**: Axios
- **Testing**: Vitest, React Testing Library
- **Code Quality**: ESLint, Prettier

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: PostgreSQL 15+
- **Authentication**: JWT with bcrypt password hashing
- **Validation**: Express Validator
- **Logging**: Winston
- **Testing**: Jest, Supertest
- **Code Quality**: ESLint, Prettier

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Orchestration**: Kubernetes (K8s)
- **Infrastructure as Code**: Terraform
- **Container Registry**: Docker Hub / GitHub Container Registry
- **Reverse Proxy**: Nginx
- **CI/CD**: GitHub Actions
- **Monitoring**: Prometheus + Grafana
- **Configuration Management**: Helm, Ansible (optional)

---

## Quick Start

### Prerequisites
- Docker and Docker Compose (v20.10+)
- Node.js 18+ and npm/yarn (for local development without Docker)
- Git

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/smartgov-platform.git
   cd smartgov-platform
   ```

2. **Setup environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your local configuration
   ```

3. **Start the full stack** (using docker-compose)
   ```bash
   make dev
   ```
   This spins up:
   - Frontend at http://localhost:3000
   - Backend API at http://localhost:5000/api
   - PostgreSQL database at localhost:5432
   - Nginx reverse proxy at http://localhost

4. **Run database migrations and seed data**
   ```bash
   make db-migrate
   make db-seed
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - API Documentation: http://localhost:5000/api/docs
   - Database Admin (pgAdmin): http://localhost:5050

### Local Development (Without Docker)

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**Backend:**
```bash
cd backend
npm install
npm run dev
```

**Database:**
Ensure PostgreSQL is installed and running locally, then:
```bash
cd backend
npm run migrate
npm run seed
```

---

## Architecture

For detailed system design, component interactions, and deployment architecture, see [docs/architecture/architecture.md](docs/architecture/architecture.md).

### High-Level Overview
```
┌─────────────────────────────────────────────────────────┐
│                     Citizens / Users                      │
└────────────────────────┬────────────────────────────────┘
                         │
                    ┌────▼────┐
                    │  Nginx   │ (Reverse Proxy, SSL)
                    └────┬────┘
                    ┌────┴────────┐
           ┌────────▼──────┐  ┌───▼────────┐
           │   Frontend    │  │  Backend   │
           │   (React)     │  │ (Express)  │
           └───────┬───────┘  └───┬────────┘
                   │              │
                   └──────┬───────┘
                      ┌───▼──────┐
                      │PostgreSQL│
                      │ Database │
                      └──────────┘
```

---

## Project Structure

```
smartgov-platform/
├── .github/workflows/           # CI/CD pipelines (GitHub Actions)
├── docs/                        # Documentation
│   └── architecture/
├── frontend/                    # React application
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   └── package.json
├── backend/                     # Express API
│   ├── src/
│   ├── Dockerfile
│   └── package.json
├── database/                    # Database migrations & schemas
│   ├── migrations/
│   ├── schema.sql
│   └── seed.sql
├── kubernetes/                  # K8s manifests (development)
├── helm/                        # Helm charts (production)
├── terraform/                   # Infrastructure as Code
├── ansible/                     # Configuration management (optional)
├── scripts/                     # Utility scripts
├── docker-compose.yml           # Local development environment
├── Makefile                     # Development tasks
├── .env.example                 # Environment variables template
└── README.md
```

---

## Development Workflow

### Make Commands

```bash
# Setup and Development
make setup              # Initialize project (first-time setup)
make dev               # Start full stack locally (docker-compose)
make stop              # Stop all containers
make logs              # View service logs
make clean             # Remove containers and volumes

# Testing
make test              # Run all tests (frontend + backend)
make test-frontend     # Run frontend tests only
make test-backend      # Run backend tests only

# Building
make build             # Build Docker images locally
make build-frontend    # Build frontend image
make build-backend     # Build backend image

# Database
make db-migrate        # Run database migrations
make db-seed           # Seed database with sample data
make db-reset          # Reset database (caution!)

# Deployment
make deploy-dev        # Deploy to development K8s cluster
make deploy-staging    # Deploy to staging K8s cluster
make deploy-prod       # Deploy to production K8s cluster

# Utilities
make lint              # Run linters
make format            # Auto-format code
make health-check      # Check service health
```

### Code Quality

All code is automatically linted and formatted using ESLint and Prettier. Pre-commit hooks (optional) enforce these standards before committing.

```bash
make lint              # Check for violations
make format            # Auto-fix violations
```

---

## Testing

SmartGov uses unit tests, component tests, and integration tests to ensure code quality.

### Frontend Testing
```bash
cd frontend
npm test                    # Run unit/component tests (Vitest + React Testing Library)
npm run test:coverage       # Generate coverage report
```

### Backend Testing
```bash
cd backend
npm test                    # Run unit/integration tests (Jest)
npm run test:coverage       # Generate coverage report
npm run test:integration    # Run integration tests with database
```

---

## Deployment

### Local Development
```bash
make dev                    # Uses docker-compose.yml
```

### Staging/Production (Kubernetes)
```bash
make deploy-staging         # Deploy to staging cluster
make deploy-prod            # Deploy to production cluster
```

Deployments use Helm charts for templating and are managed via GitHub Actions CI/CD pipelines.

For detailed deployment instructions, see [docs/deployment.md](docs/deployment.md).

---

## Environment Configuration

Copy `.env.example` to `.env` and configure the following variables:

```env
# Environment
NODE_ENV=development|production|staging

# Frontend
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=SmartGov Platform

# Backend
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/smartgov
JWT_SECRET=your-secret-key-min-32-chars
JWT_EXPIRY=24h

# Database
POSTGRES_USER=smartgov
POSTGRES_PASSWORD=secure-password
POSTGRES_DB=smartgov
POSTGRES_HOST=postgres
POSTGRES_PORT=5432

# Email (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=app-specific-password

# Logging
LOG_LEVEL=info|debug
```

---

## Contributing

Contributions are welcome! Please follow the [Contributing Guidelines](CONTRIBUTING.md) (coming soon).

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Submit a pull request

### Code Standards
- Follow ESLint/Prettier rules (run `make lint` and `make format`)
- Write unit tests for new features (maintain >80% coverage)
- Update documentation for public APIs
- Use conventional commit messages: `feat:`, `fix:`, `docs:`, `refactor:`, etc.

---

## Troubleshooting

### Port Already in Use
If port 3000, 5000, or 5432 are in use:
```bash
# Find process using port
lsof -i :3000
# Kill process
kill -9 <PID>
```

### Database Connection Error
```bash
# Check database service
make logs                    # View all logs
docker-compose ps           # Check running services
docker-compose down -v      # Clean up and restart
make dev
```

### Environment Variables Not Loading
Ensure `.env` file exists and is in the root directory:
```bash
ls -la .env                 # Check file exists
cat .env | head             # Verify content
```

---

## Support

For issues, questions, or suggestions:
1. Check existing [GitHub Issues](https://github.com/your-org/smartgov-platform/issues)
2. Create a new issue with a clear description and reproduction steps
3. Contact the maintainers

---

## License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

---

## Roadmap

- [ ] Phase 1: Foundation & Documentation (In Progress)
- [ ] Phase 2: Frontend Development
- [ ] Phase 3: Backend API Development
- [ ] Phase 4: Database Schema & Migrations
- [ ] Phase 5: Docker & Local Development
- [ ] Phase 6: CI/CD Pipelines
- [ ] Phase 7: Kubernetes & Infrastructure as Code
- [ ] Phase 8: Monitoring & Observability
- [ ] Phase 9: Deployment Automation

---

## Acknowledgments

Built with [React](https://react.dev), [Express.js](https://expressjs.com), [PostgreSQL](https://www.postgresql.org), and hosted on [Kubernetes](https://kubernetes.io).

---

**Status**: 🚀 Early Development | **Last Updated**: June 2026 | **Maintainers**: Your Team
