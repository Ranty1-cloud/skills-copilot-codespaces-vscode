# AI System Design

## AI Matchmaking

The recommendation stack combines deterministic eligibility filters with model-driven ranking. Inputs include location buckets, relationship intentions, shared interests, values, communication style, lifestyle, activity patterns, interaction quality, verification level, and safety trust. Outputs include a compatibility score, explanation, and icebreaker suggestions.

## AI Safety

Safety models score profiles, media, messages, live streams, devices, and behavior sequences. Labels include harassment, hate speech, nudity, scam, catfish risk, underage risk, location spoofing, spam, bot behavior, coercion, and credible threat. High-severity labels produce immediate friction, quarantine, or escalation.

## AI Assistant

The assistant provides profile improvement suggestions, inclusive prompt coaching, icebreakers, date planning, communication guidance, and safety reminders. It never pressures users to disclose sensitive traits or continue unwanted conversations.

## AI Moderation Operations

- Human-in-the-loop review for high-impact enforcement.
- Model drift dashboards by region, language, and identity group.
- Appeals feedback loop and false-positive analysis.
- Prompt injection, jailbreak, and adversarial media tests.
- Audit logging for every automated recommendation and enforcement action.

## Responsible AI Rules

- Do not infer or expose sensitive identity attributes without explicit user-provided profile signals.
- Use explanations that are helpful but do not reveal private behavioral surveillance.
- Penalize harassment and spam, not low activity or introversion.
- Include fairness evaluations for lesbian, bisexual, queer women, trans, nonbinary femme, and sapphic users.
