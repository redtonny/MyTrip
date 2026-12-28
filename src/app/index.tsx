import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DepartureBoard } from '@/components/board/departure-board';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { LoadingView } from '@/components/ui/loading-view';
import { useTrips } from '@/context/trips-context';
import { spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import type { Trip } from '@/types/trip';
import { tripStatus } from '@/utils/dates';

export default function HomeScreen() {
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { trips, status, loadError, reload } = useTrips();

  const byStartDate = (a: Trip, b: Trip) => a.startDate.localeCompare(b.startDate);
  const upcoming = trips.filter((t) => tripStatus(t.startDate, t.endDate) !== 'past').sort(byStartDate);
  const past = trips.filter((t) => tripStatus(t.startDate, t.endDate) === 'past').sort((a, b) => byStartDate(b, a));

  const openTrip = (id: string) => router.push({ pathname: '/trip/[id]', params: { id } });
  const createTrip = () => router.push('/trip/new');

  if (status === 'loading') return <LoadingView />;

  if (status === 'error') {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background, paddingTop: insets.top }]}>
        <EmptyState
          title="Chargement impossible"
          message={loadError ?? 'Vos voyages n’ont pas pu être lus.'}
          action={<Button label="Réessayer" onPress={reload} />}
        />
      </View>
    );
  }

  return (
    // Tout l'accueil est le tableau des départs, jusque sous la barre d'état.
    <View style={[styles.root, { backgroundColor: colors.board }]}>
      <StatusBar style="light" />
      <ScrollView
        style={styles.root}
        contentContainerStyle={{ paddingTop: insets.top + spacing.sm, paddingBottom: insets.bottom + spacing.huge }}>
        <DepartureBoard upcoming={upcoming} past={past} onOpen={openTrip} onCreate={createTrip} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
  },
});
