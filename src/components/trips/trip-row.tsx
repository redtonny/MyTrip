import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { onCover, radius, shadows, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import type { Trip } from '@/types/trip';
import { coverGradient, withAlpha } from '@/utils/color';
import { countdownLabel, formatDateRange, tripStatus } from '@/utils/dates';

type Props = {
  trip: Trip;
  onPress: () => void;
};

/** Carte de destination dans les listes de l'accueil. */
export function TripRow({ trip, onPress }: Props) {
  const colors = useTheme();
  const count = trip.activities.length;
  const isPast = tripStatus(trip.startDate, trip.endDate) === 'past';

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${trip.destination}, ${formatDateRange(trip.startDate, trip.endDate)}, ${countdownLabel(trip.startDate, trip.endDate)}`}
      android_ripple={{ color: colors.surfaceMuted }}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, transform: [{ scale: pressed ? 0.985 : 1 }] },
      ]}>
      <LinearGradient colors={coverGradient(trip.color)} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.tile, isPast && styles.faded]}>
        <AppText variant="title" style={{ color: onCover.text }}>
          {trip.destination.charAt(0).toUpperCase()}
        </AppText>
      </LinearGradient>

      <View style={styles.body}>
        <AppText variant="headline" numberOfLines={1}>
          {trip.destination}
        </AppText>
        {trip.country ? (
          <AppText variant="caption" tone="secondary" numberOfLines={1}>
            {trip.country}
          </AppText>
        ) : null}
        <View style={styles.meta}>
          <Icon name="calendar" size={12} color={colors.textTertiary} />
          <AppText variant="caption" tone="tertiary" numberOfLines={1} style={styles.shrink}>
            {formatDateRange(trip.startDate, trip.endDate)}
            {count > 0 ? ` · ${count} activité${count > 1 ? 's' : ''}` : ''}
          </AppText>
        </View>
      </View>

      <View style={styles.end}>
        <View style={[styles.badge, { backgroundColor: isPast ? colors.surfaceMuted : withAlpha(trip.color, 0.16) }]}>
          <AppText variant="caption" tone={isPast ? 'secondary' : 'primary'}>
            {countdownLabel(trip.startDate, trip.endDate)}
          </AppText>
        </View>
        <Icon name="chevron" size={13} color={colors.textTertiary} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    boxShadow: shadows.card,
    overflow: 'hidden',
  },
  tile: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
  },
  faded: {
    opacity: 0.6,
  },
  body: {
    flex: 1,
    gap: spacing.xxs,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xxs,
  },
  shrink: {
    flexShrink: 1,
  },
  end: {
    alignItems: 'flex-end',
    gap: spacing.sm,
  },
  badge: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xxs + 1,
  },
});
