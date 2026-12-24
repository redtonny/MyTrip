import { DateTimePicker } from '@expo/ui/community/datetime-picker';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import type { DateFieldProps } from '@/components/ui/date-field';
import { Icon } from '@/components/ui/icon';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import { formatLongDate, parseISODate, toISODate } from '@/utils/dates';

/** Version Android : une ligne qui ouvre la boîte de dialogue de date Material. */
export function DateField({ label, value, onChange, minimumDate }: DateFieldProps) {
  const colors = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <View>
      <Pressable
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`${label} : ${formatLongDate(value)}`}
        style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <AppText variant="callout">{label}</AppText>
        <View style={styles.value}>
          <AppText variant="callout" tone="accent">
            {formatLongDate(value)}
          </AppText>
          <Icon name="calendar" size={18} color={colors.accent} />
        </View>
      </Pressable>
      {open && (
        <DateTimePicker
          value={parseISODate(value)}
          mode="date"
          accentColor={colors.accent}
          minimumDate={minimumDate ? parseISODate(minimumDate) : undefined}
          positiveButton={{ label: 'OK' }}
          negativeButton={{ label: 'Annuler' }}
          onValueChange={(_, date) => {
            setOpen(false);
            onChange(toISODate(date));
          }}
          onDismiss={() => setOpen(false)}
        />
      )}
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
  value: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
