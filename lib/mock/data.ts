import type { Project, Resource } from "./types";

// Mock SDM
export const MOCK_SDM: Resource[] = [
  { id: "sdm-1", name: "Surveyor Senior", type: "sdm", quantity: 2, unit: "orang", locked: true, projectId: "proj-1" },
  { id: "sdm-2", name: "Surveyor Junior", type: "sdm", quantity: 3, unit: "orang", locked: true, projectId: "proj-1" },
  { id: "sdm-3", name: "Teknisi Mekanik", type: "sdm", quantity: 1, unit: "orang", locked: false },
  { id: "sdm-4", name: "Teknisi Elektrik", type: "sdm", quantity: 2, unit: "orang", locked: false },
  { id: "sdm-5", name: "Helper", type: "sdm", quantity: 4, unit: "orang", locked: false },
];

// Mock Alat
export const MOCK_ALAT: Resource[] = [
  { id: "alat-1", name: "Ultrasonic Thickness Gauge", type: "alat", quantity: 2, unit: "unit", locked: true, projectId: "proj-1" },
  { id: "alat-2", name: "Coating Gauge", type: "alat", quantity: 1, unit: "unit", locked: true, projectId: "proj-1" },
  { id: "alat-3", name: "Welding Machine", type: "alat", quantity: 3, unit: "unit", locked: false },
  { id: "alat-4", name: "Safety Equipment Set", type: "alat", quantity: 5, unit: "set", locked: false },
];

// Mock Project
export const MOCK_PROJECT: Project = {
  id: "proj-1",
  name: "Survey Berkala Kapal MT. Pertamina Pride",
  spkNumber: "SPK/2026/12/001",
  value: 750_000_000, // 750 juta → Kacab + Madya
  status: "in_progress",

  // Perencanaan
  sdm: MOCK_SDM.filter((s) => s.projectId === "proj-1"),
  alat: MOCK_ALAT.filter((a) => a.projectId === "proj-1"),
  documents: [
    { name: "Proposal Teknis", uploaded: true },
    { name: "Time Schedule", uploaded: true },
    { name: "HSE Plan", uploaded: true },
    { name: "Checklist Survey", uploaded: false },
  ],
  riskHse: "Risiko sedang - bekerja di ketinggian, ruang terbatas. Mitigasi: APD lengkap, izin kerja, buddy system.",
  praRab: 680_000_000,

  // Approval
  approvalChain: [
    { tier: "kacab", status: "approved", approvedBy: "Budi Santoso", approvedAt: "2026-12-20T10:00:00Z" },
    { tier: "madya", status: "approved", approvedBy: "Ahmad Wijaya", approvedAt: "2026-12-21T14:30:00Z" },
  ],

  // Tasks
  tasks: [
    { id: "task-1", name: "Persiapan dokumen", weight: 5, done: true },
    { id: "task-2", name: "Mobilisasi tim", weight: 3, done: true },
    { id: "task-3", name: "Survey hull plating", weight: 10, done: true, evidence: ["hull-1.jpg", "hull-2.jpg"] },
    { id: "task-4", name: "Survey deck structure", weight: 8, done: false },
    { id: "task-5", name: "Survey machinery", weight: 10, done: false },
    { id: "task-6", name: "Survey piping system", weight: 7, done: false },
    { id: "task-7", name: "Pembuatan laporan", weight: 5, done: false },
    { id: "task-8", name: "Review internal", weight: 2, done: false },
  ],

  // Dashboard
  rabFinal: 720_000_000,
  dropping: 500_000_000,
  realisasi: 320_000_000,

  // Change Requests
  changeRequests: [
    {
      id: "cr-1",
      type: "sdm",
      resource: { id: "sdm-new-1", name: "Teknisi NDT", type: "sdm", quantity: 1, unit: "orang", locked: false },
      reason: "Ditemukan area yang perlu pengujian NDT tambahan",
      status: "pending",
      requestedBy: "PM",
      requestedAt: "2026-12-22T09:00:00Z",
    },
  ],

  // Report
  reportStatus: "draft",
};

// Template Task (admin bisa tambah)
export const TASK_TEMPLATES = [
  { id: "tpl-1", name: "Survey Hull", defaultWeight: 10, category: "Survey" },
  { id: "tpl-2", name: "Survey Deck", defaultWeight: 8, category: "Survey" },
  { id: "tpl-3", name: "Survey Machinery", defaultWeight: 10, category: "Survey" },
  { id: "tpl-4", name: "Survey Piping", defaultWeight: 7, category: "Survey" },
  { id: "tpl-5", name: "Persiapan Dokumen", defaultWeight: 5, category: "Administrasi" },
  { id: "tpl-6", name: "Pembuatan Laporan", defaultWeight: 5, category: "Administrasi" },
  { id: "tpl-7", name: "Review Internal", defaultWeight: 2, category: "Administrasi" },
  { id: "tpl-8", name: "Pengujian NDT", defaultWeight: 8, category: "Pengujian" },
];

// S-Curve data (progress per minggu)
export const SCURVE_DATA = [
  { week: 1, planned: 10, actual: 8 },
  { week: 2, planned: 25, actual: 22 },
  { week: 3, planned: 45, actual: 36 },
  { week: 4, planned: 70, actual: 36 }, // current week
  { week: 5, planned: 90, actual: null },
  { week: 6, planned: 100, actual: null },
];
