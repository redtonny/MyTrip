import { useState, type Ref } from 'react';
import { Platform, StyleSheet, TextInput, View, type TextInputInstance, type TextInputProps, type TextStyle } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { radius, sizes, spacing, typography } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

// Web : pas de contour du navigateur, l'anneau du champ indique déjà le focus.
// React Native Web accepte « none », que les types de React Native ne prévoient pas.
const noBrowserOutline = { outlineStyle: 'none' } as unknown as TextStyle;

type Props = TextInputProps & {
  label: string;
  hint?: string;
  error?: string;
  ref?: Ref<TextInputInstance>;
};

/** Champ de saisie : libellé, état « focus », aide et message d'erreur. */
export function TextField({ label, hint, error, style, multiline, onFocus, onBlur, ref, ...rest }: Props) {
  const colors = useTheme();
  const [focused, setFocused] = useState(false);

  const ringColor = error ? colors.danger : focused ? colors.focus : null;

  return (
    <View style={styles.wrapper}>
      <AppText variant="label" tone="secondary">
        {label}
      </AppText>
      <View
        style={[
          styles.box,
          multiline && styles.boxMultiline,
          {
            backgroundColor: colors.surface,
            borderColor: ringColor ?? colors.border,
            // Anneau extérieur : le bord s'épaissit sans décaler la mise en page.
            boxShadow: ringColor ? `0 0 0 1px ${ringColor}` : undefined,
          },
        ]}>
        <TextInput
          ref={ref}
          multiline={multiline}
          placeholderTextColor={colors.textTertiary}
          selectionColor={colors.focus}
          cursorColor={colors.focus}
          accessibilityLabel={label}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          style={[
            styles.input,
            typography.body,
            multiline && styles.inputMultiline,
            Platform.OS === 'web' && noBrowserOutline,
            { color: colors.text },
            style,
          ]}
          {...rest}
        />
      </View>
      {error ? (
        <View accessibilityLiveRegion="polite">
          <AppText variant="small" tone="danger">
            {error}
          </AppText>
        </View>
      ) : hint ? (
        <AppText variant="small" tone="secondary">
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
  box: {
    minHeight: sizes.control,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.control,
    borderCurve: 'continuous',
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
  },
  boxMultiline: {
    alignItems: 'flex-start',
    paddingVertical: spacing.md,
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
});
