import type { AuditEntry } from '../common/platform-context';
import type { SafetyAction } from '../../../../packages/shared/src/index';

export interface ReportCase {
  id: string;
  reporterId: string;
  subjectId: string;
  subjectType: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  aiLabels: string[];
  status: 'queued' | 'assigned' | 'escalated' | 'resolved' | 'appealed';
  createdAt: string;
}

export class ModerationWorkflow {
  nextAction(report: ReportCase): SafetyAction {
    if (report.severity === 'critical') return 'suspend';
    if (report.aiLabels.some(label => ['predatory_behavior', 'underage_risk', 'credible_threat'].includes(label))) return 'shadow_restrict';
    if (report.severity === 'high') return 'review';
    return 'friction';
  }

  auditDecision(moderatorId: string, report: ReportCase, action: SafetyAction, reason: string): AuditEntry {
    return {
      actorId: moderatorId,
      action: `moderation.${action}`,
      targetId: report.subjectId,
      reason,
      evidence: [report.id, ...report.aiLabels],
      createdAt: new Date().toISOString()
    };
  }
}
