import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FeaturedTripCard } from '@/components/trips/featured-trip-card';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { DateField } from '@/components/ui/date-field';
import { Icon } from '@/components/ui/icon';
import { TextField } from '@/components/ui/text-field';
import { useTrips } from '@/context/trips-context';
import { radius, spacing, tripColors } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import { addDays, daysBetween, todayISO } from '@/utils/dates';

export default function NewTripScreen() {
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { trips, addTrip } = useTrips();

  const [destination, setDestination] = useState('');
  const [country, setCountry] = useState('');
  const [startDate, setStartDate] = useState(() => addDays(todayISO(), 7));
  const [endDate, setEndDate] = useState(() => addDays(todayISO(), 11));
  const [color, setColor] = useState<string>(tripColors[trips.length % tripColors.length]);
  const [submitted, setSubmitted] = useState(false);

  const destinationError = submitted && !destination.trim() ? 'Indiquez une destination.' : undefined;

  function changeStartDate(iso: string) {
    setStartDate(iso);
    // Le retour ne peut pas être avant le départ : on le décale en gardant la durée.
    if (daysBetween(iso, endDate) < 0) setEndDate(addDays(iso, daysBetween(startDate, endDate)));
  }

  function handleCreate() {
    setSubmitted(true);
    if (!destination.trim()) return;
    addTrip({
      destination: destination.trim(),
      country: country.trim() || undefined,
      startDate,
      endDate,
      color,
    });
    router.back();
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.xxxl }]}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets>
      <FeaturedTripCard
        destination={destination.trim()}
        country={country.trim() || undefined}
        startDate={startDate}
        endDate={endDate}
        color={color}
        activityCount={0}
        doneCount={0}
        overline="Aperçu"
      />

      <View style={styles.group}>
        <TextField
          label="Destination"
          value={destination}
          onChangeText={setDestination}
          placeholder="Ex. : Lisbonne"
          autoCapitalize="words"
          returnKeyType="next"
          error={destinationError}
        />
        <TextField
          label="Pays (facultatif)"
          value={country}
          onChangeText={setCountry}
          placeholder="Ex. : Portugal"
          autoCapitalize="words"
        />
      </View>

      <View style={styles.group}>
        <AppText variant="overline" tone="secondary">
          Dates
        </AppText>
        <DateField label="Départ" value={startDate} onChange={changeStartDate} minimumDate={todayISO()} />
        <DateField label="Retour" value={endDate} onChange={setEndDate} minimumDate={startDate} />
      </View>

      <View style={styles.group}>
        <AppText variant="overline" tone="secondary">
          Couleur
        </AppText>
        <View style={styles.swatches}>
          {tripColors.map((c) => {
            const selected = c === color;
            return (
              <Pressable
                key={c}
                onPress={() => setColor(c)}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                accessibilityLabel={`Couleur ${c}`}
                style={[styles.swatch, { backgroundColor: c, borderColor: selected ? colors.text : 'transparent' }]}>
                {selected && <Icon name="check" size={16} color="#FFFFFF" />}
              </Pressable>
            );
          })}
        </View>
      </View>

      <Button label="Créer le voyage" icon="plane" onPress={handleCreate} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.xl,
    gap: spacing.xxl,
  },
  group: {
    gap: spacing.md,
  },
  swatches: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  swatch: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
