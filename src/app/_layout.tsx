import { Stack } from 'expo-router/stack';
import { StatusBar } from 'expo-status-bar';

import { TripsProvider } from '@/context/trips-context';
import { onCover } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';

export default function RootLayout() {
  const colors = useTheme();

  return (
    <TripsProvider>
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
    </TripsProvider>
  );
}
