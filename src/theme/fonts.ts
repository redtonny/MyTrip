import { Barlow_400Regular } from '@expo-google-fonts/barlow/400Regular';
import { Barlow_500Medium } from '@expo-google-fonts/barlow/500Medium';
import { Barlow_600SemiBold } from '@expo-google-fonts/barlow/600SemiBold';
import { BarlowCondensed_600SemiBold } from '@expo-google-fonts/barlow-condensed/600SemiBold';
import { BarlowCondensed_700Bold } from '@expo-google-fonts/barlow-condensed/700Bold';

import { fontFamily } from '@/theme/tokens';

/**
 * Fichiers des polices, chargés au démarrage avec `useFonts` (fonctionne dans Expo Go).
 * Seules les graisses utilisées sont importées, pour ne pas alourdir l'application.
 */
export const fontAssets = {
  [fontFamily.regular]: Barlow_400Regular,
  [fontFamily.medium]: Barlow_500Medium,
  [fontFamily.semibold]: Barlow_600SemiBold,
  [fontFamily.condensed]: BarlowCondensed_600SemiBold,
  [fontFamily.condensedBold]: BarlowCondensed_700Bold,
};
