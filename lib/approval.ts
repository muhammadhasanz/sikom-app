// ponytail: batas nilai per jenjang masih (draft) di GLOSSARY.md; angka di bawah placeholder.
// Ganti TIERS saat BKI memberi angka final. Upgrade: muat dari konfigurasi per company.
export type Tier = "kacab" | "madya" | "pratama" | "utama";

export const TIERS: { tier: Tier; max: number }[] = [
  { tier: "kacab", max: 500_000_000 },
  { tier: "madya", max: 2_000_000_000 },
  { tier: "pratama", max: 10_000_000_000 },
  { tier: "utama", max: Infinity },
];

// Asumsi (belum dikonfirmasi BKI): Kacab selalu approver pertama; nilai di atas batas Kacab
// menambah satu jenjang yang mencakup nilai itu.
export function approvalChain(value: number, tiers = TIERS): Tier[] {
  if (!Number.isFinite(value) || value < 0) throw new RangeError("nilai harus angka >= 0");
  const covering = tiers.find((t) => value <= t.max);
  if (!covering) throw new RangeError("tidak ada jenjang yang mencakup nilai ini");
  return covering.tier === tiers[0].tier ? [tiers[0].tier] : [tiers[0].tier, covering.tier];
}
