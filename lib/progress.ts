export type WeightedTask = { weight: number; done: boolean };

export function assertWeight(w: number): void {
  if (!Number.isInteger(w) || w < 1 || w > 10) throw new RangeError("bobot harus bilangan bulat 1-10");
}

// Progress % = bobot task selesai / total bobot, satu desimal.
export function progressPercent(tasks: WeightedTask[]): number {
  tasks.forEach((t) => assertWeight(t.weight));
  const total = tasks.reduce((s, t) => s + t.weight, 0);
  if (total === 0) return 0;
  const done = tasks.reduce((s, t) => s + (t.done ? t.weight : 0), 0);
  return Math.round((done / total) * 1000) / 10;
}
