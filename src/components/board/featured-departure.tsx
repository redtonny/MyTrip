import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { SplitFlap } from '@/components/board/split-flap';
import { TripFields } from '@/components/board/trip-fields';
import { AppText } from '@/components/ui/app-text';
import { spacing } from '@/theme/tokens';
import { toBoardLines } from '@/utils/board-lines';
import { departureLabel } from '@/utils/dates';

type Props = {
  /** Vide : la grille reste blanche (aperçu pendant la saisie). */
  destination: string;
  country?: string;
  startDate: string;
  endDate: string;
  /** Fait tourner les palettes à l'apparition. */
  animate?: boolean;
  /** Élément placé au bout de la ligne de statut (ex. : chevron). */
  trailing?: ReactNode;
};

/** Le prochain départ en grand : statut, destination en palettes, pays, puis départ, retour et durée. */
export function FeaturedDeparture({ destination, country, startDate, endDate, animate, trailing }: Props) {
  const name = destination.trim();

  return (
    <View style={styles.block}>
      <View style={styles.status}>
        <AppText variant="boardValue" tone="boardAccent" style={styles.grow}>
          {departureLabel(startDate, endDate)}
        </AppText>
        {trailing}
      </View>
      <View style={styles.name}>
        <SplitFlap lines={name ? toBoardLines(name) : ['']} animate={animate} />
        {country ? (
          <AppText variant="bodyStrong" tone="boardMuted" numberOfLines={1}>
            {country}
          </AppText>
        ) : null}
      </View>
      <TripFields startDate={startDate} endDate={endDate} />
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    gap: spacing.lg,
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  grow: {
    flex: 1,
  },
  name: {
    gap: spacing.sm,
  },
});
