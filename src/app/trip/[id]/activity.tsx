import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type TextInputInstance } from 'react-native';

import { EmptyState } from '@/components/trips/empty-state';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { FormScreen } from '@/components/ui/form-screen';
import { TextField } from '@/components/ui/text-field';
import { useTrip, useTrips } from '@/context/trips-context';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import { dayParts, formatFullDay, listDays, todayISO } from '@/utils/dates';
import { successFeedback, tapFeedback } from '@/utils/haptics';

export default function NewActivityScreen() {
  const { id, day } = useLocalSearchParams<{ id: string; day?: string }>();
  const colors = useTheme();
  const router = useRouter();
  const trip = useTrip(id);
  const { addActivity } = useTrips();
  const noteRef = useRef<TextInputInstance>(null);

  const days = trip ? listDays(trip.startDate, trip.endDate) : [];
  const initialDay = day && days.includes(day) ? day : days.includes(todayISO()) ? todayISO() : days[0];

  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [selectedDay, setSelectedDay] = useState(initialDay);
  const [submitted, setSubmitted] = useState(false);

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

  const titleError = submitted && !title.trim() ? 'Donnez un nom à l’activité.' : undefined;

  function handleAdd() {
    setSubmitted(true);
    if (!trip || !title.trim() || !selectedDay) return;
    addActivity(trip.id, { title: title.trim(), note: note.trim() || undefined, date: selectedDay });
    successFeedback();
    router.back();
  }

  return (
    <FormScreen footer={<Button label="Ajouter l’activité" icon="add" onPress={handleAdd} />}>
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
        maxLength={80}
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => noteRef.current?.focus()}
        error={titleError}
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
                  setSelectedDay(d);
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
      </View>

      <TextField
        ref={noteRef}
        label="Note (facultatif)"
        icon="note"
        value={note}
        onChangeText={setNote}
        placeholder="Horaires, adresse, réservation…"
        multiline
        maxLength={240}
        hint={note.length > 180 ? `${240 - note.length} caractères restants` : undefined}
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
