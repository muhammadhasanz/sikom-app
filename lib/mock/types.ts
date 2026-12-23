// Tipe data untuk mock demo

export type Role = "pm" | "hse" | "supervisor" | "kacab" | "keuangan";

export const ROLE_LABELS: Record<Role, string> = {
  pm: "Project Manager",
  hse: "HSE",
  supervisor: "Supervisor",
  kacab: "Kepala Cabang",
  keuangan: "Keuangan",
};

export type ApprovalStatus = "pending" | "approved" | "rejected";

export interface Resource {
  id: string;
  name: string;
  type: "sdm" | "alat";
  quantity: number;
  unit: string;
  locked: boolean;
  projectId?: string;
}

export interface ProjectTask {
  id: string;
  name: string;
  weight: number; // 1-10
  done: boolean;
  evidence?: string[];
}

export interface ApprovalStep {
  tier: "kacab" | "madya" | "pratama" | "utama";
  status: ApprovalStatus;
  approvedBy?: string;
  approvedAt?: string;
  note?: string;
}

export interface Project {
  id: string;
  name: string;
  spkNumber: string;
  value: number; // nilai proyek
  status: "planning" | "pending_approval" | "approved" | "in_progress" | "completed";

  // Perencanaan
  sdm: Resource[];
  alat: Resource[];
  documents: { name: string; uploaded: boolean }[];
  riskHse: string;
  praRab: number;

  // Approval
  approvalChain: ApprovalStep[];

  // Task & Progress
  tasks: ProjectTask[];

  // Dashboard
  rabFinal: number;
  dropping: number;
  realisasi: number;

  // Change requests
  changeRequests: ChangeRequest[];

  // Report
  reportStatus: "draft" | "submitted" | "reviewed" | "approved" | "certified";
  certificate?: string;
}

export interface ChangeRequest {
  id: string;
  type: "sdm" | "alat";
  resource: Resource;
  reason: string;
  status: ApprovalStatus;
  requestedBy: string;
  requestedAt: string;
}
