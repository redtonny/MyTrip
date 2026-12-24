import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActivityRow } from '@/components/trips/activity-row';
import { EmptyState } from '@/components/trips/empty-state';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { IconButton } from '@/components/ui/icon-button';
import { ProgressBar } from '@/components/ui/progress-bar';
import { SectionHeader } from '@/components/ui/section-header';
import { useTrip, useTrips } from '@/context/trips-context';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import { confirmAction } from '@/utils/confirm';
import { countdownLabel, durationLabel, formatDateRange, formatDayLabel, listDays } from '@/utils/dates';

export default function TripDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const trip = useTrip(id);
  const { deleteTrip, toggleActivity, deleteActivity } = useTrips();

  if (!trip) {
    return (
      <View style={[styles.missing, { paddingTop: insets.top + 80 }]}>
        <Stack.Screen options={{ headerTintColor: colors.text }} />
        <EmptyState icon="location" title="Voyage introuvable" message="Ce voyage a peut-être été supprimé." />
      </View>
    );
  }

  const days = listDays(trip.startDate, trip.endDate);
  const doneCount = trip.activities.filter((a) => a.done).length;
  const total = trip.activities.length;

  const addActivity = (day?: string) =>
    router.push({ pathname: '/trip/[id]/activity', params: day ? { id: trip.id, day } : { id: trip.id } });

  const handleDeleteTrip = () =>
    confirmAction(
      'Supprimer ce voyage ?',
      `${trip.destination} et ses activités seront définitivement supprimés.`,
      'Supprimer',
      () => {
        router.back();
        deleteTrip(trip.id);
      },
    );

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xxxl }}>
      <Stack.Screen
        options={{
          headerRight: () => (
            <IconButton
              icon="trash"
              label="Supprimer le voyage"
              onPress={handleDeleteTrip}
              color="#FFFFFF"
              background="rgba(255,255,255,0.2)"
            />
          ),
        }}
      />

      {/* En-tête coloré */}
      <View style={[styles.hero, { backgroundColor: trip.color, paddingTop: insets.top + 64 }]}>
        <View style={[styles.circle, styles.circleLarge]} />
        <View style={[styles.circle, styles.circleSmall]} />
        <View style={styles.pill}>
          <AppText variant="caption" tone="inverse">
            {countdownLabel(trip.startDate, trip.endDate)}
          </AppText>
        </View>
        <AppText variant="display" tone="inverse">
          {trip.destination}
        </AppText>
        {trip.country ? (
          <View style={styles.inline}>
            <Icon name="location" size={15} color="rgba(255,255,255,0.85)" />
            <AppText variant="callout" tone="inverse" style={styles.soft}>
              {trip.country}
            </AppText>
          </View>
        ) : null}
        <View style={styles.inline}>
          <Icon name="calendar" size={15} color="rgba(255,255,255,0.85)" />
          <AppText variant="callout" tone="inverse" style={styles.soft}>
            {formatDateRange(trip.startDate, trip.endDate)}
          </AppText>
        </View>
      </View>

      <View style={styles.body}>
        {/* Chiffres clés */}
        <View style={styles.stats}>
          <Stat label="Durée" value={durationLabel(trip.startDate, trip.endDate)} />
          <Stat label="Activités" value={String(total)} />
          <Stat label="Réalisées" value={String(doneCount)} />
        </View>

        {/* Activités */}
        <View style={styles.section}>
          <SectionHeader
            title="Activités"
            subtitle={total ? `${doneCount} sur ${total} réalisée${doneCount > 1 ? 's' : ''}` : 'Rien de prévu pour l’instant'}
          />
          {total > 0 && <ProgressBar progress={doneCount / total} color={colors.success} trackColor={colors.surfaceMuted} />}

          {total === 0 ? (
            <EmptyState
              icon="done"
              title="Programme vide"
              message="Ajoutez visites, restaurants et excursions jour par jour."
              action={<Button label="Ajouter une activité" icon="add" onPress={() => addActivity()} style={styles.stretch} />}
            />
          ) : (
            <>
              {days.map((day, index) => {
                const items = trip.activities.filter((a) => a.date === day);
                return (
                  <View key={day} style={styles.day}>
                    <View style={styles.dayHeader}>
                      <View style={[styles.dayBadge, { backgroundColor: colors.accentSoft }]}>
                        <AppText variant="caption" tone="accent">
                          Jour {index + 1}
                        </AppText>
                      </View>
                      <AppText variant="callout" tone="secondary">
                        {formatDayLabel(day)}
                      </AppText>
                    </View>
                    {items.length === 0 ? (
                      <AppText variant="caption" tone="tertiary" style={styles.nothing}>
                        Rien de prévu
                      </AppText>
                    ) : (
                      items.map((activity) => (
                        <ActivityRow
                          key={activity.id}
                          activity={activity}
                          onToggle={() => toggleActivity(trip.id, activity.id)}
                          onDelete={() =>
                            confirmAction('Supprimer cette activité ?', activity.title, 'Supprimer', () =>
                              deleteActivity(trip.id, activity.id),
                            )
                          }
                        />
                      ))
                    )}
                  </View>
                );
              })}
              <Button label="Ajouter une activité" icon="add" variant="secondary" onPress={() => addActivity()} />
            </>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  const colors = useTheme();
  return (
    <View style={[styles.stat, { backgroundColor: colors.surface }]}>
      <AppText variant="title">{value}</AppText>
      <AppText variant="caption" tone="secondary">
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  missing: {
    flex: 1,
    paddingHorizontal: spacing.xl,
  },
  hero: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxxl + spacing.lg,
    gap: spacing.sm,
    overflow: 'hidden',
    borderBottomLeftRadius: radius.xl,
    borderBottomRightRadius: radius.xl,
  },
  circle: {
    position: 'absolute',
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  circleLarge: {
    width: 300,
    height: 300,
    top: -100,
    right: -110,
  },
  circleSmall: {
    width: 160,
    height: 160,
    bottom: -70,
    left: -40,
  },
  pill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    marginBottom: spacing.xs,
  },
  inline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  soft: {
    opacity: 0.9,
  },
  body: {
    paddingHorizontal: spacing.xl,
    marginTop: -spacing.xxl,
    gap: spacing.xxl,
  },
  stats: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.lg,
    borderRadius: radius.lg,
    gap: 2,
    boxShadow: '0 6px 18px rgba(0, 0, 0, 0.08)',
  },
  section: {
    gap: spacing.lg,
  },
  day: {
    gap: spacing.sm,
  },
  dayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  dayBadge: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
  },
  nothing: {
    paddingLeft: spacing.xs,
  },
  stretch: {
    alignSelf: 'stretch',
    marginTop: spacing.md,
  },
});
