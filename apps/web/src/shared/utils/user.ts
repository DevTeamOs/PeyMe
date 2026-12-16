/**
 * Iniciales para el avatar: toma la primera letra de las primeras palabras.
 * `William Brinko` → `WB`.
 */
export function getInitials(name: string, maxLength = 2): string {
  const words = name.trim().split(/\s+/).filter(Boolean);

  return words
    .slice(0, maxLength)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
}
