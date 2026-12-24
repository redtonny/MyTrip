import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { radius, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import type { Activity } from '@/types/trip';

type Props = {
  activity: Activity;
  onToggle: () => void;
  onDelete: () => void;
};

/** Une activité : toucher pour la marquer réalisée, corbeille pour la supprimer. */
export function ActivityRow({ activity, onToggle, onDelete }: Props) {
  const colors = useTheme();
  const { done } = activity;

  return (
    <View style={[styles.card, { backgroundColor: colors.surface }]}>
      <Pressable
        onPress={onToggle}
        style={styles.main}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: done }}
        accessibilityLabel={activity.title}>
        <View
          style={[
            styles.check,
            { borderColor: done ? colors.success : colors.border },
            done && { backgroundColor: colors.success },
          ]}>
          {done && <Icon name="check" size={13} color="#FFFFFF" />}
        </View>
        <View style={styles.text}>
          <AppText
            variant="callout"
            tone={done ? 'tertiary' : 'primary'}
            style={done && styles.strike}>
            {activity.title}
          </AppText>
          {activity.note ? (
            <AppText variant="caption" tone="secondary">
              {activity.note}
            </AppText>
          ) : null}
        </View>
      </Pressable>

      <Pressable
        onPress={onDelete}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel={`Supprimer ${activity.title}`}
        style={({ pressed }) => [styles.delete, { opacity: pressed ? 0.5 : 1 }]}>
        <Icon name="trash" size={16} color={colors.textTertiary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.md,
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
  },
  main: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md + 2,
  },
  check: {
    width: 24,
    height: 24,
    borderRadius: radius.pill,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    gap: 2,
  },
  strike: {
    textDecorationLine: 'line-through',
  },
  delete: {
    padding: spacing.sm,
  },
});
