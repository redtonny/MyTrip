import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import type { Trip } from '@/types/trip';
import { countdownLabel, formatDateRange } from '@/utils/dates';

type Props = {
  trip: Trip;
  onPress: () => void;
};

/** Carte compacte d'un voyage dans la liste de l'accueil. */
export function TripRow({ trip, onPress }: Props) {
  const colors = useTheme();
  const count = trip.activities.length;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${trip.destination}, ${formatDateRange(trip.startDate, trip.endDate)}`}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, opacity: pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.99 : 1 }] },
      ]}>
      <View style={[styles.tile, { backgroundColor: trip.color }]}>
        <AppText variant="title" tone="inverse">
          {trip.destination.charAt(0).toUpperCase()}
        </AppText>
      </View>

      <View style={styles.body}>
        <AppText variant="headline" numberOfLines={1}>
          {trip.destination}
        </AppText>
        <AppText variant="caption" tone="secondary" numberOfLines={1}>
          {formatDateRange(trip.startDate, trip.endDate)}
        </AppText>
        <AppText variant="caption" tone="tertiary">
          {count === 0 ? 'Aucune activité' : `${count} activité${count > 1 ? 's' : ''}`}
        </AppText>
      </View>

      <View style={styles.end}>
        <View style={[styles.badge, { backgroundColor: colors.accentSoft }]}>
          <AppText variant="caption" tone="accent">
            {countdownLabel(trip.startDate, trip.endDate)}
          </AppText>
        </View>
        <Icon name="chevron" size={14} color={colors.textTertiary} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    padding: spacing.md,
    borderRadius: radius.lg,
    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.05)',
  },
  tile: {
    width: 60,
    height: 60,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    gap: 2,
  },
  end: {
    alignItems: 'flex-end',
    gap: spacing.sm,
  },
  badge: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
  },
});
