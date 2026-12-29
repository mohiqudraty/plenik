"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  INITIAL_PROJECTS,
  INITIAL_TASKS,
  ProjectRecord,
  TaskItem,
  TaskPriority,
  TaskStatus,
} from "@/data/workspace";

export type NavTab = "overview" | "board" | "projects" | "settings";

interface WorkspaceContextValue {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
  tasks: TaskItem[];
  addTask: (input: {
    title: string;
    project: string;
    priority: TaskPriority;
    status: TaskStatus;
    assigneeId: string;
    tag: string;
  }) => void;
  moveTask: (id: string, status: TaskStatus) => void;
  deleteTask: (id: string) => void;
  projects: ProjectRecord[];
  workspaceName: string;
  setWorkspaceName: (name: string) => void;
  ownerName: string;
  setOwnerName: (name: string) => void;
  globalSearch: string;
  setGlobalSearch: (q: string) => void;
  mobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

const TASKS_KEY = "plenik_tasks_v1";
const THEME_KEY = "plenik_theme_v1";
const META_KEY = "plenik_meta_v1";

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState<NavTab>("overview");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  const [projects] = useState<ProjectRecord[]>(INITIAL_PROJECTS);
  const [workspaceName, setWorkspaceName] = useState("Plenik Studio");
  const [ownerName, setOwnerName] = useState("Arif Chowdhury");
  const [globalSearch, setGlobalSearch] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem(TASKS_KEY);
      const savedTheme = localStorage.getItem(THEME_KEY);
      const savedMeta = localStorage.getItem(META_KEY);

      if (savedTasks) setTasks(JSON.parse(savedTasks));
      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
        document.documentElement.classList.toggle("dark", savedTheme === "dark");
      }
      if (savedMeta) {
        const parsed = JSON.parse(savedMeta);
        if (parsed.workspaceName) setWorkspaceName(parsed.workspaceName);
        if (parsed.ownerName) setOwnerName(parsed.ownerName);
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    } catch {
      // ignore
    }
  }, [tasks, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        META_KEY,
        JSON.stringify({ workspaceName, ownerName })
      );
    } catch {
      // ignore
    }
  }, [workspaceName, ownerName, hydrated]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      document.documentElement.classList.toggle("dark", next === "dark");
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        // ignore
      }
      return next;
    });
  };

  const addTask: WorkspaceContextValue["addTask"] = (input) => {
    const nextNum = 130 + tasks.length;
    const newTask: TaskItem = {
      id: `t-${Date.now()}`,
      code: `PLK-${nextNum}`,
      title: input.title,
      project: input.project,
      status: input.status,
      priority: input.priority,
      assigneeId: input.assigneeId,
      dueDate: "Jan 14",
      tag: input.tag || "Feature",
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const moveTask = (id: string, status: TaskStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <WorkspaceContext.Provider
      value={{
        activeTab,
        setActiveTab,
        theme,
        toggleTheme,
        tasks,
        addTask,
        moveTask,
        deleteTask,
        projects,
        workspaceName,
        setWorkspaceName,
        ownerName,
        setOwnerName,
        globalSearch,
        setGlobalSearch,
        mobileNavOpen,
        setMobileNavOpen,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error("useWorkspace must be used inside WorkspaceProvider");
  return ctx;
}
