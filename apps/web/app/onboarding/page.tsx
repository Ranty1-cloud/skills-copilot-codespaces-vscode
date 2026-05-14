const steps = ['Pronouns', 'Identity', 'Intentions', 'Values', 'Interests', 'Communication style', 'Safety preferences', 'AI personality profile'];
export default function OnboardingPage() {
  return <main style={{ padding: 32 }}><h1>Immersive onboarding</h1><ol>{steps.map(step => <li key={step}>{step}</li>)}</ol></main>;
}
