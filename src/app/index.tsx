import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/trips/empty-state';
import { FeaturedTripCard } from '@/components/trips/featured-trip-card';
import { TripRow } from '@/components/trips/trip-row';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { IconButton } from '@/components/ui/icon-button';
import { SectionHeader } from '@/components/ui/section-header';
import { useTrips } from '@/context/trips-context';
import { spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import type { Trip } from '@/types/trip';
import { tripStatus } from '@/utils/dates';

export default function HomeScreen() {
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { trips } = useTrips();

  const byStartDate = (a: Trip, b: Trip) => a.startDate.localeCompare(b.startDate);
  const upcoming = trips.filter((t) => tripStatus(t.startDate, t.endDate) !== 'past').sort(byStartDate);
  const past = trips.filter((t) => tripStatus(t.startDate, t.endDate) === 'past').sort((a, b) => byStartDate(b, a));
  const [featured, ...others] = upcoming;

  const openTrip = (id: string) => router.push({ pathname: '/trip/[id]', params: { id } });
  const createTrip = () => router.push('/trip/new');

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing.lg, paddingBottom: insets.bottom + spacing.xxxl }]}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <AppText variant="overline" tone="accent">
            PocketTrip
          </AppText>
          <AppText variant="display">Où partons-nous ?</AppText>
        </View>
        <IconButton icon="add" label="Nouveau voyage" onPress={createTrip} color={colors.onAccent} background={colors.accent} />
      </View>

      {featured ? (
        <Pressable
          onPress={() => openTrip(featured.id)}
          accessibilityRole="button"
          accessibilityLabel={`Ouvrir le voyage à ${featured.destination}`}
          style={({ pressed }) => ({ transform: [{ scale: pressed ? 0.98 : 1 }] })}>
          <FeaturedTripCard
            destination={featured.destination}
            country={featured.country}
            startDate={featured.startDate}
            endDate={featured.endDate}
            color={featured.color}
            activityCount={featured.activities.length}
            doneCount={featured.activities.filter((a) => a.done).length}
            overline={tripStatus(featured.startDate, featured.endDate) === 'ongoing' ? 'Voyage en cours' : 'Prochain départ'}
          />
        </Pressable>
      ) : (
        <EmptyState
          icon="plane"
          title="Aucun voyage prévu"
          message="Planifiez votre prochaine escapade : destination, dates et activités."
          action={<Button label="Créer un voyage" icon="add" onPress={createTrip} style={styles.emptyButton} />}
        />
      )}

      {others.length > 0 && (
        <View style={styles.section}>
          <SectionHeader
            title="À venir"
            subtitle={`${others.length} autre${others.length > 1 ? 's' : ''} voyage${others.length > 1 ? 's' : ''}`}
          />
          <View style={styles.list}>
            {others.map((trip) => (
              <TripRow key={trip.id} trip={trip} onPress={() => openTrip(trip.id)} />
            ))}
          </View>
        </View>
      )}

      {past.length > 0 && (
        <View style={styles.section}>
          <SectionHeader title="Souvenirs" subtitle="Vos voyages terminés" />
          <View style={styles.list}>
            {past.map((trip) => (
              <TripRow key={trip.id} trip={trip} onPress={() => openTrip(trip.id)} />
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.xl,
    gap: spacing.xxl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  headerText: {
    flex: 1,
    gap: spacing.xs,
  },
  section: {
    gap: spacing.lg,
  },
  list: {
    gap: spacing.md,
  },
  emptyButton: {
    alignSelf: 'stretch',
    marginTop: spacing.md,
  },
});
