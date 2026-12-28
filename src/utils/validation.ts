import type { NewActivity, NewTrip, Trip } from '@/types/trip';
import { daysBetween, formatLongDate, todayISO } from '@/utils/dates';

/** Limites partagées par les formulaires (maxLength) et la validation. */
export const LIMITS = {
  destination: { min: 2, max: 40 },
  country: { max: 40 },
  activityTitle: { min: 2, max: 80 },
  note: { max: 240 },
  tripDays: 60,
} as const;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Vrai si la chaîne est une vraie date « AAAA-MM-JJ » (refuse le 31 février, par exemple). */
export function isValidISODate(value: unknown): value is string {
  if (typeof value !== 'string' || !ISO_DATE.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

export type TripErrors = Partial<Record<'destination' | 'country' | 'dates', string>>;
export type ActivityErrors = Partial<Record<'title' | 'date' | 'note', string>>;

/** Vérifie un nouveau voyage. Renvoie un message par champ en erreur (objet vide si tout est bon). */
export function validateTrip(input: NewTrip, existingTrips: Trip[]): TripErrors {
  const errors: TripErrors = {};
  const destination = input.destination.trim();
  const country = input.country?.trim() ?? '';

  if (!destination) {
    errors.destination = 'Indiquez une destination.';
  } else if (destination.length < LIMITS.destination.min) {
    errors.destination = `La destination doit contenir au moins ${LIMITS.destination.min} caractères.`;
  } else if (destination.length > LIMITS.destination.max) {
    errors.destination = `La destination ne doit pas dépasser ${LIMITS.destination.max} caractères.`;
  } else if (!/\p{L}/u.test(destination)) {
    errors.destination = 'La destination doit contenir au moins une lettre.';
  }

  if (country.length > LIMITS.country.max) {
    errors.country = `Le pays ne doit pas dépasser ${LIMITS.country.max} caractères.`;
  }

  if (!isValidISODate(input.startDate) || !isValidISODate(input.endDate)) {
    errors.dates = 'Choisissez des dates valides.';
  } else if (daysBetween(todayISO(), input.startDate) < 0) {
    errors.dates = 'La date de départ ne peut pas être dans le passé.';
  } else if (daysBetween(input.startDate, input.endDate) < 0) {
    errors.dates = 'La date de retour doit être après la date de départ.';
  } else if (daysBetween(input.startDate, input.endDate) + 1 > LIMITS.tripDays) {
    errors.dates = `Un voyage ne peut pas durer plus de ${LIMITS.tripDays} jours.`;
  }

  if (!errors.destination && !errors.dates) {
    const duplicate = existingTrips.find(
      (t) => t.destination.trim().toLowerCase() === destination.toLowerCase() && t.startDate === input.startDate,
    );
    if (duplicate) {
      errors.destination = `Vous avez déjà un voyage à ${duplicate.destination} qui part le ${formatLongDate(duplicate.startDate)}.`;
    }
  }

  return errors;
}

/** Vérifie une nouvelle activité pour un voyage donné. */
export function validateActivity(input: NewActivity, trip: Trip): ActivityErrors {
  const errors: ActivityErrors = {};
  const title = input.title.trim();

  if (!title) {
    errors.title = 'Donnez un nom à l’activité.';
  } else if (title.length < LIMITS.activityTitle.min) {
    errors.title = `Le nom doit contenir au moins ${LIMITS.activityTitle.min} caractères.`;
  } else if (title.length > LIMITS.activityTitle.max) {
    errors.title = `Le nom ne doit pas dépasser ${LIMITS.activityTitle.max} caractères.`;
  }

  if (!isValidISODate(input.date)) {
    errors.date = 'Choisissez un jour.';
  } else if (daysBetween(trip.startDate, input.date) < 0 || daysBetween(input.date, trip.endDate) < 0) {
    errors.date = 'Ce jour ne fait pas partie du voyage.';
  }

  if ((input.note?.trim().length ?? 0) > LIMITS.note.max) {
    errors.note = `La note ne doit pas dépasser ${LIMITS.note.max} caractères.`;
  }

  if (!errors.title && !errors.date) {
    const duplicate = trip.activities.some(
      (a) => a.date === input.date && a.title.trim().toLowerCase() === title.toLowerCase(),
    );
    if (duplicate) errors.title = 'Cette activité est déjà prévue ce jour-là.';
  }

  return errors;
}

export function hasErrors(errors: object): boolean {
  return Object.keys(errors).length > 0;
}
