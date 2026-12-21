# sikom-web

Proyek: New SIKOM (PT Biro Klasifikasi Indonesia), vendor Azatech.

## Tujuan
Frontend Next.js (App Router, React 19, TypeScript, Tailwind v4, pnpm). Layar 1.1 dan 7.1, responsif dengan tablet 834 px, UI dua bahasa (ID default, EN).

## Pemilik
Frontend Developer (S4-S5), UI/UX (UI kit), review Tech Lead. Merge ke `main` disetujui user.

## Cara jalan
Prasyarat: Node 22, pnpm 10.

```
pnpm install
pnpm dev      # http://localhost:3000
pnpm lint
pnpm build
```

shadcn sudah di-init (`components.json`, `components/ui`, `@/lib/utils`). Tambah komponen: `pnpm dlx shadcn@latest add <nama>`. Urutan library UI: uiarc, MC², shadcn.

## Alur kerja
Branch `main` diproteksi. Kerja di `feat/<task>`, PR, review Tech Lead, merge oleh user. Commit message diakhiri `Co-Authored-By`.

## Status
S1: kerangka repo saja (README, `.gitignore`).
