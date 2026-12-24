import { StyleSheet } from 'react-native';

import type { IconName } from '@/components/ui/icon';
import { sizes, spacing } from '@/theme/tokens';

// Partagé par date-field.tsx (iOS), date-field.android.tsx et date-field.web.tsx.
// (Importer « date-field » depuis ces fichiers renverrait à la version de la plateforme elle-même.)

export type DateFieldProps = {
  label: string;
  value: string;
  onChange: (iso: string) => void;
  minimumDate?: string;
  icon?: IconName;
};

export const dateFieldStyles = StyleSheet.create({
  row: {
    minHeight: sizes.control + 4,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  label: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
});
