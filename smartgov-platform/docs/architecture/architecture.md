# SmartGov Platform - System Architecture

## Overview

SmartGov Platform is a cloud-native, production-grade government services portal designed to serve citizens with an integrated interface for accessing multiple government services. The architecture emphasizes scalability, security, reliability, and operational excellence.

### Design Principles

- **Microservices-Ready**: Frontend and backend are independently deployable
- **Cloud-Native**: Container-orchestrated with Kubernetes; Infrastructure-as-Code with Terraform
- **Stateless Services**: Horizontal scaling capability; session management via JWT
- **Security-First**: RBAC, JWT authentication, encrypted secrets, audit logging
- **Observability**: Comprehensive metrics and logging for production troubleshooting
- **Resilience**: Health checks, auto-recovery, graceful degradation

---

## System Architecture Diagram

```
┌────────────────────────────────────────────────────────────────────────────┐
│                              External Users                                 │
│                         (Citizens, Government Staff)                        │
└──────────────────────────────────────┬─────────────────────────────────────┘
                                       │
                    ┌──────────────────▼──────────────────┐
                    │   Internet / Public Network         │
                    └──────────────────┬──────────────────┘
                                       │
                    ┌──────────────────▼──────────────────┐
                    │  AWS/Azure/GCP Cloud Network       │
                    │         (VPC / Virtual Network)     │
                    └──────────────────┬──────────────────┘
                                       │
        ┌──────────────────────────────┼──────────────────────────────┐
        │                              │                              │
        │                  ┌───────────▼───────────┐                  │
        │                  │  Load Balancer / ALB  │                  │
        │                  │     (TLS Termination) │                  │
        │                  └───────────┬───────────┘                  │
        │                              │                              │
        │              ┌───────────────▼────────────────┐             │
        │              │  Kubernetes Cluster (EKS/AKS)  │             │
        │              │                                 │             │
        │    ┌─────────┼──────────────────────────┬─────┤             │
        │    │         │                          │     │             │
        │    │    ┌────▼────┐  ┌────────────┐ ┌──▼──┐  │             │
        │    │    │ Ingress │  │  Services  │ │ DNS │  │             │
        │    │    │Controller├─┤  (ClusterIP)├─┤     │  │             │
        │    │    └────┬────┘  └────────────┘ └─────┘  │             │
        │    │         │                                 │             │
        │ ┌──▼─────────┴──────┬──────────────┬─────────┬─┤  ┌────────┤
        │ │ Pods & Deployments                          │ │  │ Volumes│
        │ │                                              │ │  │ (EBS)  │
        │ │  ┌──────────────┐  ┌──────────────┐        │ │  └────────┤
        │ │  │   Frontend   │  │   Backend    │        │ │           │
        │ │  │  (React)     │  │  (Express)   │        │ │           │
        │ │  │  Deployment  │  │  Deployment  │        │ │           │
        │ │  │  (N replicas)│  │  (N replicas)│        │ │           │
        │ │  │              │  │              │        │ │           │
        │ │  │  Port: 3000  │  │  Port: 5000  │        │ │           │
        │ │  └──────────────┘  └──────────────┘        │ │           │
        │ │                                              │ │           │
        │ │  ┌──────────────────────────────────────┐   │ │           │
        │ │  │     Database (PostgreSQL)            │   │ │           │
        │ │  │     StatefulSet (1 primary)          │   │ │           │
        │ │  │     Port: 5432                       │   │ │ (PersistentVolumes)
        │ │  │     Storage: 100GB+ PVC              │   │ │           │
        │ │  └──────────────────────────────────────┘   │ │           │
        │ │                                              │ │           │
        │ │  ┌──────────────┐  ┌──────────────┐        │ │           │
        │ │  │  Monitoring  │  │   Logging    │        │ │           │
        │ │  │              │  │              │        │ │           │
        │ │  │ Prometheus   │  │   Loki +     │        │ │           │
        │ │  │ Exporter     │  │   Promtail   │        │ │           │
        │ │  └──────────────┘  └──────────────┘        │ │           │
        │ └─────────────────────────────────────────────┘ │           │
        │                                                  │           │
        │  Kubernetes Namespace: smartgov                 │           │
        └──────────────────────────────────────────────────┴───────────┘
                                       │
                    ┌──────────────────▼──────────────────┐
                    │   RDS PostgreSQL (Managed)          │
                    │   - Automated backups               │
                    │   - Multi-AZ (high availability)    │
                    │   - Read replicas (optional)        │
                    │   - Port: 5432 (internal)           │
                    └──────────────────────────────────────┘

        ┌──────────────────────────────────────────────────┐
        │           External Services                      │
        │                                                   │
        │  ┌─────────────┐  ┌─────────────┐              │
        │  │  S3 Bucket  │  │ Secrets Mgr │              │
        │  │  (File Uploads, (JWT Keys,  │              │
        │  │   Archives)  │   Passwords)  │              │
        │  └─────────────┘  └─────────────┘              │
        └──────────────────────────────────────────────────┘

        ┌──────────────────────────────────────────────────┐
        │      Monitoring & Alerting (Outside Cluster)     │
        │                                                   │
        │  ┌──────────────┐  ┌──────────────┐            │
        │  │   Grafana    │  │ Alert Manager│            │
        │  │  (Dashboards)│  │ (Slack/Email)│            │
        │  └──────────────┘  └──────────────┘            │
        └──────────────────────────────────────────────────┘

        ┌──────────────────────────────────────────────────┐
        │              CI/CD Pipeline                      │
        │              (GitHub Actions)                    │
        │                                                   │
        │  Code Push ──► Tests ──► Build ──► Deploy       │
        │               (Jest)     (Docker)   (Helm)       │
        └──────────────────────────────────────────────────┘
```

---

## Component Details

### 1. Frontend (React)

**Deployment**: Kubernetes Deployment (Nginx + React SPA)

**Responsibilities**:
- Serve static React application
- Handle client-side routing
- Manage user authentication (JWT from localStorage)
- Display government services, applications, tracking

**Tech Stack**:
- React 18+ (SPA framework)
- Vite (build tool)
- Tailwind CSS (styling)
- React Router (client routing)
- TanStack Query (server state management)
- Axios (HTTP client)

**Scaling**: Horizontal - multiple pod replicas behind service

**Health Check**: `GET /health` returns 200

### 2. Backend API (Express.js)

**Deployment**: Kubernetes Deployment (Node.js)

**Responsibilities**:
- REST API endpoints for citizen services
- User authentication (JWT token generation)
- Authorization (RBAC enforcement)
- Business logic and data validation
- Audit logging
- Database operations

**Tech Stack**:
- Express.js (HTTP framework)
- PostgreSQL client (database adapter)
- JWT & bcrypt (authentication)
- Winston (logging)
- Express Validator (input validation)

**Scaling**: Horizontal - multiple pod replicas behind service

**Health Checks**:
- `GET /health` - Service health
- `GET /health/db` - Database connectivity

**API Convention**: RESTful with `/api/v1/` prefix

### 3. PostgreSQL Database

**Deployment**: Kubernetes StatefulSet with PersistentVolume

**Responsibilities**:
- Persistent data storage for users, applications, roles
- ACID compliance for transactional integrity
- Schema versioning via migrations

**Configuration**:
- Primary instance (single pod)
- Persistent Volume (100GB+)
- Backup strategy (daily snapshots recommended)

**Schema**:
```sql
-- Core tables
users              -- user accounts, credentials
roles              -- role definitions (Admin, Manager, Citizen)
permissions        -- granular permissions
role_permissions   -- RBAC junction table
applications       -- citizen service applications
audit_log          -- change history for compliance
```

**Access**: Internal only (ClusterIP service) - no public exposure

---

## Data Flow

### 1. User Authentication Flow

```
┌──────────┐                          ┌─────────┐
│ Frontend │                          │ Backend │
└────┬─────┘                          └────┬────┘
     │                                      │
     │ 1. POST /auth/login                  │
     │    (email, password) ──────────────► │
     │                                      │
     │                         2. Hash password,
     │                         validate user
     │                                      │
     │                    ◄──────── 3. JWT Token (Bearer)
     │                                      │
     │ 4. Store token in secure cookie     │
     │ 5. Set Authorization header         │
     │                                      │
     │ 6. GET /services (+ JWT) ──────────► │
     │                                      │
     │                    7. Verify JWT,
     │                    get user permissions
     │                    fetch from DB      │
     │                                      │
     │                    ◄──────── 8. Services array (JSON)
     │                                      │
     │ 9. Render UI based on                │
     │    user permissions                  │
```

### 2. Application Submission Flow

```
┌──────────┐                          ┌─────────┐                      ┌────────────┐
│ Frontend │                          │ Backend │                      │ PostgreSQL │
└────┬─────┘                          └────┬────┘                      └─────┬──────┘
     │                                      │                                 │
     │ 1. Form submission (multipart)      │                                 │
     │    with file upload ───────────────► │                                 │
     │                                      │                                 │
     │                          2. Validate input,
     │                          check authorization
     │                                      │                                 │
     │                          3. Upload file to S3                          │
     │                          4. INSERT application,
     │                             INSERT audit_log ──────────────────────►  │
     │                                      │                                 │
     │                                      │ ◄──────── 5. Confirm insert
     │                                      │                                 │
     │                          6. Send confirmation
     │                          email (async)
     │                                      │
     │                    ◄──────── 7. Return application_id (JSON)
     │                                      │
     │ 8. Show confirmation page            │
     │    with application_id               │
```

---

## Security Architecture

### Authentication
- **JWT (JSON Web Tokens)**: Stateless authentication
- **Token Storage**: Secure HttpOnly cookies (frontend)
- **Token Expiry**: 24 hours (refresh tokens: 7 days)
- **Secret Rotation**: Managed via Kubernetes Secrets

### Authorization
- **RBAC (Role-Based Access Control)**:
  - Admin: Full system access
  - Manager: Service management and citizen support
  - Citizen: Submit applications, view own data
- **Permission Model**: Resource + Action (e.g., "applications:read", "applications:create")

### Network Security
- **Ingress TLS**: All external traffic encrypted (HTTPS)
- **Internal Communication**: Service mesh optional (istio for future)
- **Network Policies**: Kubernetes NetworkPolicy restricts pod-to-pod traffic
- **Secret Management**: 
  - JWT secrets in Kubernetes Secrets
  - Database credentials not in code
  - External secrets manager (AWS Secrets Manager recommended)

### Data Protection
- **Password Hashing**: bcrypt with salt rounds = 12
- **Audit Logging**: All data changes logged (user_id, action, timestamp, record_id)
- **Database Encryption**: At-rest (managed service default)
- **Backups**: Daily snapshots, encrypted, retained 30 days

---

## Scalability & Performance

### Horizontal Scaling
```yaml
Frontend Replicas: 3 (default) → 10 (peak traffic)
Backend Replicas: 3 (default) → 8 (peak traffic)
Database: Single primary (read replicas optional for read-heavy workloads)
```

### Load Balancing
- **Kubernetes Service** (ClusterIP): Internal DNS-based load balancing
- **Ingress Controller** (Nginx): External traffic distribution
- **Database**: Connection pooling in backend (max pool size: 20)

### Caching Strategy (Future)
- **Frontend**: Browser cache + CDN (CloudFront/Azure CDN)
- **API Responses**: Redis for frequently accessed data (governance info, roles)
- **Database**: Query optimization via indexes

### Resource Limits (Per Pod)
```yaml
Frontend:
  CPU request: 250m, limit: 500m
  Memory request: 256Mi, limit: 512Mi

Backend:
  CPU request: 500m, limit: 1000m
  Memory request: 512Mi, limit: 1024Mi

Database:
  CPU request: 1000m, limit: 2000m
  Memory request: 2048Mi, limit: 4096Mi
```

---

## High Availability & Disaster Recovery

### Availability
- **Multi-replica deployments**: Services survive pod failures
- **Kubernetes health checks**: Liveness/readiness probes auto-restart failed pods
- **Database backups**: Daily automated snapshots
- **RTO (Recovery Time Objective)**: < 5 minutes (pod restart)
- **RPO (Recovery Point Objective)**: < 1 hour (database backup frequency)

### Disaster Recovery
- **Backup Strategy**: Daily snapshots to cloud storage
- **Backup Retention**: 30 days
- **Failover**: Manual restore from backup to new database instance
- **Disaster Recovery Drill**: Quarterly restore test recommended

### Graceful Shutdown
```yaml
terminationGracePeriodSeconds: 30
preStop hook: Allow active requests to complete
```

---

## Monitoring & Observability

### Metrics (Prometheus)
- **Request rate**: Requests per second (by endpoint, method, status)
- **Latency**: P50, P95, P99 response times
- **Error rate**: 4xx, 5xx errors as percentage of total requests
- **Resource usage**: CPU, memory, disk per pod
- **Database**: Connection pool utilization, query duration

### Dashboards (Grafana)
1. **System Dashboard**: Infrastructure health (CPU, memory, disk, network)
2. **Application Dashboard**: Request metrics, error rates, user counts
3. **Database Dashboard**: Connections, query performance, cache hit ratio

### Logging (Loki + Promtail)
- **Application Logs**: Info, warning, error levels
- **Access Logs**: Request/response logs for security auditing
- **Retention**: 30 days
- **Searching**: By service, pod, timestamp, error type

### Alerting
- **High Error Rate**: Alert if 5xx errors > 5% for 5 minutes
- **CPU High**: Alert if CPU usage > 80% for 10 minutes
- **Database Down**: Alert on health check failure
- **Channels**: Slack, email, PagerDuty (configurable)

---

## Deployment Architecture

### Development
- **Environment**: Local docker-compose
- **Services**: Frontend, backend, PostgreSQL, Nginx
- **Volume Mounts**: Live code reloading
- **Access**: http://localhost:3000

### Staging
- **Environment**: Kubernetes cluster (separate namespace)
- **Deployment Method**: Helm charts from GitHub Actions
- **Database**: RDS PostgreSQL (shared staging instance)
- **Replicas**: 1-2 per service (low traffic)
- **Access**: https://staging.smartgov.gov

### Production
- **Environment**: Kubernetes cluster (separate namespace)
- **Deployment Method**: Helm charts from GitHub Actions (manual approval)
- **Database**: RDS PostgreSQL (dedicated, Multi-AZ for HA)
- **Replicas**: 3+ per service (auto-scaling enabled)
- **Access**: https://smartgov.gov
- **Monitoring**: Full observability stack
- **Backup**: Daily snapshots, cross-region replication

---

## Technology Decisions & Rationale

| Component | Choice | Rationale |
|-----------|--------|-----------|
| **Frontend Framework** | React | Ecosystem maturity, component reusability, large community |
| **Backend Framework** | Express.js | Node.js simplicity, middleware ecosystem, rapid development |
| **Database** | PostgreSQL | ACID compliance, JSON support, mature for enterprise use |
| **Orchestration** | Kubernetes | Industry standard, cloud-agnostic, auto-scaling capability |
| **IaC** | Terraform | Provider agnostic, widely adopted, version-controlled infra |
| **Container Registry** | GitHub Container Registry | Integrated with GitHub, simpler CI/CD |
| **Configuration** | Helm | Templating, versioning, rollback capability |
| **Monitoring** | Prometheus + Grafana | Open source, cloud-native, standard in K8s ecosystems |
| **Logging** | Loki | Lightweight, label-based indexing, integrates with Prometheus |

---

## Future Enhancements

- [ ] Message Queue (Kafka/RabbitMQ) for async event processing
- [ ] Cache Layer (Redis) for high-traffic endpoints
- [ ] API Gateway (Kong/AWS API Gateway) for additional control
- [ ] Service Mesh (Istio) for advanced traffic management
- [ ] Multi-region deployment for disaster recovery
- [ ] GraphQL API alongside REST (optional)
- [ ] Mobile app (React Native or Flutter)
- [ ] Real-time notifications (WebSocket or Server-Sent Events)
- [ ] ML-based case routing (future phase)

---

## Deployment Instructions

For step-by-step deployment guides:
- **Local Development**: See [README.md](../../README.md#local-development)
- **Kubernetes Deployment**: See [deployment.md](deployment.md)
- **Infrastructure Setup**: See [terraform/README.md](../../terraform/README.md)
- **CI/CD Configuration**: See [.github/workflows](.github/workflows/)

---

**Architecture Version**: 1.0 | **Last Updated**: June 2026
