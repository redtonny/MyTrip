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

/** Un arrêt de l'itinéraire : toucher pour cocher l'activité, corbeille pour la supprimer. */
export function ActivityRow({ activity, onToggle, onDelete }: Props) {
  const colors = useTheme();
  const { done } = activity;

  return (
    <View style={styles.row}>
      <Pressable
        onPress={onToggle}
        style={({ pressed }) => [styles.main, { opacity: pressed ? 0.6 : 1 }]}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: done }}
        accessibilityLabel={activity.title}
        accessibilityHint={done ? 'Marquer comme à faire' : 'Marquer comme faite'}>
        <View
          style={[
            styles.check,
            {
              borderColor: done ? colors.success : colors.textTertiary,
              backgroundColor: done ? colors.success : colors.surface,
            },
          ]}>
          {done && <Icon name="check" size={14} color={colors.onSuccess} />}
        </View>
        <View style={styles.text}>
          <AppText variant="bodyStrong" tone={done ? 'tertiary' : 'primary'} style={done && styles.strike}>
            {activity.title}
          </AppText>
          {activity.note ? (
            <AppText variant="small" tone="secondary" numberOfLines={3}>
              {activity.note}
            </AppText>
          ) : null}
        </View>
      </Pressable>

      <Pressable
        onPress={onDelete}
        hitSlop={4}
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
    gap: spacing.xs,
  },
  main: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    paddingVertical: spacing.md,
    minHeight: sizes.control,
  },
  check: {
    width: sizes.check - 2,
    height: sizes.check - 2,
    borderRadius: radius.tile * 2,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    gap: spacing.xxs,
    paddingTop: 1,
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
