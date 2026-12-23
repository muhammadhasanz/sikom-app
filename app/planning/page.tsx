"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRole } from "@/components/role-context";
import { MOCK_PROJECT, MOCK_SDM, MOCK_ALAT } from "@/lib/mock";
import { Check, Upload, Send } from "lucide-react";

export default function PlanningPage() {
  const { role } = useRole();
  const [selectedSdm, setSelectedSdm] = useState<string[]>(
    MOCK_PROJECT.sdm.map((s) => s.id)
  );
  const [selectedAlat, setSelectedAlat] = useState<string[]>(
    MOCK_PROJECT.alat.map((a) => a.id)
  );
  const [submitted, setSubmitted] = useState(false);

  const canEdit = role === "pm";

  const toggleResource = (id: string, type: "sdm" | "alat") => {
    if (!canEdit) return;
    const setter = type === "sdm" ? setSelectedSdm : setSelectedAlat;
    setter((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Perencanaan Proyek</h1>

      {/* Info Proyek */}
      <section className="mb-8 p-4 border rounded-lg bg-card">
        <h2 className="font-medium mb-3">Informasi Proyek</h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Nama Proyek:</span>
            <p className="font-medium">{MOCK_PROJECT.name}</p>
          </div>
          <div>
            <span className="text-muted-foreground">No. SPK:</span>
            <p className="font-medium">{MOCK_PROJECT.spkNumber}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Nilai Proyek:</span>
            <p className="font-medium">
              Rp {MOCK_PROJECT.value.toLocaleString("id-ID")}
            </p>
          </div>
          <div>
            <span className="text-muted-foreground">Pra-RAB:</span>
            <p className="font-medium">
              Rp {MOCK_PROJECT.praRab.toLocaleString("id-ID")}
            </p>
          </div>
        </div>
      </section>

      {/* SDM */}
      <section className="mb-8">
        <h2 className="font-medium mb-3">Sumber Daya Manusia (SDM)</h2>
        <div className="grid gap-2">
          {MOCK_SDM.map((sdm) => (
            <label
              key={sdm.id}
              className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                selectedSdm.includes(sdm.id)
                  ? "bg-primary/5 border-primary"
                  : "hover:bg-muted"
              } ${sdm.locked && sdm.projectId !== MOCK_PROJECT.id ? "opacity-50" : ""}`}
            >
              <input
                type="checkbox"
                checked={selectedSdm.includes(sdm.id)}
                onChange={() => toggleResource(sdm.id, "sdm")}
                disabled={!canEdit || (sdm.locked && sdm.projectId !== MOCK_PROJECT.id)}
                className="sr-only"
              />
              <div
                className={`w-5 h-5 rounded border flex items-center justify-center ${
                  selectedSdm.includes(sdm.id)
                    ? "bg-primary border-primary text-primary-foreground"
                    : "border-input"
                }`}
              >
                {selectedSdm.includes(sdm.id) && <Check className="w-3 h-3" />}
              </div>
              <div className="flex-1">
                <p className="font-medium">{sdm.name}</p>
                <p className="text-sm text-muted-foreground">
                  {sdm.quantity} {sdm.unit}
                </p>
              </div>
              {sdm.locked && (
                <span className="text-xs px-2 py-1 rounded bg-yellow-100 text-yellow-800">
                  Locked
                </span>
              )}
            </label>
          ))}
        </div>
      </section>

      {/* Alat */}
      <section className="mb-8">
        <h2 className="font-medium mb-3">Peralatan</h2>
        <div className="grid gap-2">
          {MOCK_ALAT.map((alat) => (
            <label
              key={alat.id}
              className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                selectedAlat.includes(alat.id)
                  ? "bg-primary/5 border-primary"
                  : "hover:bg-muted"
              } ${alat.locked && alat.projectId !== MOCK_PROJECT.id ? "opacity-50" : ""}`}
            >
              <input
                type="checkbox"
                checked={selectedAlat.includes(alat.id)}
                onChange={() => toggleResource(alat.id, "alat")}
                disabled={!canEdit || (alat.locked && alat.projectId !== MOCK_PROJECT.id)}
                className="sr-only"
              />
              <div
                className={`w-5 h-5 rounded border flex items-center justify-center ${
                  selectedAlat.includes(alat.id)
                    ? "bg-primary border-primary text-primary-foreground"
                    : "border-input"
                }`}
              >
                {selectedAlat.includes(alat.id) && <Check className="w-3 h-3" />}
              </div>
              <div className="flex-1">
                <p className="font-medium">{alat.name}</p>
                <p className="text-sm text-muted-foreground">
                  {alat.quantity} {alat.unit}
                </p>
              </div>
              {alat.locked && (
                <span className="text-xs px-2 py-1 rounded bg-yellow-100 text-yellow-800">
                  Locked
                </span>
              )}
            </label>
          ))}
        </div>
      </section>

      {/* Dokumen */}
      <section className="mb-8">
        <h2 className="font-medium mb-3">Dokumen Rencana Kerja</h2>
        <div className="grid gap-2">
          {MOCK_PROJECT.documents.map((doc, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-3 border rounded-lg"
            >
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center ${
                  doc.uploaded
                    ? "bg-green-100 text-green-700"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {doc.uploaded ? (
                  <Check className="w-3 h-3" />
                ) : (
                  <Upload className="w-3 h-3" />
                )}
              </div>
              <span className="flex-1">{doc.name}</span>
              {!doc.uploaded && canEdit && (
                <Button size="sm" variant="outline">
                  <Upload className="w-4 h-4 mr-1" />
                  Upload
                </Button>
              )}
              {doc.uploaded && (
                <span className="text-xs text-green-600">Uploaded</span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Risk & HSE */}
      <section className="mb-8">
        <h2 className="font-medium mb-3">Risk & HSE Assessment</h2>
        <div className="p-4 border rounded-lg bg-card">
          <p className="text-sm">{MOCK_PROJECT.riskHse}</p>
        </div>
      </section>

      {/* Submit */}
      {canEdit && (
        <div className="flex justify-end gap-3">
          {submitted ? (
            <div className="flex items-center gap-2 text-green-600">
              <Check className="w-5 h-5" />
              <span>Sudah dikirim untuk approval</span>
            </div>
          ) : (
            <Button onClick={() => setSubmitted(true)}>
              <Send className="w-4 h-4 mr-2" />
              Kirim ke Approval
            </Button>
          )}
        </div>
      )}

      {!canEdit && (
        <p className="text-sm text-muted-foreground text-center py-4">
          Hanya PM yang dapat mengedit perencanaan
        </p>
      )}
    </div>
  );
}
