/**
 * Outils de dates. Les dates sont stockées en texte "AAAA-MM-JJ"
 * et formatées en français sans dépendre d'Intl.
 */

const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const MONTHS_SHORT = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const WEEKDAYS_SHORT = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
const WEEKDAYS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];

const DAY_MS = 24 * 60 * 60 * 1000;

export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function todayISO(): string {
  return toISODate(new Date());
}

export function addDays(iso: string, days: number): string {
  const date = parseISODate(iso);
  date.setDate(date.getDate() + days);
  return toISODate(date);
}

/** Nombre de jours de `from` à `to` (négatif si `to` est avant). */
export function daysBetween(from: string, to: string): number {
  const [y1, m1, d1] = from.split('-').map(Number);
  const [y2, m2, d2] = to.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / DAY_MS);
}

/** Tous les jours du voyage, du départ au retour inclus. */
export function listDays(start: string, end: string): string[] {
  const count = daysBetween(start, end) + 1;
  return Array.from({ length: Math.max(count, 0) }, (_, i) => addDays(start, i));
}

/** « 12 – 18 mars 2027 », « 28 mars – 3 avr. 2027 » ou « 30 déc. 2026 – 4 janv. 2027 ». */
export function formatDateRange(start: string, end: string): string {
  const a = parseISODate(start);
  const b = parseISODate(end);
  if (start === end) return `${a.getDate()} ${MONTHS[a.getMonth()]} ${a.getFullYear()}`;
  if (a.getFullYear() === b.getFullYear()) {
    if (a.getMonth() === b.getMonth()) {
      return `${a.getDate()} – ${b.getDate()} ${MONTHS[b.getMonth()]} ${b.getFullYear()}`;
    }
    return `${a.getDate()} ${MONTHS_SHORT[a.getMonth()]} – ${b.getDate()} ${MONTHS_SHORT[b.getMonth()]} ${b.getFullYear()}`;
  }
  return `${a.getDate()} ${MONTHS_SHORT[a.getMonth()]} ${a.getFullYear()} – ${b.getDate()} ${MONTHS_SHORT[b.getMonth()]} ${b.getFullYear()}`;
}

/** « lun. 12 mars » */
export function formatDayLabel(iso: string): string {
  const d = parseISODate(iso);
  return `${WEEKDAYS_SHORT[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

/** « mardi 24 décembre » */
export function formatFullDay(iso: string): string {
  const d = parseISODate(iso);
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

/** Morceaux d'une date pour une pastille de calendrier : « lun. », « 12 », « mars ». */
export function dayParts(iso: string): { weekday: string; day: string; month: string } {
  const d = parseISODate(iso);
  return { weekday: WEEKDAYS_SHORT[d.getDay()], day: String(d.getDate()), month: MONTHS_SHORT[d.getMonth()] };
}

/** « 9 janv. » : la forme courte des champs du tableau. */
export function formatShortDate(iso: string): string {
  const d = parseISODate(iso);
  return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}`;
}

/** « 12 mars 2027 » */
export function formatLongDate(iso: string): string {
  const d = parseISODate(iso);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export type TripStatus = 'upcoming' | 'ongoing' | 'past';

export function tripStatus(start: string, end: string, today = todayISO()): TripStatus {
  if (daysBetween(today, start) > 0) return 'upcoming';
  if (daysBetween(today, end) >= 0) return 'ongoing';
  return 'past';
}

/** Statut affiché sur le tableau : « Départ dans 12 jours », « En cours, jour 3 sur 5 », « Terminé le 13 janvier 2027 ». */
export function departureLabel(start: string, end: string, today = todayISO()): string {
  const status = tripStatus(start, end, today);
  if (status === 'past') return `Terminé le ${formatLongDate(end)}`;
  if (status === 'ongoing') return `En cours, jour ${daysBetween(start, today) + 1} sur ${daysBetween(start, end) + 1}`;
  const days = daysBetween(today, start);
  return days === 1 ? 'Départ demain' : `Départ dans ${days} jours`;
}

/** Statut court d'une ligne du tableau : « J-45 », « Demain », « En cours », « Terminé ». */
export function departureShort(start: string, end: string, today = todayISO()): string {
  const status = tripStatus(start, end, today);
  if (status === 'past') return 'Terminé';
  if (status === 'ongoing') return 'En cours';
  const days = daysBetween(today, start);
  return days === 1 ? 'Demain' : `J-${days}`;
}

export function durationLabel(start: string, end: string): string {
  const days = daysBetween(start, end) + 1;
  return days > 1 ? `${days} jours` : '1 jour';
}
