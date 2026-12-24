import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/trips/empty-state';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { useTrip, useTrips } from '@/context/trips-context';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import { formatDayLabel, listDays, todayISO } from '@/utils/dates';

export default function NewActivityScreen() {
  const { id, day } = useLocalSearchParams<{ id: string; day?: string }>();
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const trip = useTrip(id);
  const { addActivity } = useTrips();

  const days = trip ? listDays(trip.startDate, trip.endDate) : [];
  const initialDay = day && days.includes(day) ? day : days.includes(todayISO()) ? todayISO() : days[0];

  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [selectedDay, setSelectedDay] = useState(initialDay);
  const [submitted, setSubmitted] = useState(false);

  if (!trip) {
    return (
      <View style={styles.content}>
        <EmptyState icon="location" title="Voyage introuvable" message="Ce voyage a peut-être été supprimé." />
      </View>
    );
  }

  const titleError = submitted && !title.trim() ? 'Donnez un nom à l’activité.' : undefined;

  function handleAdd() {
    setSubmitted(true);
    if (!trip || !title.trim() || !selectedDay) return;
    addActivity(trip.id, { title: title.trim(), note: note.trim() || undefined, date: selectedDay });
    router.back();
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.xxxl }]}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets>
      <View style={styles.intro}>
        <AppText variant="overline" tone="accent">
          {trip.destination}
        </AppText>
        <AppText variant="title">Qu’allez-vous faire ?</AppText>
      </View>

      <TextField
        label="Activité"
        value={title}
        onChangeText={setTitle}
        placeholder="Ex. : Visite du musée"
        autoFocus
        returnKeyType="done"
        error={titleError}
      />

      <View style={styles.group}>
        <AppText variant="overline" tone="secondary">
          Jour
        </AppText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {days.map((d, index) => {
            const selected = d === selectedDay;
            return (
              <Pressable
                key={d}
                onPress={() => setSelectedDay(d)}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                style={[
                  styles.chip,
                  {
                    backgroundColor: selected ? colors.accent : colors.surface,
                    borderColor: selected ? colors.accent : colors.border,
                  },
                ]}>
                <AppText variant="caption" style={{ color: selected ? colors.onAccent : colors.textSecondary }}>
                  Jour {index + 1}
                </AppText>
                <AppText variant="callout" style={{ color: selected ? colors.onAccent : colors.text }}>
                  {formatDayLabel(d)}
                </AppText>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <TextField
        label="Note (facultatif)"
        value={note}
        onChangeText={setNote}
        placeholder="Horaires, adresse, réservation…"
        multiline
        style={styles.note}
      />

      <Button label="Ajouter l’activité" icon="add" onPress={handleAdd} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.xl,
    gap: spacing.xxl,
  },
  intro: {
    gap: spacing.xs,
  },
  group: {
    gap: spacing.md,
  },
  chips: {
    gap: spacing.sm,
  },
  chip: {
    borderRadius: radius.md,
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: 2,
  },
  note: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
});
