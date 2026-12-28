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
        <AppText variant="bodyStrong">{label}</AppText>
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
          borderRadius: radius.control,
          padding: `${spacing.xs + spacing.xxs}px ${spacing.md}px`,
          background: colors.surfaceMuted,
          color: colors.text,
          fontFamily: typography.bodyStrong.fontFamily,
          fontSize: typography.bodyStrong.fontSize,
          colorScheme: 'light dark',
        },
      })}
    </View>
  );
}
