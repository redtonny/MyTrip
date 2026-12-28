import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

type Props = {
  message?: string;
};

/** Écran d'attente centré (pendant le chargement des voyages). */
export function LoadingView({ message = 'Chargement de vos voyages…' }: Props) {
  const colors = useTheme();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background }]}
      accessibilityRole="progressbar"
      accessibilityLabel={message}
      accessibilityState={{ busy: true }}>
      <ActivityIndicator size="large" color={colors.text} />
      <AppText variant="bodyStrong" tone="secondary">
        {message}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
    padding: spacing.xl,
  },
});
