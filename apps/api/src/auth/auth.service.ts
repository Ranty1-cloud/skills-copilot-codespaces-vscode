import type { DomainEvent, EventBus, RateLimiter, RequestContext } from '../common/platform-context';

export interface LoginAttempt {
  email?: string;
  phone?: string;
  oauthProvider?: 'google' | 'apple';
  magicLinkToken?: string;
  otpCode?: string;
  passwordHash?: string;
  deviceFingerprint: string;
  biometricAssertion?: string;
  ipAddress: string;
  latitude?: number;
  longitude?: number;
}

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  sessionId: string;
  requiresStepUp: boolean;
  trustedDevice: boolean;
  riskReasons: string[];
}

export class AuthService {
  constructor(private readonly events: EventBus, private readonly limiter: RateLimiter) {}

  async authenticate(ctx: RequestContext, attempt: LoginAttempt): Promise<AuthSession> {
    const allowed = await this.limiter.consume(`auth:${attempt.ipAddress}:${attempt.deviceFingerprint}`, 1, 8, 300);
    if (!allowed) {
      await this.events.publish(this.securityEvent('auth.rate_limited', attempt.deviceFingerprint, ['brute_force_protection']));
      throw new Error('Too many login attempts. Please use account recovery or try later.');
    }

    const riskReasons = this.evaluateLoginRisk(attempt);
    const requiresStepUp = riskReasons.length > 0 || !attempt.biometricAssertion;
    await this.events.publish(this.securityEvent('auth.login_attempted', attempt.deviceFingerprint, riskReasons));

    return {
      accessToken: `jwt.access.${ctx.requestId}`,
      refreshToken: `jwt.refresh.${ctx.requestId}`,
      sessionId: `sess_${ctx.requestId}`,
      requiresStepUp,
      trustedDevice: !requiresStepUp,
      riskReasons
    };
  }

  private evaluateLoginRisk(attempt: LoginAttempt): string[] {
    const reasons: string[] = [];
    if (!attempt.email && !attempt.phone && !attempt.oauthProvider && !attempt.magicLinkToken) reasons.push('missing_primary_factor');
    if (attempt.latitude === undefined || attempt.longitude === undefined) reasons.push('location_unavailable');
    if (attempt.deviceFingerprint.length < 24) reasons.push('weak_device_fingerprint');
    return reasons;
  }

  private securityEvent(type: string, aggregateId: string, reasons: string[]): DomainEvent {
    return {
      id: crypto.randomUUID(),
      type,
      aggregateId,
      payload: { reasons },
      occurredAt: new Date().toISOString(),
      privacyTier: 'restricted'
    };
  }
}
