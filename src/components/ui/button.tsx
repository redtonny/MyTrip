import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon, type IconName } from '@/components/ui/icon';
import { radius, sizes, spacing, type ThemeColors } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

type Variant = 'primary' | 'secondary' | 'ghost' | 'destructive';
type Size = 'sm' | 'md';

type Props = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

function variantColors(colors: ThemeColors, variant: Variant) {
  switch (variant) {
    case 'primary':
      return { background: colors.accent, pressed: colors.accentPressed, foreground: colors.onAccent };
    case 'secondary':
      return { background: colors.surfaceMuted, pressed: colors.border, foreground: colors.text };
    case 'ghost':
      return { background: 'transparent', pressed: colors.accentSoft, foreground: colors.accent };
    case 'destructive':
      return { background: colors.dangerSoft, pressed: colors.border, foreground: colors.danger };
  }
}

export function Button({ label, onPress, variant = 'primary', size = 'md', icon, disabled, style }: Props) {
  const colors = useTheme();
  const tone = variantColors(colors, variant);
  const isSmall = size === 'sm';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled }}
      android_ripple={{ color: tone.pressed }}
      style={({ pressed }) => [
        styles.base,
        isSmall ? styles.small : styles.medium,
        { backgroundColor: pressed ? tone.pressed : tone.background, opacity: disabled ? 0.45 : 1 },
        style,
      ]}>
      <View style={styles.content}>
        {icon && <Icon name={icon} size={isSmall ? 15 : 18} color={tone.foreground} />}
        <AppText variant={isSmall ? 'callout' : 'headline'} style={{ color: tone.foreground }}>
          {label}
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
    borderCurve: 'continuous',
  },
  medium: {
    minHeight: sizes.buttonMd,
    borderRadius: radius.md,
    paddingHorizontal: spacing.xl,
  },
  small: {
    minHeight: sizes.buttonSm,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
