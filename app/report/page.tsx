"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRole } from "@/components/role-context";
import { MOCK_PROJECT } from "@/lib/mock";
import {
  FileText,
  Upload,
  Send,
  Eye,
  Check,
  Award,
  Download,
} from "lucide-react";

type ReportStatus = "draft" | "submitted" | "reviewed" | "approved" | "certified";

const STATUS_FLOW: ReportStatus[] = [
  "draft",
  "submitted",
  "reviewed",
  "approved",
  "certified",
];

const STATUS_LABELS: Record<ReportStatus, string> = {
  draft: "Draft",
  submitted: "Dikirim",
  reviewed: "Direview",
  approved: "Disetujui",
  certified: "Sertifikat Terbit",
};

export default function ReportPage() {
  const { role } = useRole();
  const [status, setStatus] = useState<ReportStatus>(MOCK_PROJECT.reportStatus);
  const [checklistItems, setChecklistItems] = useState([
    { id: 1, label: "Laporan survey hull", checked: true },
    { id: 2, label: "Laporan survey deck", checked: true },
    { id: 3, label: "Laporan survey machinery", checked: false },
    { id: 4, label: "Foto dokumentasi", checked: true },
    { id: 5, label: "Hasil pengukuran", checked: false },
    { id: 6, label: "Rekomendasi perbaikan", checked: false },
  ]);

  const canEdit = role === "pm" || role === "supervisor";
  const canReview = role === "kacab";
  const currentStep = STATUS_FLOW.indexOf(status);

  const toggleChecklist = (id: number) => {
    if (!canEdit) return;
    setChecklistItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const advanceStatus = () => {
    const nextIndex = currentStep + 1;
    if (nextIndex < STATUS_FLOW.length) {
      setStatus(STATUS_FLOW[nextIndex]);
    }
  };

  const allChecked = checklistItems.every((item) => item.checked);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold mb-2">Laporan & Sertifikasi</h1>
      <p className="text-muted-foreground mb-6">{MOCK_PROJECT.name}</p>

      {/* Status Flow */}
      <section className="mb-8">
        <div className="flex items-center justify-between">
          {STATUS_FLOW.map((s, i) => (
            <div key={s} className="flex items-center">
              <div
                className={`flex flex-col items-center ${
                  i <= currentStep ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    i < currentStep
                      ? "bg-primary text-primary-foreground"
                      : i === currentStep
                        ? "bg-primary/20 border-2 border-primary"
                        : "bg-muted"
                  }`}
                >
                  {i < currentStep ? (
                    <Check className="w-5 h-5" />
                  ) : s === "certified" ? (
                    <Award className="w-5 h-5" />
                  ) : (
                    <span>{i + 1}</span>
                  )}
                </div>
                <span className="text-xs mt-1">{STATUS_LABELS[s]}</span>
              </div>
              {i < STATUS_FLOW.length - 1 && (
                <div
                  className={`w-16 h-0.5 mx-2 ${
                    i < currentStep ? "bg-primary" : "bg-muted"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Checklist */}
      <section className="mb-8">
        <h2 className="font-medium mb-4">Checklist Kelengkapan Laporan</h2>
        <div className="space-y-2">
          {checklistItems.map((item) => (
            <label
              key={item.id}
              className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                item.checked
                  ? "bg-green-50 border-green-200"
                  : "hover:bg-muted"
              } ${!canEdit ? "cursor-not-allowed" : ""}`}
            >
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => toggleChecklist(item.id)}
                disabled={!canEdit}
                className="sr-only"
              />
              <div
                className={`w-5 h-5 rounded border flex items-center justify-center ${
                  item.checked
                    ? "bg-green-500 border-green-500 text-white"
                    : "border-input"
                }`}
              >
                {item.checked && <Check className="w-3 h-3" />}
              </div>
              <span
                className={
                  item.checked ? "line-through text-muted-foreground" : ""
                }
              >
                {item.label}
              </span>
            </label>
          ))}
        </div>
        <p className="text-sm text-muted-foreground mt-2">
          {checklistItems.filter((i) => i.checked).length} dari{" "}
          {checklistItems.length} item selesai
        </p>
      </section>

      {/* Upload Area */}
      {canEdit && status === "draft" && (
        <section className="mb-8">
          <h2 className="font-medium mb-4">Upload Dokumen</h2>
          <div className="border-2 border-dashed rounded-lg p-8 text-center">
            <Upload className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground">
              Drag & drop file atau klik untuk upload
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              PDF, DOC, XLS, JPG, PNG (max 10MB)
            </p>
            <Button variant="outline" className="mt-4">
              <Upload className="w-4 h-4 mr-2" />
              Pilih File
            </Button>
          </div>
        </section>
      )}

      {/* Actions */}
      <section className="mb-8">
        <div className="flex gap-3 justify-end">
          {status === "draft" && canEdit && (
            <Button onClick={advanceStatus} disabled={!allChecked}>
              <Send className="w-4 h-4 mr-2" />
              Kirim untuk Review
            </Button>
          )}
          {status === "submitted" && canReview && (
            <Button onClick={advanceStatus}>
              <Eye className="w-4 h-4 mr-2" />
              Tandai Sudah Direview
            </Button>
          )}
          {status === "reviewed" && canReview && (
            <Button onClick={advanceStatus}>
              <Check className="w-4 h-4 mr-2" />
              Approve Laporan
            </Button>
          )}
          {status === "approved" && canReview && (
            <Button onClick={advanceStatus}>
              <Award className="w-4 h-4 mr-2" />
              Terbitkan Sertifikat
            </Button>
          )}
        </div>
      </section>

      {/* Certificate */}
      {status === "certified" && (
        <section className="p-6 border rounded-lg bg-green-50 border-green-200">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
              <Award className="w-8 h-8 text-green-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-green-800">
                Sertifikat Digital Terbit
              </h3>
              <p className="text-sm text-green-700">
                No. Sertifikat: CERT/2026/12/001
              </p>
              <p className="text-sm text-green-700">
                Tanggal: {new Date().toLocaleDateString("id-ID")}
              </p>
            </div>
            <Button>
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </div>
        </section>
      )}

      {/* Flow Info */}
      <section className="mt-8 text-sm text-muted-foreground border-t pt-4">
        <p>
          <strong>Alur Laporan:</strong>
        </p>
        <ol className="list-decimal ml-6 mt-2">
          <li>PM/Supervisor melengkapi checklist dan upload dokumen</li>
          <li>Kirim untuk review ke Kepala Cabang</li>
          <li>Kepala Cabang me-review kelengkapan</li>
          <li>Kepala Cabang meng-approve laporan</li>
          <li>Sertifikat digital diterbitkan</li>
        </ol>
      </section>
    </div>
  );
}
