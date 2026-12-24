import { createElement } from 'react';
import { View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { dateFieldStyles as styles, type DateFieldProps } from '@/components/ui/date-field-shared';
import { Icon } from '@/components/ui/icon';
import { radius, spacing, typography } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

/** Version web : le champ de date intégré au navigateur. */
export function DateField({ label, value, onChange, minimumDate, icon = 'calendar' }: DateFieldProps) {
  const colors = useTheme();

  return (
    <View style={styles.row}>
      <View style={styles.label}>
        <Icon name={icon} size={18} color={colors.textTertiary} />
        <AppText variant="callout">{label}</AppText>
      </View>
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
          borderRadius: radius.sm,
          padding: `${spacing.xs + 2}px ${spacing.md}px`,
          background: colors.accentSoft,
          color: colors.accent,
          fontSize: typography.callout.fontSize,
          fontWeight: typography.callout.fontWeight,
          fontFamily: 'inherit',
          colorScheme: 'light dark',
        },
      })}
    </View>
  );
}
