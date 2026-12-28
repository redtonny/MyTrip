import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, View, type TextInputInstance } from 'react-native';

import { FeaturedDeparture } from '@/components/board/featured-departure';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { DateField } from '@/components/ui/date-field';
import { FormError } from '@/components/ui/form-error';
import { FormScreen } from '@/components/ui/form-screen';
import { GroupedSection } from '@/components/ui/grouped-section';
import { Icon } from '@/components/ui/icon';
import { TextField } from '@/components/ui/text-field';
import { useTrips } from '@/context/trips-context';
import { radius, spacing, tripColorNames, tripColors } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import { addDays, daysBetween, todayISO } from '@/utils/dates';
import { successFeedback, tapFeedback } from '@/utils/haptics';
import { hasErrors, LIMITS, validateTrip, type TripErrors } from '@/utils/validation';

export default function NewTripScreen() {
  const colors = useTheme();
  const router = useRouter();
  const { trips, status, addTrip } = useTrips();
  const countryRef = useRef<TextInputInstance>(null);

  const [destination, setDestination] = useState('');
  const [country, setCountry] = useState('');
  const [startDate, setStartDate] = useState(() => addDays(todayISO(), 7));
  const [endDate, setEndDate] = useState(() => addDays(todayISO(), 11));
  const [color, setColor] = useState<string>(tripColors[trips.length % tripColors.length]);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const input = { destination, country, startDate, endDate, color };
  // Les erreurs s'affichent après le premier essai, puis se mettent à jour pendant la saisie.
  const errors: TripErrors = submitted ? validateTrip(input, trips) : {};

  function changeStartDate(iso: string) {
    // Le retour ne peut pas être avant le départ : on le décale en gardant la durée.
    if (daysBetween(iso, endDate) < 0) setEndDate(addDays(iso, daysBetween(startDate, endDate)));
    setStartDate(iso);
  }

  async function handleCreate() {
    setSubmitted(true);
    setSaveError(null);
    if (hasErrors(validateTrip(input, trips))) return;

    setSaving(true);
    const result = await addTrip(input);
    setSaving(false);

    if (result.ok) {
      successFeedback();
      router.back();
    } else if (result.message) {
      setSaveError(result.message);
    }
  }

  return (
    <FormScreen
      footer={
        <>
          {saveError && <FormError message={saveError} />}
          <Button
            label="Créer le voyage"
            icon="plane"
            onPress={handleCreate}
            loading={saving}
            disabled={status !== 'ready'}
          />
        </>
      }>
      {/* Aperçu : le voyage tel qu'il s'affichera sur le tableau des départs. */}
      <View
        style={[
          styles.preview,
          { backgroundColor: colors.board, borderColor: colors.boardBorder, borderBottomColor: color },
        ]}>
        <FeaturedDeparture
          destination={destination}
          country={country.trim() || undefined}
          startDate={startDate}
          endDate={endDate}
        />
      </View>

      <View style={styles.group}>
        <TextField
          label="Destination"
          value={destination}
          onChangeText={setDestination}
          placeholder="Ex. : Lisbonne"
          autoCapitalize="words"
          autoCorrect={false}
          maxLength={LIMITS.destination.max}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => countryRef.current?.focus()}
          error={errors.destination}
        />
        <TextField
          ref={countryRef}
          label="Pays (facultatif)"
          value={country}
          onChangeText={setCountry}
          placeholder="Ex. : Portugal"
          autoCapitalize="words"
          autoCorrect={false}
          maxLength={LIMITS.country.max}
          returnKeyType="done"
          error={errors.country}
        />
      </View>

      <GroupedSection label="Dates" error={errors.dates}>
        <DateField label="Départ" icon="plane" value={startDate} onChange={changeStartDate} minimumDate={todayISO()} />
        <DateField label="Retour" icon="landing" value={endDate} onChange={setEndDate} minimumDate={startDate} />
      </GroupedSection>

      <View style={styles.colors}>
        <AppText variant="label" tone="secondary">
          Couleur du voyage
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
                style={[styles.swatchRing, { borderColor: selected ? colors.focus : 'transparent' }]}>
                <View style={[styles.swatch, { backgroundColor: c }]}>
                  {selected && <Icon name="check" size={16} color={colors.onTripColor} />}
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
  preview: {
    padding: spacing.lg,
    borderRadius: radius.panel,
    borderCurve: 'continuous',
    borderWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: spacing.sm - spacing.xxs,
    overflow: 'hidden',
  },
  group: {
    gap: spacing.lg,
  },
  colors: {
    gap: spacing.sm,
  },
  swatches: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  swatchRing: {
    padding: spacing.xxs,
    borderRadius: radius.control + spacing.xs,
    borderCurve: 'continuous',
    borderWidth: 2,
  },
  swatch: {
    width: 40,
    height: 40,
    borderRadius: radius.control,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
