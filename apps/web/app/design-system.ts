export const brand = {
  colors: {
    white: '#ffffff',
    softWhite: '#fff8fc',
    pink50: '#fff1f7',
    pink100: '#ffe0ef',
    pink200: '#ffc2df',
    pink300: '#ff8fc4',
    neonPink: '#ff2f92',
    rosePink: '#ff6b9e',
    magenta: '#d946ef',
    lavenderPink: '#f0abfc',
    deepPlum: '#130013',
    plum900: '#210020',
    softViolet: '#8b5cf6',
    ink: '#050008',
    glass: 'rgba(255, 255, 255, 0.10)',
    glassStrong: 'rgba(255, 255, 255, 0.16)'
  },
  gradients: {
    hero: 'radial-gradient(circle at 18% 8%, rgba(255,47,146,.40), transparent 32rem), linear-gradient(135deg, #070006 0%, #160015 48%, #2b0628 100%)',
    button: 'linear-gradient(135deg, #ffffff 0%, #ffe0ef 18%, #ff2f92 72%, #d946ef 100%)',
    card: 'linear-gradient(145deg, rgba(255,255,255,.16), rgba(255,255,255,.06))',
    safety: 'linear-gradient(135deg, rgba(255,143,196,.38), rgba(139,92,246,.24))',
    text: 'linear-gradient(110deg, #ffffff, #ffe0ef 28%, #ff5aaa 58%, #d946ef)'
  },
  motion: {
    spring: { type: 'spring', stiffness: 280, damping: 28 },
    page: { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -16 } },
    reducedMotionQuery: '(prefers-reduced-motion: reduce)'
  },
  radii: { card: 30, pill: 999, sheet: 42, phone: 32 },
  shadows: { neon: '0 24px 80px rgba(255, 47, 146, .28)', soft: '0 30px 120px rgba(0,0,0,.42)' }
} as const;

export const accessibility = {
  minimumTapTarget: 44,
  focusRing: '3px solid #ffc2df',
  supportsReducedMotion: true,
  contrastModes: ['dark', 'pink-white-high-contrast', 'high-contrast-dark'],
  semanticLandmarksRequired: true
} as const;
