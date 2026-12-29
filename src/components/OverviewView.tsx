"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowUpRight,
  CheckCircle2,
  DollarSign,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  RECENT_ACTIVITY,
  REVENUE_DATA,
  SPRINT_VELOCITY,
} from "@/data/workspace";
import { useWorkspace } from "@/context/WorkspaceContext";

export default function OverviewView() {
  const { tasks, projects, theme, setActiveTab } = useWorkspace();

  const completedTasks = tasks.filter((t) => t.status === "Done").length;
  const openTasks = tasks.length - completedTasks;

  const gridStroke = theme === "dark" ? "#1e293b" : "#e2e8f0";
  const axisColor = theme === "dark" ? "#94a3b8" : "#64748b";
  const tooltipBg = theme === "dark" ? "#121721" : "#ffffff";

  const kpis = [
    {
      label: "Monthly Recurring Revenue",
      value: "$64,250",
      delta: "+10.0%",
      sub: "vs. $58,400 last month",
      icon: DollarSign,
    },
    {
      label: "Active Workspaces",
      value: "1,284",
      delta: "+8.4%",
      sub: "94.2% 30-day retention",
      icon: Users,
    },
    {
      label: "Open Sprint Tasks",
      value: `${openTasks}`,
      delta: `${completedTasks} done`,
      sub: `${tasks.length} tracked in board`,
      icon: CheckCircle2,
    },
    {
      label: "Sprint Delivery Rate",
      value: "95.8%",
      delta: "+4.2%",
      sub: "46 / 48 points in S-23",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/40"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted">
                  {kpi.label}
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div className="mt-3 flex items-baseline gap-2.5">
                <span className="font-mono text-2xl font-bold tracking-tight text-fg">
                  {kpi.value}
                </span>
                <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  {kpi.delta}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-muted">{kpi.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Revenue Area Chart */}
        <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-fg">
                MRR vs Operating Cost
              </h2>
              <p className="text-xs text-muted">
                6-month net recurring trajectory (USD)
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-accent" />
                MRR
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-slate-400" />
                Expenses
              </span>
            </div>
          </div>

          <div className="mt-6 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={REVENUE_DATA}
                margin={{ top: 6, right: 8, left: -12, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke={gridStroke}
                />
                <XAxis
                  dataKey="month"
                  tick={{ fill: axisColor, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tickFormatter={(v) => `$${v / 1000}k`}
                  tick={{ fill: axisColor, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    borderColor: gridStroke,
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                  formatter={(value) => [
                    `$${Number(value).toLocaleString()}`,
                    undefined,
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="mrr"
                  name="MRR"
                  stroke="#2563eb"
                  strokeWidth={2}
                  fill="url(#mrrGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="expenses"
                  name="Expenses"
                  stroke="#94a3b8"
                  strokeWidth={1.75}
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sprint Velocity Bar Chart */}
        <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 lg:col-span-5">
          <div>
            <h2 className="text-sm font-semibold text-fg">Sprint Velocity</h2>
            <p className="text-xs text-muted">
              Planned vs completed story points
            </p>
          </div>

          <div className="mt-6 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={SPRINT_VELOCITY}
                margin={{ top: 6, right: 8, left: -18, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke={gridStroke}
                />
                <XAxis
                  dataKey="sprint"
                  tick={{ fill: axisColor, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: axisColor, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    borderColor: gridStroke,
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                />
                <Bar
                  dataKey="planned"
                  name="Planned"
                  fill={theme === "dark" ? "#334155" : "#cbd5e1"}
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="completed"
                  name="Completed"
                  fill="#2563eb"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row: Projects Snapshot & Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-fg">
                Delivery Progress
              </h2>
              <p className="text-xs text-muted">
                Active initiatives across engineering and design
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab("projects")}
              className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
            >
              View all
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-5 space-y-4">
            {projects.slice(0, 4).map((project) => (
              <div key={project.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-fg">{project.name}</span>
                  <span className="font-mono text-muted">
                    {project.progress}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                  <div
                    className={`h-full rounded-full ${
                      project.status === "At Risk"
                        ? "bg-amber-500"
                        : project.status === "Completed"
                        ? "bg-emerald-500"
                        : "bg-accent"
                    }`}
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-fg">Recent Activity</h2>
            <button
              type="button"
              onClick={() => setActiveTab("board")}
              className="text-xs font-medium text-accent hover:underline"
            >
              Open board
            </button>
          </div>
          <ul className="mt-5 space-y-4">
            {RECENT_ACTIVITY.map((entry) => (
              <li
                key={entry.id}
                className="flex items-start justify-between gap-3 border-b border-border pb-3.5 last:border-b-0 last:pb-0"
              >
                <div className="text-xs leading-relaxed">
                  <span className="font-semibold text-fg">{entry.actor}</span>{" "}
                  <span className="text-muted">{entry.action}</span>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-muted">
                  {entry.time}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
