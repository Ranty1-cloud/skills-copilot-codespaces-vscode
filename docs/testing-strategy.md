# Testing Strategy

## Automated Testing

- Unit tests for scoring, entitlements, privacy transforms, safety decisions, auth risk checks, and billing idempotency.
- Integration tests for GraphQL, REST, WebSocket, PostgreSQL, Redis, object storage, and event consumers.
- Contract tests between mobile, web, gateway, and microservices.
- End-to-end tests for onboarding, matching, chat, reporting, moderation, purchase, export, and deletion flows.
- Load tests for discovery, messaging fanout, live streams, uploads, and notification bursts.

## Security Testing

- SAST, dependency scanning, container scanning, secret scanning, IaC scanning, and DAST.
- Abuse simulations for spam, harassment, scam, bot swarms, GPS spoofing, account takeover, and mass reporting.
- E2EE protocol review, cryptographic key handling tests, and recovery-flow threat testing.

## AI Testing

- Offline precision/recall by label and protected community cohort.
- Red-team prompts, adversarial images, multilingual harassment, coded language, and scam scripts.
- Drift monitoring, human appeal outcomes, and fairness regression tests.
