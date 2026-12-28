import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useKeyboardHeight } from '@/hooks/use-keyboard-height';
import { spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

type Props = {
  children: ReactNode;
  /** Bouton principal, toujours visible au-dessus du clavier. */
  footer: ReactNode;
};

/**
 * Mise en page des formulaires : contenu défilant + barre d'action fixe en bas.
 * Quand le clavier s'ouvre, la barre remonte juste au-dessus (iOS et Android).
 */
export function FormScreen({ children, footer }: Props) {
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const keyboardHeight = useKeyboardHeight();

  const bottomSpace = keyboardHeight > 0 ? keyboardHeight + spacing.md : Math.max(insets.bottom, spacing.lg);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Les formulaires s'ouvrent parfois au-dessus d'un écran à barre d'état claire. */}
      <StatusBar style="auto" />
      <ScrollView
        style={styles.root}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}>
        {children}
      </ScrollView>
      <View
        style={[
          styles.footer,
          { paddingBottom: bottomSpace, backgroundColor: colors.background, borderTopColor: colors.separator },
        ]}>
        {footer}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    paddingTop: spacing.xl,
    gap: spacing.xxl,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
