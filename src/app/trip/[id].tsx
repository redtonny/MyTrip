import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActivityRow } from '@/components/trips/activity-row';
import { EmptyState } from '@/components/trips/empty-state';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { GroupedSection } from '@/components/ui/grouped-section';
import { Icon } from '@/components/ui/icon';
import { IconButton } from '@/components/ui/icon-button';
import { LoadingView } from '@/components/ui/loading-view';
import { ProgressBar } from '@/components/ui/progress-bar';
import { SectionHeader } from '@/components/ui/section-header';
import { useTrip, useTrips } from '@/context/trips-context';
import { onCover, radius, shadows, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import { coverGradient } from '@/utils/color';
import { confirmAction } from '@/utils/confirm';
import { countdownLabel, durationLabel, formatDateRange, formatDayLabel, listDays } from '@/utils/dates';
import { tapFeedback } from '@/utils/haptics';

export default function TripDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useTheme();
  const insets = useSafeAreaInsets();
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
          appearance="plain"
          icon="location"
          title="Voyage introuvable"
          message="Ce voyage a peut-être été supprimé."
          action={<Button label="Retour à l’accueil" variant="secondary" onPress={goHome} />}
        />
      </View>
    );
  }

  const days = listDays(trip.startDate, trip.endDate);
  const doneCount = trip.activities.filter((a) => a.done).length;
  const total = trip.activities.length;
  const remaining = total - doneCount;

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
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={{ paddingBottom: insets.bottom + spacing.huge }}>
      <StatusBar style="light" />
      <Stack.Screen
        options={{
          headerRight: () => (
            <IconButton icon="trash" label="Supprimer le voyage" onPress={handleDeleteTrip} color={onCover.text} background={onCover.chip} />
          ),
        }}
      />

      {/* Couverture */}
      <LinearGradient
        colors={coverGradient(trip.color)}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.hero, { paddingTop: insets.top + spacing.huge + spacing.lg }]}>
        <View style={[styles.circle, styles.circleLarge]} />
        <View style={[styles.circle, styles.circleSmall]} />
        <View style={[styles.chip, { backgroundColor: onCover.chip }]}>
          <AppText variant="caption" style={{ color: onCover.text }}>
            {countdownLabel(trip.startDate, trip.endDate)}
          </AppText>
        </View>
        <AppText variant="display" style={{ color: onCover.text }} accessibilityRole="header">
          {trip.destination}
        </AppText>
        <View style={styles.heroMeta}>
          {trip.country ? (
            <View style={styles.inline}>
              <Icon name="location" size={15} color={onCover.textMuted} />
              <AppText variant="callout" style={{ color: onCover.textMuted }}>
                {trip.country}
              </AppText>
            </View>
          ) : null}
          <View style={styles.inline}>
            <Icon name="calendar" size={15} color={onCover.textMuted} />
            <AppText variant="callout" style={{ color: onCover.textMuted }}>
              {formatDateRange(trip.startDate, trip.endDate)}
            </AppText>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.body}>
        {/* Chiffres clés */}
        <View style={[styles.stats, { backgroundColor: colors.surface }]}>
          <Stat label="Durée" value={durationLabel(trip.startDate, trip.endDate)} />
          <View style={[styles.statDivider, { backgroundColor: colors.separator }]} />
          <Stat label="Activités" value={String(total)} />
          <View style={[styles.statDivider, { backgroundColor: colors.separator }]} />
          <Stat label="À faire" value={String(remaining)} />
        </View>

        {/* Activités */}
        <View style={styles.section}>
          <SectionHeader
            title="Programme"
            subtitle={
              total
                ? doneCount === total
                  ? 'Tout est réalisé, bravo !'
                  : `${doneCount} sur ${total} réalisée${doneCount > 1 ? 's' : ''}`
                : 'Rien de prévu pour l’instant'
            }
            action={
              total > 0 ? <Button label="Ajouter" icon="add" size="sm" variant="ghost" onPress={() => addActivity()} /> : undefined
            }
          />
          {total > 0 && <ProgressBar progress={doneCount / total} color={colors.success} trackColor={colors.surfaceMuted} />}

          {total === 0 ? (
            <EmptyState
              icon="done"
              title="Programme vide"
              message="Ajoutez visites, restaurants et excursions, jour par jour."
              action={<Button label="Ajouter une activité" icon="add" onPress={() => addActivity()} />}
            />
          ) : (
            days.map((day, index) => {
              const items = trip.activities.filter((a) => a.date === day);
              return (
                <View key={day} style={styles.day}>
                  <View style={styles.dayHeader}>
                    <View style={[styles.dayBadge, { backgroundColor: colors.accentSoft }]}>
                      <AppText variant="caption" tone="accent">
                        Jour {index + 1}
                      </AppText>
                    </View>
                    <AppText variant="callout" tone="secondary" style={styles.dayLabel}>
                      {formatDayLabel(day)}
                    </AppText>
                    {items.length > 0 && (
                      <AppText variant="caption" tone="tertiary">
                        {items.filter((a) => a.done).length}/{items.length}
                      </AppText>
                    )}
                  </View>

                  {items.length === 0 ? (
                    <Pressable
                      onPress={() => addActivity(day)}
                      accessibilityRole="button"
                      accessibilityLabel={`Ajouter une activité le ${formatDayLabel(day)}`}
                      android_ripple={{ color: colors.accentSoft }}
                      style={({ pressed }) => [
                        styles.emptyDay,
                        { borderColor: colors.border, backgroundColor: pressed ? colors.accentSoft : 'transparent' },
                      ]}>
                      <Icon name="add" size={14} color={colors.textTertiary} />
                      <AppText variant="caption" tone="tertiary">
                        Rien de prévu · ajouter une activité
                      </AppText>
                    </Pressable>
                  ) : (
                    <GroupedSection>
                      {items.map((activity) => (
                        <ActivityRow
                          key={activity.id}
                          activity={activity}
                          onToggle={() => {
                            tapFeedback();
                            void toggleActivity(trip.id, activity.id);
                          }}
                          onDelete={() =>
                            confirmAction(
                              'Supprimer cette activité ?',
                              `« ${activity.title} » sera définitivement supprimée.`,
                              'Supprimer',
                              () => void deleteActivity(trip.id, activity.id),
                            )
                          }
                        />
                      ))}
                    </GroupedSection>
                  )}
                </View>
              );
            })
          )}
        </View>
      </View>
    </ScrollView>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <AppText variant="subtitle" style={styles.numeric}>
        {value}
      </AppText>
      <AppText variant="caption" tone="secondary">
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  missing: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  hero: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.huge + spacing.lg,
    gap: spacing.sm,
    overflow: 'hidden',
    borderBottomLeftRadius: radius.xl,
    borderBottomRightRadius: radius.xl,
  },
  circle: {
    position: 'absolute',
    borderRadius: radius.pill,
    backgroundColor: onCover.decoration,
  },
  circleLarge: {
    width: 320,
    height: 320,
    top: -110,
    right: -120,
  },
  circleSmall: {
    width: 170,
    height: 170,
    bottom: -80,
    left: -50,
  },
  chip: {
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    marginBottom: spacing.xs,
  },
  heroMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: spacing.lg,
    rowGap: spacing.xs,
  },
  inline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  body: {
    paddingHorizontal: spacing.xl,
    marginTop: -spacing.xxxl,
    gap: spacing.xxl,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    paddingVertical: spacing.lg,
    boxShadow: shadows.raised,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xxs,
  },
  statDivider: {
    width: StyleSheet.hairlineWidth,
    alignSelf: 'stretch',
  },
  numeric: {
    fontVariant: ['tabular-nums'],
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
  dayLabel: {
    flex: 1,
  },
  dayBadge: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xxs + 1,
  },
  emptyDay: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderStyle: 'dashed',
    overflow: 'hidden',
  },
});
