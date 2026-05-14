import type { ModerationFinding, SafetyAction } from '../../../../packages/shared/src/index';

export interface RiskSignal {
  name: string;
  score: number;
  weight: number;
  evidenceRef: string;
}

export interface RiskDecision {
  score: number;
  action: SafetyAction;
  labels: string[];
  evidenceRefs: string[];
  userFacingCopy?: string;
}

export class RiskEngineService {
  decide(subjectId: string, subjectType: ModerationFinding['subjectType'], signals: RiskSignal[]): ModerationFinding & RiskDecision {
    const weightedScore = clamp(signals.reduce((sum, signal) => sum + signal.score * signal.weight, 0) / Math.max(signals.reduce((sum, signal) => sum + signal.weight, 0), 1));
    const labels = signals.filter(signal => signal.score >= 0.72).map(signal => signal.name);
    const action = actionFor(weightedScore, labels);
    const evidenceRefs = signals.filter(signal => signal.score >= 0.55).map(signal => signal.evidenceRef);
    return {
      subjectId,
      subjectType,
      riskScore: weightedScore,
      score: weightedScore,
      labels,
      recommendedAction: action,
      action,
      evidenceRefs,
      userFacingCopy: copyFor(action)
    };
  }
}

function actionFor(score: number, labels: string[]): SafetyAction {
  if (labels.includes('credible_threat') || labels.includes('underage_risk')) return 'suspend';
  if (score >= 0.92) return 'ban';
  if (score >= 0.78) return 'shadow_restrict';
  if (score >= 0.58) return 'review';
  if (score >= 0.38) return 'friction';
  return 'allow';
}

function copyFor(action: SafetyAction): string | undefined {
  if (action === 'friction') return 'Please pause and make sure this interaction feels respectful and consensual.';
  if (action === 'review') return 'This content may be reviewed to keep the community safe.';
  if (action === 'shadow_restrict' || action === 'suspend' || action === 'ban') return 'Account access is limited while our safety team reviews risk signals.';
  return undefined;
}

function clamp(value: number): number {
  return Math.max(0, Math.min(1, value));
}
