import { Pressable, StyleSheet, View } from 'react-native';

import { FeaturedDeparture } from '@/components/board/featured-departure';
import { SplitFlap } from '@/components/board/split-flap';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { lineColor, radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import type { Trip } from '@/types/trip';
import { departureLabel, departureShort, formatDateRange, formatShortDate, parseISODate } from '@/utils/dates';

type Props = {
  /** Voyages à venir ou en cours, triés par date de départ. Le premier est affiché en grand. */
  upcoming: Trip[];
  /** Voyages terminés, du plus récent au plus ancien. */
  past: Trip[];
  onOpen: (id: string) => void;
  onCreate: () => void;
};

/** L'accueil : un tableau des départs. Le prochain voyage en palettes, les suivants en lignes, puis les voyages terminés. */
export function DepartureBoard({ upcoming, past, onOpen, onCreate }: Props) {
  const colors = useTheme();
  const [next, ...later] = upcoming;

  return (
    <View>
      <View style={styles.appBar}>
        <AppText variant="brand" tone="board" accessibilityRole="header">
          PocketTrip
        </AppText>
        {next && <Button label="Nouveau voyage" icon="add" size="sm" onPress={onCreate} />}
      </View>

      {next ? (
        <Pressable
          onPress={() => onOpen(next.id)}
          accessibilityRole="button"
          accessibilityLabel={`${next.destination}${next.country ? `, ${next.country}` : ''}. ${departureLabel(next.startDate, next.endDate)}, ${formatDateRange(next.startDate, next.endDate)}.`}
          accessibilityHint="Ouvre le programme du voyage"
          style={({ pressed }) => [styles.next, pressed && { backgroundColor: colors.boardPressed }]}>
          <FeaturedDeparture
            key={next.id}
            destination={next.destination}
            country={next.country}
            startDate={next.startDate}
            endDate={next.endDate}
            animate
            trailing={<Icon name="chevron" size={14} color={colors.boardMuted} />}
          />
        </Pressable>
      ) : (
        <View style={styles.empty}>
          <SplitFlap lines={['AUCUN', 'DÉPART']} animate accessibilityLabel="Aucun départ prévu" />
          <AppText variant="body" tone="boardMuted">
            Choisissez une destination et des dates, puis préparez le programme jour par jour.
          </AppText>
          <Button label="Nouveau voyage" icon="add" onPress={onCreate} />
        </View>
      )}

      {later.length > 0 && (
        <View style={[styles.rows, { borderBottomColor: colors.boardLine }]}>
          {later.map((trip) => (
            <BoardRow
              key={trip.id}
              trip={trip}
              status={departureShort(trip.startDate, trip.endDate)}
              statusTone="boardAccent"
              onPress={() => onOpen(trip.id)}
            />
          ))}
        </View>
      )}

      {past.length > 0 && (
        <View style={styles.pastGroup}>
          <AppText variant="heading" tone="board" accessibilityRole="header" style={styles.groupTitle}>
            Voyages terminés
          </AppText>
          <View style={[styles.rows, { borderBottomColor: colors.boardLine }]}>
            {past.map((trip) => (
              <BoardRow
                key={trip.id}
                trip={trip}
                // Pour un voyage passé, l'année compte plus que le statut, déjà donné par le titre.
                status={String(parseISODate(trip.startDate).getFullYear())}
                statusTone="boardMuted"
                onPress={() => onOpen(trip.id)}
              />
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

type RowProps = {
  trip: Trip;
  status: string;
  statusTone: 'boardAccent' | 'boardMuted';
  onPress: () => void;
};

/** Une ligne du tableau : couleur du voyage, date de départ, destination, statut. */
function BoardRow({ trip, status, statusTone, onPress }: RowProps) {
  const colors = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${trip.destination}, ${formatDateRange(trip.startDate, trip.endDate)}. ${departureLabel(trip.startDate, trip.endDate)}.`}
      style={({ pressed }) => [
        styles.row,
        { borderTopColor: colors.boardLine },
        pressed && { backgroundColor: colors.boardPressed },
      ]}>
      <View style={[styles.tab, { backgroundColor: lineColor(trip.color) }]} />
      <AppText variant="boardValue" tone="boardMuted" style={styles.date} numberOfLines={1}>
        {formatShortDate(trip.startDate)}
      </AppText>
      <AppText variant="boardValue" tone="board" style={styles.grow} numberOfLines={1}>
        {trip.destination}
      </AppText>
      <AppText variant="boardValue" tone={statusTone}>
        {status}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  appBar: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  next: {
    marginHorizontal: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    borderRadius: radius.control,
    borderCurve: 'continuous',
  },
  empty: {
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  rows: {
    marginTop: spacing.xs,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  pastGroup: {
    marginTop: spacing.xxxl,
  },
  groupTitle: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  row: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  tab: {
    width: spacing.xs,
    height: 28,
    borderRadius: spacing.xxs,
  },
  date: {
    width: 76,
  },
  grow: {
    flex: 1,
  },
});
