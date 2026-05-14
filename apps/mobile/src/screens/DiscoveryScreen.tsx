import { mobileTokens } from '../theme/tokens';

export const discoveryModes = ['Nearby', 'Explore', 'Travel', 'AI Chemistry'] as const;

export function DiscoveryScreen() {
  return {
    screen: 'DiscoveryScreen',
    accessibilityLabel: 'Real-time nearby discovery',
    theme: mobileTokens,
    cards: discoveryModes.map(mode => ({ mode, gesture: 'swipe-or-open-profile', privacy: 'fuzzed-location' })),
    realtime: ['presence', 'distance_bucket', 'typing_intent', 'safety_risk_updates']
  };
}
