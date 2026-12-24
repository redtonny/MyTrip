import { StyleSheet, View } from 'react-native';

import { radius } from '@/theme/tokens';

type Props = {
  /** Entre 0 et 1. */
  progress: number;
  color: string;
  trackColor: string;
};

export function ProgressBar({ progress, color, trackColor }: Props) {
  const percent = Math.round(Math.min(Math.max(progress, 0), 1) * 100);

  return (
    <View
      style={[styles.track, { backgroundColor: trackColor }]}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: percent }}>
      <View style={[styles.fill, { backgroundColor: color, width: `${percent}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 8,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radius.pill,
  },
});
