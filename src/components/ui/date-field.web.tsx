import { createElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import type { DateFieldProps } from '@/components/ui/date-field';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

/** Version web : le champ de date intégré au navigateur. */
export function DateField({ label, value, onChange, minimumDate }: DateFieldProps) {
  const colors = useTheme();

  return (
    <View style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <AppText variant="callout">{label}</AppText>
      {createElement('input', {
        type: 'date',
        value,
        min: minimumDate,
        'aria-label': label,
        onChange: (e: { target: { value: string } }) => {
          if (e.target.value) onChange(e.target.value);
        },
        style: {
          border: 'none',
          background: 'transparent',
          color: colors.accent,
          fontSize: 15,
          fontWeight: 500,
          fontFamily: 'inherit',
          colorScheme: 'light dark',
        },
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 56,
    borderRadius: radius.md,
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
