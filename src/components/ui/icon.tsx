import type { AndroidSymbol } from 'expo-symbols';
import { SymbolView } from 'expo-symbols';
import type { SFSymbol } from 'sf-symbols-typescript';

/** Icônes de l'app : SF Symbols sur iOS, Material Symbols sur Android et le web. */
const ICONS = {
  add: { ios: 'plus', android: 'add' },
  back: { ios: 'chevron.left', android: 'arrow_back' },
  calendar: { ios: 'calendar', android: 'calendar_month' },
  check: { ios: 'checkmark', android: 'check' },
  chevron: { ios: 'chevron.right', android: 'chevron_right' },
  close: { ios: 'xmark', android: 'close' },
  location: { ios: 'mappin.and.ellipse', android: 'location_on' },
  plane: { ios: 'airplane.departure', android: 'flight_takeoff' },
  trash: { ios: 'trash', android: 'delete' },
  done: { ios: 'checkmark.circle', android: 'event_available' },
  globe: { ios: 'globe.europe.africa', android: 'public' },
  landing: { ios: 'airplane.arrival', android: 'flight_land' },
  note: { ios: 'note.text', android: 'notes' },
} satisfies Record<string, { ios: SFSymbol; android: AndroidSymbol }>;

export type IconName = keyof typeof ICONS;

type Props = {
  name: IconName;
  size?: number;
  color: string;
};

export function Icon({ name, size = 20, color }: Props) {
  const icon = ICONS[name];
  return (
    <SymbolView
      name={{ ios: icon.ios, android: icon.android, web: icon.android }}
      size={size}
      tintColor={color}
      weight="semibold"
    />
  );
}
