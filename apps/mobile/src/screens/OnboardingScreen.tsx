export const onboardingQuestions = [
  'Pronouns', 'Identity', 'Relationship goals', 'Dating preferences', 'Distance preferences', 'Interests', 'Personality traits', 'Communication style', 'Lifestyle', 'Music taste', 'Hobbies', 'Values', 'Political comfort level', 'Deal breakers', 'Languages', 'Activity level', 'Intentions'
];

export function OnboardingScreen() {
  return { screen: 'OnboardingScreen', progressStyle: 'gamified', aiProfiling: true, accessibility: ['screen-reader', 'large-text', 'haptics'], questions: onboardingQuestions };
}
