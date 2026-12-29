"use client";

import { WorkspaceProvider, useWorkspace } from "@/context/WorkspaceContext";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import OverviewView from "@/components/OverviewView";
import KanbanBoardView from "@/components/KanbanBoardView";
import ProjectsView from "@/components/ProjectsView";
import SettingsView from "@/components/SettingsView";

function WorkspaceShell() {
  const { activeTab } = useWorkspace();

  return (
    <div className="flex min-h-screen bg-bg text-fg">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            {activeTab === "overview" && <OverviewView />}
            {activeTab === "board" && <KanbanBoardView />}
            {activeTab === "projects" && <ProjectsView />}
            {activeTab === "settings" && <SettingsView />}
          </div>
        </main>
      </div>
    </div>
  );
}

export default function DashboardApp() {
  return (
    <WorkspaceProvider>
      <WorkspaceShell />
    </WorkspaceProvider>
  );
}
