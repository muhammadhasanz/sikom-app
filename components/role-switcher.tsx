"use client";

import { useRole } from "./role-context";
import { ROLE_LABELS, type Role } from "@/lib/mock";
import { Button } from "@/components/ui/button";

const ROLES: Role[] = ["pm", "hse", "supervisor", "kacab", "keuangan"];

export function RoleSwitcher() {
  const { role, setRole } = useRole();

  return (
    <div className="flex items-center gap-1">
      <span className="text-sm text-muted-foreground mr-2">Role:</span>
      {ROLES.map((r) => (
        <Button
          key={r}
          variant={role === r ? "default" : "outline"}
          size="sm"
          onClick={() => setRole(r)}
        >
          {ROLE_LABELS[r]}
        </Button>
      ))}
    </div>
  );
}
