# Complete System Architecture

## Platform Overview

The platform is a privacy-first, event-driven ecosystem for iOS, Android, web, admin, moderation, analytics, and AI safety operations. It separates user-facing interaction speed from safety-critical review and compliance workloads through bounded services, asynchronous events, and real-time gateways.

## Applications

| App | Purpose | Primary technologies |
| --- | --- | --- |
| Mobile | iOS/Android discovery, chat, communities, live, safety center | React Native, TypeScript, NativeWind, Reanimated, WebSockets |
| Web | PWA dating app, profile management, discovery, communities | Next.js, TypeScript, TailwindCSS, Framer Motion |
| Admin | Revenue, analytics, feature flags, security controls | Next.js, GraphQL, RBAC |
| Moderation | Report queues, media review, appeals, audit logs | Next.js, WebSockets, AI alert stream |
| AI Safety | Model monitoring, risk queues, drift dashboards | Event consumers, model registry, observability |

## Backend Services

- **API Gateway:** GraphQL, REST, WebSocket upgrades, JWT validation, rate limiting, bot and DDoS controls.
- **Identity Service:** password, OAuth, Apple, Google, phone OTP, magic links, biometrics, 2FA, backup codes, device management, impossible travel detection.
- **Profile Service:** onboarding, media, prompts, tags, verification badges, completion score, dynamic themes, story highlights.
- **Discovery Service:** nearby geospatial search, explore feed, travel mode, heat maps, local trends, daily curated matches.
- **Matching Service:** AI compatibility, behavior analysis, intent alignment, interaction quality, match decay, bot filtering.
- **Messaging Service:** real-time encrypted message envelopes, typing, reads, voice notes, disappearing media, reactions, scheduling.
- **Community Service:** groups, forums, anonymous posts, events, RSVP, achievements, community moderators.
- **Live Service:** WebRTC signaling, stream scheduling, reactions, gifting, multi-host, live moderation hooks.
- **Trust & Safety Service:** reports, AI moderation, underage risk, harassment prevention, device reputation, screenshot reports, SOS flows.
- **Billing Service:** subscriptions, coins, gifts, creator subscriptions, entitlements, app-store/webhook reconciliation.
- **Notification Service:** push, email, SMS, quiet mode, AI timing optimization.
- **Analytics Service:** retention, match success, abuse trends, revenue, churn prediction, geographic insight.

## Data Stores

- PostgreSQL for relational source-of-truth data with row-level tenancy and encryption at rest.
- Redis for sessions, rate limits, geospatial cache, typing presence, queues, and feature flags.
- OpenSearch/Elasticsearch for discovery indexes, moderation investigation search, and analytics exploration.
- S3-compatible object storage for encrypted media, thumbnails, voice notes, verification artifacts, and export bundles.
- Event bus for domain events, AI scoring jobs, analytics, notifications, and moderation workflows.

## Real-Time Architecture

1. Client connects to the WebSocket gateway with short-lived JWT and device attestation.
2. Gateway subscribes the user to presence, match, message, safety, and notification channels.
3. Location updates are fuzzed client-side and server-side before entering Redis geospatial indexes.
4. Messaging sends encrypted payloads while optional client-side safety previews are scored before delivery.
5. Safety events can inject friction, disable media, quarantine content, or escalate to human moderation.

## Scalability Targets

- Stateless services scale horizontally behind Kubernetes services and autoscalers.
- Read replicas and cache-aside patterns support high-read discovery and profile workloads.
- Hot geographies shard by geohash prefix and user activity bucket.
- WebSockets scale by regional gateway pools with Redis/NATS fanout.
- Media processing uses queue-based workers and signed URL upload paths.
- Zero-downtime deployment uses blue/green or canary rollouts with feature flags.
