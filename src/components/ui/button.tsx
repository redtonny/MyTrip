import { ActivityIndicator, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon, type IconName } from '@/components/ui/icon';
import { radius, sizes, spacing, type ThemeColors } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

/**
 * `primary` : jaune et encre, comme un panneau de direction (l'action principale).
 * `secondary` : discret, pour les actions de repli.
 */
type Variant = 'primary' | 'secondary';
type Size = 'sm' | 'md';

type Props = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  disabled?: boolean;
  /** Affiche un indicateur d'activité et bloque le bouton (ex. : enregistrement en cours). */
  loading?: boolean;
  /** Libellé affiché et lu par les lecteurs d'écran pendant le chargement. */
  loadingLabel?: string;
  style?: StyleProp<ViewStyle>;
};

function variantColors(colors: ThemeColors, variant: Variant) {
  switch (variant) {
    case 'primary':
      return { background: colors.action, pressed: colors.actionPressed, foreground: colors.onAction };
    case 'secondary':
      return { background: colors.surfaceMuted, pressed: colors.border, foreground: colors.text };
  }
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  disabled,
  loading,
  loadingLabel = 'Enregistrement…',
  style,
}: Props) {
  const colors = useTheme();
  const tone = variantColors(colors, variant);
  const isSmall = size === 'sm';
  const blocked = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={blocked}
      accessibilityRole="button"
      accessibilityLabel={loading ? loadingLabel : label}
      accessibilityState={{ disabled: !!blocked, busy: !!loading }}
      android_ripple={{ color: tone.pressed }}
      style={({ pressed }) => [
        styles.base,
        isSmall ? styles.small : styles.medium,
        { backgroundColor: pressed ? tone.pressed : tone.background, opacity: disabled ? 0.45 : 1 },
        style,
      ]}>
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator size="small" color={tone.foreground} />
        ) : (
          icon && <Icon name={icon} size={isSmall ? 15 : 18} color={tone.foreground} />
        )}
        <AppText variant={isSmall ? 'buttonSmall' : 'button'} style={{ color: tone.foreground }}>
          {loading ? loadingLabel : label}
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: radius.control,
    borderCurve: 'continuous',
  },
  medium: {
    minHeight: sizes.buttonMd,
    paddingHorizontal: spacing.xl,
  },
  small: {
    minHeight: sizes.buttonSm,
    paddingHorizontal: spacing.md,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
