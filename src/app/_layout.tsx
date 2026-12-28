import * as SplashScreen from 'expo-splash-screen';
import { Stack } from 'expo-router/stack';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform, View } from 'react-native';

import { NoticeBanner } from '@/components/ui/notice-banner';
import { TripsProvider, useTrips } from '@/context/trips-context';
import { onCover } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

// Garde l'écran de démarrage affiché jusqu'au chargement des voyages.
if (Platform.OS !== 'web') void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <TripsProvider>
      <AppNavigator />
    </TripsProvider>
  );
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
          headerTitleStyle: { fontWeight: '600' },
          headerShadowVisible: false,
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: colors.background },
        }}>
        <Stack.Screen name="index" options={{ headerShown: false, title: 'Accueil' }} />
        <Stack.Screen name="trip/new" options={{ presentation: 'modal', title: 'Nouveau voyage' }} />
        <Stack.Screen
          name="trip/[id]"
          options={{ headerTransparent: true, title: '', headerTintColor: onCover.text }}
        />
        <Stack.Screen name="trip/[id]/activity" options={{ presentation: 'modal', title: 'Nouvelle activité' }} />
      </Stack>
      <NoticeBanner />
    </View>
  );
}
