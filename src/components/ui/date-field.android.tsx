import { DateTimePicker } from '@expo/ui/community/datetime-picker';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { dateFieldStyles as styles, type DateFieldProps } from '@/components/ui/date-field-shared';
import { Icon } from '@/components/ui/icon';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import { formatLongDate, parseISODate, toISODate } from '@/utils/dates';

/** Version Android : une ligne qui ouvre la boîte de dialogue de date Material. */
export function DateField({ label, value, onChange, minimumDate, icon = 'calendar' }: DateFieldProps) {
  const colors = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <View>
      <Pressable
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`${label} : ${formatLongDate(value)}`}
        accessibilityHint="Ouvre le calendrier"
        android_ripple={{ color: colors.surfaceMuted }}
        style={styles.row}>
        <View style={styles.label}>
          <Icon name={icon} size={18} color={colors.textTertiary} />
          <AppText variant="callout">{label}</AppText>
        </View>
        <View style={[pill, { backgroundColor: colors.accentSoft }]}>
          <AppText variant="callout" tone="accent">
            {formatLongDate(value)}
          </AppText>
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

const pill = { borderRadius: radius.sm, paddingHorizontal: spacing.md, paddingVertical: spacing.xs + 2 } as const;
