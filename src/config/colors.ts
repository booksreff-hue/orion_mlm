export const colors = {
  primary: '#122f8d',
  accent: '#08c9ef',
  background: '#080e2a',
  surface: '#0d1a3e',
  surfaceHover: '#1a2d5a',
  textPrimary: '#e8f0fe',
  textMuted: '#7b92cc',
  success: '#22d67b',
  warning: '#f5a623',
  danger: '#ef4444',
  purpleAccent: '#a855f7',
  border: 'rgba(8, 201, 239, 0.15)',
  borderLight: 'rgba(8, 201, 239, 0.08)',
  glass: 'rgba(13, 26, 62, 0.8)',
  glassLight: 'rgba(26, 45, 90, 0.6)',
} as const;

export type ColorKey = keyof typeof colors;