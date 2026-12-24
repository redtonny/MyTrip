import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon, type IconName } from '@/components/ui/icon';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

type Props = {
  icon: IconName;
  title: string;
  message: string;
  action?: ReactNode;
  /** `card` : encadré (dans une liste). `plain` : sans cadre (écran entier). */
  appearance?: 'card' | 'plain';
};

/** État vide : une icône dans des cercles concentriques, un titre, une phrase et une action. */
export function EmptyState({ icon, title, message, action, appearance = 'card' }: Props) {
  const colors = useTheme();

  return (
    <View
      style={[
        styles.box,
        appearance === 'card' && [styles.card, { backgroundColor: colors.surface, borderColor: colors.border }],
      ]}>
      <View style={[styles.ringOuter, { backgroundColor: colors.accentSoft }]}>
        <View style={[styles.ringInner, { backgroundColor: colors.surface }]}>
          <Icon name={icon} size={26} color={colors.accent} />
        </View>
      </View>
      <View style={styles.text}>
        <AppText variant="subtitle" style={styles.center}>
          {title}
        </AppText>
        <AppText variant="body" tone="secondary" style={styles.center}>
          {message}
        </AppText>
      </View>
      {action && <View style={styles.action}>{action}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.xxxl,
    paddingHorizontal: spacing.xxl,
  },
  card: {
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    borderWidth: 1.5,
    borderStyle: 'dashed',
  },
  ringOuter: {
    width: 88,
    height: 88,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringInner: {
    width: 56,
    height: 56,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    gap: spacing.sm,
    maxWidth: 300,
  },
  center: {
    textAlign: 'center',
  },
  action: {
    alignSelf: 'stretch',
    marginTop: spacing.xs,
  },
});
