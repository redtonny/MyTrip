/**
 * Design system de PocketTrip : « le tableau des départs ».
 *
 * Les couleurs suivent les codes de la signalisation des aéroports (OACI) :
 * - jaune + encre : une action, comme les panneaux de direction ;
 * - encre + jaune : ce qui est sélectionné, « vous êtes ici », comme les panneaux de position ;
 * - rouge + blanc : une action destructive, comme les panneaux d'arrêt obligatoire ;
 * - vert : ce qui est fait.
 *
 * Règle : une valeur visuelle utilisée deux fois vit ici.
 */

/** Famille Barlow (inspirée de la signalisation routière) : l'étroite pour le tableau, la normale pour lire. */
export const fontFamily = {
  regular: 'Barlow_400Regular',
  medium: 'Barlow_500Medium',
  semibold: 'Barlow_600SemiBold',
  condensed: 'BarlowCondensed_600SemiBold',
  condensedBold: 'BarlowCondensed_700Bold',
} as const;

export const palette = {
  light: {
    background: '#EAEDF1',
    surface: '#FFFFFF',
    surfaceMuted: '#DDE2E8',
    text: '#18202E',
    textSecondary: '#535C6B',
    textTertiary: '#7D8696',
    border: '#C9D0DA',
    separator: '#D7DCE3',
    focus: '#18202E',
    action: '#FFC72C',
    actionPressed: '#F0B400',
    onAction: '#18202E',
    success: '#16834F',
    onSuccess: '#FFFFFF',
    onTripColor: '#FFFFFF',
    danger: '#C62A3A',
    dangerFill: '#C62A3A',
    dangerSoft: '#F8DFE2',
    // Le tableau des départs
    board: '#18202E',
    boardBorder: '#18202E',
    boardPressed: '#222C3F',
    boardControl: '#2A3549',
    boardLine: '#2E394D',
    boardText: '#FFFFFF',
    boardMuted: '#9AA4B6',
    boardAccent: '#FFC72C',
    tileTop: '#2A3549',
    tileBottom: '#232D3F',
    tileSplit: '#121823',
  },
  dark: {
    background: '#111722',
    surface: '#1B2331',
    surfaceMuted: '#263043',
    text: '#EDF0F4',
    textSecondary: '#A9B2C1',
    textTertiary: '#737E91',
    border: '#313C50',
    separator: '#263043',
    focus: '#FFC72C',
    action: '#FFC72C',
    actionPressed: '#E5B10F',
    onAction: '#18202E',
    success: '#3FBF83',
    onSuccess: '#0C111A',
    onTripColor: '#FFFFFF',
    danger: '#F27A84',
    dangerFill: '#D63A48',
    dangerSoft: '#3B1D24',
    board: '#0C111A',
    boardBorder: '#2B3548',
    boardPressed: '#161D29',
    boardControl: '#1F293A',
    boardLine: '#232C3C',
    boardText: '#FFFFFF',
    boardMuted: '#8D97A9',
    boardAccent: '#FFC72C',
    tileTop: '#1F293A',
    tileBottom: '#19212F',
    tileSplit: '#05080D',
  },
} as const;

export type ThemeColors = { [K in keyof typeof palette.light]: string };

/** Couleurs de ligne des voyages, comme les lignes d'un plan de métro. */
export const tripColors = ['#2F7DE1', '#11A08A', '#F08A24', '#C8418F', '#7B5BD0', '#78B027'] as const;

export const tripColorNames: Record<string, string> = {
  '#2F7DE1': 'Bleu',
  '#11A08A': 'Turquoise',
  '#F08A24': 'Orange',
  '#C8418F': 'Magenta',
  '#7B5BD0': 'Violet',
  '#78B027': 'Vert',
};

/** Couleurs des versions précédentes de l'app, converties en couleur de ligne équivalente. */
const legacyTripColors: Record<string, string> = {
  '#1F3A5F': '#2F7DE1',
  '#2D6DA8': '#2F7DE1',
  '#E0593A': '#F08A24',
  '#E2603F': '#F08A24',
  '#B9822D': '#F08A24',
  '#2F6B5E': '#11A08A',
  '#6B4C8F': '#7B5BD0',
};

/** Couleur de ligne à afficher pour un voyage (convertit les anciennes couleurs). */
export function lineColor(color: string): string {
  return legacyTripColors[color.toUpperCase()] ?? color;
}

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

/** Un arrondi par niveau : petite palette, contrôle, grand panneau. */
export const radius = {
  tile: 3,
  control: 8,
  panel: 12,
  pill: 999,
} as const;

export const shadows = {
  banner: '0 8px 24px rgba(10, 14, 22, 0.24)',
} as const;

/** Hauteurs communes des éléments interactifs (au moins 44 pt pour le toucher). */
export const sizes = {
  control: 52,
  buttonSm: 40,
  buttonMd: 52,
  iconButton: 40,
  check: 26,
  node: 16,
} as const;

/** Grille du tableau des départs. */
export const boardGrid = {
  columns: 10,
  gap: 3,
  maxTile: 34,
  /** Hauteur d'une palette = largeur × ratio. */
  ratio: 1.42,
} as const;

/**
 * Échelle typographique (environ 1,2 entre deux tailles).
 * Les graisses passent par la famille de police, jamais par `fontWeight`.
 */
export const typography = {
  display: { fontFamily: fontFamily.condensedBold, fontSize: 40, lineHeight: 44, letterSpacing: 0.2 },
  brand: { fontFamily: fontFamily.condensedBold, fontSize: 26, lineHeight: 30, letterSpacing: 0.2 },
  title: { fontFamily: fontFamily.condensed, fontSize: 28, lineHeight: 32, letterSpacing: 0.2 },
  boardValue: { fontFamily: fontFamily.condensed, fontSize: 20, lineHeight: 24, letterSpacing: 0.3 },
  heading: { fontFamily: fontFamily.semibold, fontSize: 19, lineHeight: 24 },
  button: { fontFamily: fontFamily.semibold, fontSize: 17, lineHeight: 22 },
  buttonSmall: { fontFamily: fontFamily.semibold, fontSize: 15, lineHeight: 20 },
  body: { fontFamily: fontFamily.regular, fontSize: 16, lineHeight: 24 },
  bodyStrong: { fontFamily: fontFamily.medium, fontSize: 16, lineHeight: 22 },
  label: { fontFamily: fontFamily.medium, fontSize: 14, lineHeight: 18 },
  small: { fontFamily: fontFamily.regular, fontSize: 13, lineHeight: 18 },
} as const;

export type TypographyVariant = keyof typeof typography;
