import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, View, type TextInputInstance } from 'react-native';

import { FeaturedTripCard } from '@/components/trips/featured-trip-card';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { DateField } from '@/components/ui/date-field';
import { FormScreen } from '@/components/ui/form-screen';
import { GroupedSection } from '@/components/ui/grouped-section';
import { Icon } from '@/components/ui/icon';
import { TextField } from '@/components/ui/text-field';
import { useTrips } from '@/context/trips-context';
import { radius, spacing, tripColorNames, tripColors } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import { addDays, daysBetween, todayISO } from '@/utils/dates';
import { successFeedback, tapFeedback } from '@/utils/haptics';

export default function NewTripScreen() {
  const colors = useTheme();
  const router = useRouter();
  const { trips, addTrip } = useTrips();
  const countryRef = useRef<TextInputInstance>(null);

  const [destination, setDestination] = useState('');
  const [country, setCountry] = useState('');
  const [startDate, setStartDate] = useState(() => addDays(todayISO(), 7));
  const [endDate, setEndDate] = useState(() => addDays(todayISO(), 11));
  const [color, setColor] = useState<string>(tripColors[trips.length % tripColors.length]);
  const [submitted, setSubmitted] = useState(false);

  const destinationError = submitted && !destination.trim() ? 'Indiquez une destination pour continuer.' : undefined;
  const days = daysBetween(startDate, endDate) + 1;
  const nights = days - 1;

  function changeStartDate(iso: string) {
    // Le retour ne peut pas être avant le départ : on le décale en gardant la durée.
    if (daysBetween(iso, endDate) < 0) setEndDate(addDays(iso, daysBetween(startDate, endDate)));
    setStartDate(iso);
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
    successFeedback();
    router.back();
  }

  return (
    <FormScreen footer={<Button label="Créer le voyage" icon="plane" onPress={handleCreate} />}>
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
          icon="location"
          value={destination}
          onChangeText={setDestination}
          placeholder="Ex. : Lisbonne"
          autoCapitalize="words"
          autoCorrect={false}
          maxLength={40}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => countryRef.current?.focus()}
          error={destinationError}
        />
        <TextField
          ref={countryRef}
          label="Pays (facultatif)"
          icon="globe"
          value={country}
          onChangeText={setCountry}
          placeholder="Ex. : Portugal"
          autoCapitalize="words"
          autoCorrect={false}
          maxLength={40}
          returnKeyType="done"
        />
      </View>

      <GroupedSection label="Dates" footer={`${days} jour${days > 1 ? 's' : ''} · ${nights} nuit${nights > 1 ? 's' : ''}`}>
        <DateField label="Départ" icon="plane" value={startDate} onChange={changeStartDate} minimumDate={todayISO()} />
        <DateField label="Retour" icon="landing" value={endDate} onChange={setEndDate} minimumDate={startDate} />
      </GroupedSection>

      <View style={styles.group}>
        <AppText variant="caption" tone="secondary" style={styles.label}>
          Couleur de couverture
        </AppText>
        <View style={styles.swatches} accessibilityRole="radiogroup">
          {tripColors.map((c) => {
            const selected = c === color;
            return (
              <Pressable
                key={c}
                onPress={() => {
                  tapFeedback();
                  setColor(c);
                }}
                hitSlop={4}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                accessibilityLabel={tripColorNames[c] ?? c}
                style={[styles.swatchRing, { borderColor: selected ? c : 'transparent' }]}>
                <View style={[styles.swatch, { backgroundColor: c }]}>
                  {selected && <Icon name="check" size={16} color={colors.onAccent} />}
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  group: {
    gap: spacing.lg,
  },
  label: {
    marginLeft: spacing.xxs,
    marginBottom: -spacing.sm,
  },
  swatches: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  swatchRing: {
    padding: 3,
    borderRadius: radius.pill,
    borderWidth: 2,
  },
  swatch: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
