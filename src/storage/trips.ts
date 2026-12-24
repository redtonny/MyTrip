import Storage from 'expo-sqlite/kv-store';

import type { Trip } from '@/types/trip';

const KEY = 'trips';

/** Lit les voyages enregistrés. `null` signifie : jamais rien enregistré (premier lancement). */
export function loadTrips(): Trip[] | null {
  try {
    const saved = Storage.getItemSync(KEY);
    return saved ? (JSON.parse(saved) as Trip[]) : null;
  } catch {
    return null;
  }
}

export function saveTrips(trips: Trip[]): void {
  Storage.setItemSync(KEY, JSON.stringify(trips));
}
