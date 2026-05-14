# API Documentation

## API Surfaces

- **GraphQL:** primary product API for mobile, web, admin, moderation, and analytics clients.
- **REST:** authentication callbacks, webhooks, media upload signing, compliance exports, health checks, and public developer APIs.
- **WebSocket:** real-time presence, nearby discovery, chat, live stream signaling, notification fanout, and safety alerts.

## Authentication

All private APIs require a short-lived JWT, refresh token rotation, device fingerprint, risk header, and optional step-up challenge. Sensitive operations require 2FA, trusted device status, and audit logging.

## Representative GraphQL Schema

```graphql
type Profile {
  userId: ID!
  displayName: String!
  pronouns: [String!]!
  identities: [String!]!
  bio: String
  interests: [String!]!
  intentions: [String!]!
  safetyScore: Float!
  compatibility: CompatibilityScore
}

type CompatibilityScore {
  total: Float!
  proximity: Float!
  intentAlignment: Float!
  sharedInterests: Float!
  personalityFit: Float!
  communicationChemistry: Float!
  safetyTrust: Float!
  explanation: [String!]!
  generatedIcebreakers: [String!]!
}

type Query {
  me: Profile!
  discoverNearby(radiusMeters: Int!, filters: DiscoveryFiltersInput): [Profile!]!
  curatedMatches(limit: Int = 10): [Profile!]!
  moderationQueue(status: String!, limit: Int = 50): [ReportCase!]!
  analyticsSnapshot(range: DateRangeInput!): AnalyticsSnapshot!
}

type Mutation {
  startOnboarding(input: OnboardingInput!): Profile!
  sendLike(targetUserId: ID!, source: String!): MatchResult!
  sendEncryptedMessage(input: EncryptedMessageInput!): MessageReceipt!
  reportSubject(input: ReportInput!): ReportCase!
  applyModerationDecision(input: ModerationDecisionInput!): ModerationDecision!
  purchaseEntitlement(input: PurchaseInput!): EntitlementSet!
}

type Subscription {
  presenceUpdated: PresenceEvent!
  messageReceived(conversationId: ID!): MessageEvent!
  matchCreated: MatchEvent!
  safetyAlert: SafetyAlert!
}
```

## REST Endpoints

| Method | Path | Purpose | Security |
| --- | --- | --- | --- |
| POST | `/auth/email/login` | Email/password session start | rate limit, device fingerprint, brute force detection |
| POST | `/auth/oauth/:provider/callback` | Google/Apple OAuth callback | PKCE, nonce, state validation |
| POST | `/auth/phone/verify` | Phone OTP verification | OTP throttling, SIM swap risk checks |
| POST | `/media/uploads/sign` | Signed upload URL | JWT, content type allowlist, malware scan job |
| POST | `/billing/webhooks/:provider` | App store and payment webhooks | signature verification, idempotency key |
| GET | `/privacy/export` | GDPR/CCPA user data export | step-up auth, async encrypted bundle |
| DELETE | `/privacy/account` | Account deletion | retention policy and legal hold checks |
| GET | `/healthz` | Service health | internal load balancer |

## WebSocket Events

- `presence.update`
- `nearby.delta`
- `match.created`
- `message.sent`
- `message.typing`
- `message.read`
- `safety.friction`
- `safety.sos`
- `stream.signal`
- `notification.priority`

## Rate Limits

- Auth: 8 attempts per 5 minutes per IP/device pair.
- Likes: tier-based token buckets with anomaly scoring.
- Messages: adaptive limits based on trust, match age, and recipient feedback.
- Media uploads: MIME, size, velocity, perceptual-hash, and malware gates.
