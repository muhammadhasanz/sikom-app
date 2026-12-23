"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRole } from "@/components/role-context";
import { MOCK_PROJECT } from "@/lib/mock";
import { approvalChain } from "@/lib/approval";
import { Check, X, Clock, ChevronRight } from "lucide-react";

const TIER_LABELS: Record<string, string> = {
  kacab: "Kepala Cabang",
  madya: "Direktur Madya",
  pratama: "Direktur Pratama",
  utama: "Direktur Utama",
};

export default function ApprovalPage() {
  const { role } = useRole();
  const [approvals, setApprovals] = useState(MOCK_PROJECT.approvalChain);

  // Hitung chain yang dibutuhkan berdasarkan nilai proyek
  const requiredChain = approvalChain(MOCK_PROJECT.value);

  const canApprove = (tier: string) => {
    // Kacab bisa approve tier kacab
    if (role === "kacab" && tier === "kacab") return true;
    // Untuk tier lain, butuh role yang sesuai (tidak ada di demo ini)
    return false;
  };

  const handleApprove = (tier: string) => {
    setApprovals((prev) =>
      prev.map((a) =>
        a.tier === tier
          ? {
              ...a,
              status: "approved",
              approvedBy: "Demo User",
              approvedAt: new Date().toISOString(),
            }
          : a
      )
    );
  };

  const handleReject = (tier: string) => {
    setApprovals((prev) =>
      prev.map((a) =>
        a.tier === tier
          ? {
              ...a,
              status: "rejected",
              approvedBy: "Demo User",
              approvedAt: new Date().toISOString(),
              note: "Ditolak - perlu revisi dokumen",
            }
          : a
      )
    );
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold mb-2">Approval Berjenjang</h1>
      <p className="text-muted-foreground mb-6">
        Nilai proyek: Rp {MOCK_PROJECT.value.toLocaleString("id-ID")} →
        Membutuhkan approval: {requiredChain.map((t) => TIER_LABELS[t]).join(" → ")}
      </p>

      {/* Info Proyek */}
      <section className="mb-8 p-4 border rounded-lg bg-card">
        <h2 className="font-medium mb-2">{MOCK_PROJECT.name}</h2>
        <p className="text-sm text-muted-foreground">
          SPK: {MOCK_PROJECT.spkNumber}
        </p>
      </section>

      {/* Chain Approval */}
      <section className="mb-8">
        <h2 className="font-medium mb-4">Status Approval</h2>
        <div className="space-y-4">
          {requiredChain.map((tier, idx) => {
            const approval = approvals.find((a) => a.tier === tier);
            const status = approval?.status || "pending";
            const isFirst = idx === 0;
            const prevApproved =
              isFirst ||
              approvals.find((a) => a.tier === requiredChain[idx - 1])
                ?.status === "approved";

            return (
              <div key={tier} className="relative">
                {idx > 0 && (
                  <div className="absolute left-6 -top-4 h-4 w-0.5 bg-border" />
                )}
                <div
                  className={`flex items-start gap-4 p-4 border rounded-lg transition-colors ${
                    status === "approved"
                      ? "bg-green-50 border-green-200"
                      : status === "rejected"
                        ? "bg-red-50 border-red-200"
                        : "bg-card"
                  }`}
                >
                  {/* Status Icon */}
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                      status === "approved"
                        ? "bg-green-100 text-green-700"
                        : status === "rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {status === "approved" ? (
                      <Check className="w-6 h-6" />
                    ) : status === "rejected" ? (
                      <X className="w-6 h-6" />
                    ) : (
                      <Clock className="w-6 h-6" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <h3 className="font-medium">{TIER_LABELS[tier]}</h3>
                    {status === "approved" && approval && (
                      <div className="text-sm text-muted-foreground mt-1">
                        <p>Disetujui oleh: {approval.approvedBy}</p>
                        <p>
                          Tanggal:{" "}
                          {new Date(approval.approvedAt!).toLocaleDateString(
                            "id-ID"
                          )}
                        </p>
                      </div>
                    )}
                    {status === "rejected" && approval && (
                      <div className="text-sm text-red-600 mt-1">
                        <p>Ditolak oleh: {approval.approvedBy}</p>
                        <p>Alasan: {approval.note}</p>
                      </div>
                    )}
                    {status === "pending" && (
                      <p className="text-sm text-muted-foreground mt-1">
                        Menunggu persetujuan
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  {status === "pending" && prevApproved && canApprove(tier) && (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleReject(tier)}
                      >
                        <X className="w-4 h-4 mr-1" />
                        Tolak
                      </Button>
                      <Button size="sm" onClick={() => handleApprove(tier)}>
                        <Check className="w-4 h-4 mr-1" />
                        Setujui
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Legend */}
      <section className="text-sm text-muted-foreground">
        <p>
          <strong>Catatan:</strong> Jenjang approval ditentukan secara dinamis
          berdasarkan nilai proyek:
        </p>
        <ul className="list-disc ml-6 mt-2">
          <li>≤ Rp 500 juta: Kacab saja</li>
          <li>&gt; Rp 500 juta - 2 M: Kacab → Madya</li>
          <li>&gt; Rp 2 M - 10 M: Kacab → Pratama</li>
          <li>&gt; Rp 10 M: Kacab → Utama</li>
        </ul>
        <p className="mt-2 text-yellow-600">
          * Batas nilai masih placeholder, menunggu konfirmasi BKI
        </p>
      </section>
    </div>
  );
}
