"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRole } from "@/components/role-context";
import { MOCK_PROJECT, TASK_TEMPLATES } from "@/lib/mock";
import type { ProjectTask } from "@/lib/mock";
import { progressPercent } from "@/lib/progress";
import { Plus, Trash2, GripVertical } from "lucide-react";

export default function TasksPage() {
  const { role } = useRole();
  const [tasks, setTasks] = useState<ProjectTask[]>(MOCK_PROJECT.tasks);
  const [showTemplates, setShowTemplates] = useState(false);

  const canEdit = role === "pm";
  const progress = progressPercent(tasks);

  const addTaskFromTemplate = (templateId: string) => {
    const template = TASK_TEMPLATES.find((t) => t.id === templateId);
    if (!template) return;

    const newTask: ProjectTask = {
      id: `task-${Date.now()}`,
      name: template.name,
      weight: template.defaultWeight,
      done: false,
    };
    setTasks((prev) => [...prev, newTask]);
    setShowTemplates(false);
  };

  const updateWeight = (id: string, weight: number) => {
    if (weight < 1 || weight > 10) return;
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, weight } : t))
    );
  };

  const removeTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Template Task Dinamis</h1>
          <p className="text-muted-foreground">
            PM menyusun task dengan bobot progress 1-10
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
      </div>

      {/* Task List */}
      <section className="mb-6">
        <div className="space-y-2">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-center gap-3 p-3 border rounded-lg ${
                task.done ? "bg-green-50 border-green-200" : "bg-card"
              }`}
            >
              {canEdit && (
                <GripVertical className="w-5 h-5 text-muted-foreground cursor-grab" />
              )}

              <div className="flex-1">
                <p className={task.done ? "line-through text-muted-foreground" : ""}>
                  {task.name}
                </p>
                {task.evidence && task.evidence.length > 0 && (
                  <p className="text-xs text-muted-foreground">
                    {task.evidence.length} evidence uploaded
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Bobot:</span>
                {canEdit ? (
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={task.weight}
                    onChange={(e) =>
                      updateWeight(task.id, parseInt(e.target.value) || 1)
                    }
                    className="w-14 h-8 px-2 text-center border rounded-md"
                  />
                ) : (
                  <span className="w-8 text-center font-medium">{task.weight}</span>
                )}
              </div>

              <div
                className={`px-2 py-1 rounded text-xs ${
                  task.done
                    ? "bg-green-100 text-green-700"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {task.done ? "Selesai" : "Pending"}
              </div>

              {canEdit && (
                <Button
                  size="icon-sm"
                  variant="ghost"
                  onClick={() => removeTask(task.id)}
                >
                  <Trash2 className="w-4 h-4 text-destructive" />
                </Button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Add from Template */}
      {canEdit && (
        <section>
          {showTemplates ? (
            <div className="border rounded-lg p-4">
              <h3 className="font-medium mb-3">Pilih Template Task</h3>
              <div className="grid gap-2">
                {TASK_TEMPLATES.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => addTaskFromTemplate(template.id)}
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted transition-colors text-left"
                  >
                    <div>
                      <p className="font-medium">{template.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {template.category}
                      </p>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      Bobot: {template.defaultWeight}
                    </span>
                  </button>
                ))}
              </div>
              <Button
                variant="outline"
                className="mt-3"
                onClick={() => setShowTemplates(false)}
              >
                Batal
              </Button>
            </div>
          ) : (
            <Button variant="outline" onClick={() => setShowTemplates(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Tambah Task dari Template
            </Button>
          )}
        </section>
      )}

      {/* Info */}
      <section className="mt-8 text-sm text-muted-foreground border-t pt-4">
        <p>
          <strong>Catatan:</strong>
        </p>
        <ul className="list-disc ml-6 mt-2">
          <li>Bobot task menentukan kontribusi terhadap progress keseluruhan</li>
          <li>Skala bobot: 1 (ringan) sampai 10 (berat)</li>
          <li>Admin dapat menambah template task baru (fitur belum ada)</li>
          <li>Template task dari BKI belum tersedia</li>
        </ul>
      </section>
    </div>
  );
}
