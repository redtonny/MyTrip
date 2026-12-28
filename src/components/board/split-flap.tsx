import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { boardGrid, fontFamily, radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import { chars } from '@/utils/board-lines';

/** Caractères qui défilent sur les palettes avant l'arrêt. */
const FLAP_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
/** Durée d'un tour de palette, en millisecondes. */
const TICK_MS = 55;

/** Tour auquel la palette (ligne, colonne) s'arrête : de gauche à droite, la ligne suivante un peu après. */
function settleTick(row: number, column: number): number {
  return 3 + column + row * 2;
}

/** Caractère affiché pendant le défilement (pseudo-aléatoire, mais stable d'un rendu à l'autre). */
function flapChar(tick: number, row: number, column: number): string {
  return FLAP_CHARS[(tick * 7 + column * 5 + row * 11) % FLAP_CHARS.length];
}

/** Compte les tours de palettes jusqu'à `lastTick`, puis s'arrête. Sans animation : directement au dernier tour. */
function useFlapTicks(enabled: boolean, lastTick: number): number {
  const [tick, setTick] = useState(() => (enabled ? 0 : lastTick));

  useEffect(() => {
    if (!enabled) return;
    const timer = setInterval(() => setTick((current) => Math.min(current + 1, lastTick)), TICK_MS);
    const stop = setTimeout(() => clearInterval(timer), TICK_MS * (lastTick + 2));
    return () => {
      clearInterval(timer);
      clearTimeout(stop);
    };
  }, [enabled, lastTick]);

  return enabled ? tick : lastTick;
}

type Props = {
  /** Lignes déjà découpées (voir `toBoardLines` dans utils/board-lines). */
  lines: string[];
  columns?: number;
  /** Fait tourner les palettes avant qu'elles s'arrêtent sur le texte, une fois, à l'apparition. */
  animate?: boolean;
  /** Texte lu par les lecteurs d'écran. Sans lui, le tableau est ignoré (le texte est donné ailleurs). */
  accessibilityLabel?: string;
};

/**
 * Le texte affiché en palettes, comme sur un tableau des départs d'aéroport.
 * La grille a toujours `columns` palettes par ligne ; les cases vides restent visibles.
 */
export function SplitFlap({ lines, columns = boardGrid.columns, animate = false, accessibilityLabel }: Props) {
  const { width: windowWidth } = useWindowDimensions();
  // Largeur estimée avant la première mesure, corrigée par onLayout.
  const [width, setWidth] = useState(windowWidth - 2 * spacing.lg);
  const reduceMotion = useReducedMotion();

  const rows = (lines.length ? lines : ['']).map((line) => {
    const cells = chars(line).slice(0, columns);
    return [...cells, ...Array<string>(columns - cells.length).fill(' ')];
  });
  const lastTick = settleTick(rows.length - 1, columns - 1);
  const tick = useFlapTicks(animate && !reduceMotion, lastTick);

  const tileWidth = Math.max(Math.min(boardGrid.maxTile, (width - boardGrid.gap * (columns - 1)) / columns), 1);
  const tileHeight = Math.round(tileWidth * boardGrid.ratio);
  const fontSize = Math.round(tileWidth * 1.05);

  return (
    <View
      onLayout={(event) => {
        const measured = event.nativeEvent.layout.width;
        if (Math.abs(measured - width) > 0.5) setWidth(measured);
      }}
      accessible={!!accessibilityLabel}
      accessibilityLabel={accessibilityLabel}
      accessibilityElementsHidden={!accessibilityLabel}
      importantForAccessibility={accessibilityLabel ? 'yes' : 'no-hide-descendants'}
      style={styles.board}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((char, column) => (
            <Tile
              key={column}
              char={char === ' ' || tick >= settleTick(rowIndex, column) ? char : flapChar(tick, rowIndex, column)}
              width={tileWidth}
              height={tileHeight}
              fontSize={fontSize}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

type TileProps = {
  char: string;
  width: number;
  height: number;
  fontSize: number;
};

/** Une palette : deux moitiés de teintes légèrement différentes, séparées par la charnière. */
function Tile({ char, width, height, fontSize }: TileProps) {
  const colors = useTheme();

  return (
    <View style={[styles.tile, { width, height, backgroundColor: colors.tileBottom }]}>
      <View style={[styles.tileTop, { height: height / 2, backgroundColor: colors.tileTop }]} />
      {/* La grille ne peut pas s'agrandir : la taille suit la largeur de l'écran, pas le réglage du texte. */}
      <Text allowFontScaling={false} style={[styles.char, { fontSize, lineHeight: height, color: colors.boardText }]}>
        {char}
      </Text>
      <View style={[styles.hinge, { top: height / 2 - 0.5, backgroundColor: colors.tileSplit }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    gap: boardGrid.gap + 1,
  },
  row: {
    flexDirection: 'row',
    gap: boardGrid.gap,
  },
  tile: {
    borderRadius: radius.tile,
    overflow: 'hidden',
  },
  tileTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  char: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    textAlign: 'center',
    fontFamily: fontFamily.condensedBold,
    includeFontPadding: false,
  },
  hinge: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
  },
});
