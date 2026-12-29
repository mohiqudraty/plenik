"use client";

import {
  FolderKanban,
  LayoutDashboard,
  Layers,
  Settings,
  X,
} from "lucide-react";
import { NavTab, useWorkspace } from "@/context/WorkspaceContext";

const ITEMS: { id: NavTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "board", label: "Task Board", icon: FolderKanban },
  { id: "projects", label: "Projects", icon: Layers },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const {
    activeTab,
    setActiveTab,
    tasks,
    workspaceName,
    mobileNavOpen,
    setMobileNavOpen,
  } = useWorkspace();

  const openTasksCount = tasks.filter((t) => t.status !== "Done").length;

  const handleSelect = (tab: NavTab) => {
    setActiveTab(tab);
    setMobileNavOpen(false);
  };

  const navContent = (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex h-16 items-center justify-between border-b border-border px-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-white font-mono text-xs font-bold">
            P
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold tracking-tight text-fg">
              Plenik
            </p>
            <p className="truncate font-mono text-[10px] text-muted">
              {workspaceName}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          aria-label="Close navigation"
          className="rounded-lg p-1.5 text-muted hover:bg-surface-muted lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        <p className="px-3 pb-2 font-mono text-[10px] uppercase tracking-wider text-muted">
          Workspace
        </p>
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-accent-soft text-accent"
                  : "text-muted hover:bg-surface-muted hover:text-fg"
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="h-4 w-4" />
                {item.label}
              </span>
              {item.id === "board" && (
                <span className="rounded-full bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-fg">
                  {openTasksCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Sprint Footer Card */}
      <div className="border-t border-border p-4">
        <div className="rounded-xl border border-border bg-bg p-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-fg">Sprint 23</span>
            <span className="font-mono text-[11px] text-accent">92%</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
            <div className="h-full w-[92%] rounded-full bg-accent" />
          </div>
          <p className="mt-2 text-[11px] text-muted">
            46 of 48 story points shipped
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-border bg-surface lg:block">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={() => setMobileNavOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />
          <aside className="relative z-10 w-64 max-w-[80vw] border-r border-border bg-surface shadow-xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
