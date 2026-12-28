import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { useTrips } from '@/context/trips-context';
import { radius, shadows, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

/** Bandeau flottant en bas de l'écran, sur fond de tableau : erreurs d'enregistrement et informations. */
export function NoticeBanner() {
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const { notice, retrySave, dismissNotice } = useTrips();

  if (!notice) return null;

  const isError = notice.tone === 'error';

  return (
    <View pointerEvents="box-none" style={[styles.wrapper, { bottom: Math.max(insets.bottom, spacing.lg) }]}>
      <View
        accessibilityRole="alert"
        accessibilityLiveRegion="assertive"
        style={[styles.banner, { backgroundColor: colors.board, borderColor: colors.boardBorder }]}>
        {/* Rouge : quelque chose a échoué. */}
        {isError && <View style={[styles.marker, { backgroundColor: colors.dangerFill }]} />}
        <AppText variant="small" tone="board" style={styles.message}>
          {notice.message}
        </AppText>
        {notice.retry && <Button label="Réessayer" size="sm" onPress={retrySave} />}
        <Pressable
          onPress={dismissNotice}
          accessibilityRole="button"
          accessibilityLabel="Fermer le message"
          hitSlop={10}
          style={styles.close}>
          <Icon name="close" size={14} color={colors.boardMuted} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    paddingLeft: spacing.lg,
    borderRadius: radius.panel,
    borderCurve: 'continuous',
    borderWidth: 1,
    boxShadow: shadows.banner,
    overflow: 'hidden',
  },
  marker: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: spacing.xs,
  },
  message: {
    flex: 1,
  },
  close: {
    padding: spacing.xs,
  },
});
