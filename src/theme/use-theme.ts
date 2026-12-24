import { useColorScheme } from 'react-native';

import { palette, type ThemeColors } from '@/theme/tokens';

/** Couleurs du thème clair ou sombre, selon le réglage du téléphone. */
export function useTheme(): ThemeColors {
  return useColorScheme() === 'dark' ? palette.dark : palette.light;
}
