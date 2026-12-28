import { Children, Fragment, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

type Props = {
  label?: string;
  footer?: string;
  /** Message d'erreur affiché sous le groupe (remplace `footer`). */
  error?: string;
  children: ReactNode;
};

/** Groupe de lignes sur une même surface, séparées par un trait fin (style « réglages »). */
export function GroupedSection({ label, footer, error, children }: Props) {
  const colors = useTheme();
  const rows = Children.toArray(children);

  return (
    <View style={styles.wrapper}>
      {label && (
        <AppText variant="caption" tone="secondary" style={styles.label}>
          {label}
        </AppText>
      )}
      <View style={[styles.group, { backgroundColor: colors.surface, borderColor: error ? colors.danger : colors.border }]}>
        {rows.map((row, index) => (
          <Fragment key={index}>
            {index > 0 && <View style={[styles.separator, { backgroundColor: colors.separator }]} />}
            {row}
          </Fragment>
        ))}
      </View>
      {error ? (
        <View accessibilityLiveRegion="polite">
          <AppText variant="caption" tone="danger" style={styles.label}>
            {error}
          </AppText>
        </View>
      ) : footer ? (
        <AppText variant="caption" tone="tertiary" style={styles.label}>
          {footer}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  label: {
    marginLeft: spacing.xxs,
  },
  group: {
    borderRadius: radius.md,
    borderCurve: 'continuous',
    borderWidth: 1,
    overflow: 'hidden',
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: spacing.lg,
  },
});
