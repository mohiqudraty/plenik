"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Calendar, DollarSign, ExternalLink, X } from "lucide-react";
import { getMember, ProjectRecord } from "@/data/workspace";
import { useWorkspace } from "@/context/WorkspaceContext";

const STATUS_BADGE: Record<ProjectRecord["status"], string> = {
  "On Track": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  "At Risk": "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  Completed: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  Planning: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
};

export default function ProjectsView() {
  const { projects, tasks, globalSearch, setActiveTab } = useWorkspace();
  const [statusFilter, setStatusFilter] = useState<
    ProjectRecord["status"] | "All"
  >("All");
  const [selected, setSelected] = useState<ProjectRecord | null>(null);

  const filtered = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return projects.filter((p) => {
      const sOk = statusFilter === "All" || p.status === statusFilter;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q);
      return sOk && qOk;
    });
  }, [projects, statusFilter, globalSearch]);

  return (
    <div className="space-y-6">
      {/* Status Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {(["All", "On Track", "At Risk", "Completed", "Planning"] as const).map(
            (st) => {
              const active = statusFilter === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-accent text-white"
                      : "border border-border bg-surface text-muted hover:text-fg"
                  }`}
                >
                  {st}
                </button>
              );
            }
          )}
        </div>
        <span className="font-mono text-xs text-muted">
          {filtered.length} of {projects.length} initiatives
        </span>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-muted/60 font-mono text-[11px] uppercase tracking-wider text-muted">
                <th className="px-5 py-3.5 font-medium">Project</th>
                <th className="px-5 py-3.5 font-medium">Lead</th>
                <th className="px-5 py-3.5 font-medium">Status</th>
                <th className="px-5 py-3.5 font-medium">Progress</th>
                <th className="px-5 py-3.5 font-medium">Budget</th>
                <th className="px-5 py-3.5 font-medium text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((project) => {
                const lead = getMember(project.leadId);
                return (
                  <tr
                    key={project.id}
                    onClick={() => setSelected(project)}
                    className="cursor-pointer transition-colors hover:bg-surface-muted/50"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-fg">{project.name}</p>
                      <p className="text-xs text-muted">{project.client}</p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2.5">
                        <div className="relative h-7 w-7 overflow-hidden rounded-full">
                          <Image
                            src={lead.avatar}
                            alt={lead.name}
                            fill
                            sizes="28px"
                            className="object-cover"
                          />
                        </div>
                        <span className="text-xs font-medium text-fg">
                          {lead.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_BADGE[project.status]}`}
                      >
                        {project.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2.5">
                        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-surface-muted">
                          <div
                            className="h-full rounded-full bg-accent"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs text-muted">
                          {project.progress}%
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 font-mono text-xs font-medium text-fg">
                      ${project.budget.toLocaleString()}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelected(project);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-border bg-bg px-2.5 py-1.5 text-xs font-medium text-fg hover:border-accent"
                      >
                        Inspect
                        <ExternalLink className="h-3 w-3" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="py-14 text-center text-xs text-muted">
            No projects match your current filter.
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setSelected(null)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />
          <div className="relative z-10 w-full max-w-lg rounded-2xl border border-border bg-surface p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_BADGE[selected.status]}`}
                >
                  {selected.status}
                </span>
                <h2 className="mt-2 text-xl font-bold text-fg">
                  {selected.name}
                </h2>
                <p className="text-xs text-muted">{selected.client}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project detail"
                className="rounded-lg p-1.5 text-muted hover:bg-surface-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              {selected.summary}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-border bg-bg p-4 text-xs">
              <div className="flex items-center gap-2 text-fg">
                <DollarSign className="h-4 w-4 text-accent" />
                <div>
                  <p className="text-[11px] text-muted">Allocated Budget</p>
                  <p className="font-mono font-semibold">
                    ${selected.budget.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-fg">
                <Calendar className="h-4 w-4 text-accent" />
                <div>
                  <p className="text-[11px] text-muted">Target Delivery</p>
                  <p className="font-mono font-semibold">{selected.deadline}</p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
              <span className="font-mono text-xs text-muted">
                {tasks.filter((t) => t.project === selected.name).length} linked
                tasks in board
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelected(null);
                  setActiveTab("board");
                }}
                className="rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
              >
                Open Task Board
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
