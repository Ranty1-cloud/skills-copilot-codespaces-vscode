# Security Architecture

## Security Baseline

- TLS 1.3 everywhere, HSTS, secure cookies, strict transport, certificate automation.
- JWT access tokens with short TTL, refresh-token rotation, token binding to device fingerprints.
- OAuth with PKCE for Google and Apple, phone OTP throttling, magic-link single use, and biometric unlock on supported devices.
- Two-factor authentication, backup codes, suspicious-login alerts, impossible-travel detection, recovery flow, and device revocation.
- Cloudflare DDoS protection, bot scoring, WAF rules, API gateway rate limits, and brute force protection.

## End-to-End Encrypted Messaging Design

Private messages use an X3DH + Double Ratchet-style envelope. The server stores ciphertext, routing metadata, delivery status, and optional hashed safety previews when users enable proactive safety scanning. Attachments use per-object data keys, signed URLs, malware scanning, and expiration policies.

## Location Privacy

- Client obtains consent and sends coarse/fuzzed coordinates.
- Server converts coordinates into geohash buckets with randomized radius offsets.
- Exact locations are never exposed to other users.
- Location spoofing detection compares sensor integrity, IP intelligence, device signals, travel velocity, and emulator risk.

## Account Takeover Prevention

- Device reputation and session monitoring.
- New device verification and email/push alerts.
- Step-up challenges for privacy exports, account deletion, billing, changing email/phone, and viewing trusted contact details.
- Impossible travel detection and high-risk session quarantine.

## Anti-Harassment Controls

- Consent-first messaging and friction prompts.
- Toxicity, threat, scam, spam, and NSFW scoring.
- Screenshot reporting and optional screenshot alerts where platform APIs allow.
- Panic safety button, emergency trusted contacts, and meet-up safety timer.
- Shadow restrictions for suspicious high-risk accounts while preserving evidence.
