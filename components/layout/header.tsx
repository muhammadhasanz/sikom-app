"use client";

import Link from "next/link";
import { RoleSwitcher } from "@/components/role-switcher";

const NAV_ITEMS = [
  { href: "/planning", label: "Perencanaan" },
  { href: "/approval", label: "Approval" },
  { href: "/tasks", label: "Task" },
  { href: "/field", label: "Lapangan" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/change-request", label: "Change Request" },
  { href: "/report", label: "Laporan" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center px-4 gap-4">
        <Link href="/" className="font-semibold text-lg">
          New SIKOM
        </Link>

        <nav className="flex items-center gap-1 ml-4">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 text-sm rounded-md hover:bg-muted transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto">
          <RoleSwitcher />
        </div>
      </div>
    </header>
  );
}
