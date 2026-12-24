import { createContext, use, useState, type ReactNode } from 'react';

import { createSampleTrips } from '@/data/sample-trips';
import { loadTrips, saveTrips } from '@/storage/trips';
import type { NewActivity, NewTrip, Trip } from '@/types/trip';
import { createId } from '@/utils/id';

type TripsContextValue = {
  trips: Trip[];
  addTrip: (input: NewTrip) => Trip;
  deleteTrip: (tripId: string) => void;
  addActivity: (tripId: string, input: NewActivity) => void;
  toggleActivity: (tripId: string, activityId: string) => void;
  deleteActivity: (tripId: string, activityId: string) => void;
};

const TripsContext = createContext<TripsContextValue | null>(null);

/** Garde les voyages en mémoire et les enregistre sur l'appareil à chaque changement. */
export function TripsProvider({ children }: { children: ReactNode }) {
  const [trips, setTrips] = useState<Trip[]>(() => loadTrips() ?? createSampleTrips());

  function update(next: Trip[]) {
    setTrips(next);
    saveTrips(next);
  }

  function updateTrip(tripId: string, change: (trip: Trip) => Trip) {
    update(trips.map((t) => (t.id === tripId ? change(t) : t)));
  }

  const value: TripsContextValue = {
    trips,
    addTrip(input) {
      const trip: Trip = { ...input, id: createId(), activities: [] };
      update([...trips, trip]);
      return trip;
    },
    deleteTrip(tripId) {
      update(trips.filter((t) => t.id !== tripId));
    },
    addActivity(tripId, input) {
      updateTrip(tripId, (t) => ({
        ...t,
        activities: [...t.activities, { ...input, id: createId(), done: false }],
      }));
    },
    toggleActivity(tripId, activityId) {
      updateTrip(tripId, (t) => ({
        ...t,
        activities: t.activities.map((a) => (a.id === activityId ? { ...a, done: !a.done } : a)),
      }));
    },
    deleteActivity(tripId, activityId) {
      updateTrip(tripId, (t) => ({
        ...t,
        activities: t.activities.filter((a) => a.id !== activityId),
      }));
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
