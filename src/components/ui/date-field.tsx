import { DateTimePicker } from '@expo/ui/community/datetime-picker';
import { View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { dateFieldStyles as styles, type DateFieldProps } from '@/components/ui/date-field-shared';
import { Icon } from '@/components/ui/icon';
import { useTheme } from '@/theme/use-theme';
import { parseISODate, toISODate } from '@/utils/dates';

export type { DateFieldProps };

/** Version iOS : une ligne avec le sélecteur compact natif d'Apple (à placer dans un GroupedSection). */
export function DateField({ label, value, onChange, minimumDate, icon = 'calendar' }: DateFieldProps) {
  const colors = useTheme();

  return (
    <View style={styles.row}>
      <View style={styles.label}>
        <Icon name={icon} size={18} color={colors.textTertiary} />
        <AppText variant="bodyStrong">{label}</AppText>
      </View>
      <DateTimePicker
        value={parseISODate(value)}
        mode="date"
        display="compact"
        locale="fr_FR"
        accentColor={colors.focus}
        minimumDate={minimumDate ? parseISODate(minimumDate) : undefined}
        onValueChange={(_, date) => onChange(toISODate(date))}
      />
    </View>
  );
}
