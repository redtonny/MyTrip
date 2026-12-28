import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { spacing } from '@/theme/tokens';
import { durationLabel, formatShortDate } from '@/utils/dates';

type Props = {
  startDate: string;
  endDate: string;
};

/** Les trois champs d'une carte d'embarquement : départ, retour, durée (sur le tableau). */
export function TripFields({ startDate, endDate }: Props) {
  const fields = [
    { label: 'Départ', value: formatShortDate(startDate) },
    { label: 'Retour', value: formatShortDate(endDate) },
    { label: 'Durée', value: durationLabel(startDate, endDate) },
  ];

  return (
    <View style={styles.row}>
      {fields.map((field) => (
        <View key={field.label} style={styles.field}>
          <AppText variant="label" tone="boardMuted">
            {field.label}
          </AppText>
          <AppText variant="boardValue" tone="board" numberOfLines={1}>
            {field.value}
          </AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  field: {
    flex: 1,
    gap: spacing.xxs,
  },
});
