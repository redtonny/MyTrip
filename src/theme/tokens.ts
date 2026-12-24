/**
 * Design system de PocketTrip : une seule source pour les couleurs,
 * les espacements, les arrondis et la typographie.
 */

export const palette = {
  light: {
    background: '#F6F3EE',
    surface: '#FFFFFF',
    surfaceMuted: '#EFEAE2',
    text: '#17161A',
    textSecondary: '#6B665F',
    textTertiary: '#A29C93',
    border: '#E6DFD4',
    accent: '#E2603F',
    accentSoft: '#FBE7E1',
    onAccent: '#FFFFFF',
    success: '#2F8F6B',
    danger: '#D64545',
  },
  dark: {
    background: '#111013',
    surface: '#1C1B1F',
    surfaceMuted: '#26252A',
    text: '#F5F2EC',
    textSecondary: '#ABA59C',
    textTertiary: '#6F6A63',
    border: '#2E2C31',
    accent: '#F07A5A',
    accentSoft: '#3A2520',
    onAccent: '#FFFFFF',
    success: '#4CB38C',
    danger: '#F06A6A',
  },
} as const;

export type ThemeColors = { [K in keyof typeof palette.light]: string };

/** Couleurs de couverture proposées pour chaque voyage. */
export const tripColors = ['#1F3A5F', '#E2603F', '#2F6B5E', '#6B4C8F', '#B9822D', '#2D6DA8'] as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
} as const;

export const typography = {
  display: { fontSize: 34, lineHeight: 40, fontWeight: '800', letterSpacing: -0.8 },
  title: { fontSize: 24, lineHeight: 30, fontWeight: '700', letterSpacing: -0.4 },
  headline: { fontSize: 17, lineHeight: 22, fontWeight: '600', letterSpacing: -0.2 },
  body: { fontSize: 16, lineHeight: 22, fontWeight: '400' },
  callout: { fontSize: 15, lineHeight: 20, fontWeight: '500' },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: '500' },
  overline: { fontSize: 12, lineHeight: 16, fontWeight: '700', letterSpacing: 1.2, textTransform: 'uppercase' },
} as const;

export type TypographyVariant = keyof typeof typography;
