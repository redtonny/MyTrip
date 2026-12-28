import { boardGrid } from '@/theme/tokens';

/** Découpe en caractères, sans casser les émojis ni les lettres hors de l'alphabet de base. */
export function chars(text: string): string[] {
  return Array.from(text);
}

/**
 * Met un texte en lignes d'au plus `columns` caractères, en majuscules, comme sur un tableau des départs.
 * Coupe entre les mots, puis après les traits d'union ; tronque avec « … » au-delà de `maxLines`.
 */
export function toBoardLines(text: string, columns: number = boardGrid.columns, maxLines = 3): string[] {
  const lines: string[] = [];
  let current: string[] = [];

  for (const word of text.trim().toUpperCase().split(/\s+/).filter(Boolean)) {
    const parts = word.match(/[^-]+-?|-/g) ?? [word];
    parts.forEach((part, index) => {
      const piece = chars(part);
      const separator = index === 0 && current.length > 0 ? [' '] : [];
      if (current.length + separator.length + piece.length <= columns) {
        current = [...current, ...separator, ...piece];
        return;
      }
      if (current.length > 0) lines.push(current.join(''));
      current = piece;
      while (current.length > columns) {
        lines.push(current.slice(0, columns).join(''));
        current = current.slice(columns);
      }
    });
  }
  if (current.length > 0) lines.push(current.join(''));

  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, maxLines);
  kept[maxLines - 1] = [...chars(kept[maxLines - 1]).slice(0, columns - 1), '…'].join('');
  return kept;
}
