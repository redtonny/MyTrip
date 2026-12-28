import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { useTrips } from '@/context/trips-context';
import { radius, shadows, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

/** Bandeau flottant en bas de l'écran : erreurs d'enregistrement et informations. */
export function NoticeBanner() {
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const { notice, retrySave, dismissNotice } = useTrips();

  if (!notice) return null;

  const isError = notice.tone === 'error';

  return (
    <View
      pointerEvents="box-none"
      style={[styles.wrapper, { bottom: Math.max(insets.bottom, spacing.lg) }]}>
      <View
        accessibilityRole="alert"
        accessibilityLiveRegion="assertive"
        style={[
          styles.banner,
          { backgroundColor: colors.surface, borderColor: isError ? colors.danger : colors.border },
        ]}>
        <AppText variant="caption" tone={isError ? 'danger' : 'secondary'} style={styles.message}>
          {notice.message}
        </AppText>
        {notice.retry && (
          <Pressable
            onPress={retrySave}
            accessibilityRole="button"
            hitSlop={8}
            style={({ pressed }) => [styles.action, { backgroundColor: pressed ? colors.border : colors.surfaceMuted }]}>
            <AppText variant="caption" tone="accent">
              Réessayer
            </AppText>
          </Pressable>
        )}
        <Pressable onPress={dismissNotice} accessibilityRole="button" accessibilityLabel="Fermer le message" hitSlop={10}>
          <Icon name="close" size={14} color={colors.textTertiary} />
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
    borderRadius: radius.md,
    borderCurve: 'continuous',
    borderWidth: 1,
    boxShadow: shadows.raised,
  },
  message: {
    flex: 1,
  },
  action: {
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
  },
});
