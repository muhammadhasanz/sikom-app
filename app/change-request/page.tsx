"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRole } from "@/components/role-context";
import { MOCK_PROJECT, MOCK_SDM, MOCK_ALAT } from "@/lib/mock";
import type { ChangeRequest, Resource } from "@/lib/mock";
import { Plus, Check, X, Clock } from "lucide-react";

export default function ChangeRequestPage() {
  const { role } = useRole();
  const [requests, setRequests] = useState<ChangeRequest[]>(
    MOCK_PROJECT.changeRequests
  );
  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState<"sdm" | "alat">("sdm");
  const [selectedResource, setSelectedResource] = useState<string>("");
  const [reason, setReason] = useState("");

  const canCreate = role === "pm";
  const canApprove = role === "kacab";

  const availableResources = (formType === "sdm" ? MOCK_SDM : MOCK_ALAT).filter(
    (r) => !r.locked
  );

  const handleSubmit = () => {
    const resource = availableResources.find((r) => r.id === selectedResource);
    if (!resource || !reason) return;

    const newRequest: ChangeRequest = {
      id: `cr-${Date.now()}`,
      type: formType,
      resource,
      reason,
      status: "pending",
      requestedBy: "PM",
      requestedAt: new Date().toISOString(),
    };
    setRequests((prev) => [...prev, newRequest]);
    setShowForm(false);
    setSelectedResource("");
    setReason("");
  };

  const handleApprove = (id: string) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "approved" } : r))
    );
  };

  const handleReject = (id: string) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "rejected" } : r))
    );
  };

  const statusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <Check className="w-5 h-5 text-green-500" />;
      case "rejected":
        return <X className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-500" />;
    }
  };

  const statusLabel = (status: string) => {
    switch (status) {
      case "approved":
        return "Disetujui";
      case "rejected":
        return "Ditolak";
      default:
        return "Menunggu";
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Change Request</h1>
          <p className="text-muted-foreground">
            Permintaan tambahan SDM atau Alat
          </p>
        </div>
        {canCreate && !showForm && (
          <Button onClick={() => setShowForm(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Buat Request
          </Button>
        )}
      </div>

      {/* Form */}
      {showForm && canCreate && (
        <section className="mb-8 p-4 border rounded-lg bg-card">
          <h2 className="font-medium mb-4">Buat Change Request Baru</h2>

          <div className="space-y-4">
            {/* Type */}
            <div>
              <label className="text-sm text-muted-foreground">Tipe Resource</label>
              <div className="flex gap-2 mt-1">
                <Button
                  size="sm"
                  variant={formType === "sdm" ? "default" : "outline"}
                  onClick={() => {
                    setFormType("sdm");
                    setSelectedResource("");
                  }}
                >
                  SDM
                </Button>
                <Button
                  size="sm"
                  variant={formType === "alat" ? "default" : "outline"}
                  onClick={() => {
                    setFormType("alat");
                    setSelectedResource("");
                  }}
                >
                  Alat
                </Button>
              </div>
            </div>

            {/* Resource */}
            <div>
              <label className="text-sm text-muted-foreground">Pilih Resource</label>
              <select
                value={selectedResource}
                onChange={(e) => setSelectedResource(e.target.value)}
                className="w-full mt-1 p-2 border rounded-md bg-background"
              >
                <option value="">-- Pilih --</option>
                {availableResources.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.quantity} {r.unit})
                  </option>
                ))}
              </select>
            </div>

            {/* Reason */}
            <div>
              <label className="text-sm text-muted-foreground">Alasan</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Jelaskan alasan permintaan..."
                className="w-full mt-1 p-2 border rounded-md bg-background min-h-[100px]"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowForm(false)}>
                Batal
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={!selectedResource || !reason}
              >
                Kirim Request
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Request List */}
      <section>
        <h2 className="font-medium mb-4">Daftar Request</h2>
        {requests.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">
            Belum ada change request
          </p>
        ) : (
          <div className="space-y-3">
            {requests.map((req) => (
              <div
                key={req.id}
                className={`p-4 border rounded-lg ${
                  req.status === "approved"
                    ? "bg-green-50 border-green-200"
                    : req.status === "rejected"
                      ? "bg-red-50 border-red-200"
                      : "bg-card"
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Status Icon */}
                  <div className="mt-1">{statusIcon(req.status)}</div>

                  {/* Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`text-xs px-2 py-0.5 rounded ${
                          req.type === "sdm"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-purple-100 text-purple-700"
                        }`}
                      >
                        {req.type.toUpperCase()}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded ${
                          req.status === "approved"
                            ? "bg-green-100 text-green-700"
                            : req.status === "rejected"
                              ? "bg-red-100 text-red-700"
                              : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {statusLabel(req.status)}
                      </span>
                    </div>
                    <p className="font-medium">
                      {req.resource.name} ({req.resource.quantity}{" "}
                      {req.resource.unit})
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {req.reason}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      Oleh: {req.requestedBy} •{" "}
                      {new Date(req.requestedAt).toLocaleDateString("id-ID")}
                    </p>
                  </div>

                  {/* Actions */}
                  {req.status === "pending" && canApprove && (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleReject(req.id)}
                      >
                        <X className="w-4 h-4 mr-1" />
                        Tolak
                      </Button>
                      <Button size="sm" onClick={() => handleApprove(req.id)}>
                        <Check className="w-4 h-4 mr-1" />
                        Setujui
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Info */}
      <section className="mt-8 text-sm text-muted-foreground border-t pt-4">
        <p>
          <strong>Catatan:</strong>
        </p>
        <ul className="list-disc ml-6 mt-2">
          <li>PM dapat membuat change request untuk tambahan SDM atau Alat</li>
          <li>Semua change request perlu approval Kepala Cabang</li>
          <li>Resource yang sudah ter-lock tidak bisa diminta</li>
        </ul>
      </section>
    </div>
  );
}
