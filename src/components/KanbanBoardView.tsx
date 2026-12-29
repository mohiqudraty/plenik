"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import {
  getMember,
  TEAM_MEMBERS,
  TaskPriority,
  TaskStatus,
} from "@/data/workspace";
import { useWorkspace } from "@/context/WorkspaceContext";

const COLUMNS: TaskStatus[] = ["Backlog", "In Progress", "Review", "Done"];

const PRIORITY_STYLES: Record<TaskPriority, string> = {
  High: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  Medium: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  Low: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
};

export default function KanbanBoardView() {
  const { tasks, projects, addTask, moveTask, deleteTask, globalSearch } =
    useWorkspace();

  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | "All">(
    "All"
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    project: projects[0]?.name || "Core Billing v2",
    priority: "Medium" as TaskPriority,
    status: "Backlog" as TaskStatus,
    assigneeId: TEAM_MEMBERS[0].id,
    tag: "Feature",
  });

  const filteredTasks = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return tasks.filter((t) => {
      const pOk = priorityFilter === "All" || t.priority === priorityFilter;
      const qOk =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.code.toLowerCase().includes(q) ||
        t.project.toLowerCase().includes(q) ||
        t.tag.toLowerCase().includes(q);
      return pOk && qOk;
    });
  }, [tasks, priorityFilter, globalSearch]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    addTask(form);
    setForm({ ...form, title: "" });
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          {(["All", "High", "Medium", "Low"] as const).map((level) => {
            const active = priorityFilter === level;
            return (
              <button
                key={level}
                type="button"
                onClick={() => setPriorityFilter(level)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-accent text-white"
                    : "border border-border bg-surface text-muted hover:text-fg"
                }`}
              >
                {level === "All" ? "All Priorities" : `${level} Priority`}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          New Task
        </button>
      </div>

      {/* Columns */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {COLUMNS.map((col, colIdx) => {
          const colTasks = filteredTasks.filter((t) => t.status === col);
          return (
            <div
              key={col}
              className="flex flex-col rounded-2xl border border-border bg-surface-muted/60 p-3.5"
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-fg">
                  {col}
                </h2>
                <span className="rounded-full bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-muted border border-border">
                  {colTasks.length}
                </span>
              </div>

              <div className="space-y-3">
                {colTasks.map((task) => {
                  const member = getMember(task.assigneeId);
                  return (
                    <div
                      key={task.id}
                      className="rounded-xl border border-border bg-surface p-4 shadow-2xs transition-colors hover:border-accent/40"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-muted">
                          {task.code}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${PRIORITY_STYLES[task.priority]}`}
                          >
                            {task.priority}
                          </span>
                          <button
                            type="button"
                            onClick={() => deleteTask(task.id)}
                            aria-label={`Delete ${task.code}`}
                            className="rounded p-1 text-muted hover:bg-surface-muted hover:text-rose-500"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>

                      <p className="mt-2 text-sm font-medium leading-snug text-fg">
                        {task.title}
                      </p>

                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px] text-muted">
                        <span className="rounded-md border border-border bg-bg px-2 py-0.5">
                          {task.project}
                        </span>
                        <span className="rounded-md bg-accent-soft px-2 py-0.5 text-accent">
                          {task.tag}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                        <div className="flex items-center gap-2">
                          <div className="relative h-6 w-6 overflow-hidden rounded-full">
                            <Image
                              src={member.avatar}
                              alt={member.name}
                              fill
                              sizes="24px"
                              className="object-cover"
                            />
                          </div>
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted">
                            <Calendar className="h-3 w-3" />
                            {task.dueDate}
                          </span>
                        </div>

                        <div className="flex items-center gap-1">
                          {colIdx > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                moveTask(task.id, COLUMNS[colIdx - 1])
                              }
                              aria-label={`Move ${task.code} left`}
                              title={`Move to ${COLUMNS[colIdx - 1]}`}
                              className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-border bg-bg text-muted hover:border-accent hover:text-fg"
                            >
                              <ArrowLeft className="h-3 w-3" />
                            </button>
                          )}
                          {colIdx < COLUMNS.length - 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                moveTask(task.id, COLUMNS[colIdx + 1])
                              }
                              aria-label={`Move ${task.code} right`}
                              title={`Move to ${COLUMNS[colIdx + 1]}`}
                              className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-border bg-bg text-muted hover:border-accent hover:text-fg"
                            >
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {colTasks.length === 0 && (
                  <div className="rounded-xl border border-dashed border-border py-8 text-center text-xs text-muted">
                    No tasks here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Task Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />
          <form
            onSubmit={handleCreate}
            className="relative z-10 w-full max-w-md space-y-4 rounded-2xl border border-border bg-surface p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-fg">
                Create Sprint Task
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="rounded-lg p-1 text-muted hover:bg-surface-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-fg">
                Task Title
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Add Stripe webhook signature check"
                className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-fg focus:border-accent focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-fg">
                  Project
                </label>
                <select
                  value={form.project}
                  onChange={(e) =>
                    setForm({ ...form, project: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-bg px-3 py-2 text-xs text-fg focus:border-accent focus:outline-none"
                >
                  {projects.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-fg">
                  Priority
                </label>
                <select
                  value={form.priority}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      priority: e.target.value as TaskPriority,
                    })
                  }
                  className="w-full rounded-xl border border-border bg-bg px-3 py-2 text-xs text-fg focus:border-accent focus:outline-none"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-fg">
                  Column
                </label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value as TaskStatus })
                  }
                  className="w-full rounded-xl border border-border bg-bg px-3 py-2 text-xs text-fg focus:border-accent focus:outline-none"
                >
                  {COLUMNS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-fg">
                  Assignee
                </label>
                <select
                  value={form.assigneeId}
                  onChange={(e) =>
                    setForm({ ...form, assigneeId: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-bg px-3 py-2 text-xs text-fg focus:border-accent focus:outline-none"
                >
                  {TEAM_MEMBERS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-border px-4 py-2 text-xs font-medium text-fg hover:bg-surface-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-accent px-5 py-2 text-xs font-semibold text-white hover:opacity-90"
              >
                Add Task
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
