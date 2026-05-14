const queue = [
  { id: 'RPT-1042', risk: 94, label: 'credible_threat', sla: '4m', action: 'Suspend + escalate' },
  { id: 'RPT-1043', risk: 87, label: 'predatory_behavior', sla: '11m', action: 'Shadow restrict' },
  { id: 'RPT-1044', risk: 74, label: 'harassment', sla: '18m', action: 'Human review' }
];

export default function ModerationPortal() {
  return (
    <main aria-label="Moderation portal" style={{ minHeight: '100vh', background: '#050008', color: 'white', padding: 32 }}>
      <h1>Trust & Safety Command Center</h1>
      <p>Real-time reports, AI safety alerts, escalation workflows, appeals, audit trails, and moderator performance analytics.</p>
      <section style={{ display: 'grid', gap: 16 }}>
        {queue.map(item => (
          <article key={item.id} style={{ border: '1px solid rgba(255,47,214,.32)', borderRadius: 24, padding: 20, background: 'rgba(255,255,255,.06)' }}>
            <strong>{item.id}</strong>
            <p>Risk {item.risk}% · {item.label} · SLA {item.sla}</p>
            <button aria-label={`Apply ${item.action} to ${item.id}`}>{item.action}</button>
          </article>
        ))}
      </section>
    </main>
  );
}
