import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { Stack } from 'expo-router/stack';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform, View } from 'react-native';

import { NoticeBanner } from '@/components/ui/notice-banner';
import { TripsProvider, useTrips } from '@/context/trips-context';
import { fontAssets } from '@/theme/fonts';
import { fontFamily } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

// Garde l'écran de démarrage affiché jusqu'au chargement des polices et des voyages.
if (Platform.OS !== 'web') void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // Les polices sont incluses dans l'app : le chargement est quasi immédiat.
  // En cas d'échec, l'app s'affiche quand même, avec les polices du système.
  const [fontsLoaded, fontError] = useFonts(fontAssets);

  return <TripsProvider>{fontsLoaded || fontError ? <AppNavigator /> : null}</TripsProvider>;
}

function AppNavigator() {
  const colors = useTheme();
  const { status } = useTrips();

  useEffect(() => {
    if (Platform.OS === 'web') return;
    if (status !== 'loading') {
      SplashScreen.hide();
      return;
    }
    // Sécurité : si la lecture traîne, on montre l'indicateur de chargement de l'app.
    const timer = setTimeout(() => SplashScreen.hide(), 3000);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerTitleStyle: { fontFamily: fontFamily.semibold },
          headerShadowVisible: false,
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: colors.background },
        }}>
        <Stack.Screen name="index" options={{ headerShown: false, title: 'Accueil' }} />
        <Stack.Screen name="trip/new" options={{ presentation: 'modal', title: 'Nouveau voyage' }} />
        <Stack.Screen
          name="trip/[id]"
          options={{
            // L'en-tête flotte sur le tableau : sans fond (sinon le fond global ci-dessus s'applique).
            headerTransparent: true,
            headerStyle: { backgroundColor: 'transparent' },
            title: '',
            headerTintColor: colors.boardText,
          }}
        />
        <Stack.Screen name="trip/[id]/activity" options={{ presentation: 'modal', title: 'Nouvelle activité' }} />
      </Stack>
      <NoticeBanner />
    </View>
  );
}
