export interface TimeSlot {
  day: number;
  start: string;
  /** "HH:mm" */
  end: string;
}

export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export function slotsOverlap(a: TimeSlot, b: TimeSlot): boolean {
  return (
    a.day === b.day &&
    toMinutes(a.start) < toMinutes(b.end) &&
    toMinutes(b.start) < toMinutes(a.end)
  );
}

export function anyOverlap(xs: readonly TimeSlot[], ys: readonly TimeSlot[]): boolean {
  return xs.some((x) => ys.some((y) => slotsOverlap(x, y)));
}
