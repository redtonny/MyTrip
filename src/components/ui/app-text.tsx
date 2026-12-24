import { Text, type TextProps } from 'react-native';

import { onCover, typography, type TypographyVariant } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

type Tone = 'primary' | 'secondary' | 'tertiary' | 'accent' | 'inverse' | 'danger';

type Props = TextProps & {
  variant?: TypographyVariant;
  tone?: Tone;
};

/** Texte du design system : une taille (variant) et une couleur (tone). */
export function AppText({ variant = 'body', tone = 'primary', style, ...rest }: Props) {
  const colors = useTheme();
  const color = {
    primary: colors.text,
    secondary: colors.textSecondary,
    tertiary: colors.textTertiary,
    accent: colors.accent,
    inverse: onCover.text,
    danger: colors.danger,
  }[tone];

  return <Text style={[typography[variant], { color }, style]} {...rest} />;
}
