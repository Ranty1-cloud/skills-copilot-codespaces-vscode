# Cloud Infrastructure and Deployment Strategy

## Cloud Foundation

- AWS or GCP regional deployment with managed Kubernetes, managed PostgreSQL, Redis, OpenSearch, object storage, KMS, secrets manager, CDN, WAF, and DDoS protection.
- Terraform owns VPC/VNet, subnets, IAM, database, cache, object storage, CDN, KMS keys, DNS, and Kubernetes clusters.
- Kubernetes runs stateless services, WebSocket gateways, workers, AI scoring consumers, cron jobs, and admin workloads.

## CI/CD

1. Static analysis, type checks, dependency audit, unit tests.
2. Build Docker images with SBOM and provenance.
3. Run integration, contract, migration, and security tests.
4. Deploy to staging with ephemeral preview environments.
5. Canary production rollout behind feature flags.
6. Automated rollback on SLO, error budget, latency, or safety metric regression.

## Observability

- Distributed tracing, metrics, structured logs, audit logs, security event streams, and model monitoring.
- SLOs: 99.99% critical API uptime, p95 GraphQL under 250ms for cached reads, p95 WebSocket fanout under 150ms regionally.
- Disaster recovery: point-in-time database restore, object versioning, cross-region backups, runbooks, and quarterly game days.
