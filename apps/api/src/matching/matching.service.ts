import type { CompatibilityScore, LocationEnvelope, ProfileSignal } from '../../../../packages/shared/src/index';

export interface CandidateProfile extends ProfileSignal {
  lastActiveAt: string;
  location: LocationEnvelope;
  reputation: number;
  recentInteractionQuality: number;
}

export interface MatchingPreferences {
  radiusMeters: number;
  identities: string[];
  intentions: string[];
  ageRange: [number, number];
  dealBreakers: string[];
  includeTravelMode: boolean;
}

export class MatchingService {
  rank(source: CandidateProfile, candidates: CandidateProfile[], preferences: MatchingPreferences): CompatibilityScore[] {
    return candidates
      .filter(candidate => candidate.userId !== source.userId)
      .filter(candidate => candidate.location.radiusMeters <= preferences.radiusMeters || preferences.includeTravelMode)
      .map(candidate => this.score(source, candidate, preferences))
      .filter(score => score.safetyTrust >= 0.65)
      .sort((a, b) => b.total - a.total);
  }

  score(source: CandidateProfile, target: CandidateProfile, preferences: MatchingPreferences): CompatibilityScore {
    const sharedInterests = intersectionRatio(source.interests, target.interests);
    const intentAlignment = intersectionRatio(source.intentions, target.intentions.concat(preferences.intentions));
    const personalityFit = intersectionRatio(source.values.concat(source.communicationStyle), target.values.concat(target.communicationStyle));
    const proximity = Math.max(0, 1 - target.location.radiusMeters / Math.max(preferences.radiusMeters, 1));
    const communicationChemistry = clamp((source.recentInteractionQuality + target.recentInteractionQuality + personalityFit) / 3);
    const safetyTrust = clamp((source.safetyScore + target.safetyScore + target.reputation) / 3);
    const total = weighted({ proximity, intentAlignment, sharedInterests, personalityFit, communicationChemistry, safetyTrust });

    return {
      sourceUserId: source.userId,
      targetUserId: target.userId,
      total,
      proximity,
      intentAlignment,
      sharedInterests,
      personalityFit,
      communicationChemistry,
      safetyTrust,
      explanation: [
        `Shared interests ${(sharedInterests * 100).toFixed(0)}%`,
        `Intent alignment ${(intentAlignment * 100).toFixed(0)}%`,
        `Communication chemistry ${(communicationChemistry * 100).toFixed(0)}%`
      ],
      generatedIcebreakers: [
        `Ask about ${target.interests[0] ?? 'a favorite local place'}`,
        `Compare playlists around ${target.musicTaste[0] ?? 'weekend energy'}`
      ]
    };
  }
}

function intersectionRatio(a: string[], b: string[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  const bSet = new Set(b.map(value => value.toLowerCase()));
  return clamp(a.filter(value => bSet.has(value.toLowerCase())).length / Math.max(a.length, b.length));
}

function weighted(parts: Record<string, number>): number {
  return clamp(parts.proximity * 0.15 + parts.intentAlignment * 0.2 + parts.sharedInterests * 0.15 + parts.personalityFit * 0.18 + parts.communicationChemistry * 0.17 + parts.safetyTrust * 0.15);
}

function clamp(value: number): number {
  return Math.max(0, Math.min(1, value));
}
