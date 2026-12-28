import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type TextInputInstance } from 'react-native';

import { EmptyState } from '@/components/trips/empty-state';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { FormError } from '@/components/ui/form-error';
import { FormScreen } from '@/components/ui/form-screen';
import { LoadingView } from '@/components/ui/loading-view';
import { TextField } from '@/components/ui/text-field';
import { useTrip, useTrips } from '@/context/trips-context';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import { dayParts, formatFullDay, listDays, todayISO } from '@/utils/dates';
import { successFeedback, tapFeedback } from '@/utils/haptics';
import { hasErrors, LIMITS, validateActivity, type ActivityErrors } from '@/utils/validation';

export default function NewActivityScreen() {
  const { id, day } = useLocalSearchParams<{ id: string; day?: string }>();
  const colors = useTheme();
  const router = useRouter();
  const trip = useTrip(id);
  const { status, addActivity } = useTrips();
  const noteRef = useRef<TextInputInstance>(null);

  const days = trip ? listDays(trip.startDate, trip.endDate) : [];
  const initialDay = day && days.includes(day) ? day : days.includes(todayISO()) ? todayISO() : days[0];

  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  // Choix de l'utilisateur ; sinon, le jour proposé par défaut (calculé une fois le voyage chargé).
  const [pickedDay, setPickedDay] = useState<string | undefined>(undefined);
  const selectedDay = pickedDay ?? initialDay;
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  if (status === 'loading') return <LoadingView />;

  if (!trip) {
    return (
      <View style={[styles.missing, { backgroundColor: colors.background }]}>
        <EmptyState
          appearance="plain"
          icon="location"
          title="Voyage introuvable"
          message="Ce voyage a peut-être été supprimé."
          action={<Button label="Retour" variant="secondary" onPress={() => router.back()} />}
        />
      </View>
    );
  }

  const input = { title, note, date: selectedDay ?? '' };
  // Les erreurs s'affichent après le premier essai, puis se mettent à jour pendant la saisie.
  const errors: ActivityErrors = submitted ? validateActivity(input, trip) : {};

  async function handleAdd() {
    if (!trip) return;
    setSubmitted(true);
    setSaveError(null);
    if (hasErrors(validateActivity(input, trip))) return;

    setSaving(true);
    const result = await addActivity(trip.id, input);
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
          <Button label="Ajouter l’activité" icon="add" onPress={handleAdd} loading={saving} disabled={status !== 'ready'} />
        </>
      }>
      <View style={styles.intro}>
        <AppText variant="overline" tone="accent">
          {trip.destination}
        </AppText>
        <AppText variant="title" accessibilityRole="header">
          Qu’allez-vous faire ?
        </AppText>
      </View>

      <TextField
        label="Activité"
        icon="done"
        value={title}
        onChangeText={setTitle}
        placeholder="Ex. : Visite du musée"
        autoFocus
        maxLength={LIMITS.activityTitle.max}
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => noteRef.current?.focus()}
        error={errors.title}
      />

      <View style={styles.group}>
        <View style={styles.dayLabel}>
          <AppText variant="caption" tone="secondary">
            Jour
          </AppText>
          {selectedDay && (
            <AppText variant="caption" tone="accent">
              {formatFullDay(selectedDay)}
            </AppText>
          )}
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.chips}
          style={styles.chipsScroll}
          accessibilityRole="radiogroup">
          {days.map((d, index) => {
            const selected = d === selectedDay;
            const parts = dayParts(d);
            return (
              <Pressable
                key={d}
                onPress={() => {
                  tapFeedback();
                  setPickedDay(d);
                }}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                accessibilityLabel={`Jour ${index + 1}, ${formatFullDay(d)}`}
                style={[
                  styles.chip,
                  {
                    backgroundColor: selected ? colors.accent : colors.surface,
                    borderColor: selected ? colors.accent : colors.border,
                  },
                ]}>
                <AppText variant="caption" style={{ color: selected ? colors.onAccent : colors.textSecondary }}>
                  {parts.weekday}
                </AppText>
                <AppText variant="title" style={{ color: selected ? colors.onAccent : colors.text }}>
                  {parts.day}
                </AppText>
                <AppText variant="caption" style={{ color: selected ? colors.onAccent : colors.textTertiary }}>
                  {parts.month}
                </AppText>
              </Pressable>
            );
          })}
        </ScrollView>
        {errors.date && (
          <AppText variant="caption" tone="danger" style={styles.dayError} accessibilityLiveRegion="polite">
            {errors.date}
          </AppText>
        )}
      </View>

      <TextField
        ref={noteRef}
        label="Note (facultatif)"
        icon="note"
        value={note}
        onChangeText={setNote}
        placeholder="Horaires, adresse, réservation…"
        multiline
        maxLength={LIMITS.note.max}
        error={errors.note}
        hint={note.length > LIMITS.note.max - 60 ? `${LIMITS.note.max - note.length} caractères restants` : undefined}
      />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  missing: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  intro: {
    gap: spacing.xs,
  },
  group: {
    gap: spacing.sm,
  },
  dayLabel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: spacing.xxs,
  },
  dayError: {
    marginHorizontal: spacing.xxs,
  },
  chipsScroll: {
    marginHorizontal: -spacing.xl,
  },
  chips: {
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
  },
  chip: {
    width: 64,
    alignItems: 'center',
    borderRadius: radius.md,
    borderCurve: 'continuous',
    borderWidth: 1,
    paddingVertical: spacing.md,
  },
});
