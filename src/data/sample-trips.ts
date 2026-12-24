import { tripColors } from '@/theme/tokens';
import type { Trip } from '@/types/trip';
import { addDays, todayISO } from '@/utils/dates';

/** Voyages d'exemple affichés au tout premier lancement, pour découvrir l'application. */
export function createSampleTrips(): Trip[] {
  const today = todayISO();
  const lisbonStart = addDays(today, 12);

  return [
    {
      id: 'sample-lisbonne',
      destination: 'Lisbonne',
      country: 'Portugal',
      startDate: lisbonStart,
      endDate: addDays(lisbonStart, 4),
      color: tripColors[1],
      activities: [
        { id: 'a1', title: 'Tram 28 jusqu’à l’Alfama', date: lisbonStart, done: false },
        { id: 'a2', title: 'Coucher de soleil au Miradouro da Senhora do Monte', date: lisbonStart, done: false },
        { id: 'a3', title: 'Pastéis de nata à Belém', date: addDays(lisbonStart, 1), note: 'Arriver avant 10 h pour éviter la file', done: false },
        { id: 'a4', title: 'Excursion à Sintra', date: addDays(lisbonStart, 2), done: false },
      ],
    },
    {
      id: 'sample-kyoto',
      destination: 'Kyoto',
      country: 'Japon',
      startDate: addDays(today, 45),
      endDate: addDays(today, 52),
      color: tripColors[0],
      activities: [
        { id: 'b1', title: 'Fushimi Inari à l’aube', date: addDays(today, 46), done: false },
        { id: 'b2', title: 'Bambouseraie d’Arashiyama', date: addDays(today, 47), done: false },
      ],
    },
    {
      id: 'sample-marrakech',
      destination: 'Marrakech',
      country: 'Maroc',
      startDate: addDays(today, 90),
      endDate: addDays(today, 94),
      color: tripColors[4],
      activities: [],
    },
  ];
}
