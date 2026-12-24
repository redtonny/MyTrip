import { Pressable, StyleSheet } from 'react-native';

import { Icon, type IconName } from '@/components/ui/icon';
import { radius } from '@/theme/tokens';

type Props = {
  icon: IconName;
  label: string;
  onPress: () => void;
  color: string;
  background: string;
};

/** Bouton rond avec une seule icône (retour, supprimer…). */
export function IconButton({ icon, label, onPress, color, background }: Props) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.base, { backgroundColor: background, opacity: pressed ? 0.7 : 1 }]}>
      <Icon name={icon} size={18} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
