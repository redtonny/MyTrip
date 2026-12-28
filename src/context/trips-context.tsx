import { createContext, use, useEffect, useRef, useState, type ReactNode } from 'react';

import { createSampleTrips } from '@/data/sample-trips';
import { loadTrips, saveTrips } from '@/storage/trips';
import { StorageError, type LoadResult } from '@/storage/trips-format';
import type { NewActivity, NewTrip, Trip } from '@/types/trip';
import { createId } from '@/utils/id';
import { hasErrors, validateActivity, validateTrip, type ActivityErrors, type TripErrors } from '@/utils/validation';

export type LoadStatus = 'loading' | 'ready' | 'error';

/** Message affiché dans le bandeau en bas de l'écran. */
export type Notice = { tone: 'error' | 'info'; message: string; retry?: boolean };

type Failure<E> = { ok: false; errors?: E; message?: string };
export type SaveResult = { ok: true } | Failure<never>;

type TripsContextValue = {
  trips: Trip[];
  status: LoadStatus;
  loadError: string | null;
  notice: Notice | null;
  reload: () => void;
  retrySave: () => void;
  dismissNotice: () => void;
  addTrip: (input: NewTrip) => Promise<{ ok: true; trip: Trip } | Failure<TripErrors>>;
  deleteTrip: (tripId: string) => Promise<SaveResult>;
  addActivity: (tripId: string, input: NewActivity) => Promise<{ ok: true } | Failure<ActivityErrors>>;
  toggleActivity: (tripId: string, activityId: string) => Promise<SaveResult>;
  deleteActivity: (tripId: string, activityId: string) => Promise<SaveResult>;
};

const TripsContext = createContext<TripsContextValue | null>(null);

const NOT_READY = 'Vos voyages ne sont pas encore chargés. Patientez un instant.';

function errorMessage(error: unknown): string {
  return error instanceof StorageError ? error.message : 'Une erreur inattendue est survenue. Réessayez.';
}

/**
 * Charge les voyages au démarrage, les garde en mémoire et les enregistre sur l'appareil.
 * - Les enregistrements passent dans une file d'attente : jamais deux écritures en même temps.
 * - Aucune écriture tant que le chargement n'a pas réussi (pour ne pas écraser les données).
 */
export function TripsProvider({ children }: { children: ReactNode }) {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [status, setStatus] = useState<LoadStatus>('loading');
  const [loadError, setLoadError] = useState<string | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);

  const tripsRef = useRef<Trip[]>([]);
  const statusRef = useRef<LoadStatus>('loading');
  const queueRef = useRef<Promise<unknown>>(Promise.resolve());

  function apply(next: Trip[]) {
    tripsRef.current = next;
    setTrips(next);
  }

  function setLoadStatus(next: LoadStatus) {
    statusRef.current = next;
    setStatus(next);
  }

  /** Traite le résultat de la lecture du disque. */
  function handleLoaded(result: LoadResult) {
    if (result.status === 'empty') {
      // Premier lancement : des voyages d'exemple pour découvrir l'application.
      const samples = createSampleTrips();
      apply(samples);
      setLoadStatus('ready');
      saveTrips(samples).catch((error) => setNotice({ tone: 'error', message: errorMessage(error), retry: true }));
      return;
    }
    if (result.status === 'corrupted') {
      apply([]);
      setNotice({ tone: 'error', message: `${result.message} Une copie a été conservée et l’application repart de zéro.` });
    } else {
      apply(result.trips);
      if (result.skipped > 0) {
        const plural = result.skipped > 1;
        setNotice({
          tone: 'info',
          message: `${result.skipped} voyage${plural ? 's illisibles ont été ignorés' : ' illisible a été ignoré'}.`,
        });
      }
    }
    setLoadStatus('ready');
  }

  function handleLoadError(error: unknown) {
    setLoadError(errorMessage(error));
    setLoadStatus('error');
  }

  useEffect(() => {
    // Chargement unique au démarrage.
    loadTrips().then(handleLoaded, handleLoadError);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * Applique un changement et l'enregistre.
   * - `optimistic` : l'écran change tout de suite (cocher, supprimer) ; en cas d'échec, un bandeau propose de réessayer.
   * - `confirmed` : l'écran ne change qu'une fois l'enregistrement réussi (création depuis un formulaire).
   */
  function commit(update: (current: Trip[]) => Trip[], mode: 'optimistic' | 'confirmed'): Promise<SaveResult> {
    if (statusRef.current !== 'ready') return Promise.resolve({ ok: false, message: NOT_READY });
    if (mode === 'optimistic') apply(update(tripsRef.current));

    const run = queueRef.current.then(async (): Promise<SaveResult> => {
      const next = mode === 'optimistic' ? tripsRef.current : update(tripsRef.current);
      try {
        await saveTrips(next);
        if (mode === 'confirmed') apply(next);
        setNotice((n) => (n?.retry ? null : n));
        return { ok: true };
      } catch (error) {
        const message = errorMessage(error);
        if (mode === 'optimistic') {
          setNotice({ tone: 'error', message: `${message} Vos dernières modifications ne sont pas enregistrées.`, retry: true });
        }
        return { ok: false, message };
      }
    });
    queueRef.current = run;
    return run;
  }

  function updateTrip(tripId: string, change: (trip: Trip) => Trip) {
    return (current: Trip[]) => current.map((t) => (t.id === tripId ? change(t) : t));
  }

  const value: TripsContextValue = {
    trips,
    status,
    loadError,
    notice,
    reload() {
      setLoadError(null);
      setLoadStatus('loading');
      loadTrips().then(handleLoaded, handleLoadError);
    },
    retrySave() {
      void commit((current) => current, 'optimistic');
    },
    dismissNotice() {
      setNotice(null);
    },

    async addTrip(input) {
      const errors = validateTrip(input, tripsRef.current);
      if (hasErrors(errors)) return { ok: false, errors };
      const trip: Trip = {
        ...input,
        destination: input.destination.trim(),
        country: input.country?.trim() || undefined,
        id: createId(),
        activities: [],
      };
      const result = await commit((current) => [...current, trip], 'confirmed');
      return result.ok ? { ok: true, trip } : result;
    },

    deleteTrip(tripId) {
      return commit((current) => current.filter((t) => t.id !== tripId), 'optimistic');
    },

    async addActivity(tripId, input) {
      const trip = tripsRef.current.find((t) => t.id === tripId);
      if (!trip) return { ok: false, message: 'Ce voyage n’existe plus.' };
      const errors = validateActivity(input, trip);
      if (hasErrors(errors)) return { ok: false, errors };
      const activity = { ...input, title: input.title.trim(), note: input.note?.trim() || undefined, id: createId(), done: false };
      return commit(updateTrip(tripId, (t) => ({ ...t, activities: [...t.activities, activity] })), 'confirmed');
    },

    toggleActivity(tripId, activityId) {
      return commit(
        updateTrip(tripId, (t) => ({
          ...t,
          activities: t.activities.map((a) => (a.id === activityId ? { ...a, done: !a.done } : a)),
        })),
        'optimistic',
      );
    },

    deleteActivity(tripId, activityId) {
      return commit(
        updateTrip(tripId, (t) => ({ ...t, activities: t.activities.filter((a) => a.id !== activityId) })),
        'optimistic',
      );
    },
  };

  return <TripsContext value={value}>{children}</TripsContext>;
}

export function useTrips(): TripsContextValue {
  const context = use(TripsContext);
  if (!context) throw new Error('useTrips doit être utilisé dans <TripsProvider>');
  return context;
}

export function useTrip(tripId: string | undefined): Trip | undefined {
  return useTrips().trips.find((t) => t.id === tripId);
}
