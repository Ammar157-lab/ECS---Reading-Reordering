export function shuffleItems<T extends { id: string }>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  // Ensure scrambled order is never accidentally identical to the exact solution
  const isIdentical =
    copy.length > 1 && copy.every((item, idx) => item.id === items[idx].id);
  if (isIdentical) {
    [copy[0], copy[1]] = [copy[1], copy[0]];
  }
  return copy;
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
