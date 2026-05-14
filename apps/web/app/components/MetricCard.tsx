export function MetricCard({ value, label }: { value: string; label: string }) {
  return (
    <article className="glass-card metric-card">
      <strong className="metric-value">{value}</strong>
      <span className="metric-label">{label}</span>
    </article>
  );
}
