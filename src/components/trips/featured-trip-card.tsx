import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { ProgressBar } from '@/components/ui/progress-bar';
import { onCover, radius, shadows, spacing } from '@/theme/tokens';
import { coverGradient } from '@/utils/color';
import { countdownLabel, daysBetween, formatDateRange } from '@/utils/dates';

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

/** Grande carte « couverture » du prochain voyage (aussi utilisée comme aperçu à la création). */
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
  const days = Math.max(daysBetween(startDate, endDate) + 1, 0);
  const nights = Math.max(days - 1, 0);

  return (
    <View style={styles.shadow}>
      <LinearGradient colors={coverGradient(color)} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
        {/* Décor : cercles et grand avion en filigrane */}
        <View style={[styles.circle, styles.circleLarge]} />
        <View style={[styles.circle, styles.circleSmall]} />
        <View style={styles.watermark} pointerEvents="none">
          <Icon name="plane" size={120} color={onCover.decoration} />
        </View>

        <View style={styles.topRow}>
          <AppText variant="overline" style={{ color: onCover.textMuted }}>
            {overline}
          </AppText>
          <View style={[styles.chip, { backgroundColor: onCover.chip }]}>
            <AppText variant="caption" style={{ color: onCover.text }}>
              {countdownLabel(startDate, endDate)}
            </AppText>
          </View>
        </View>

        <View style={styles.titleBlock}>
          <AppText variant="display" style={{ color: onCover.text }} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.7}>
            {destination || 'Votre destination'}
          </AppText>
          <View style={styles.inline}>
            <Icon name="location" size={14} color={onCover.textMuted} />
            <AppText variant="callout" style={{ color: onCover.textMuted }} numberOfLines={1}>
              {country || 'Pays'}
            </AppText>
          </View>
        </View>

        {/* Panneau d'infos */}
        <View style={[styles.panel, { backgroundColor: onCover.panel }]}>
          <View style={styles.panelRow}>
            <Info label="Dates" value={formatDateRange(startDate, endDate)} grow />
            <View style={[styles.divider, { backgroundColor: onCover.track }]} />
            <Info label="Durée" value={days > 0 ? `${days} j · ${nights} nuit${nights > 1 ? 's' : ''}` : '—'} />
          </View>
          <View style={styles.progress}>
            <ProgressBar
              progress={activityCount ? doneCount / activityCount : 0}
              color={onCover.text}
              trackColor={onCover.track}
            />
            <AppText variant="caption" style={{ color: onCover.textMuted }}>
              {activityCount === 0
                ? 'Aucune activité prévue pour l’instant'
                : `${doneCount} sur ${activityCount} activité${activityCount > 1 ? 's' : ''} réalisée${doneCount > 1 ? 's' : ''}`}
            </AppText>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

function Info({ label, value, grow }: { label: string; value: string; grow?: boolean }) {
  return (
    <View style={[styles.info, grow && styles.grow]}>
      <AppText variant="overline" style={{ color: onCover.textMuted }}>
        {label}
      </AppText>
      <AppText variant="callout" style={{ color: onCover.text }} numberOfLines={1}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: {
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    boxShadow: shadows.cover,
  },
  card: {
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    padding: spacing.xl,
    gap: spacing.xxl,
    overflow: 'hidden',
  },
  circle: {
    position: 'absolute',
    borderRadius: radius.pill,
    backgroundColor: onCover.decoration,
  },
  circleLarge: {
    width: 280,
    height: 280,
    top: -110,
    right: -90,
  },
  circleSmall: {
    width: 150,
    height: 150,
    bottom: -60,
    left: -50,
  },
  watermark: {
    position: 'absolute',
    top: spacing.xxxl,
    right: -spacing.lg,
    transform: [{ rotate: '-12deg' }],
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chip: {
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
  panel: {
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    padding: spacing.lg,
    gap: spacing.lg,
  },
  panelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  divider: {
    width: StyleSheet.hairlineWidth * 2,
    alignSelf: 'stretch',
  },
  info: {
    gap: spacing.xxs,
  },
  grow: {
    flex: 1,
  },
  progress: {
    gap: spacing.sm,
  },
});
