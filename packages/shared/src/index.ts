export type UserRole = 'STANDARD' | 'VERIFIED' | 'MODERATOR' | 'ADMIN';
export type SubscriptionTier = 'FREE' | 'PLUS' | 'GOLD' | 'PLATINUM';
export type Identity = 'lesbian' | 'queer_woman' | 'nonbinary_femme' | 'sapphic' | 'questioning' | 'custom';
export type PronounSet = 'she_her' | 'they_them' | 'she_they' | 'ze_zir' | 'custom';
export type SafetyAction = 'allow' | 'friction' | 'review' | 'shadow_restrict' | 'suspend' | 'ban';

export interface LocationEnvelope {
  geohash: string;
  latitudeFuzzMeters: number;
  longitudeFuzzMeters: number;
  radiusMeters: number;
  spoofingRisk: number;
  expiresAt: string;
}

export interface ProfileSignal {
  userId: string;
  pronouns: PronounSet[];
  identities: Identity[];
  intentions: string[];
  values: string[];
  interests: string[];
  communicationStyle: string[];
  lifestyleTags: string[];
  musicTaste: string[];
  dealBreakers: string[];
  languages: string[];
  safetyScore: number;
  verificationLevel: 'none' | 'selfie' | 'id' | 'trusted';
}

export interface CompatibilityScore {
  sourceUserId: string;
  targetUserId: string;
  total: number;
  proximity: number;
  intentAlignment: number;
  sharedInterests: number;
  personalityFit: number;
  communicationChemistry: number;
  safetyTrust: number;
  explanation: string[];
  generatedIcebreakers: string[];
}

export interface ModerationFinding {
  subjectId: string;
  subjectType: 'profile' | 'message' | 'media' | 'stream' | 'community_post' | 'device';
  riskScore: number;
  labels: string[];
  recommendedAction: SafetyAction;
  evidenceRefs: string[];
}

export interface EntitlementSet {
  tier: SubscriptionTier;
  unlimitedLikes: boolean;
  readReceipts: boolean;
  incognitoMode: boolean;
  advancedFilters: boolean;
  priorityVisibility: boolean;
  travelMode: boolean;
  premiumAiMatching: boolean;
  ghostMode: boolean;
  monthlyBoosts: number;
  analyticsInsights: boolean;
}

export const ENTITLEMENTS: Record<SubscriptionTier, EntitlementSet> = {
  FREE: { tier: 'FREE', unlimitedLikes: false, readReceipts: false, incognitoMode: false, advancedFilters: false, priorityVisibility: false, travelMode: false, premiumAiMatching: false, ghostMode: false, monthlyBoosts: 0, analyticsInsights: false },
  PLUS: { tier: 'PLUS', unlimitedLikes: true, readReceipts: true, incognitoMode: false, advancedFilters: true, priorityVisibility: false, travelMode: false, premiumAiMatching: false, ghostMode: false, monthlyBoosts: 1, analyticsInsights: false },
  GOLD: { tier: 'GOLD', unlimitedLikes: true, readReceipts: true, incognitoMode: true, advancedFilters: true, priorityVisibility: true, travelMode: true, premiumAiMatching: true, ghostMode: false, monthlyBoosts: 3, analyticsInsights: true },
  PLATINUM: { tier: 'PLATINUM', unlimitedLikes: true, readReceipts: true, incognitoMode: true, advancedFilters: true, priorityVisibility: true, travelMode: true, premiumAiMatching: true, ghostMode: true, monthlyBoosts: 10, analyticsInsights: true }
};
