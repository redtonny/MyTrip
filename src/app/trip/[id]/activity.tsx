import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type TextInputInstance } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { FormError } from '@/components/ui/form-error';
import { FormScreen } from '@/components/ui/form-screen';
import { LoadingView } from '@/components/ui/loading-view';
import { TextField } from '@/components/ui/text-field';
import { useTrip, useTrips } from '@/context/trips-context';
import { lineColor, radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import { dayParts, formatDateRange, formatFullDay, listDays, todayISO } from '@/utils/dates';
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
  const selectedIndex = selectedDay ? days.indexOf(selectedDay) : -1;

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
      {/* Le voyage concerné, avec la couleur de sa ligne. */}
      <View style={styles.context}>
        <View style={[styles.tab, { backgroundColor: lineColor(trip.color) }]} />
        <View style={styles.grow}>
          <AppText variant="heading" numberOfLines={1}>
            {trip.destination}
          </AppText>
          <AppText variant="small" tone="secondary">
            {formatDateRange(trip.startDate, trip.endDate)}
          </AppText>
        </View>
      </View>

      <TextField
        label="Activité"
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
          <AppText variant="label" tone="secondary">
            Jour
          </AppText>
          {selectedDay && (
            <AppText variant="label" numberOfLines={1} style={styles.shrink}>
              {selectedIndex >= 0 ? `Jour ${selectedIndex + 1}, ` : ''}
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
                style={({ pressed }) => [
                  styles.chip,
                  {
                    // Sélectionné : encre et jaune, comme un panneau « vous êtes ici ».
                    backgroundColor: selected ? colors.board : pressed ? colors.surfaceMuted : colors.surface,
                    borderColor: selected ? colors.board : colors.border,
                  },
                ]}>
                <AppText variant="small" tone={selected ? 'boardMuted' : 'secondary'}>
                  {parts.weekday}
                </AppText>
                <AppText variant="title" tone={selected ? 'boardAccent' : 'primary'}>
                  {parts.day}
                </AppText>
                <AppText variant="small" tone={selected ? 'boardMuted' : 'tertiary'}>
                  {parts.month}
                </AppText>
              </Pressable>
            );
          })}
        </ScrollView>
        {errors.date && (
          <AppText variant="small" tone="danger" accessibilityLiveRegion="polite">
            {errors.date}
          </AppText>
        )}
      </View>

      <TextField
        ref={noteRef}
        label="Note (facultatif)"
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
    padding: spacing.lg,
  },
  context: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: spacing.md,
  },
  tab: {
    width: spacing.xs,
    borderRadius: spacing.xxs,
  },
  grow: {
    flex: 1,
    gap: spacing.xxs,
  },
  group: {
    gap: spacing.sm,
  },
  dayLabel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  shrink: {
    flexShrink: 1,
  },
  chipsScroll: {
    marginHorizontal: -spacing.lg,
  },
  chips: {
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  chip: {
    width: 60,
    alignItems: 'center',
    borderRadius: radius.control,
    borderCurve: 'continuous',
    borderWidth: 1,
    paddingVertical: spacing.sm,
  },
});
