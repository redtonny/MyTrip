import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

type Props = {
  onPress: () => void;
};

/** Invitation en pointillés à planifier un autre voyage (fin de liste de l'accueil). */
export function AddTripTile({ onPress }: Props) {
  const colors = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Planifier un nouveau voyage"
      android_ripple={{ color: colors.accentSoft }}
      style={({ pressed }) => [
        styles.tile,
        { borderColor: colors.border, backgroundColor: pressed ? colors.accentSoft : 'transparent' },
      ]}>
      <View style={[styles.icon, { backgroundColor: colors.accentSoft }]}>
        <Icon name="add" size={20} color={colors.accent} />
      </View>
      <View style={styles.text}>
        <AppText variant="headline">Planifier un voyage</AppText>
        <AppText variant="caption" tone="secondary">
          Destination, dates et programme jour par jour
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    overflow: 'hidden',
  },
  icon: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    gap: spacing.xxs,
  },
});
