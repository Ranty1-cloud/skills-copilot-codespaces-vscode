export const mobileTokens = {
  colors: {
    background: '#070006',
    elevated: '#160015',
    surface: 'rgba(255,255,255,0.10)',
    surfaceStrong: 'rgba(255,255,255,0.16)',
    white: '#ffffff',
    softWhite: '#fff8fc',
    pink50: '#fff1f7',
    pink100: '#ffe0ef',
    pink300: '#ff8fc4',
    neonPink: '#ff2f92',
    rose: '#ff6b9e',
    magenta: '#d946ef',
    violet: '#8b5cf6',
    text: '#ffffff',
    muted: 'rgba(255,248,252,0.76)',
    success: '#7dffb2',
    warning: '#ffd36e',
    danger: '#ff5a7a'
  },
  gradients: {
    app: ['#070006', '#160015', '#2b0628'],
    primaryButton: ['#ffffff', '#ffe0ef', '#ff2f92', '#d946ef'],
    safetyCard: ['rgba(255,143,196,0.30)', 'rgba(139,92,246,0.20)'],
    chemistryRing: ['#ffc2df', '#ff2f92', '#d946ef']
  },
  spacing: [0, 4, 8, 12, 16, 24, 32, 48],
  radius: { card: 30, sheet: 42, pill: 999, avatar: 24 },
  typography: { displayTracking: -1.4, bodyLineHeight: 22, captionLineHeight: 18 },
  haptics: { match: 'notificationSuccess', safety: 'notificationWarning', navigation: 'selection' },
  animation: { springDamping: 18, springStiffness: 180, reducedMotionFallbackMs: 80 },
  accessibility: { minimumTapTarget: 44, contrastMode: 'pink-white-high-contrast', dynamicType: true }
} as const;
