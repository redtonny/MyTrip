import type { Activity, Trip } from '@/types/trip';
import { isValidISODate } from '@/utils/validation';

/**
 * Format des données enregistrées, commun à iOS/Android (expo-sqlite) et au web (localStorage).
 * Le numéro de version permettra de migrer les données si leur forme change un jour.
 */

export const STORAGE_KEY = 'pockettrip.trips';
/** Ancienne clé (première version de l'app), encore lue pour ne rien perdre. */
export const LEGACY_KEY = 'trips';
export const STORAGE_VERSION = 1;

type StoredData = { version: number; trips: Trip[] };

export type LoadResult =
  | { status: 'empty' }
  | { status: 'ok'; trips: Trip[]; skipped: number }
  | { status: 'corrupted'; message: string };

export class StorageError extends Error {}

export function serialize(trips: Trip[]): string {
  const data: StoredData = { version: STORAGE_VERSION, trips };
  return JSON.stringify(data);
}

/** Lit le texte enregistré et ne garde que les voyages bien formés. */
export function parse(raw: string | null): LoadResult {
  if (raw === null) return { status: 'empty' };

  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return { status: 'corrupted', message: 'Les données enregistrées sont illisibles.' };
  }

  // Ancien format : un simple tableau de voyages.
  const list = Array.isArray(data) ? data : isObject(data) && Array.isArray(data.trips) ? data.trips : null;
  if (!list) return { status: 'corrupted', message: 'Les données enregistrées ont un format inconnu.' };
  if (isObject(data) && typeof data.version === 'number' && data.version > STORAGE_VERSION) {
    return { status: 'corrupted', message: 'Ces données viennent d’une version plus récente de l’application.' };
  }

  const trips = list.map(toTrip).filter((t): t is Trip => t !== null);
  return { status: 'ok', trips, skipped: list.length - trips.length };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function toTrip(value: unknown): Trip | null {
  if (!isObject(value)) return null;
  const { id, destination, country, startDate, endDate, color, activities } = value;
  if (typeof id !== 'string' || typeof destination !== 'string' || !destination.trim()) return null;
  if (!isValidISODate(startDate) || !isValidISODate(endDate) || startDate > endDate) return null;

  return {
    id,
    destination,
    country: typeof country === 'string' && country ? country : undefined,
    startDate,
    endDate,
    color: typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color) ? color : '#1F3A5F',
    activities: Array.isArray(activities)
      ? activities.map(toActivity).filter((a): a is Activity => a !== null)
      : [],
  };
}

function toActivity(value: unknown): Activity | null {
  if (!isObject(value)) return null;
  const { id, title, date, note, done } = value;
  if (typeof id !== 'string' || typeof title !== 'string' || !title.trim() || !isValidISODate(date)) return null;
  return {
    id,
    title,
    date,
    note: typeof note === 'string' && note ? note : undefined,
    done: done === true,
  };
}
