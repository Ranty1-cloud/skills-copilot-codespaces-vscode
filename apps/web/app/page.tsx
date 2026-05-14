import { FeatureCard } from './components/FeatureCard';
import { MetricCard } from './components/MetricCard';
import { PremiumShell } from './components/PremiumShell';

const heroStats = [
  ['99.99%', 'availability target with canary rollouts'],
  ['<2s', 'PWA app shell load target'],
  ['24/7', 'AI triage plus human safety operations'],
  ['E2EE', 'private message envelope design']
];

const features = [
  ['AI chemistry without creepiness', 'Compatibility explanations use consented profile signals, intent alignment, communication style, and safety trust without exposing private surveillance.'],
  ['Real-time discovery, privacy protected', 'Nearby and travel modes use expiring fuzzed geohash buckets, device attestation, spoofing risk, and anti-stalking distance controls.'],
  ['Enterprise trust operations', 'Moderation queues combine AI labels, SLA routing, evidence timelines, appeals, audit logs, device reputation, and network abuse intelligence.'],
  ['Premium pink-white interface', 'The visual system uses luminous pinks, clean white contrast, glass surfaces, soft plum depth, high contrast focus rings, and reduced-motion support.'],
  ['Healthy engagement loops', 'Daily curated matches, communities, event RSVPs, shared playlists, journaling, and safety nudges encourage connection instead of endless compulsive swiping.'],
  ['Scalable revenue engine', 'Tiered subscriptions, boosts, gifts, coins, creator subscriptions, and event commerce are guarded by safety scoring and entitlement policy.']
];

export default function HomePage() {
  return (
    <PremiumShell>
      <section className="hero">
        <div>
          <span className="eyebrow">Next-generation LGBTQ+ relationship network</span>
          <h1 className="hero-title">
            <span className="text-gradient">Safer sapphic chemistry</span> in a premium pink-white universe.
          </h1>
          <p className="hero-copy">
            A production-ready architecture for a real-time dating, community, live, events, and safety ecosystem designed for lesbian, queer women, nonbinary femme, and sapphic communities.
          </p>
          <div className="actions">
            <a className="button button-primary" href="/onboarding">Start emotionally intelligent onboarding</a>
            <a className="button button-secondary" href="/moderation">Open trust & safety console</a>
          </div>
          <div className="card-grid" style={{ marginTop: 42 }}>
            {heroStats.map(([value, label]) => <MetricCard key={label} value={value} label={label} />)}
          </div>
        </div>

        <aside className="phone-preview" aria-label="Mobile app preview">
          <div className="phone-screen">
            <span className="eyebrow">AI match preview</span>
            <div className="profile-stack">
              <article className="glass-card match-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'center' }}>
                  <div>
                    <h2 style={{ margin: '0 0 8px' }}>Maya · verified</h2>
                    <p style={{ margin: 0, color: 'var(--muted-white)' }}>Shared values, indie pop, mutual event RSVP, low-risk proximity bucket.</p>
                  </div>
                  <div className="match-score">94%</div>
                </div>
              </article>
              <article className="glass-card match-card">
                <h3 style={{ marginTop: 0 }}>Suggested opener</h3>
                <p style={{ color: 'var(--muted-white)' }}>“Your Pride film-night pick is also on my list — what made you choose it?”</p>
              </article>
              <article className="glass-card match-card">
                <h3 style={{ marginTop: 0 }}>Safety layer active</h3>
                <p style={{ color: 'var(--muted-white)' }}>Location fuzzing, device reputation, message friction, screenshot reporting, and meet-up timer are ready.</p>
              </article>
            </div>
          </div>
        </aside>
      </section>

      <section className="feature-grid" aria-label="Platform capabilities">
        {features.map(([title, copy]) => <FeatureCard key={title} title={title} copy={copy} />)}
      </section>
    </PremiumShell>
  );
}
