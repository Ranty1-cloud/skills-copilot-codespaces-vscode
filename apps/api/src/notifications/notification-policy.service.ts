export interface NotificationContext {
  userId: string;
  quietMode: boolean;
  localHour: number;
  safetyCritical: boolean;
  channelConsent: Record<'push' | 'email' | 'sms', boolean>;
  predictedEngagement: number;
}

export interface NotificationDecision {
  sendAt: 'now' | 'next_best_time' | 'digest' | 'suppress';
  channels: Array<'push' | 'email' | 'sms'>;
  priority: 'low' | 'normal' | 'high' | 'critical';
  reason: string;
}

export class NotificationPolicyService {
  decide(ctx: NotificationContext): NotificationDecision {
    if (ctx.safetyCritical) {
      return { sendAt: 'now', channels: this.allowed(ctx, ['push', 'sms', 'email']), priority: 'critical', reason: 'Safety-critical alert bypasses quiet mode.' };
    }
    if (ctx.quietMode || ctx.localHour < 8 || ctx.localHour > 22) {
      return { sendAt: 'digest', channels: this.allowed(ctx, ['push', 'email']), priority: 'low', reason: 'Respecting quiet mode and sleep hours.' };
    }
    if (ctx.predictedEngagement >= 0.7) {
      return { sendAt: 'next_best_time', channels: this.allowed(ctx, ['push']), priority: 'normal', reason: 'AI timing optimization selected next-best delivery.' };
    }
    return { sendAt: 'suppress', channels: [], priority: 'low', reason: 'Low relevance notification suppressed.' };
  }

  private allowed(ctx: NotificationContext, channels: Array<'push' | 'email' | 'sms'>): Array<'push' | 'email' | 'sms'> {
    return channels.filter(channel => ctx.channelConsent[channel]);
  }
}
