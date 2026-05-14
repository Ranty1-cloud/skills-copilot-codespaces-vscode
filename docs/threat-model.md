# Threat Model

## Assets

User identity, sexual orientation and gender-related profile data, location, messages, media, verification artifacts, payment details, trusted contacts, reports, moderation evidence, and analytics.

## Primary Threats

| Threat | Controls |
| --- | --- |
| Harassment and stalking | location fuzzing, block/report, panic SOS, trusted contacts, friction prompts, moderation escalation |
| Catfishing and fake profiles | selfie verification, ID verification, face match, device reputation, behavior models |
| Underage access | age gate, ID verification, underage risk model, moderator escalation |
| Account takeover | 2FA, device management, impossible travel, session monitoring, recovery controls |
| Location spoofing | sensor integrity, IP intelligence, travel velocity, emulator detection |
| Spam and scams | rate limits, AI scam detection, trust scoring, message velocity controls |
| Insider misuse | RBAC, least privilege, audit logs, break-glass process, privacy redaction |
| Data breach | encryption at rest, KMS, network segmentation, secrets manager, DLP, backups |

## Safety-Critical Abuse Cases

- Predator creates multiple accounts to evade bans.
- Bad actor attempts to locate a user through distance changes.
- Scammer sends high-volume romance fraud messages.
- Harasser uses coded language to evade text filters.
- Moderator accesses sensitive evidence without case need.

Each case is mitigated with layered prevention, detection, response, auditability, and appeal/recovery paths.
