import { Text, type TextProps } from 'react-native';

import { typography, type TypographyVariant } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

export type TextTone =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'danger'
  | 'success'
  /** Sur le tableau des départs : blanc, gris atténué, jaune. */
  | 'board'
  | 'boardMuted'
  | 'boardAccent';

type Props = TextProps & {
  variant?: TypographyVariant;
  tone?: TextTone;
};

/** Texte du design system : une taille (variant) et une couleur (tone). */
export function AppText({ variant = 'body', tone = 'primary', style, ...rest }: Props) {
  const colors = useTheme();
  const color = {
    primary: colors.text,
    secondary: colors.textSecondary,
    tertiary: colors.textTertiary,
    danger: colors.danger,
    success: colors.success,
    board: colors.boardText,
    boardMuted: colors.boardMuted,
    boardAccent: colors.boardAccent,
  }[tone];

  return <Text style={[typography[variant], { color }, style]} {...rest} />;
}
