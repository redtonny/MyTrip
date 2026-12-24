/** Assombrit une couleur hexadécimale (#RRGGBB) : `amount` entre 0 et 1. */
export function darken(hex: string, amount: number): string {
  const value = parseInt(hex.slice(1), 16);
  const channel = (shift: number) => Math.round(((value >> shift) & 255) * (1 - amount));
  const toHex = (n: number) => n.toString(16).padStart(2, '0');
  return `#${toHex(channel(16))}${toHex(channel(8))}${toHex(channel(0))}`;
}

/** Ajoute une transparence à une couleur hexadécimale (#RRGGBB) : `alpha` entre 0 et 1. */
export function withAlpha(hex: string, alpha: number): string {
  return `${hex}${Math.round(alpha * 255).toString(16).padStart(2, '0')}`;
}

/** Les deux couleurs du dégradé d'une couverture de voyage. */
export function coverGradient(color: string): [string, string] {
  return [color, darken(color, 0.35)];
}
