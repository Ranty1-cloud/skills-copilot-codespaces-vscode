import { ENTITLEMENTS, type EntitlementSet, type SubscriptionTier } from '../../../../packages/shared/src/index';

export class EntitlementsService {
  forTier(tier: SubscriptionTier): EntitlementSet {
    return ENTITLEMENTS[tier];
  }

  canUseFeature(tier: SubscriptionTier, feature: keyof EntitlementSet): boolean {
    const value = ENTITLEMENTS[tier][feature];
    return typeof value === 'boolean' ? value : Boolean(value);
  }
}
