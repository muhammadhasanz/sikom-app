"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRole } from "@/components/role-context";
import { MOCK_PROJECT } from "@/lib/mock";
import type { ProjectTask } from "@/lib/mock";
import { progressPercent } from "@/lib/progress";
import { Check, Upload, Camera, FileText } from "lucide-react";

export default function FieldPage() {
  const { role } = useRole();
  const [tasks, setTasks] = useState<ProjectTask[]>(MOCK_PROJECT.tasks);

  const canEdit = role === "pm" || role === "supervisor";
  const progress = progressPercent(tasks);

  const toggleTask = (id: string) => {
    if (!canEdit) return;
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const addEvidence = (id: string) => {
    // Simulasi upload
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, evidence: [...(t.evidence || []), `evidence-${Date.now()}.jpg`] }
          : t
      )
    );
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Checklist Lapangan</h1>
          <p className="text-muted-foreground">
            Centang task dan upload evidence
          </p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold">{progress}%</p>
          <p className="text-sm text-muted-foreground">Progress</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="h-3 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-sm text-muted-foreground">
          <span>
            {tasks.filter((t) => t.done).length} dari {tasks.length} task selesai
          </span>
          <span>
            {tasks.reduce((s, t) => s + (t.done ? t.weight : 0), 0)} /{" "}
            {tasks.reduce((s, t) => s + t.weight, 0)} bobot
          </span>
        </div>
      </div>

      {/* Checklist */}
      <section className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`border rounded-lg overflow-hidden ${
              task.done ? "bg-green-50 border-green-200" : "bg-card"
            }`}
          >
            <div className="flex items-center gap-3 p-4">
              {/* Checkbox */}
              <button
                onClick={() => toggleTask(task.id)}
                disabled={!canEdit}
                className={`w-6 h-6 rounded border flex items-center justify-center shrink-0 transition-colors ${
                  task.done
                    ? "bg-green-500 border-green-500 text-white"
                    : "border-input hover:border-primary"
                } ${!canEdit ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
              >
                {task.done && <Check className="w-4 h-4" />}
              </button>

              {/* Task Info */}
              <div className="flex-1">
                <p
                  className={`font-medium ${
                    task.done ? "line-through text-muted-foreground" : ""
                  }`}
                >
                  {task.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  Bobot: {task.weight}
                </p>
              </div>

              {/* Evidence Count */}
              {task.evidence && task.evidence.length > 0 && (
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <FileText className="w-4 h-4" />
                  <span>{task.evidence.length}</span>
                </div>
              )}

              {/* Upload Button */}
              {canEdit && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => addEvidence(task.id)}
                >
                  <Camera className="w-4 h-4 mr-1" />
                  Evidence
                </Button>
              )}
            </div>

            {/* Evidence List */}
            {task.evidence && task.evidence.length > 0 && (
              <div className="px-4 pb-4 pt-0">
                <div className="flex flex-wrap gap-2">
                  {task.evidence.map((ev, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-md text-sm"
                    >
                      <FileText className="w-4 h-4" />
                      <span>{ev}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </section>

      {/* Info */}
      {!canEdit && (
        <p className="text-sm text-muted-foreground text-center py-8">
          Hanya PM dan Supervisor yang dapat mengedit checklist lapangan
        </p>
      )}
    </div>
  );
}
