import type { ModerationFinding, ProfileSignal } from '../../../../packages/shared/src/index';

export interface RequestContext {
  requestId: string;
  actorId?: string;
  roles: string[];
  deviceId?: string;
  ipAddress?: string;
  region?: string;
  riskBudget: number;
}

export interface DomainEvent<TPayload = unknown> {
  id: string;
  type: string;
  aggregateId: string;
  payload: TPayload;
  occurredAt: string;
  privacyTier: 'public' | 'internal' | 'sensitive' | 'restricted';
}

export interface AuditEntry {
  actorId: string;
  action: string;
  targetId: string;
  reason: string;
  evidence: string[];
  createdAt: string;
}

export interface AiSafetyClient {
  scoreProfile(profile: ProfileSignal): Promise<ModerationFinding>;
  scoreMessage(message: string, senderId: string, recipientId: string): Promise<ModerationFinding>;
  scoreMedia(mediaId: string, perceptualHash: string): Promise<ModerationFinding>;
}

export interface EventBus {
  publish(event: DomainEvent): Promise<void>;
  publishMany(events: DomainEvent[]): Promise<void>;
}

export interface RateLimiter {
  consume(key: string, cost: number, limit: number, windowSeconds: number): Promise<boolean>;
}
