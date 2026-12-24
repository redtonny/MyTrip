import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { ProgressBar } from '@/components/ui/progress-bar';
import { radius, spacing } from '@/theme/tokens';
import { countdownLabel, durationLabel, formatDateRange } from '@/utils/dates';

type Props = {
  destination: string;
  country?: string;
  startDate: string;
  endDate: string;
  color: string;
  activityCount: number;
  doneCount: number;
  overline?: string;
};

/** Grande carte colorée du prochain voyage (aussi utilisée comme aperçu à la création). */
export function FeaturedTripCard({
  destination,
  country,
  startDate,
  endDate,
  color,
  activityCount,
  doneCount,
  overline = 'Prochain départ',
}: Props) {
  return (
    <View style={[styles.card, { backgroundColor: color }]}>
      {/* Formes décoratives */}
      <View style={[styles.circle, styles.circleLarge]} />
      <View style={[styles.circle, styles.circleSmall]} />

      <View style={styles.topRow}>
        <AppText variant="overline" tone="inverse" style={styles.overline}>
          {overline}
        </AppText>
        <View style={styles.pill}>
          <AppText variant="caption" tone="inverse">
            {countdownLabel(startDate, endDate)}
          </AppText>
        </View>
      </View>

      <View style={styles.titleBlock}>
        <AppText variant="display" tone="inverse" numberOfLines={2}>
          {destination || 'Votre destination'}
        </AppText>
        {country ? (
          <View style={styles.inline}>
            <Icon name="location" size={14} color="rgba(255,255,255,0.85)" />
            <AppText variant="callout" tone="inverse" style={styles.soft}>
              {country}
            </AppText>
          </View>
        ) : null}
      </View>

      <View style={styles.footer}>
        <View style={styles.inline}>
          <Icon name="calendar" size={14} color="rgba(255,255,255,0.85)" />
          <AppText variant="callout" tone="inverse" style={styles.soft}>
            {formatDateRange(startDate, endDate)} · {durationLabel(startDate, endDate)}
          </AppText>
        </View>
        <View style={styles.progress}>
          <ProgressBar
            progress={activityCount ? doneCount / activityCount : 0}
            color="#FFFFFF"
            trackColor="rgba(255,255,255,0.25)"
          />
          <AppText variant="caption" tone="inverse" style={styles.soft}>
            {activityCount === 0
              ? 'Aucune activité prévue'
              : `${doneCount} sur ${activityCount} activité${activityCount > 1 ? 's' : ''} réalisée${doneCount > 1 ? 's' : ''}`}
          </AppText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    padding: spacing.xxl,
    minHeight: 260,
    overflow: 'hidden',
    justifyContent: 'space-between',
    gap: spacing.xl,
    boxShadow: '0 12px 28px rgba(0, 0, 0, 0.18)',
  },
  circle: {
    position: 'absolute',
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  circleLarge: {
    width: 260,
    height: 260,
    top: -90,
    right: -80,
  },
  circleSmall: {
    width: 140,
    height: 140,
    bottom: -50,
    right: 40,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  overline: {
    opacity: 0.85,
  },
  pill: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  titleBlock: {
    gap: spacing.xs,
  },
  inline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  soft: {
    opacity: 0.9,
  },
  footer: {
    gap: spacing.md,
  },
  progress: {
    gap: spacing.sm,
  },
});
