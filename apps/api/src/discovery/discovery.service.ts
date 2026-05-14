import type { LocationEnvelope, ProfileSignal } from '../../../../packages/shared/src/index';

export interface DiscoveryCandidate extends ProfileSignal {
  location: LocationEnvelope;
  activeAt: string;
  verificationBoost: number;
  premiumBoost: number;
  communityOverlap: number;
  reportPenalty: number;
}

export interface DiscoveryRequest {
  viewerId: string;
  radiusMeters: number;
  mode: 'nearby' | 'explore' | 'travel' | 'ai';
  includeVerifiedOnly?: boolean;
  blockedUserIds: string[];
  now: string;
}

export interface DiscoveryResult {
  userId: string;
  distanceBucket: 'near' | 'local' | 'regional' | 'travel';
  rank: number;
  reasons: string[];
  privacyNotice: string;
}

export class DiscoveryService {
  rank(request: DiscoveryRequest, candidates: DiscoveryCandidate[]): DiscoveryResult[] {
    return candidates
      .filter(candidate => candidate.userId !== request.viewerId)
      .filter(candidate => !request.blockedUserIds.includes(candidate.userId))
      .filter(candidate => !request.includeVerifiedOnly || candidate.verificationLevel !== 'none')
      .filter(candidate => request.mode === 'travel' || candidate.location.radiusMeters <= request.radiusMeters)
      .map(candidate => this.toResult(request, candidate))
      .filter(result => result.rank > 0.35)
      .sort((a, b) => b.rank - a.rank);
  }

  private toResult(request: DiscoveryRequest, candidate: DiscoveryCandidate): DiscoveryResult {
    const recency = Math.max(0, 1 - hoursBetween(request.now, candidate.activeAt) / 72);
    const proximity = request.mode === 'travel' ? 0.6 : Math.max(0, 1 - candidate.location.radiusMeters / Math.max(request.radiusMeters, 1));
    const trust = Math.max(0, candidate.safetyScore - candidate.reportPenalty + candidate.verificationBoost);
    const rank = clamp(proximity * 0.28 + recency * 0.18 + trust * 0.28 + candidate.communityOverlap * 0.16 + candidate.premiumBoost * 0.10);
    return {
      userId: candidate.userId,
      distanceBucket: bucket(candidate.location.radiusMeters, request.mode),
      rank,
      reasons: [
        `${bucket(candidate.location.radiusMeters, request.mode)} discovery`,
        candidate.communityOverlap > 0.5 ? 'Strong community overlap' : 'Fresh local signal',
        candidate.verificationLevel === 'none' ? 'Standard trust profile' : 'Verified trust profile'
      ],
      privacyNotice: 'Exact coordinates are hidden; only fuzzed distance buckets are used for discovery.'
    };
  }
}

function bucket(radiusMeters: number, mode: DiscoveryRequest['mode']): DiscoveryResult['distanceBucket'] {
  if (mode === 'travel') return 'travel';
  if (radiusMeters <= 2_000) return 'near';
  if (radiusMeters <= 25_000) return 'local';
  return 'regional';
}

function hoursBetween(now: string, past: string): number {
  return Math.max(0, (new Date(now).getTime() - new Date(past).getTime()) / 3_600_000);
}

function clamp(value: number): number {
  return Math.max(0, Math.min(1, value));
}
