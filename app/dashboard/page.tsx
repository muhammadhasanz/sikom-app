"use client";

import { MOCK_PROJECT, SCURVE_DATA } from "@/lib/mock";
import { progressPercent } from "@/lib/progress";
import { TrendingUp, TrendingDown, Users, Wrench, DollarSign, AlertTriangle } from "lucide-react";

export default function DashboardPage() {
  const progress = progressPercent(MOCK_PROJECT.tasks);
  const plannedProgress = SCURVE_DATA.find((d) => d.week === 4)?.planned || 0;
  const deviation = progress - plannedProgress;

  const formatCurrency = (n: number) =>
    `Rp ${(n / 1_000_000).toFixed(0)} jt`;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-2">Dashboard Proyek</h1>
      <p className="text-muted-foreground mb-6">{MOCK_PROJECT.name}</p>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* Progress */}
        <div className="p-4 border rounded-lg bg-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Progress</span>
            {deviation >= 0 ? (
              <TrendingUp className="w-5 h-5 text-green-500" />
            ) : (
              <TrendingDown className="w-5 h-5 text-red-500" />
            )}
          </div>
          <p className="text-3xl font-bold">{progress}%</p>
          <p
            className={`text-sm ${
              deviation >= 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            {deviation >= 0 ? "+" : ""}
            {deviation}% dari rencana
          </p>
        </div>

        {/* SDM */}
        <div className="p-4 border rounded-lg bg-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">SDM Ter-lock</span>
            <Users className="w-5 h-5 text-primary" />
          </div>
          <p className="text-3xl font-bold">{MOCK_PROJECT.sdm.length}</p>
          <p className="text-sm text-muted-foreground">
            {MOCK_PROJECT.sdm.reduce((s, r) => s + r.quantity, 0)} orang total
          </p>
        </div>

        {/* Alat */}
        <div className="p-4 border rounded-lg bg-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Alat Ter-lock</span>
            <Wrench className="w-5 h-5 text-primary" />
          </div>
          <p className="text-3xl font-bold">{MOCK_PROJECT.alat.length}</p>
          <p className="text-sm text-muted-foreground">
            {MOCK_PROJECT.alat.reduce((s, r) => s + r.quantity, 0)} unit total
          </p>
        </div>

        {/* RAB */}
        <div className="p-4 border rounded-lg bg-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Sisa Budget</span>
            <DollarSign className="w-5 h-5 text-primary" />
          </div>
          <p className="text-3xl font-bold">
            {formatCurrency(MOCK_PROJECT.dropping - MOCK_PROJECT.realisasi)}
          </p>
          <p className="text-sm text-muted-foreground">
            dari {formatCurrency(MOCK_PROJECT.dropping)} dropping
          </p>
        </div>
      </div>

      {/* S-Curve Chart (simplified) */}
      <section className="mb-8">
        <h2 className="font-medium mb-4">S-Curve Progress</h2>
        <div className="border rounded-lg p-4 bg-card">
          <div className="flex items-end gap-2 h-48">
            {SCURVE_DATA.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex gap-1 justify-center" style={{ height: "180px" }}>
                  {/* Planned */}
                  <div
                    className="w-4 bg-primary/30 rounded-t"
                    style={{ height: `${d.planned * 1.8}px`, marginTop: "auto" }}
                  />
                  {/* Actual */}
                  {d.actual !== null && (
                    <div
                      className={`w-4 rounded-t ${
                        d.actual >= d.planned ? "bg-green-500" : "bg-red-500"
                      }`}
                      style={{ height: `${d.actual * 1.8}px`, marginTop: "auto" }}
                    />
                  )}
                </div>
                <span className="text-xs text-muted-foreground">W{d.week}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-primary/30 rounded" />
              <span>Rencana</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded" />
              <span>Aktual (on track)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded" />
              <span>Aktual (behind)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Biaya */}
      <section className="mb-8">
        <h2 className="font-medium mb-4">Rekapitulasi Biaya</h2>
        <div className="border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="text-left p-3">Komponen</th>
                <th className="text-right p-3">Nilai</th>
                <th className="text-right p-3">% RAB</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="p-3">RAB Final</td>
                <td className="text-right p-3 font-medium">
                  {formatCurrency(MOCK_PROJECT.rabFinal)}
                </td>
                <td className="text-right p-3">100%</td>
              </tr>
              <tr className="border-t">
                <td className="p-3">Dropping</td>
                <td className="text-right p-3 font-medium">
                  {formatCurrency(MOCK_PROJECT.dropping)}
                </td>
                <td className="text-right p-3">
                  {((MOCK_PROJECT.dropping / MOCK_PROJECT.rabFinal) * 100).toFixed(1)}%
                </td>
              </tr>
              <tr className="border-t">
                <td className="p-3">Realisasi</td>
                <td className="text-right p-3 font-medium">
                  {formatCurrency(MOCK_PROJECT.realisasi)}
                </td>
                <td className="text-right p-3">
                  {((MOCK_PROJECT.realisasi / MOCK_PROJECT.rabFinal) * 100).toFixed(1)}%
                </td>
              </tr>
              <tr className="border-t bg-muted/50">
                <td className="p-3 font-medium">Sisa</td>
                <td className="text-right p-3 font-medium">
                  {formatCurrency(MOCK_PROJECT.dropping - MOCK_PROJECT.realisasi)}
                </td>
                <td className="text-right p-3">
                  {(
                    ((MOCK_PROJECT.dropping - MOCK_PROJECT.realisasi) /
                      MOCK_PROJECT.rabFinal) *
                    100
                  ).toFixed(1)}%
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          * Data realisasi read-only dari Oracle/AP
        </p>
      </section>

      {/* Warnings */}
      {deviation < 0 && (
        <section className="p-4 border border-yellow-200 rounded-lg bg-yellow-50">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-yellow-800">Progress Tertinggal</p>
              <p className="text-sm text-yellow-700">
                Progress aktual ({progress}%) tertinggal {Math.abs(deviation)}%
                dari rencana minggu ini ({plannedProgress}%). Pertimbangkan
                untuk mengajukan change request jika diperlukan tambahan
                resource.
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
