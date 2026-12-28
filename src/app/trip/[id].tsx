import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useHeaderHeight } from 'expo-router/react-navigation';
import { StatusBar } from 'expo-status-bar';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TripFields } from '@/components/board/trip-fields';
import { Itinerary } from '@/components/trips/itinerary';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { IconButton } from '@/components/ui/icon-button';
import { LoadingView } from '@/components/ui/loading-view';
import { SectionHeader } from '@/components/ui/section-header';
import { useTrip, useTrips } from '@/context/trips-context';
import { lineColor, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import { confirmAction } from '@/utils/confirm';
import { departureLabel } from '@/utils/dates';
import { tapFeedback } from '@/utils/haptics';
import { activitiesDoneLabel } from '@/utils/text';

export default function TripDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const router = useRouter();
  const trip = useTrip(id);
  const { status, deleteTrip, toggleActivity, deleteActivity } = useTrips();

  // Retour à l'accueil, même si l'écran a été ouvert directement (sans historique).
  const goHome = () => (router.canGoBack() ? router.back() : router.replace('/'));

  if (status === 'loading') {
    return (
      <>
        <Stack.Screen options={{ headerTintColor: colors.text }} />
        <LoadingView message="Chargement du voyage…" />
      </>
    );
  }

  if (!trip) {
    return (
      <View style={[styles.missing, { backgroundColor: colors.background }]}>
        <Stack.Screen options={{ headerTintColor: colors.text }} />
        <EmptyState
          title="Voyage introuvable"
          message="Ce voyage a peut-être été supprimé."
          action={<Button label="Retour à l’accueil" variant="secondary" onPress={goHome} />}
        />
      </View>
    );
  }

  const total = trip.activities.length;
  const doneCount = trip.activities.filter((a) => a.done).length;

  const addActivity = (day?: string) =>
    router.push({ pathname: '/trip/[id]/activity', params: day ? { id: trip.id, day } : { id: trip.id } });

  const handleDeleteTrip = () =>
    confirmAction(
      'Supprimer ce voyage ?',
      total > 0
        ? `${trip.destination} et ${total > 1 ? `ses ${total} activités seront définitivement supprimés` : 'son activité seront définitivement supprimés'}.`
        : `${trip.destination} sera définitivement supprimé.`,
      'Supprimer',
      () => {
        goHome();
        void deleteTrip(trip.id);
      },
    );

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* L'en-tête du tableau passe sous la barre d'état : texte clair. */}
      <StatusBar style="light" />
      <Stack.Screen
        options={{
          headerRight: () => (
            // Sur iOS et Android, la barre de navigation place déjà ce bouton à distance du bord.
            <View style={Platform.OS === 'web' ? styles.webHeaderButton : undefined}>
              <IconButton icon="trash" label="Supprimer le voyage" onPress={handleDeleteTrip} />
            </View>
          ),
        }}
      />
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + spacing.huge }}>
        {/* En-tête : le voyage tel qu'il apparaît sur le tableau, bordé de la couleur de sa ligne. */}
        <View
          style={[
            styles.header,
            { backgroundColor: colors.board, borderBottomColor: lineColor(trip.color), paddingTop: headerHeight + spacing.xs },
          ]}>
          <View style={[styles.overscroll, { backgroundColor: colors.board }]} />
          <AppText variant="boardValue" tone="boardAccent">
            {departureLabel(trip.startDate, trip.endDate)}
          </AppText>
          <View style={styles.titleBlock}>
            <AppText variant="display" tone="board" accessibilityRole="header">
              {trip.destination}
            </AppText>
            {trip.country ? (
              <AppText variant="bodyStrong" tone="boardMuted">
                {trip.country}
              </AppText>
            ) : null}
          </View>
          <TripFields startDate={trip.startDate} endDate={trip.endDate} />
        </View>

        <View style={styles.body}>
          <SectionHeader
            title="Programme"
            subtitle={activitiesDoneLabel(doneCount, total)}
            action={<Button label="Ajouter" icon="add" size="sm" onPress={() => addActivity()} />}
          />
          <Itinerary
            trip={trip}
            onAdd={addActivity}
            onToggle={(activity) => {
              tapFeedback();
              void toggleActivity(trip.id, activity.id);
            }}
            onDelete={(activity) =>
              confirmAction(
                'Supprimer cette activité ?',
                `« ${activity.title} » sera définitivement supprimée.`,
                'Supprimer',
                () => void deleteActivity(trip.id, activity.id),
              )
            }
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  missing: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.md,
    borderBottomWidth: spacing.sm - spacing.xxs,
  },
  webHeaderButton: {
    marginRight: spacing.lg,
  },
  overscroll: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: -1000,
    height: 1000,
  },
  titleBlock: {
    gap: spacing.xxs,
    marginBottom: spacing.sm,
  },
  body: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxl,
    gap: spacing.xl,
  },
});
