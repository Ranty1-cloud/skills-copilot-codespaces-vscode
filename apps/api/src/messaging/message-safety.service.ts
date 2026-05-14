import type { ModerationFinding } from '../../../../packages/shared/src/index';
import type { AiSafetyClient, EventBus } from '../common/platform-context';

export interface OutboundMessage {
  conversationId: string;
  senderId: string;
  recipientId: string;
  encryptedCiphertext: string;
  clientSafetyPreview?: string;
  expiresAt?: string;
  mediaIds: string[];
}

export class MessageSafetyService {
  constructor(private readonly ai: AiSafetyClient, private readonly events: EventBus) {}

  async inspectAndRoute(message: OutboundMessage): Promise<{ deliver: boolean; finding?: ModerationFinding; frictionCopy?: string }> {
    if (!message.clientSafetyPreview) {
      return { deliver: true };
    }

    const finding = await this.ai.scoreMessage(message.clientSafetyPreview, message.senderId, message.recipientId);
    await this.events.publish({
      id: crypto.randomUUID(),
      type: 'message.safety_scored',
      aggregateId: message.conversationId,
      payload: { finding, senderId: message.senderId, recipientId: message.recipientId },
      occurredAt: new Date().toISOString(),
      privacyTier: 'restricted'
    });

    if (finding.recommendedAction === 'ban' || finding.recommendedAction === 'suspend') return { deliver: false, finding };
    if (finding.recommendedAction === 'review' || finding.recommendedAction === 'friction') {
      return { deliver: true, finding, frictionCopy: 'Pause before sending: this may not feel respectful or safe to the recipient.' };
    }
    return { deliver: true, finding };
  }
}
