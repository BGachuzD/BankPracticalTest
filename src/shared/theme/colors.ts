export const colors = {
  primary: '#007AFF',
  primaryDark: '#0056b3',
  primaryLight: '#5AC8FA',

  background: '#f8f9fa',
  backgroundSecondary: '#EFEFE4',
  surface: '#FFFFFF',
  surfaceHover: '#F5F5F5',

  text: {
    primary: '#1C1C1E',
    secondary: '#8E8E93',
    tertiary: '#C7C7CC',
    disabled: '#D1D1D6',
    inverse: '#FFFFFF',
  },

  border: '#D1D1D6',
  borderLight: '#E5E5EA',
  divider: '#f0f0f0',

  error: '#FF3B30',
  errorBackground: '#FFE5E5',
  success: '#34C759',
  successBackground: '#E5F8E8',
  warning: '#FF9500',
  warningBackground: '#FFF3E0',
  info: '#007AFF',
  infoBackground: '#E5F1FF',

  overlay: 'rgba(0, 0, 0, 0.4)',
  overlayLight: 'rgba(0, 0, 0, 0.1)',

  shadow: '#000000',
} as const;

export type Colors = typeof colors;
