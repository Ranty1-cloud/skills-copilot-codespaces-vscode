import { mobileTokens } from '../theme/tokens';

export function PremiumCard({ title, subtitle }: { title: string; subtitle: string }) {
  return { type: 'PremiumCard', title, subtitle, style: { backgroundColor: mobileTokens.colors.surface, borderRadius: mobileTokens.radius.card } };
}
