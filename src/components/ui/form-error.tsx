import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

/** Message d'erreur d'un formulaire entier (ex. : échec de l'enregistrement). */
export function FormError({ message }: { message: string }) {
  const colors = useTheme();

  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion="assertive"
      style={[styles.box, { backgroundColor: colors.dangerSoft }]}>
      <Icon name="close" size={14} color={colors.danger} />
      <AppText variant="small" tone="danger" style={styles.text}>
        {message}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.control,
    borderCurve: 'continuous',
    marginBottom: spacing.md,
  },
  text: {
    flex: 1,
  },
});
