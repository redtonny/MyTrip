import { Fragment } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ActivityRow } from '@/components/trips/activity-row';
import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { lineColor, radius, sizes, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import type { Activity, Trip } from '@/types/trip';
import { formatDayLabel, formatFullDay, listDays, todayISO } from '@/utils/dates';

type Props = {
  trip: Trip;
  onAdd: (day: string) => void;
  onToggle: (activity: Activity) => void;
  onDelete: (activity: Activity) => void;
};

/** Le programme dessiné comme une ligne de transport : une station par jour, les activités en arrêts. */
export function Itinerary({ trip, onAdd, onToggle, onDelete }: Props) {
  const colors = useTheme();
  const line = lineColor(trip.color);
  const days = listDays(trip.startDate, trip.endDate);
  const today = todayISO();

  return (
    <View>
      {days.map((day, index) => {
        const items = trip.activities.filter((a) => a.date === day);
        const allDone = items.length > 0 && items.every((a) => a.done);
        const isLast = index === days.length - 1;

        return (
          <View key={day} style={styles.day}>
            {/* Le rail relie le centre de cette station à celui de la suivante. */}
            <View style={styles.track}>
              {!isLast && <View style={[styles.rail, { backgroundColor: line }]} />}
              <View
                style={[styles.node, { borderColor: line, backgroundColor: allDone ? line : colors.background }]}
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
              />
            </View>

            <View style={[styles.body, !isLast && styles.bodySpaced]}>
              <View style={styles.header}>
                <AppText variant="heading" accessibilityRole="header">
                  Jour {index + 1}
                </AppText>
                <AppText variant="small" tone="secondary" style={styles.grow} numberOfLines={1}>
                  {formatDayLabel(day)}
                </AppText>
                {day === today && (
                  <View style={[styles.today, { backgroundColor: colors.board }]}>
                    <AppText variant="label" tone="boardAccent">
                      Aujourd’hui
                    </AppText>
                  </View>
                )}
              </View>

              {items.length === 0 ? (
                <Pressable
                  onPress={() => onAdd(day)}
                  accessibilityRole="button"
                  accessibilityLabel={`Ajouter une activité le ${formatFullDay(day)}`}
                  style={({ pressed }) => [styles.emptyDay, { opacity: pressed ? 0.6 : 1 }]}>
                  <Icon name="add" size={14} color={colors.textSecondary} />
                  <AppText variant="label" tone="secondary">
                    Rien de prévu. Ajouter une activité
                  </AppText>
                </Pressable>
              ) : (
                <View>
                  {items.map((activity, position) => (
                    <Fragment key={activity.id}>
                      {position > 0 && <View style={[styles.separator, { backgroundColor: colors.separator }]} />}
                      <ActivityRow
                        activity={activity}
                        onToggle={() => onToggle(activity)}
                        onDelete={() => onDelete(activity)}
                      />
                    </Fragment>
                  ))}
                </View>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const RAIL_WIDTH = spacing.xs;
/** Le titre du jour fait 24 pt de haut : la station est centrée dessus. */
const NODE_TOP = (24 - sizes.node) / 2;
const NODE_CENTER = NODE_TOP + sizes.node / 2;

const styles = StyleSheet.create({
  day: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  track: {
    width: sizes.node,
  },
  rail: {
    position: 'absolute',
    left: (sizes.node - RAIL_WIDTH) / 2,
    width: RAIL_WIDTH,
    top: NODE_CENTER,
    bottom: -NODE_CENTER,
  },
  node: {
    marginTop: NODE_TOP,
    width: sizes.node,
    height: sizes.node,
    borderRadius: radius.pill,
    borderWidth: RAIL_WIDTH,
  },
  body: {
    flex: 1,
  },
  bodySpaced: {
    paddingBottom: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 24,
  },
  grow: {
    flex: 1,
  },
  today: {
    borderRadius: radius.tile,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
  },
  emptyDay: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 44,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: sizes.check + spacing.md - 2,
  },
});
