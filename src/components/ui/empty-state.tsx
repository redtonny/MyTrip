import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { spacing } from '@/theme/tokens';

type Props = {
  title: string;
  message: string;
  action?: ReactNode;
};

/** Écran sans contenu : ce qui se passe, puis ce qu'on peut faire. */
export function EmptyState({ title, message, action }: Props) {
  return (
    <View style={styles.box}>
      <AppText variant="title" accessibilityRole="header">
        {title}
      </AppText>
      <AppText variant="body" tone="secondary">
        {message}
      </AppText>
      {action && <View style={styles.action}>{action}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    gap: spacing.sm,
    maxWidth: 420,
  },
  action: {
    marginTop: spacing.lg,
  },
});
