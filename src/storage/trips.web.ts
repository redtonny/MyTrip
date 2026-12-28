import {
  LEGACY_KEY,
  parse,
  serialize,
  STORAGE_KEY,
  StorageError,
  type LoadResult,
} from '@/storage/trips-format';
import type { Trip } from '@/types/trip';

// Web : le stockage intégré du navigateur (localStorage).
// iOS et Android : trips.ts (expo-sqlite).

export async function loadTrips(): Promise<LoadResult> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_KEY);
    const result = parse(raw);
    if (result.status === 'corrupted' && raw !== null) {
      window.localStorage.setItem(`${STORAGE_KEY}.backup-${Date.now()}`, raw);
    }
    return result;
  } catch {
    throw new StorageError(
      'Impossible de lire vos voyages. Le stockage du navigateur est peut-être désactivé (navigation privée).',
    );
  }
}

export async function saveTrips(trips: Trip[]): Promise<void> {
  try {
    window.localStorage.setItem(STORAGE_KEY, serialize(trips));
    window.localStorage.removeItem(LEGACY_KEY);
  } catch (error) {
    const full = error instanceof DOMException && error.name === 'QuotaExceededError';
    throw new StorageError(
      full
        ? 'Impossible d’enregistrer : le stockage du navigateur est plein.'
        : 'Impossible d’enregistrer vos voyages dans ce navigateur.',
    );
  }
}
