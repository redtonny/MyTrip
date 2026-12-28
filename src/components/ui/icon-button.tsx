import { Pressable, StyleSheet } from 'react-native';

import { Icon, type IconName } from '@/components/ui/icon';
import { radius, sizes } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

type Props = {
  icon: IconName;
  label: string;
  onPress: () => void;
};

/** Bouton rond à une seule icône, posé sur le tableau des départs (ex. : supprimer le voyage). */
export function IconButton({ icon, label, onPress }: Props) {
  const colors = useTheme();

  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={label}
      android_ripple={{ color: colors.boardPressed, borderless: true }}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: pressed ? colors.boardPressed : colors.boardControl },
      ]}>
      <Icon name={icon} size={17} color={colors.boardText} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    width: sizes.iconButton,
    height: sizes.iconButton,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
