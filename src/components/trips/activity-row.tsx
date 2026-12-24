import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { radius, sizes, spacing } from '@/theme/tokens';
import { useTheme } from '@/theme/use-theme';
import type { Activity } from '@/types/trip';

type Props = {
  activity: Activity;
  onToggle: () => void;
  onDelete: () => void;
};

/** Une ligne d'activité (dans un GroupedSection) : toucher pour la cocher, corbeille pour la supprimer. */
export function ActivityRow({ activity, onToggle, onDelete }: Props) {
  const colors = useTheme();
  const { done } = activity;

  return (
    <View style={styles.row}>
      <Pressable
        onPress={onToggle}
        style={styles.main}
        android_ripple={{ color: colors.surfaceMuted }}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: done }}
        accessibilityLabel={activity.title}
        accessibilityHint={done ? 'Marquer comme à faire' : 'Marquer comme réalisée'}>
        <View
          style={[
            styles.check,
            { borderColor: done ? colors.success : colors.textTertiary },
            done && { backgroundColor: colors.success },
          ]}>
          {done && <Icon name="check" size={13} color={colors.onAccent} />}
        </View>
        <View style={styles.text}>
          <AppText variant="callout" tone={done ? 'tertiary' : 'primary'} style={done && styles.strike}>
            {activity.title}
          </AppText>
          {activity.note ? (
            <AppText variant="caption" tone="secondary" numberOfLines={2}>
              {activity.note}
            </AppText>
          ) : null}
        </View>
      </Pressable>

      <Pressable
        onPress={onDelete}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel={`Supprimer ${activity.title}`}
        android_ripple={{ color: colors.dangerSoft, borderless: true }}
        style={({ pressed }) => [styles.delete, pressed && { backgroundColor: colors.dangerSoft }]}>
        <Icon name="trash" size={16} color={colors.textTertiary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: spacing.sm,
  },
  main: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingLeft: spacing.lg,
    paddingVertical: spacing.md + 2,
    minHeight: sizes.control,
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
    gap: spacing.xxs,
  },
  strike: {
    textDecorationLine: 'line-through',
  },
  delete: {
    width: sizes.iconButton,
    height: sizes.iconButton,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
