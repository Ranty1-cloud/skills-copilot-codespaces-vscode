export function ChatScreen() {
  return {
    screen: 'ChatScreen',
    encrypted: true,
    features: ['typing indicators', 'read receipts', 'voice notes', 'disappearing media', 'reactions', 'AI icebreakers'],
    safety: ['nudity detection', 'harassment detection', 'scam detection', 'panic button', 'screenshot reporting']
  };
}
