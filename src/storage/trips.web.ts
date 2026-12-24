import type { Trip } from '@/types/trip';

// Version web : le navigateur a son propre stockage (localStorage).
// Sur iOS et Android, c'est trips.ts (expo-sqlite) qui est utilisé.

const KEY = 'trips';

/** Lit les voyages enregistrés. `null` signifie : jamais rien enregistré (premier lancement). */
export function loadTrips(): Trip[] | null {
  if (typeof window === 'undefined') return null;
  try {
    const saved = window.localStorage.getItem(KEY);
    return saved ? (JSON.parse(saved) as Trip[]) : null;
  } catch {
    return null;
  }
}

export function saveTrips(trips: Trip[]): void {
  window.localStorage.setItem(KEY, JSON.stringify(trips));
}
