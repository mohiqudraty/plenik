"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, Moon, Sun } from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { TEAM_MEMBERS } from "@/data/workspace";

export default function SettingsView() {
  const {
    workspaceName,
    setWorkspaceName,
    ownerName,
    setOwnerName,
    theme,
    toggleTheme,
  } = useWorkspace();

  const [wsInput, setWsInput] = useState(workspaceName);
  const [ownerInput, setOwnerInput] = useState(ownerName);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setWorkspaceName(wsInput.trim() || "Plenik Studio");
    setOwnerName(ownerInput.trim() || "Arif Chowdhury");
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl space-y-6">
      {/* General Settings */}
      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-border bg-surface p-6 space-y-5"
      >
        <div>
          <h2 className="text-base font-semibold text-fg">
            Workspace Profile
          </h2>
          <p className="text-xs text-muted">
            Changes persist locally in your browser.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-fg">
              Workspace Name
            </label>
            <input
              type="text"
              value={wsInput}
              onChange={(e) => setWsInput(e.target.value)}
              className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-fg focus:border-accent focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-fg">
              Display Name
            </label>
            <input
              type="text"
              value={ownerInput}
              onChange={(e) => setOwnerInput(e.target.value)}
              className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-fg focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90"
          >
            Save Changes
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <Check className="h-3.5 w-3.5" />
              Saved to workspace
            </span>
          )}
        </div>
      </form>

      {/* Appearance */}
      <div className="rounded-2xl border border-border bg-surface p-6 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-fg">Appearance</h2>
          <p className="text-xs text-muted">
            Switch between light and dark dashboard surfaces.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 max-w-sm">
          <button
            type="button"
            onClick={() => theme === "dark" && toggleTheme()}
            className={`flex items-center gap-2.5 rounded-xl border p-3.5 text-xs font-medium transition-colors ${
              theme === "light"
                ? "border-accent bg-accent-soft text-accent"
                : "border-border bg-bg text-fg hover:border-accent/50"
            }`}
          >
            <Sun className="h-4 w-4" />
            Light Mode
          </button>
          <button
            type="button"
            onClick={() => theme === "light" && toggleTheme()}
            className={`flex items-center gap-2.5 rounded-xl border p-3.5 text-xs font-medium transition-colors ${
              theme === "dark"
                ? "border-accent bg-accent-soft text-accent"
                : "border-border bg-bg text-fg hover:border-accent/50"
            }`}
          >
            <Moon className="h-4 w-4" />
            Dark Mode
          </button>
        </div>
      </div>

      {/* Team Directory */}
      <div className="rounded-2xl border border-border bg-surface p-6 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-fg">Team Members</h2>
          <p className="text-xs text-muted">
            Core contributors assigned across sprints.
          </p>
        </div>
        <ul className="divide-y divide-border">
          {TEAM_MEMBERS.map((member) => (
            <li
              key={member.id}
              className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
            >
              <div className="flex items-center gap-3">
                <div className="relative h-9 w-9 overflow-hidden rounded-full">
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-fg">{member.name}</p>
                  <p className="text-xs text-muted">{member.role}</p>
                </div>
              </div>
              <span className="rounded-full bg-surface-muted px-2.5 py-1 font-mono text-[11px] text-muted">
                Active
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
