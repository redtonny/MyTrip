import { useState, type Ref } from 'react';
import { StyleSheet, TextInput, View, type TextInputInstance, type TextInputProps } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon, type IconName } from '@/components/ui/icon';
import { radius, sizes, spacing, typography } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

type Props = TextInputProps & {
  label: string;
  icon?: IconName;
  hint?: string;
  error?: string;
  ref?: Ref<TextInputInstance>;
};

/** Champ de saisie : libellé, icône, état « focus », aide et message d'erreur. */
export function TextField({ label, icon, hint, error, style, multiline, onFocus, onBlur, ref, ...rest }: Props) {
  const colors = useTheme();
  const [focused, setFocused] = useState(false);

  const borderColor = error ? colors.danger : focused ? colors.accent : colors.border;

  return (
    <View style={styles.wrapper}>
      <AppText variant="caption" tone="secondary" style={styles.label}>
        {label}
      </AppText>
      <View
        style={[
          styles.box,
          multiline && styles.boxMultiline,
          { backgroundColor: colors.surface, borderColor, borderWidth: focused || error ? 1.5 : 1 },
        ]}>
        {icon && (
          <View style={multiline && styles.iconTop}>
            <Icon name={icon} size={18} color={focused ? colors.accent : colors.textTertiary} />
          </View>
        )}
        <TextInput
          ref={ref}
          multiline={multiline}
          placeholderTextColor={colors.textTertiary}
          selectionColor={colors.accent}
          cursorColor={colors.accent}
          accessibilityLabel={label}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          style={[styles.input, typography.body, multiline && styles.inputMultiline, { color: colors.text }, style]}
          {...rest}
        />
      </View>
      {error ? (
        <View style={styles.message} accessibilityLiveRegion="polite">
          <AppText variant="caption" tone="danger">
            {error}
          </AppText>
        </View>
      ) : hint ? (
        <AppText variant="caption" tone="tertiary">
          {hint}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  label: {
    marginLeft: spacing.xxs,
  },
  box: {
    minHeight: sizes.control,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radius.md,
    borderCurve: 'continuous',
    paddingHorizontal: spacing.lg,
  },
  boxMultiline: {
    alignItems: 'flex-start',
    paddingVertical: spacing.md,
  },
  iconTop: {
    paddingTop: spacing.xxs,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.md,
  },
  inputMultiline: {
    minHeight: 88,
    paddingVertical: 0,
    textAlignVertical: 'top',
  },
  message: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
