/**
 * Design system de PocketTrip : une seule source pour les couleurs,
 * les espacements, les arrondis, les ombres et la typographie.
 * Règle : une valeur visuelle utilisée deux fois vit ici.
 */

export const palette = {
  light: {
    background: '#F7F4EF',
    surface: '#FFFFFF',
    surfaceMuted: '#F0EBE3',
    text: '#16151A',
    textSecondary: '#67625B',
    textTertiary: '#9E978D',
    border: '#E7E0D5',
    separator: '#EDE7DE',
    accent: '#E0593A',
    accentPressed: '#C94C2F',
    accentSoft: '#FCE9E3',
    onAccent: '#FFFFFF',
    success: '#2E8C68',
    successSoft: '#E1F2EA',
    danger: '#D14343',
    dangerSoft: '#FBE6E6',
  },
  dark: {
    background: '#0F0E11',
    surface: '#1B1A1E',
    surfaceMuted: '#25242A',
    text: '#F6F3EE',
    textSecondary: '#ADA79E',
    textTertiary: '#716C65',
    border: '#2F2D33',
    separator: '#28272C',
    accent: '#F27455',
    accentPressed: '#DA6447',
    accentSoft: '#3B241E',
    onAccent: '#FFFFFF',
    success: '#4DB58D',
    successSoft: '#1C3229',
    danger: '#EF6B6B',
    dangerSoft: '#3A1F1F',
  },
} as const;

export type ThemeColors = { [K in keyof typeof palette.light]: string };

/** Texte et surfaces posés sur une couverture colorée (identiques en clair et en sombre). */
export const onCover = {
  text: '#FFFFFF',
  textMuted: 'rgba(255, 255, 255, 0.82)',
  chip: 'rgba(255, 255, 255, 0.18)',
  panel: 'rgba(255, 255, 255, 0.14)',
  decoration: 'rgba(255, 255, 255, 0.07)',
  track: 'rgba(255, 255, 255, 0.28)',
} as const;

/** Couleurs de couverture proposées pour chaque voyage. */
export const tripColors = ['#1F3A5F', '#E0593A', '#2F6B5E', '#6B4C8F', '#B9822D', '#2D6DA8'] as const;

export const tripColorNames: Record<string, string> = {
  '#1F3A5F': 'Bleu nuit',
  '#E0593A': 'Corail',
  '#2F6B5E': 'Vert forêt',
  '#6B4C8F': 'Prune',
  '#B9822D': 'Ocre',
  '#2D6DA8': 'Bleu océan',
};

/** Grille de 4 points. */
export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
} as const;

export const radius = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
} as const;

export const shadows = {
  card: '0 1px 2px rgba(20, 16, 10, 0.04), 0 4px 14px rgba(20, 16, 10, 0.06)',
  raised: '0 8px 24px rgba(20, 16, 10, 0.10)',
  cover: '0 14px 30px rgba(20, 16, 10, 0.22)',
} as const;

/** Hauteurs communes des éléments interactifs (au moins 44 pt pour le toucher). */
export const sizes = {
  control: 52,
  buttonSm: 40,
  buttonMd: 52,
  iconButton: 40,
} as const;

export const typography = {
  display: { fontSize: 34, lineHeight: 40, fontWeight: '800', letterSpacing: -0.9 },
  title: { fontSize: 24, lineHeight: 30, fontWeight: '700', letterSpacing: -0.5 },
  subtitle: { fontSize: 20, lineHeight: 26, fontWeight: '700', letterSpacing: -0.3 },
  headline: { fontSize: 17, lineHeight: 22, fontWeight: '600', letterSpacing: -0.2 },
  body: { fontSize: 16, lineHeight: 22, fontWeight: '400' },
  callout: { fontSize: 15, lineHeight: 20, fontWeight: '500' },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: '500' },
  overline: { fontSize: 12, lineHeight: 16, fontWeight: '700', letterSpacing: 1.1, textTransform: 'uppercase' },
} as const;

export type TypographyVariant = keyof typeof typography;
