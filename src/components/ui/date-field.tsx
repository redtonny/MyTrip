import { DateTimePicker } from '@expo/ui/community/datetime-picker';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import { parseISODate, toISODate } from '@/utils/dates';

export type DateFieldProps = {
  label: string;
  value: string;
  onChange: (iso: string) => void;
  minimumDate?: string;
};

/** Version iOS : le sélecteur compact natif d'Apple. */
export function DateField({ label, value, onChange, minimumDate }: DateFieldProps) {
  const colors = useTheme();

  return (
    <View style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <AppText variant="callout">{label}</AppText>
      <DateTimePicker
        value={parseISODate(value)}
        mode="date"
        display="compact"
        locale="fr_FR"
        accentColor={colors.accent}
        minimumDate={minimumDate ? parseISODate(minimumDate) : undefined}
        onValueChange={(_, date) => onChange(toISODate(date))}
      />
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
