"use client";

import Image from "next/image";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { TEAM_MEMBERS } from "@/data/workspace";

const TAB_TITLES = {
  overview: "Analytics Overview",
  board: "Kanban Task Board",
  projects: "Active Projects",
  settings: "Workspace Settings",
};

export default function TopBar() {
  const {
    activeTab,
    theme,
    toggleTheme,
    globalSearch,
    setGlobalSearch,
    setMobileNavOpen,
    ownerName,
  } = useWorkspace();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-surface/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={() => setMobileNavOpen(true)}
          aria-label="Open menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-fg lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>
        <h1 className="truncate text-base font-semibold tracking-tight text-fg sm:text-lg">
          {TAB_TITLES[activeTab]}
        </h1>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Global Search */}
        <div className="relative hidden sm:block sm:w-60 md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Search tasks or projects..."
            className="w-full rounded-xl border border-border bg-bg py-2 pl-9 pr-8 text-xs text-fg placeholder:text-muted focus:border-accent focus:outline-none"
          />
          {globalSearch && (
            <button
              type="button"
              onClick={() => setGlobalSearch("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-fg"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Theme toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-bg text-fg transition-colors hover:border-accent"
        >
          {theme === "light" ? (
            <Moon className="h-4 w-4" />
          ) : (
            <Sun className="h-4 w-4" />
          )}
        </button>

        {/* Profile chip */}
        <div className="flex items-center gap-2.5 rounded-xl border border-border bg-bg p-1 md:py-1 md:pl-1.5 md:pr-3">
          <div className="relative h-7 w-7 overflow-hidden rounded-lg">
            <Image
              src={TEAM_MEMBERS[0].avatar}
              alt={ownerName}
              fill
              sizes="28px"
              className="object-cover"
            />
          </div>
          <span className="hidden text-xs font-medium text-fg md:inline">
            {ownerName}
          </span>
        </div>
      </div>
    </header>
  );
}
