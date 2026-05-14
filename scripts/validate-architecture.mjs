import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const requiredFiles = [
  'README.md',
  'docs/architecture.md',
  'docs/database-schema.sql',
  'docs/api.md',
  'docs/security-architecture.md',
  'docs/ai-system-design.md',
  'docs/ux-flows-wireframes.md',
  'docs/deployment-strategy.md',
  'docs/testing-strategy.md',
  'docs/threat-model.md',
  'docs/privacy-architecture.md',
  'docs/monetization-framework.md',
  'docs/production-readiness.md',
  'apps/api/src/index.ts',
  'apps/web/app/page.tsx',
  'apps/web/app/globals.css',
  'apps/web/app/layout.tsx',
  'apps/web/app/components/PremiumShell.tsx',
  'apps/web/app/moderation/page.tsx',
  'apps/mobile/src/index.ts',
  'packages/shared/src/index.ts',
  'infra/docker/docker-compose.yml',
  'infra/kubernetes/platform.yaml',
  'infra/terraform/main.tf',
  'infra/ci/github-actions.yml'
];

const requiredTerms = [
  ['docs/architecture.md', ['WebSocket', 'PostgreSQL', 'Redis', 'OpenSearch', 'Kubernetes']],
  ['docs/security-architecture.md', ['TLS 1.3', 'End-to-End Encrypted', 'Location Privacy', 'Anti-Harassment']],
  ['docs/database-schema.sql', ['CREATE TABLE users', 'CREATE TABLE profiles', 'CREATE TABLE reports', 'CREATE INDEX idx_locations_geohash']],
  ['docs/api.md', ['GraphQL', 'REST', 'WebSocket', 'Rate Limits']],
  ['packages/shared/src/index.ts', ['CompatibilityScore', 'ModerationFinding', 'EntitlementSet']],
  ['apps/api/src/matching/matching.service.ts', ['MatchingService', 'safetyTrust', 'generatedIcebreakers']],
  ['apps/web/app/design-system.ts', ['white', 'neonPink', 'glass', 'supportsReducedMotion']],
  ['apps/web/app/globals.css', ['--pink-100', '--white', 'pink-white', 'prefers-reduced-motion']],
  ['docs/production-readiness.md', ['Release Gates', 'SLO Targets', 'Pink-White Premium Design Standard']],
  ['apps/api/src/discovery/discovery.service.ts', ['DiscoveryService', 'distanceBucket', 'privacyNotice']],
  ['apps/api/src/safety/risk-engine.service.ts', ['RiskEngineService', 'credible_threat', 'underage_risk']],
  ['apps/mobile/src/screens/SafetyCenterScreen.tsx', ['Trusted contacts', 'Meet-up timer', 'Emergency SOS']]
];

const missing = requiredFiles.filter(file => !existsSync(join(process.cwd(), file)));
if (missing.length) {
  console.error(`Missing required files:\n${missing.join('\n')}`);
  process.exit(1);
}

const termFailures = [];
for (const [file, terms] of requiredTerms) {
  const content = readFileSync(join(process.cwd(), file), 'utf8');
  for (const term of terms) {
    if (!content.includes(term)) termFailures.push(`${file} missing ${term}`);
  }
}

if (termFailures.length) {
  console.error(`Architecture validation failed:\n${termFailures.join('\n')}`);
  process.exit(1);
}

console.log(`Validated ${requiredFiles.length} deliverable files and ${requiredTerms.length} content contracts.`);
