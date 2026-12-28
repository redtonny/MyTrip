import Storage from 'expo-sqlite/kv-store';

import {
  LEGACY_KEY,
  parse,
  serialize,
  STORAGE_KEY,
  StorageError,
  type LoadResult,
} from '@/storage/trips-format';
import type { Trip } from '@/types/trip';

// iOS et Android : stockage clé-valeur d'expo-sqlite (inclus dans Expo Go).
// Version web : trips.web.ts.

export async function loadTrips(): Promise<LoadResult> {
  try {
    const raw = (await Storage.getItem(STORAGE_KEY)) ?? (await Storage.getItem(LEGACY_KEY));
    const result = parse(raw);
    if (result.status === 'corrupted' && raw !== null) {
      // On garde une copie des données abîmées au lieu de les écraser.
      await Storage.setItem(`${STORAGE_KEY}.backup-${Date.now()}`, raw);
    }
    return result;
  } catch (error) {
    throw new StorageError(`Impossible de lire vos voyages sur cet appareil. ${describe(error)}`);
  }
}

export async function saveTrips(trips: Trip[]): Promise<void> {
  try {
    await Storage.setItem(STORAGE_KEY, serialize(trips));
    await Storage.removeItem(LEGACY_KEY);
  } catch (error) {
    throw new StorageError(`Impossible d’enregistrer vos voyages. ${describe(error)}`);
  }
}

function describe(error: unknown): string {
  const message = error instanceof Error ? error.message : '';
  return /full|space|SQLITE_FULL/i.test(message)
    ? 'L’espace de stockage de l’appareil est plein.'
    : 'Réessayez dans un instant.';
}
