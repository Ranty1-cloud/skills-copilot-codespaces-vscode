export default function AnalyticsDashboard() {
  const metrics = ['Retention', 'Match success', 'Revenue', 'Abuse trends', 'Churn risk', 'Geographic growth'];
  return <main style={{ padding: 32 }}><h1>Executive Analytics</h1><ul>{metrics.map(metric => <li key={metric}>{metric}</li>)}</ul></main>;
}
