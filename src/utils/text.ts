/** « 1 jour », « 5 jours ». */
export function plural(count: number, singular: string, pluralForm = `${singular}s`): string {
  return `${count} ${count > 1 ? pluralForm : singular}`;
}

/** Avancement du programme, en français correct : « 1 activité faite sur 4 ». */
export function activitiesDoneLabel(done: number, total: number): string {
  if (total === 0) return 'Aucune activité prévue';
  if (done === total) return total === 1 ? 'L’activité prévue est faite' : `Les ${total} activités sont faites`;
  if (done === 0) return `${plural(total, 'activité prévue', 'activités prévues')}, aucune faite`;
  return `${plural(done, 'activité faite', 'activités faites')} sur ${total}`;
}
