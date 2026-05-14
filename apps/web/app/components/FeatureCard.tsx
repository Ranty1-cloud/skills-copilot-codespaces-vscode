export function FeatureCard({ title, copy }: { title: string; copy: string }) {
  return (
    <article className="glass-card feature-card">
      <h3>{title}</h3>
      <p>{copy}</p>
    </article>
  );
}
