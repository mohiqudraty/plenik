export type TaskStatus = "Backlog" | "In Progress" | "Review" | "Done";
export type TaskPriority = "High" | "Medium" | "Low";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

export interface TaskItem {
  id: string;
  code: string;
  title: string;
  project: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId: string;
  dueDate: string;
  tag: string;
}

export interface ProjectRecord {
  id: string;
  name: string;
  client: string;
  leadId: string;
  status: "On Track" | "At Risk" | "Completed" | "Planning";
  progress: number;
  budget: number;
  deadline: string;
  summary: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "m1",
    name: "Arif Chowdhury",
    role: "Product Lead",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "m2",
    name: "Meera Sen",
    role: "Staff Frontend",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "m3",
    name: "Nabil Hasan",
    role: "Systems Engineer",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "m4",
    name: "Tasnima Rahman",
    role: "Design Director",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  },
];

export const REVENUE_DATA = [
  { month: "Jul", mrr: 38400, expenses: 21200 },
  { month: "Aug", mrr: 42100, expenses: 22400 },
  { month: "Sep", mrr: 46800, expenses: 23100 },
  { month: "Oct", mrr: 51900, expenses: 24800 },
  { month: "Nov", mrr: 58400, expenses: 26200 },
  { month: "Dec", mrr: 64250, expenses: 27400 },
];

export const SPRINT_VELOCITY = [
  { sprint: "S-18", planned: 34, completed: 31 },
  { sprint: "S-19", planned: 38, completed: 36 },
  { sprint: "S-20", planned: 40, completed: 35 },
  { sprint: "S-21", planned: 42, completed: 41 },
  { sprint: "S-22", planned: 45, completed: 44 },
  { sprint: "S-23", planned: 48, completed: 46 },
];

export const INITIAL_TASKS: TaskItem[] = [
  {
    id: "t1",
    code: "PLK-104",
    title: "Implement role-based API token scopes",
    project: "Core Billing v2",
    status: "In Progress",
    priority: "High",
    assigneeId: "m3",
    dueDate: "Jan 04",
    tag: "Backend",
  },
  {
    id: "t2",
    code: "PLK-108",
    title: "Audit keyboard focus rings across settings modal",
    project: "Design System 3.0",
    status: "Review",
    priority: "Medium",
    assigneeId: "m4",
    dueDate: "Jan 03",
    tag: "Design",
  },
  {
    id: "t3",
    code: "PLK-112",
    title: "Add CSV export for monthly usage invoices",
    project: "Core Billing v2",
    status: "Backlog",
    priority: "Medium",
    assigneeId: "m2",
    dueDate: "Jan 09",
    tag: "Frontend",
  },
  {
    id: "t4",
    code: "PLK-115",
    title: "Migrate webhook retry queue to exponential backoff",
    project: "Event Pipeline",
    status: "In Progress",
    priority: "High",
    assigneeId: "m3",
    dueDate: "Jan 05",
    tag: "Infra",
  },
  {
    id: "t5",
    code: "PLK-119",
    title: "Ship interactive onboarding checklist for new teams",
    project: "Growth Activation",
    status: "Done",
    priority: "High",
    assigneeId: "m2",
    dueDate: "Dec 28",
    tag: "Frontend",
  },
  {
    id: "t6",
    code: "PLK-121",
    title: "Draft Q1 customer retention benchmark report",
    project: "Growth Activation",
    status: "Backlog",
    priority: "Low",
    assigneeId: "m1",
    dueDate: "Jan 12",
    tag: "Analytics",
  },
  {
    id: "t7",
    code: "PLK-124",
    title: "Optimize dashboard chart re-renders on theme switch",
    project: "Design System 3.0",
    status: "Done",
    priority: "Medium",
    assigneeId: "m2",
    dueDate: "Dec 27",
    tag: "Performance",
  },
  {
    id: "t8",
    code: "PLK-127",
    title: "Verify SSO SAML assertion expiry edge cases",
    project: "Enterprise Auth",
    status: "Review",
    priority: "High",
    assigneeId: "m1",
    dueDate: "Jan 02",
    tag: "Security",
  },
];

export const INITIAL_PROJECTS: ProjectRecord[] = [
  {
    id: "p1",
    name: "Core Billing v2",
    client: "Internal Platform",
    leadId: "m3",
    status: "On Track",
    progress: 78,
    budget: 48000,
    deadline: "Jan 24, 2027",
    summary:
      "Usage-based metering, automated proration, and multi-currency invoice PDF generation for enterprise workspaces.",
  },
  {
    id: "p2",
    name: "Design System 3.0",
    client: "Product Studio",
    leadId: "m4",
    status: "On Track",
    progress: 91,
    budget: 32000,
    deadline: "Jan 15, 2027",
    summary:
      "Unified accessible tokens, dark/light contrast compliance, and shared React primitives across all customer portals.",
  },
  {
    id: "p3",
    name: "Event Pipeline",
    client: "Northstar Logistics",
    leadId: "m3",
    status: "At Risk",
    progress: 54,
    budget: 64000,
    deadline: "Feb 02, 2027",
    summary:
      "Real-time webhook ingestion pipeline handling 12k events/sec with dead-letter inspection and automated replay.",
  },
  {
    id: "p4",
    name: "Growth Activation",
    client: "Internal Growth",
    leadId: "m2",
    status: "Completed",
    progress: 100,
    budget: 24500,
    deadline: "Dec 28, 2026",
    summary:
      "Self-serve workspace onboarding flow with interactive checklists that lifted 14-day team activation by 19%.",
  },
  {
    id: "p5",
    name: "Enterprise Auth",
    client: "Meridian Health",
    leadId: "m1",
    status: "Planning",
    progress: 30,
    budget: 52000,
    deadline: "Feb 20, 2027",
    summary:
      "SAML 2.0 single sign-on, SCIM directory provisioning, and audit log exports for SOC-2 enterprise customers.",
  },
];

export const RECENT_ACTIVITY = [
  {
    id: "a1",
    actor: "Meera Sen",
    action: "completed PLK-119 in Growth Activation",
    time: "18m ago",
  },
  {
    id: "a2",
    actor: "Nabil Hasan",
    action: "moved PLK-104 to In Progress",
    time: "1h ago",
  },
  {
    id: "a3",
    actor: "Tasnima Rahman",
    action: "requested review on Design System 3.0",
    time: "3h ago",
  },
  {
    id: "a4",
    actor: "Arif Chowdhury",
    action: "updated Q4 MRR target to $64,250",
    time: "5h ago",
  },
];

export function getMember(id: string): TeamMember {
  return TEAM_MEMBERS.find((m) => m.id === id) || TEAM_MEMBERS[0];
}
