export type Activity = {
  id: string;
  title: string;
  /** Jour de l'activité, au format "AAAA-MM-JJ". */
  date: string;
  note?: string;
  done: boolean;
};

export type Trip = {
  id: string;
  destination: string;
  country?: string;
  /** Dates au format "AAAA-MM-JJ" : pas de décalage lié aux fuseaux horaires. */
  startDate: string;
  endDate: string;
  color: string;
  activities: Activity[];
};

export type NewTrip = Omit<Trip, 'id' | 'activities'>;
export type NewActivity = Omit<Activity, 'id' | 'done'>;
