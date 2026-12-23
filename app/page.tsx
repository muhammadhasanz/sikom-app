import Link from "next/link";
import { MOCK_PROJECT } from "@/lib/mock";
import {
  ClipboardList,
  CheckCircle,
  ListTodo,
  HardHat,
  BarChart3,
  RefreshCw,
  FileCheck,
} from "lucide-react";

const FLOWS = [
  {
    href: "/planning",
    label: "1. Perencanaan Proyek",
    description: "SDM, alat, dokumen, risk & HSE, Pra-RAB",
    icon: ClipboardList,
  },
  {
    href: "/approval",
    label: "2. Approval Berjenjang",
    description: "Kacab → madya/pratama/utama berdasarkan nilai",
    icon: CheckCircle,
  },
  {
    href: "/tasks",
    label: "3. Template Task Dinamis",
    description: "Susun task dengan bobot progress 1-10",
    icon: ListTodo,
  },
  {
    href: "/field",
    label: "4. Checklist Lapangan",
    description: "Centang task + upload evidence",
    icon: HardHat,
  },
  {
    href: "/dashboard",
    label: "5. Dashboard",
    description: "Progress %, S-curve, biaya, resource lock",
    icon: BarChart3,
  },
  {
    href: "/change-request",
    label: "6. Change Request",
    description: "Tambah SDM/alat → approve Kacab",
    icon: RefreshCw,
  },
  {
    href: "/report",
    label: "7. Laporan & Sertifikat",
    description: "Review → approve → sertifikat digital",
    icon: FileCheck,
  },
];

export default function Home() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">New SIKOM Demo</h1>
        <p className="text-muted-foreground">
          PT Biro Klasifikasi Indonesia
        </p>
      </div>

      {/* Current Project */}
      <section className="mb-8 p-4 border rounded-lg bg-card">
        <h2 className="font-medium mb-2">Proyek Demo</h2>
        <p className="font-semibold">{MOCK_PROJECT.name}</p>
        <p className="text-sm text-muted-foreground">
          SPK: {MOCK_PROJECT.spkNumber} • Nilai: Rp{" "}
          {MOCK_PROJECT.value.toLocaleString("id-ID")}
        </p>
      </section>

      {/* Flow Navigation */}
      <section>
        <h2 className="font-medium mb-4">Alur yang Bisa Diklik</h2>
        <div className="grid gap-3">
          {FLOWS.map((flow) => (
            <Link
              key={flow.href}
              href={flow.href}
              className="flex items-center gap-4 p-4 border rounded-lg hover:bg-muted transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <flow.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">{flow.label}</p>
                <p className="text-sm text-muted-foreground">
                  {flow.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Info */}
      <section className="mt-8 text-sm text-muted-foreground text-center">
        <p>Gunakan role switcher di header untuk melihat tampilan per role</p>
        <p>Role: PM, HSE, Supervisor, Kacab, Keuangan</p>
      </section>
    </div>
  );
}
