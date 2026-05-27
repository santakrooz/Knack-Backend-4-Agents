import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import {
  Sparkles, Shield, Send, ChevronRight, Plus, Database, Users, Zap, Plug,
  Globe, CheckCircle2, Clock, Calendar, Pill, RefreshCw, MessageSquare,
  Home, AlertCircle, ArrowUpRight, MonitorPlay, Rocket, Settings2,
  Layers, FileJson, History, ScrollText, UserCog, Key, Link2, AlertTriangle,
  LayoutDashboard, Activity, Table, Lock, ArrowLeft, Terminal, Code2,
  GitBranch, GitCommit, BookOpen, Cpu, Asterisk, ShieldCheck, Settings, Github,
  ExternalLink, Search, Bell, User, LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { AppLayout, useSidebar } from "@/components/layout/AppLayout";
import { Switch } from "@/components/ui/switch";

// ─── Types ────────────────────────────────────────────────────────────────────

type Tab = "overview" | "data" | "frontend" | "deployments" | "settings";
type DataSection = "tables" | "user-roles" | "permissions" | "workflows" | "integrations" | "api-keys";
type OverviewSection = "overview" | "activity";
type PreviewPage = "dashboard" | "appointments" | "prescriptions";

// ─── Shared PP_TABLES data ─────────────────────────────────────────────────────

type TableFieldDef = { name: string; type: string; required?: boolean };
type TableDef = { description: string; records: number; fields: TableFieldDef[]; sampleCols: string[]; sampleRows: string[][] };

const PP_TABLES: Record<string, TableDef> = {
  "Patients": {
    description: "Patient demographics and contact info", records: 47,
    fields: [
      { name: "Patient ID", type: "Auto Increment", required: true },
      { name: "First Name", type: "Short Text", required: true },
      { name: "Last Name", type: "Short Text", required: true },
      { name: "Date of Birth", type: "Date", required: true },
      { name: "Email", type: "Email" },
      { name: "Phone", type: "Phone" },
      { name: "Insurance Provider", type: "Multiple Choice" },
      { name: "Primary Physician", type: "Connection → Staff" },
      { name: "MRN", type: "Short Text", required: true },
      { name: "Status", type: "Multiple Choice" },
      { name: "Allergies", type: "Paragraph Text" },
    ],
    sampleCols: ["First Name", "Last Name", "Date of Birth", "Status", "MRN"],
    sampleRows: [
      ["Sarah", "Chen", "Mar 12, 1985", "Active", "MRN-00421"],
      ["James", "Okafor", "Aug 7, 1971", "Active", "MRN-00418"],
      ["Maria", "Santos", "Jan 29, 1993", "Inactive", "MRN-00399"],
    ],
  },
  "Appointments": {
    description: "Scheduled visits linked to patients and staff", records: 312,
    fields: [
      { name: "Appointment ID", type: "Auto Increment", required: true },
      { name: "Patient", type: "Connection → Patients", required: true },
      { name: "Physician", type: "Connection → Staff", required: true },
      { name: "Date", type: "Date", required: true },
      { name: "Time", type: "Time", required: true },
      { name: "Type", type: "Multiple Choice" },
      { name: "Status", type: "Multiple Choice" },
      { name: "Room", type: "Short Text" },
      { name: "Insurance Auth", type: "Yes/No" },
      { name: "Reminder Sent", type: "Yes/No" },
    ],
    sampleCols: ["Patient", "Physician", "Date", "Type", "Status"],
    sampleRows: [
      ["Sarah Chen", "Dr. Patel", "May 28, 2026", "Follow-up", "Confirmed"],
      ["James Okafor", "Dr. Kim", "May 28, 2026", "New Patient", "Confirmed"],
      ["Maria Santos", "Dr. Patel", "May 29, 2026", "Refill Review", "Pending"],
    ],
  },
  "Staff": {
    description: "Physicians, nurses, and admin users", records: 18,
    fields: [
      { name: "Staff ID", type: "Auto Increment", required: true },
      { name: "First Name", type: "Short Text", required: true },
      { name: "Last Name", type: "Short Text", required: true },
      { name: "Email", type: "Email", required: true },
      { name: "Role", type: "Multiple Choice", required: true },
      { name: "Department", type: "Short Text" },
      { name: "Specialization", type: "Short Text" },
      { name: "License #", type: "Short Text" },
    ],
    sampleCols: ["First Name", "Last Name", "Email", "Role", "Department"],
    sampleRows: [
      ["Anjali", "Patel", "a.patel@hospital.com", "Physician", "Cardiology"],
      ["Jin", "Kim", "j.kim@hospital.com", "Physician", "Pediatrics"],
      ["Rosa", "Nguyen", "r.nguyen@hospital.com", "Nurse", "Emergency"],
    ],
  },
  "Prescriptions": {
    description: "Medications tied to patient records", records: 63,
    fields: [
      { name: "Prescription ID", type: "Auto Increment", required: true },
      { name: "Patient", type: "Connection → Patients", required: true },
      { name: "Medication", type: "Short Text", required: true },
      { name: "Dosage", type: "Short Text", required: true },
      { name: "Frequency", type: "Multiple Choice" },
      { name: "Prescribing Physician", type: "Connection → Staff" },
      { name: "Refills Remaining", type: "Number" },
    ],
    sampleCols: ["Patient", "Medication", "Dosage", "Frequency", "Refills"],
    sampleRows: [
      ["Sarah Chen", "Lisinopril", "10mg", "Daily", "3"],
      ["James Okafor", "Metformin", "500mg", "Twice daily", "1"],
      ["Maria Santos", "Atorvastatin", "20mg", "Daily", "0"],
    ],
  },
  "Refill Requests": {
    description: "Pending medication refill submissions", records: 4,
    fields: [
      { name: "Request ID", type: "Auto Increment", required: true },
      { name: "Patient", type: "Connection → Patients", required: true },
      { name: "Prescription", type: "Connection → Prescriptions", required: true },
      { name: "Requested On", type: "Date/Time" },
      { name: "Status", type: "Multiple Choice" },
      { name: "Reviewed By", type: "Connection → Staff" },
      { name: "Review Notes", type: "Paragraph Text" },
    ],
    sampleCols: ["Patient", "Prescription", "Requested On", "Status"],
    sampleRows: [
      ["James Okafor", "Metformin 500mg", "May 26, 2026", "Pending"],
      ["Sarah Chen", "Lisinopril 10mg", "May 24, 2026", "Approved"],
      ["Maria Santos", "Atorvastatin 20mg", "May 20, 2026", "Declined"],
    ],
  },
};

function fieldTypeBadge(type: string) {
  const t = type.toLowerCase();
  if (t.startsWith("connection")) return "bg-indigo-50 text-indigo-700 border-indigo-200";
  if (t.includes("choice")) return "bg-teal-50 text-teal-700 border-teal-200";
  if (t.includes("date") || t.includes("time")) return "bg-orange-50 text-orange-700 border-orange-200";
  if (t.includes("email")) return "bg-purple-50 text-purple-700 border-purple-200";
  if (t.includes("number") || t.includes("auto")) return "bg-blue-50 text-blue-700 border-blue-200";
  if (t.includes("yes/no")) return "bg-emerald-50 text-emerald-700 border-emerald-200";
  return "bg-gray-100 text-gray-600 border-gray-200";
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

function SidebarSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="px-3 mb-1">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{label}</span>
      </div>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

function SidebarItem({ icon: Icon, label, active = false, sub = false, onClick, badge }: {
  icon?: React.ElementType; label: string; active?: boolean; sub?: boolean; onClick?: () => void; badge?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-md text-sm transition-colors text-left ${sub ? "pl-7" : ""} ${
        active ? "bg-primary/10 text-primary font-medium" : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      }`}
    >
      {Icon && <Icon size={15} className={active ? "text-primary" : "text-muted-foreground"} />}
      <span className="flex-1 truncate">{label}</span>
      {badge && <span className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-medium">{badge}</span>}
    </button>
  );
}

function KnackAISidebar({
  activeTab, setActiveTab, activeDataSection, setActiveDataSection,
  activeOverviewSection, setActiveOverviewSection, activeTable, setActiveTable,
}: {
  activeTab: Tab; setActiveTab: (t: Tab) => void;
  activeDataSection: DataSection; setActiveDataSection: (s: DataSection) => void;
  activeOverviewSection: OverviewSection; setActiveOverviewSection: (s: OverviewSection) => void;
  activeTable: string | null; setActiveTable: (t: string | null) => void;
}) {
  const { collapsed } = useSidebar();

  type CItem = { kind: "btn"; icon: React.ElementType; label: string; active?: boolean; onClick?: () => void } | { kind: "div" };

  const collapsedItemsByTab: Record<Tab, CItem[]> = {
    overview: [
      { kind: "btn", icon: LayoutDashboard, label: "Overview", active: activeOverviewSection === "overview", onClick: () => setActiveOverviewSection("overview") },
      { kind: "btn", icon: Activity, label: "Activity", active: activeOverviewSection === "activity", onClick: () => setActiveOverviewSection("activity") },
      { kind: "div" },
      { kind: "btn", icon: Database, label: "Data & Workflows", onClick: () => setActiveTab("data") },
      { kind: "btn", icon: Sparkles, label: "Frontend (Knack AI)", onClick: () => setActiveTab("frontend") },
      { kind: "btn", icon: Rocket, label: "Deployments", onClick: () => setActiveTab("deployments") },
      { kind: "btn", icon: Settings2, label: "Settings", onClick: () => setActiveTab("settings") },
    ],
    data: [
      { kind: "btn", icon: Layers, label: "Tables", active: activeDataSection === "tables" },
      { kind: "div" },
      { kind: "btn", icon: Users, label: "User Roles", active: activeDataSection === "user-roles", onClick: () => setActiveDataSection("user-roles") },
      { kind: "btn", icon: UserCog, label: "Permissions", active: activeDataSection === "permissions", onClick: () => setActiveDataSection("permissions") },
      { kind: "div" },
      { kind: "btn", icon: Zap, label: "Workflows", active: activeDataSection === "workflows", onClick: () => setActiveDataSection("workflows") },
      { kind: "btn", icon: Plug, label: "Integrations", active: activeDataSection === "integrations", onClick: () => setActiveDataSection("integrations") },
      { kind: "div" },
      { kind: "btn", icon: Key, label: "API Keys", active: activeDataSection === "api-keys", onClick: () => setActiveDataSection("api-keys") },
    ],
    frontend: [
      { kind: "btn", icon: Sparkles, label: "AI Chat", active: true },
      { kind: "btn", icon: History, label: "Chat History" },
      { kind: "div" },
      { kind: "btn", icon: Layers, label: "Pages" },
      { kind: "div" },
      { kind: "btn", icon: Rocket, label: "Deployments", onClick: () => setActiveTab("deployments") },
      { kind: "btn", icon: Key, label: "Environment Vars" },
    ],
    deployments: [
      { kind: "btn", icon: Globe, label: "Production", active: true },
      { kind: "btn", icon: Layers, label: "Staging" },
      { kind: "div" },
      { kind: "btn", icon: History, label: "Deploy History" },
      { kind: "btn", icon: ScrollText, label: "HIPAA Audit Log" },
      { kind: "div" },
      { kind: "btn", icon: Globe, label: "Custom Domain" },
      { kind: "btn", icon: ShieldCheck, label: "SSL & Security" },
    ],
    settings: [
      { kind: "btn", icon: Settings2, label: "General", active: true },
      { kind: "btn", icon: Globe, label: "App URL" },
      { kind: "btn", icon: Users, label: "User Logins" },
      { kind: "div" },
      { kind: "btn", icon: Sparkles, label: "AI Preferences" },
      { kind: "btn", icon: Key, label: "API & Code" },
      { kind: "div" },
      { kind: "btn", icon: AlertTriangle, label: "Reset App" },
    ],
  };

  if (collapsed) {
    return (
      <div className="flex flex-col items-center gap-1 py-3 px-1.5 flex-1 overflow-y-auto">
        <Link href="/">
          <button title="All Apps" className="w-9 h-9 flex items-center justify-center rounded-md text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors">
            <ArrowLeft size={16} />
          </button>
        </Link>
        <div className="w-6 h-6 rounded bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center my-1">
          <Sparkles size={11} className="text-white" />
        </div>
        <div className="my-1 w-5 border-t border-gray-200" />
        {collapsedItemsByTab[activeTab].map((item, i) =>
          item.kind === "div"
            ? <div key={i} className="my-0.5 w-5 border-t border-gray-200" />
            : <button key={i} title={item.label} onClick={item.onClick}
                className={`w-9 h-9 flex items-center justify-center rounded-md transition-colors ${item.active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"}`}>
                <item.icon size={17} />
              </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <div className="px-3 pt-4 pb-2 shrink-0">
        <Link href="/" className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mb-3">
          <ArrowLeft size={13} /> All Apps
        </Link>
        <div className="flex items-center gap-2 px-1">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center shrink-0">
            <Sparkles size={11} className="text-white" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-foreground truncate">Patient Portal</div>
            <div className="text-[10px] text-muted-foreground">Knack AI App</div>
          </div>
        </div>
      </div>

      <div className="border-t mx-3 my-2 shrink-0" />

      <nav className="flex-1 overflow-y-auto px-3 pb-4 space-y-4">
        {activeTab === "overview" && (
          <>
            <SidebarSection label="App">
              <SidebarItem icon={LayoutDashboard} label="Overview" active={activeOverviewSection === "overview"} onClick={() => { setActiveTab("overview"); setActiveOverviewSection("overview"); }} />
              <SidebarItem icon={Activity} label="Activity" active={activeOverviewSection === "activity"} onClick={() => { setActiveTab("overview"); setActiveOverviewSection("activity"); }} />
            </SidebarSection>
            <SidebarSection label="Navigate">
              <SidebarItem icon={Database} label="Data & Workflows" onClick={() => setActiveTab("data")} />
              <SidebarItem icon={Sparkles} label="Frontend (Knack AI)" onClick={() => setActiveTab("frontend")} />
              <SidebarItem icon={Rocket} label="Deployments" onClick={() => setActiveTab("deployments")} />
              <SidebarItem icon={Settings2} label="Settings" onClick={() => setActiveTab("settings")} />
            </SidebarSection>
          </>
        )}

        {activeTab === "data" && (
          <>
            <SidebarSection label="Data">
              <SidebarItem icon={Layers} label="Tables" active={activeDataSection === "tables" && !activeTable} badge="5" onClick={() => { setActiveDataSection("tables"); setActiveTable(null); }} />
              {activeDataSection === "tables" && Object.keys(PP_TABLES).map((t) => (
                <SidebarItem key={t} label={t} sub icon={Table} active={activeTable === t} onClick={() => { setActiveDataSection("tables"); setActiveTable(t); }} />
              ))}
            </SidebarSection>
            <SidebarSection label="Access">
              <SidebarItem icon={Users} label="User Roles" active={activeDataSection === "user-roles"} onClick={() => setActiveDataSection("user-roles")} />
              <SidebarItem icon={UserCog} label="Permissions" active={activeDataSection === "permissions"} onClick={() => setActiveDataSection("permissions")} />
            </SidebarSection>
            <SidebarSection label="Automation">
              <SidebarItem icon={Zap} label="Workflows" active={activeDataSection === "workflows"} badge="5" onClick={() => setActiveDataSection("workflows")} />
              <SidebarItem icon={Plug} label="Integrations" active={activeDataSection === "integrations"} badge="3" onClick={() => setActiveDataSection("integrations")} />
            </SidebarSection>
            <SidebarSection label="Developer">
              <SidebarItem icon={Key} label="API Keys" active={activeDataSection === "api-keys"} onClick={() => setActiveDataSection("api-keys")} />
            </SidebarSection>
          </>
        )}

        {activeTab === "frontend" && (
          <>
            <SidebarSection label="Knack AI">
              <SidebarItem icon={Sparkles} label="AI Chat" active />
              <SidebarItem icon={History} label="Chat History" badge="3" />
            </SidebarSection>
            <SidebarSection label="Generated">
              <SidebarItem icon={Layers} label="Pages" badge="5" />
            </SidebarSection>
            <SidebarSection label="Build">
              <SidebarItem icon={Rocket} label="Deployments" onClick={() => setActiveTab("deployments")} />
              <SidebarItem icon={Key} label="Environment Vars" />
            </SidebarSection>
          </>
        )}

        {activeTab === "deployments" && (
          <>
            <SidebarSection label="Environments">
              <SidebarItem icon={Globe} label="Production" active />
              <SidebarItem icon={Layers} label="Staging" />
            </SidebarSection>
            <SidebarSection label="History">
              <SidebarItem icon={History} label="Deploy History" />
              <SidebarItem icon={ScrollText} label="HIPAA Audit Log" />
            </SidebarSection>
            <SidebarSection label="Configuration">
              <SidebarItem icon={Globe} label="Custom Domain" />
              <SidebarItem icon={ShieldCheck} label="SSL & Security" />
            </SidebarSection>
          </>
        )}

        {activeTab === "settings" && (
          <>
            <SidebarSection label="App Settings">
              <SidebarItem icon={Settings2} label="General" active />
              <SidebarItem icon={Globe} label="App URL" />
              <SidebarItem icon={Users} label="User Logins" />
            </SidebarSection>
            <SidebarSection label="Knack AI">
              <SidebarItem icon={Sparkles} label="AI Preferences" />
              <SidebarItem icon={Key} label="API & Code" />
            </SidebarSection>
            <SidebarSection label="Danger Zone">
              <SidebarItem icon={AlertTriangle} label="Reset App" />
            </SidebarSection>
          </>
        )}
      </nav>
    </div>
  );
}

// ─── Chat message types ────────────────────────────────────────────────────────

type MessageBlock =
  | { type: "text"; content: string }
  | { type: "schema"; tables: Array<{ name: string; fields: number; description: string }> }
  | { type: "roles"; roles: Array<{ name: string; color: string }> }
  | { type: "workflows"; items: string[] }
  | { type: "diff"; lines: string[] }
  | { type: "success"; label: string };

interface Message {
  id: number;
  role: "user" | "ai";
  time: string;
  blocks: MessageBlock[];
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: 1, role: "user", time: "5 min ago",
    blocks: [{ type: "text", content: "Build me a HIPAA-compliant patient portal for Acme Healthcare. Patients should be able to book appointments, view prescriptions, request refills, and securely message their care team." }],
  },
  {
    id: 2, role: "ai", time: "4 min ago",
    blocks: [
      { type: "text", content: "Creating your patient portal. Here's what I'm building:" },
      { type: "schema", tables: [
        { name: "Patients", fields: 11, description: "Demographics and contact info" },
        { name: "Appointments", fields: 10, description: "Visits linked to patients and staff" },
        { name: "Staff", fields: 8, description: "Physicians, nurses, admin" },
        { name: "Prescriptions", fields: 7, description: "Medications tied to records" },
        { name: "Refill Requests", fields: 7, description: "Pending refill submissions" },
      ]},
      { type: "roles", roles: [
        { name: "Patients", color: "bg-blue-100 text-blue-700" },
        { name: "Staff", color: "bg-green-100 text-green-700" },
        { name: "Admin", color: "bg-purple-100 text-purple-700" },
      ]},
      { type: "workflows", items: [
        "Appointment Reminder Email (24h before visit)",
        "Refill Request Notification (to assigned physician)",
        "New Patient Welcome (on registration)",
      ]},
      { type: "success", label: "Patient portal built and deployed to preview" },
    ],
  },
  {
    id: 3, role: "user", time: "2 min ago",
    blocks: [{ type: "text", content: "Add a prescription refill request form with a doctor approval step before the pharmacy can fulfill." }],
  },
  {
    id: 4, role: "ai", time: "1 min ago",
    blocks: [
      { type: "text", content: "Added the refill approval workflow. The Refill Requests table now has a status field and a two-step approval chain:" },
      { type: "workflows", items: [
        "Patient submits refill request",
        "Physician receives email and approves / declines",
        "If approved: pharmacy is notified for fulfillment",
        "Patient is notified of decision either way",
      ]},
      { type: "diff", lines: [
        "+ field: Approval Status (Multiple Choice: Pending, Approved, Declined)",
        "+ field: Reviewed By (Connection: Staff)",
        "+ field: Review Notes (Paragraph Text)",
        "~ workflow: Refill Request Notification — updated with approval chain",
      ]},
    ],
  },
  {
    id: 5, role: "user", time: "Just now",
    blocks: [{ type: "text", content: "Make the upcoming appointment card blue and add a Get Directions button." }],
  },
  {
    id: 6, role: "ai", time: "Just now",
    blocks: [
      { type: "text", content: "Done! Updated the appointment card styling and added the Get Directions button. Check the preview." },
      { type: "diff", lines: [
        "~ AppointmentCard: background #2563eb, text white",
        "+ <Button>Get Directions</Button> — links to appointment.location",
      ]},
    ],
  },
];

// ─── Chat atoms ───────────────────────────────────────────────────────────────

function AIAvatar() {
  return (
    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center shrink-0">
      <Sparkles size={10} className="text-white" />
    </div>
  );
}
function UserAvatar() {
  return <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-[9px] font-bold text-gray-600 shrink-0">MS</div>;
}

function SchemaCard({ tables }: { tables: Array<{ name: string; fields: number; description: string }> }) {
  return (
    <div className="mt-2 bg-gray-50 border border-gray-200 rounded-xl overflow-hidden text-xs">
      <div className="px-3 py-1.5 border-b bg-gray-100 flex items-center gap-1.5 font-semibold text-gray-600 text-[10px]">
        <Database size={10} /> Schema — {tables.length} tables created
      </div>
      {tables.map((t) => (
        <div key={t.name} className="flex items-center gap-2 px-3 py-1.5 border-b last:border-0">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
          <span className="font-medium text-gray-800 w-28 shrink-0">{t.name}</span>
          <span className="text-gray-400">{t.fields} fields</span>
        </div>
      ))}
    </div>
  );
}

function RolesCard({ roles }: { roles: Array<{ name: string; color: string }> }) {
  return (
    <div className="mt-1.5 flex items-center gap-1.5 flex-wrap">
      <span className="text-[10px] text-gray-500 font-medium flex items-center gap-1"><Users size={9} /> Roles:</span>
      {roles.map((r) => <span key={r.name} className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${r.color}`}>{r.name}</span>)}
    </div>
  );
}

function WorkflowCard({ items }: { items: string[] }) {
  return (
    <div className="mt-2 bg-violet-50 border border-violet-100 rounded-xl overflow-hidden text-xs">
      <div className="px-3 py-1.5 border-b border-violet-100 flex items-center gap-1.5 font-semibold text-violet-700 text-[10px]">
        <Zap size={10} /> Workflows
      </div>
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-2 px-3 py-1.5 border-b border-violet-100 last:border-0">
          <div className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
          <span className="text-gray-700">{item}</span>
        </div>
      ))}
    </div>
  );
}

function DiffCard({ lines }: { lines: string[] }) {
  return (
    <div className="mt-2 bg-gray-900 rounded-xl overflow-hidden text-[11px] font-mono">
      <div className="px-3 py-1.5 border-b border-gray-700 text-gray-400 text-[10px] font-sans">Changes</div>
      {lines.map((line, i) => (
        <div key={i} className={`px-3 py-1 ${line.startsWith("+") ? "text-green-400" : line.startsWith("~") ? "text-yellow-300" : "text-gray-400"}`}>{line}</div>
      ))}
    </div>
  );
}

function SuccessCard({ label }: { label: string }) {
  return (
    <div className="mt-2 flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-3 py-2 text-xs font-medium text-green-700">
      <CheckCircle2 size={12} className="shrink-0" /> {label}
    </div>
  );
}

function ChatMessage({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex gap-2 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      {isUser ? <UserAvatar /> : <AIAvatar />}
      <div className={`flex-1 min-w-0 flex flex-col ${isUser ? "items-end" : "items-start"}`}>
        <div className={`max-w-[88%] ${isUser ? "ml-auto" : ""}`}>
          {msg.blocks.map((block, i) => {
            if (block.type === "text") return (
              <div key={i} className={`text-sm px-3 py-2.5 rounded-2xl leading-relaxed ${
                isUser ? "bg-primary text-white rounded-tr-sm" : "bg-white border border-gray-200 text-gray-800 rounded-tl-sm shadow-sm"
              }`}>{block.content}</div>
            );
            if (block.type === "schema") return <SchemaCard key={i} tables={block.tables} />;
            if (block.type === "roles") return <RolesCard key={i} roles={block.roles} />;
            if (block.type === "workflows") return <WorkflowCard key={i} items={block.items} />;
            if (block.type === "diff") return <DiffCard key={i} lines={block.lines} />;
            if (block.type === "success") return <SuccessCard key={i} label={block.label} />;
            return null;
          })}
        </div>
        <span className="text-[10px] text-gray-400 mt-1 px-0.5">{msg.time}</span>
      </div>
    </div>
  );
}

// ─── Portal Mini-Preview ──────────────────────────────────────────────────────

function PortalPreview({ page }: { page: PreviewPage }) {
  if (page === "appointments") {
    return (
      <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
        <div className="flex items-center justify-between mb-1">
          <h2 className="font-bold text-gray-900 text-sm">My Appointments</h2>
          <button className="flex items-center gap-1 bg-blue-600 text-white text-[10px] font-medium px-2.5 py-1 rounded-lg"><Plus size={9} /> Book</button>
        </div>
        {[
          { doctor: "Dr. Elena Reyes", spec: "Internal Medicine", date: "Jun 3", time: "10:30 AM", status: "Confirmed", sc: "bg-green-100 text-green-700" },
          { doctor: "Dr. Marcus Obi", spec: "Cardiology", date: "Jun 11", time: "2:15 PM", status: "Pending", sc: "bg-yellow-100 text-yellow-700" },
          { doctor: "Dr. Elena Reyes", spec: "Internal Medicine", date: "Apr 15", time: "10:30 AM", status: "Completed", sc: "bg-gray-100 text-gray-500" },
        ].map((a, i) => (
          <div key={i} className="flex items-center gap-2.5 bg-white rounded-xl border p-2.5">
            <div className={`text-center min-w-[32px] rounded-lg p-1.5 ${a.status === "Completed" ? "bg-gray-100" : "bg-blue-600"}`}>
              <div className={`text-[7px] font-bold uppercase ${a.status === "Completed" ? "text-gray-400" : "text-white/80"}`}>{a.date.split(" ")[0]}</div>
              <div className={`text-xs font-bold ${a.status === "Completed" ? "text-gray-500" : "text-white"}`}>{a.date.split(" ")[1]}</div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[11px] font-semibold text-gray-900">{a.doctor}</div>
              <div className="text-[9px] text-gray-400">{a.spec} · {a.time}</div>
            </div>
            <span className={`text-[9px] font-medium px-1.5 py-0.5 rounded-full ${a.sc}`}>{a.status}</span>
          </div>
        ))}
      </div>
    );
  }
  if (page === "prescriptions") {
    return (
      <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
        <div className="mb-1"><h2 className="font-bold text-gray-900 text-sm">My Prescriptions</h2></div>
        {[
          { name: "Metformin 500mg", prescriber: "Dr. Reyes", daysLeft: 18, status: "Active", sc: "bg-green-100 text-green-700" },
          { name: "Lisinopril 10mg", prescriber: "Dr. Obi", daysLeft: 35, status: "Active", sc: "bg-green-100 text-green-700" },
          { name: "Atorvastatin 20mg", prescriber: "Dr. Obi", daysLeft: 4, status: "Refill needed", sc: "bg-red-100 text-red-700" },
        ].map((p, i) => (
          <div key={i} className="bg-white rounded-xl border p-2.5">
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <div>
                <div className="text-[11px] font-semibold text-gray-900">{p.name}</div>
                <div className="text-[9px] text-gray-400">{p.prescriber}</div>
              </div>
              <span className={`text-[9px] font-medium px-1.5 py-0.5 rounded-full shrink-0 ${p.sc}`}>{p.status}</span>
            </div>
            <div className="flex items-center justify-between text-[9px] text-gray-400 pt-1.5 border-t">
              <span>{p.daysLeft}d supply left</span>
              <button className="text-blue-600 font-medium">Request refill</button>
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3">
      <div>
        <h2 className="font-bold text-gray-900 text-sm">Welcome back, Sarah</h2>
        <p className="text-[10px] text-gray-400 mt-0.5">Here's your health summary for today, May 27, 2026.</p>
      </div>
      <div className="bg-red-50 border border-red-200 rounded-xl px-2.5 py-1.5 flex items-start gap-1.5">
        <AlertCircle size={11} className="text-red-500 mt-0.5 shrink-0" />
        <span className="text-[10px] text-red-700"><span className="font-semibold">Refill needed: </span>Atorvastatin 20mg has 4 days of supply remaining. <button className="font-semibold hover:underline">Request refill</button></span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Upcoming Appointments", value: "2", icon: Calendar, color: "bg-blue-50 text-blue-600" },
          { label: "Active Prescriptions", value: "4", icon: Pill, color: "bg-green-50 text-green-600" },
          { label: "Unread Messages", value: "1", icon: MessageSquare, color: "bg-purple-50 text-purple-600" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border p-2.5 flex items-center gap-2">
            <div className={`p-2 rounded-xl ${s.color}`}><s.icon size={13} /></div>
            <div><div className="text-lg font-bold text-gray-900 leading-none">{s.value}</div><div className="text-[8px] text-gray-400 mt-0.5 leading-tight">{s.label}</div></div>
          </div>
        ))}
      </div>
      {/* 2-col: Next Appointment + Active Prescriptions */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="bg-white rounded-xl border p-3">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] font-semibold text-gray-900">Next Appointment</span>
            <button className="text-[10px] text-blue-600 font-medium hover:underline">View all</button>
          </div>
          <div className="bg-blue-50 rounded-xl p-3 border border-blue-100">
            <div className="flex items-start gap-2">
              <div className="bg-blue-600 text-white rounded-lg p-1.5 text-center min-w-[32px]">
                <div className="text-[8px] font-semibold uppercase leading-none mb-0.5">Jun</div>
                <div className="text-sm font-bold leading-none">3</div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-gray-900">Dr. Elena Reyes</div>
                <div className="text-[9px] text-gray-500">Internal Medicine</div>
                <div className="flex items-center gap-0.5 text-[9px] text-gray-400 mt-1"><Clock size={8} /> 10:30 AM · Room 214</div>
              </div>
            </div>
            <div className="flex gap-1.5 mt-2.5">
              <button className="flex-1 text-[9px] font-medium py-1 rounded-lg border border-blue-200 text-blue-700 bg-white hover:bg-blue-50">Reschedule</button>
              <button className="flex-1 text-[9px] font-semibold py-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Get Directions</button>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border p-3">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] font-semibold text-gray-900">Active Prescriptions</span>
            <button className="text-[10px] text-blue-600 font-medium hover:underline">View all</button>
          </div>
          <div className="space-y-2">
            {[
              { name: "Metformin 500mg", days: "18d remaining", sc: "bg-green-100 text-green-700", label: "Active" },
              { name: "Lisinopril 10mg", days: "35d remaining", sc: "bg-green-100 text-green-700", label: "Active" },
              { name: "Atorvastatin 20mg", days: "4d remaining", sc: "bg-red-100 text-red-700", label: "Refill needed" },
            ].map((p) => (
              <div key={p.name} className="flex items-center gap-2">
                <div className={`p-1 rounded ${p.label === "Refill needed" ? "bg-red-100" : "bg-green-100"}`}>
                  <Pill size={10} className={p.label === "Refill needed" ? "text-red-600" : "text-green-600"} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-medium text-gray-800 truncate">{p.name}</div>
                  <div className="text-[8px] text-gray-400">{p.days}</div>
                </div>
                <span className={`text-[8px] font-medium px-1.5 py-0.5 rounded-full shrink-0 ${p.sc}`}>{p.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Quick Actions */}
      <div className="bg-white rounded-xl border p-3">
        <div className="text-[9px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Quick Actions</div>
        <div className="grid grid-cols-4 gap-1">
          {[
            { icon: Plus, label: "Book Appointment", color: "bg-blue-50 text-blue-600" },
            { icon: RefreshCw, label: "Request Refill", color: "bg-green-50 text-green-600" },
            { icon: MessageSquare, label: "Message Doctor", color: "bg-purple-50 text-purple-600" },
            { icon: ArrowUpRight, label: "Medical Records", color: "bg-orange-50 text-orange-600" },
          ].map((a) => (
            <div key={a.label} className="flex flex-col items-center gap-1.5 p-2 rounded-lg hover:bg-gray-50 cursor-pointer">
              <div className={`p-2 rounded-xl ${a.color}`}><a.icon size={12} /></div>
              <span className="text-[8px] font-medium text-gray-600 text-center leading-tight">{a.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function KnackAIBuilder() {
  const [activeTab, setActiveTab] = useState<Tab>("frontend");
  const [activeDataSection, setActiveDataSection] = useState<DataSection>("tables");
  const [activeOverviewSection, setActiveOverviewSection] = useState<OverviewSection>("overview");
  const [activeTable, setActiveTable] = useState<string | null>(null);
  const [previewPage, setPreviewPage] = useState<PreviewPage>("dashboard");
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [isTyping, setIsTyping] = useState(false);
  const [hipaaEnabled, setHipaaEnabled] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = () => {
    const text = inputValue.trim();
    if (!text) return;
    const id = messages.length + 1;
    setMessages((prev) => [...prev, { id, role: "user", time: "Just now", blocks: [{ type: "text", content: text }] }]);
    setInputValue("");
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, { id: id + 1, role: "ai", time: "Just now", blocks: [{ type: "text", content: "Done! I've updated the app based on your request. Check the preview to see the changes." }] }]);
    }, 1800);
  };

  const tabTriggerClass =
    "data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 h-14 font-medium text-gray-500 data-[state=active]:text-primary transition-none";

  const isFrontendTab = activeTab === "frontend";

  return (
    <AppLayout initialCollapsed sidebarContent={<KnackAISidebar activeTab={activeTab} setActiveTab={setActiveTab} activeDataSection={activeDataSection} setActiveDataSection={setActiveDataSection} activeOverviewSection={activeOverviewSection} setActiveOverviewSection={setActiveOverviewSection} activeTable={activeTable} setActiveTable={setActiveTable} />}>
      <div className={`flex flex-col h-full bg-gray-50 ${isFrontendTab ? "overflow-hidden" : ""}`}>

        {/* App Header */}
        <header className="bg-white border-b px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">Patient Portal</h1>
            <Badge variant="secondary" className="bg-gradient-to-r from-violet-100 to-pink-100 text-violet-700 border border-violet-200 font-medium gap-1">
              <Sparkles className="w-3 h-3" /> Knack AI
            </Badge>
            <div className="flex items-center gap-1.5 bg-green-50 text-green-700 px-2.5 py-1 rounded-md border border-green-200 text-xs font-medium">
              <span className="relative flex h-1.5 w-1.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" /><span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500" /></span>
              Live
            </div>
            <div className="flex items-center gap-1 bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md border border-blue-200 text-xs font-medium">
              <Shield size={11} /> HIPAA
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 hidden lg:block">apps.knack.com/patient-portal</span>
            <Link href="/app/ai/1/live">
              <Button variant="outline" size="sm" className="border-gray-200 text-gray-700 bg-white shadow-sm gap-1.5 text-xs">
                <MonitorPlay className="w-3.5 h-3.5" /> View Live App
              </Button>
            </Link>
            <Button size="sm" className="bg-primary hover:bg-primary/90 gap-1.5 text-xs">
              <Rocket className="w-3.5 h-3.5" /> Deploy
            </Button>
          </div>
        </header>

        {/* Tab Navigation */}
        <div className="bg-white border-b px-6 shrink-0">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as Tab)} className="w-full">
            <TabsList className="bg-transparent h-14 p-0 space-x-6 border-none">
              <TabsTrigger value="overview" className={tabTriggerClass}>Overview</TabsTrigger>
              <TabsTrigger value="data" className={tabTriggerClass}>Data & Workflows</TabsTrigger>
              <TabsTrigger value="frontend" className={tabTriggerClass}>
                <span className="flex items-center gap-1.5">
                  <Sparkles size={13} className="text-violet-500" /> Frontend (Knack AI)
                </span>
              </TabsTrigger>
              <TabsTrigger value="deployments" className={tabTriggerClass}>Deployments</TabsTrigger>
              <TabsTrigger value="settings" className={tabTriggerClass}>Settings</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* ── FRONTEND (Knack AI) Tab — full-height split pane ── */}
        {isFrontendTab && (
          <div className="flex flex-1 overflow-hidden">

            {/* Left: Chat */}
            <div className="w-[400px] shrink-0 flex flex-col bg-white border-r">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b bg-gradient-to-r from-violet-50 to-pink-50">
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-violet-600 to-pink-600 flex items-center justify-center shrink-0">
                  <Sparkles size={9} className="text-white" />
                </div>
                <span className="text-xs font-semibold text-violet-800">Knack AI Chat</span>
                <span className="ml-auto text-[10px] text-gray-400">Powered by Claude</span>
              </div>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-gray-50/50">
                {messages.map((msg) => <ChatMessage key={msg.id} msg={msg} />)}
                {isTyping && (
                  <div className="flex gap-2"><AIAvatar />
                    <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-3 py-2.5 shadow-sm flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
              {/* Input */}
              <div className="p-3 border-t bg-white">
                <div className="flex items-end gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 focus-within:border-violet-300 focus-within:bg-white transition-all">
                  <textarea
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                    placeholder="Ask Knack AI to change something..."
                    rows={1}
                    className="flex-1 bg-transparent text-sm resize-none outline-none text-gray-800 placeholder-gray-400 leading-relaxed max-h-28"
                    style={{ minHeight: "20px" }}
                  />
                  <button onClick={handleSend} disabled={!inputValue.trim()}
                    className="p-1.5 rounded-lg bg-gradient-to-br from-violet-600 to-pink-600 text-white hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed transition-all shrink-0">
                    <Send size={13} />
                  </button>
                </div>
                <p className="text-[10px] text-gray-400 mt-1.5 text-center">Knack AI · Powered by Claude · HIPAA-compliant</p>
              </div>
            </div>

            {/* Right: Live Preview */}
            <div className="flex-1 flex flex-col overflow-hidden bg-gray-100">
              {/* Preview toolbar */}
              <div className="h-10 bg-white border-b flex items-center gap-3 px-4 shrink-0">
                <div className="flex items-center gap-0.5 bg-gray-100 rounded-lg p-0.5">
                  {(["dashboard", "appointments", "prescriptions"] as PreviewPage[]).map((p) => (
                    <button key={p} onClick={() => setPreviewPage(p)}
                      className={`text-xs font-medium px-2.5 py-1 rounded-md transition-colors capitalize ${previewPage === p ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"}`}>
                      {p === "dashboard" ? "Dashboard" : p === "appointments" ? "Appointments" : "Prescriptions"}
                    </button>
                  ))}
                </div>
                <div className="ml-auto flex items-center gap-2 text-xs text-gray-400">
                  <div className="w-2 h-2 rounded-full bg-green-400" /> Live preview
                </div>
              </div>
              {/* Browser chrome */}
              <div className="flex-1 flex items-stretch overflow-hidden p-4">
                <div className="flex-1 rounded-2xl border border-gray-200 shadow-xl bg-white overflow-hidden flex flex-col">
                  <div className="h-8 bg-gray-100 border-b flex items-center gap-2 px-3 shrink-0">
                    <div className="flex gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-red-400" />
                      <div className="w-2 h-2 rounded-full bg-yellow-400" />
                      <div className="w-2 h-2 rounded-full bg-green-400" />
                    </div>
                    <div className="flex-1 flex items-center bg-white rounded border border-gray-200 px-2.5 py-0.5 mx-2 max-w-xs">
                      <Lock size={8} className="text-gray-400 mr-1.5 shrink-0" />
                      <span className="text-[9px] text-gray-500 font-mono truncate">apps.knack.com/patient-portal</span>
                    </div>
                  </div>
                  {/* Portal */}
                  <div className="flex flex-col flex-1 overflow-hidden">
                    {/* App top header */}
                    <div className="h-9 bg-white border-b shrink-0 flex items-center justify-between px-3 gap-2">
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center"><Shield size={8} className="text-white" /></div>
                        <div><div className="text-[9px] font-bold text-gray-900">Acme Healthcare</div><div className="text-[7px] text-gray-400">Patient Portal</div></div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 bg-gray-100 rounded-md px-2 py-0.5">
                          <Search size={8} className="text-gray-400" />
                          <span className="text-[8px] text-gray-400">Search…</span>
                        </div>
                        <div className="relative"><Bell size={12} className="text-gray-500" /><span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-red-500 rounded-full" /></div>
                        <div className="flex items-center gap-1">
                          <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-[7px] font-bold text-blue-700">SJ</div>
                          <span className="text-[9px] font-medium text-gray-700">Sarah Johnson</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-1 overflow-hidden">
                      <div className="w-36 bg-white border-r flex flex-col shrink-0">
                        <nav className="p-1.5 space-y-0.5 flex-1">
                          {[
                            { icon: Home, label: "Dashboard", page: "dashboard" as PreviewPage },
                            { icon: Calendar, label: "My Appointments", page: "appointments" as PreviewPage },
                            { icon: Pill, label: "My Prescriptions", page: "prescriptions" as PreviewPage },
                            { icon: RefreshCw, label: "Refill Requests", page: null },
                            { icon: MessageSquare, label: "Messages (1)", page: null },
                          ].map((item) => (
                            <button key={item.label} onClick={() => item.page && setPreviewPage(item.page)}
                              className={`w-full flex items-center gap-1.5 px-2 py-1.5 rounded-md text-[10px] font-medium transition-colors ${previewPage === item.page ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"}`}>
                              <item.icon size={9} className="shrink-0" />{item.label}
                            </button>
                          ))}
                        </nav>
                        <div className="p-1.5 border-t space-y-0.5">
                          {[
                            { icon: User, label: "My Profile" },
                            { icon: Settings, label: "Settings" },
                            { icon: LogOut, label: "Sign Out" },
                          ].map((item) => (
                            <button key={item.label} className="w-full flex items-center gap-1.5 px-2 py-1.5 rounded-md text-[10px] font-medium text-gray-500 hover:bg-gray-100 transition-colors">
                              <item.icon size={9} className="shrink-0" />{item.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <PortalPreview page={previewPage} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── OTHER TABS — scrollable content ── */}
        {!isFrontendTab && (
          <div className="flex-1 overflow-auto p-6 md:p-8">

            {/* OVERVIEW */}
            {activeTab === "overview" && activeOverviewSection === "overview" && (
              <div className="max-w-7xl mx-auto space-y-5">

                {/* Frontend Panel */}
                <Card className="border-violet-200 shadow-sm overflow-hidden">
                  <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-violet-50 to-pink-50 border-b border-violet-100">
                    <div className="flex items-center gap-3">
                      <div className="bg-gradient-to-br from-violet-500 to-pink-500 p-2 rounded-lg">
                        <Sparkles size={18} className="text-white" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <div className="font-bold text-gray-900">Frontend (Knack AI)</div>
                          <span className="bg-violet-100 text-violet-700 border border-violet-200 text-[10px] font-medium px-1.5 py-0.5 rounded-full">React · TypeScript · Tailwind · 5 pages</span>
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">AI-generated, deployable in minutes</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5 text-xs text-green-700 bg-green-50 border border-green-200 px-2.5 py-1.5 rounded-lg font-medium">
                        <CheckCircle2 size={12} /> Deployed
                      </div>
                      <Link href="/app/ai/1/live">
                        <Button variant="outline" size="sm" className="gap-2"><MonitorPlay size={13} /> View Live App</Button>
                      </Link>
                      <Button size="sm" className="gap-2 bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-700 hover:to-pink-700 text-white border-0" onClick={() => setActiveTab("frontend")}>
                        <Sparkles size={13} /> Edit in AI Chat
                      </Button>
                    </div>
                  </div>
                  <div className="flex bg-white">
                    {/* Left: 16:9 constrained mini browser preview */}
                    <div className="shrink-0 border-r border-gray-200" style={{ width: 260 }}>
                      <div className="bg-gray-100 px-3 py-1.5 flex items-center gap-2 border-b border-gray-200">
                        <div className="flex gap-1"><div className="w-2 h-2 rounded-full bg-red-400" /><div className="w-2 h-2 rounded-full bg-yellow-400" /><div className="w-2 h-2 rounded-full bg-green-400" /></div>
                        <div className="flex-1 bg-white rounded text-[9px] text-gray-400 px-2 py-0.5 truncate">apps.knack.com/patient-portal</div>
                      </div>
                      <div className="bg-white flex" style={{ height: 145 }}>
                        <div className="w-20 bg-gray-50 border-r flex flex-col py-2 shrink-0">
                          <div className="px-2 mb-1.5">
                            <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center mb-0.5"><span className="text-white text-[6px] font-bold">AH</span></div>
                            <div className="text-[6px] font-semibold text-gray-700 leading-tight">Acme Healthcare</div>
                            <div className="text-[5px] text-gray-400">Patient Portal</div>
                          </div>
                          {[{ label: "Dashboard", active: true }, { label: "Appointments" }, { label: "Prescriptions" }, { label: "Refills" }, { label: "Messages" }].map((item) => (
                            <div key={item.label} className={`mx-1 px-1 py-0.5 rounded text-[6px] mb-0.5 font-medium ${item.active ? "bg-blue-500 text-white" : "text-gray-500"}`}>{item.label}</div>
                          ))}
                        </div>
                        <div className="flex-1 p-2 overflow-hidden">
                          <div className="text-[7px] font-bold text-gray-800 mb-0.5">Welcome back, Sarah</div>
                          <div className="text-[5px] text-gray-400 mb-1.5">Health summary — May 27, 2026</div>
                          <div className="bg-red-50 border border-red-200 rounded px-1 py-0.5 mb-1.5 flex items-center gap-1">
                            <div className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                            <span className="text-[5px] text-red-700 font-medium truncate">Refill needed: Atorvastatin 20mg</span>
                          </div>
                          <div className="grid grid-cols-3 gap-1 mb-1.5">
                            {[{ n: "2", l: "Appts" }, { n: "4", l: "Rx" }, { n: "1", l: "Msgs" }].map((s) => (
                              <div key={s.l} className="bg-gray-50 rounded p-0.5 text-center">
                                <div className="text-[8px] font-bold text-gray-800">{s.n}</div>
                                <div className="text-[5px] text-gray-400">{s.l}</div>
                              </div>
                            ))}
                          </div>
                          <div className="bg-blue-500 rounded p-1">
                            <div className="text-[5px] font-semibold text-blue-100 uppercase tracking-wide mb-0.5">Next Appointment</div>
                            <div className="text-[6px] font-bold text-white">Dr. Elena Reyes</div>
                            <div className="text-[5px] text-blue-200">Internal Medicine · Jun 3</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right: frontend metadata */}
                    <div className="flex-1 p-4 flex flex-col justify-between">
                      <div>
                        <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-2.5">Generated Pages — 5</div>
                        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
                          {[
                            { name: "Dashboard", role: "All users", route: "/" },
                            { name: "My Appointments", role: "Patients", route: "/appointments" },
                            { name: "My Prescriptions", role: "Patients", route: "/prescriptions" },
                            { name: "Refill Requests", role: "Patients", route: "/refills" },
                            { name: "Messages", role: "All users", route: "/messages" },
                          ].map((p) => (
                            <div key={p.name} className="flex items-center gap-1.5 min-w-0">
                              <CheckCircle2 size={10} className="text-green-500 shrink-0" />
                              <span className="text-xs text-gray-800 font-medium truncate">{p.name}</span>
                              <span className="text-[10px] text-gray-400 ml-auto shrink-0">{p.role}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="border-t pt-3 flex items-center gap-5 flex-wrap">
                        <div className="text-[10px] text-gray-500">Stack <span className="font-medium text-gray-700 ml-1">React · TypeScript · Tailwind</span></div>
                        <div className="text-[10px] text-gray-500">AI <span className="font-medium text-gray-700 ml-1">Claude Sonnet 4</span></div>
                        <div className="text-[10px] text-gray-500">Build time <span className="font-medium text-gray-700 ml-1">~4 min</span></div>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Main grid */}
                <div className="grid grid-cols-3 gap-5">
                  <div className="col-span-2 space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 mb-3">Backend — Knack (Live)</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { icon: Database, label: "5 Tables", sub: "Patients · Appointments · Staff · Prescriptions · Refills", color: "text-blue-600 bg-blue-50" },
                          { icon: Zap, label: "5 Workflows", sub: "Reminder · Approval · Welcome · Notify · Sync", color: "text-yellow-600 bg-yellow-50" },
                          { icon: Users, label: "3 Roles", sub: "Patients · Staff · Admin", color: "text-purple-600 bg-purple-50" },
                          { icon: Shield, label: "HIPAA Active", sub: "US-East · AES-256 · BAA included", color: "text-green-600 bg-green-50" },
                        ].map((item) => (
                          <div key={item.label} className="flex items-center gap-3 border border-gray-200 rounded-xl p-3.5 bg-white">
                            <div className={`p-2 rounded-lg ${item.color} shrink-0`}><item.icon size={14} /></div>
                            <div className="min-w-0">
                              <div className="font-semibold text-sm text-gray-900">{item.label}</div>
                              <div className="text-[11px] text-gray-500 truncate">{item.sub}</div>
                            </div>
                            <CheckCircle2 size={12} className="ml-auto text-green-400 shrink-0" />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 mb-3">Generated Pages</h3>
                      <Card className="border-gray-200 shadow-sm">
                        <CardContent className="p-0">
                          {[
                            { name: "Dashboard", route: "/", role: "All users" },
                            { name: "My Appointments", route: "/appointments", role: "Patients" },
                            { name: "My Prescriptions", route: "/prescriptions", role: "Patients" },
                            { name: "Refill Requests", route: "/refills", role: "Patients" },
                            { name: "Messages", route: "/messages", role: "All users" },
                          ].map((page, i) => (
                            <div key={i} className="flex items-center gap-3 px-4 py-2.5 border-b last:border-0 hover:bg-gray-50 transition-colors">
                              <CheckCircle2 size={12} className="text-green-500 shrink-0" />
                              <span className="text-sm font-medium text-gray-900 flex-1">{page.name}</span>
                              <span className="font-mono text-xs text-gray-400">{page.route}</span>
                              <span className="text-[10px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full shrink-0">{page.role}</span>
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  <div className="col-span-1 flex flex-col gap-4">
                    <Card className="border-gray-200 shadow-sm">
                      <CardHeader className="bg-gray-50/50 border-b pb-3 pt-4 px-4">
                        <CardTitle className="flex items-center text-sm gap-2 text-gray-800">
                          <Rocket className="h-4 w-4 text-blue-500" /> Deployment & Security
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-3 px-4 pb-4 space-y-3">
                        <div className="flex items-center gap-2 p-2.5 bg-green-50 rounded-lg border border-green-200">
                          <CheckCircle2 size={13} className="text-green-600 shrink-0" />
                          <div>
                            <div className="text-xs font-semibold text-green-800">Production — Live</div>
                            <div className="text-[10px] text-green-600">Deployed 4 min ago</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 p-2 bg-green-50/60 rounded-lg border border-green-100">
                          <Shield size={12} className="text-green-600 shrink-0" />
                          <span className="text-xs font-medium text-green-700">HIPAA Compliant</span>
                        </div>
                        {[{ l: "Region", v: "US-East (HIPAA)" }, { l: "BAA", v: "Active" }, { l: "SSL", v: "Valid" }, { l: "Uptime", v: "99.98%" }].map((r) => (
                          <div key={r.l} className="flex items-center justify-between">
                            <span className="text-gray-500 text-xs">{r.l}</span>
                            <span className="font-medium text-gray-800 text-xs">{r.v}</span>
                          </div>
                        ))}
                        <div className="border-t pt-2.5 space-y-2">
                          <div>
                            <div className="text-[10px] text-gray-400 mb-0.5">Production URL</div>
                            <Link href="/app/ai/1/live" className="text-xs font-medium text-blue-600 hover:underline block">apps.knack.com/patient-portal</Link>
                          </div>
                          <div>
                            <div className="text-[10px] text-gray-400 mb-0.5">Last Deployed</div>
                            <div className="text-xs text-gray-700">4 minutes ago via Knack AI</div>
                          </div>
                        </div>
                        <button onClick={() => setActiveTab("deployments")} className="text-xs text-primary font-medium hover:underline">View Audit Log</button>
                      </CardContent>
                    </Card>

                    <Card className="border-gray-200 shadow-sm flex-1">
                      <CardContent className="pt-4 px-4 pb-4 space-y-2.5">
                        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">App Stats</div>
                        {[
                          { label: "Records", value: "379" },
                          { label: "Storage", value: "14 MB" },
                          { label: "Tasks run", value: "2,450" },
                          { label: "Uptime", value: "99.98%" },
                        ].map((s) => (
                          <div key={s.label} className="flex justify-between text-sm">
                            <span className="text-gray-500">{s.label}</span>
                            <span className="font-semibold text-gray-900">{s.value}</span>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Bottom: Integrations + Recent Activity */}
                <div className="grid grid-cols-3 gap-5">
                  <Card className="col-span-2 border-gray-200 shadow-sm">
                    <CardHeader className="bg-gray-50/50 border-b pb-3 pt-4 px-5">
                      <CardTitle className="flex items-center justify-between text-sm text-gray-800">
                        <span className="flex items-center gap-2"><Plug className="h-4 w-4 text-gray-500" /> Integrations</span>
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-normal text-gray-400">6 connected · 9 available</span>
                          <button className="text-[10px] text-primary font-semibold hover:underline" onClick={() => { setActiveDataSection("integrations"); setActiveTab("data"); }}>Manage</button>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="grid grid-cols-3 divide-x divide-gray-100">
                        {([
                          { logo: <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0"><rect width="36" height="36" rx="6" fill="#E31837"/><text x="18" y="25" textAnchor="middle" fontSize="14" fontWeight="800" fill="white" fontFamily="Arial">E</text></svg>, name: "Epic Systems", desc: "EHR patient records & scheduling" },
                          { logo: <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0"><rect width="36" height="36" rx="6" fill="#F22F46"/><text x="18" y="25" textAnchor="middle" fontSize="14" fontWeight="800" fill="white" fontFamily="Arial">T</text></svg>, name: "Twilio", desc: "Appointment reminders & 2FA" },
                          { logo: <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0"><rect width="36" height="36" rx="6" fill="#635BFF"/><text x="18" y="25" textAnchor="middle" fontSize="14" fontWeight="800" fill="white" fontFamily="Arial">S</text></svg>, name: "Stripe", desc: "Co-pay collection & billing portal" },
                          { logo: <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0"><rect width="36" height="36" rx="6" fill="#1A82E2"/><text x="18" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill="white" fontFamily="Arial">SG</text></svg>, name: "SendGrid", desc: "Transactional patient emails" },
                          { logo: <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0"><rect width="36" height="36" rx="6" fill="#4A154B"/><g transform="translate(8,8)"><rect x="0" y="8" width="4" height="9" rx="2" fill="#E01E5A"/><rect x="6" y="0" width="4" height="15" rx="2" fill="#36C5F0"/><rect x="12" y="5" width="4" height="12" rx="2" fill="#2EB67D"/><rect x="0" y="0" width="4" height="6" rx="2" fill="#ECB22E"/></g></svg>, name: "Slack", desc: "Staff alerts & care team pings" },
                          { logo: <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0"><rect width="36" height="36" rx="6" fill="#24292e"/><path d="M18 6a12 12 0 00-3.793 23.4c.6.11.82-.26.82-.577v-2.234c-3.338.727-4.042-1.415-4.042-1.415-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.204.085 1.838 1.236 1.838 1.236 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.762-1.605-2.665-.303-5.467-1.332-5.467-5.93 0-1.31.469-2.381 1.236-3.22-.124-.304-.535-1.527.117-3.18 0 0 1.008-.322 3.3 1.23A11.51 11.51 0 0118 12.34c1.02.005 2.047.138 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.876.118 3.18.77.839 1.235 1.91 1.235 3.22 0 4.61-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .32.218.694.825.576A12.002 12.002 0 0018 6z" fill="white"/></svg>, name: "GitHub", desc: "CI/CD & deployment triggers" },
                        ] as { logo: React.ReactNode; name: string; desc: string }[]).map((intg) => (
                          <div key={intg.name} className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50/60 transition-colors">
                            {intg.logo}
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-semibold text-gray-900">{intg.name}</span>
                                <span className="inline-flex items-center gap-1 text-[9px] font-medium text-green-700 bg-green-50 border border-green-200 rounded-full px-1.5 py-0.5"><span className="w-1 h-1 rounded-full bg-green-500 inline-block" />Connected</span>
                              </div>
                              <div className="text-[10px] text-gray-400 truncate mt-0.5">{intg.desc}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="col-span-1 border-gray-200 shadow-sm">
                    <CardHeader className="bg-gray-50/50 border-b pb-3 pt-4 px-4">
                      <CardTitle className="text-sm text-gray-800 flex items-center gap-2">
                        <Activity className="h-4 w-4 text-gray-500" /> Recent Activity
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      {[
                        { icon: Sparkles, ib: "bg-violet-100", ic: "text-violet-600", title: "Appointment card updated via Knack AI", time: "Just now" },
                        { icon: Zap, ib: "bg-yellow-100", ic: "text-yellow-600", title: "Refill approval workflow added", time: "1 min ago" },
                        { icon: Database, ib: "bg-blue-100", ic: "text-blue-600", title: "Refill Requests schema updated", time: "1 min ago" },
                        { icon: CheckCircle2, ib: "bg-green-100", ic: "text-green-600", title: "App built and deployed by Knack AI", time: "4 min ago" },
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-3 px-4 py-3 border-b last:border-0 hover:bg-gray-50 transition-colors">
                          <div className={`${item.ib} p-1.5 rounded-full shrink-0 mt-0.5`}><item.icon className={`h-3 w-3 ${item.ic}`} /></div>
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-gray-900 leading-snug">{item.title}</p>
                            <p className="text-[10px] text-gray-400 mt-0.5">{item.time}</p>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

              </div>
            )}

            {activeTab === "overview" && activeOverviewSection === "activity" && (
              <div className="max-w-4xl mx-auto space-y-6">
                <h2 className="text-xl font-bold text-gray-900">Activity</h2>
                <Card className="border-gray-200 shadow-sm">
                  <CardContent className="p-0">
                    {[
                      { icon: Sparkles, ib: "bg-violet-100", ic: "text-violet-600", title: "Appointment card styled via Knack AI", detail: "Blue card + Get Directions button", actor: "Knack AI", time: "Just now" },
                      { icon: Database, ib: "bg-blue-100", ic: "text-blue-600", title: "Schema updated — Refill Requests", detail: "Approval Status, Reviewed By fields added", actor: "Knack AI", time: "1 min ago" },
                      { icon: Zap, ib: "bg-yellow-100", ic: "text-yellow-600", title: "Refill approval workflow created", detail: "Two-step physician approval chain", actor: "Knack AI", time: "1 min ago" },
                      { icon: CheckCircle2, ib: "bg-green-100", ic: "text-green-600", title: "App built from description", detail: "5 tables · 3 roles · 5 pages · 3 workflows", actor: "Knack AI", time: "4 min ago" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-4 px-5 py-4 border-b last:border-0 hover:bg-gray-50 transition-colors">
                        <div className={`${item.ib} p-2 rounded-full shrink-0`}><item.icon className={`h-4 w-4 ${item.ic}`} /></div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">{item.title}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{item.detail}</p>
                          <p className="text-xs text-gray-400 mt-1">{item.actor} · {item.time}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            )}

            {/* DATA & WORKFLOWS */}
            {activeTab === "data" && !activeTable && activeDataSection === "tables" && (
              <div className="max-w-4xl mx-auto space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Tables</h2>
                  <Button size="sm" variant="outline" className="gap-1.5 text-xs"><Plus size={12} /> Add Table</Button>
                </div>
                <Card className="border-gray-200 shadow-sm">
                  <CardContent className="p-0">
                    {Object.entries(PP_TABLES).map(([name, tbl], i) => (
                      <div key={name} onClick={() => setActiveTable(name)}
                        className="flex items-center gap-4 px-5 py-4 border-b last:border-0 hover:bg-gray-50 cursor-pointer transition-colors group">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0"><Table size={15} className="text-blue-600" /></div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-900">{name}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{tbl.description}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-medium text-gray-700">{tbl.records} records</p>
                          <p className="text-xs text-gray-400">{tbl.fields.length} fields</p>
                        </div>
                        <ChevronRight size={15} className="text-gray-300 group-hover:text-gray-500 shrink-0 transition-colors" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "data" && activeTable && PP_TABLES[activeTable] && (
              <div className="max-w-4xl mx-auto space-y-4">
                <button onClick={() => setActiveTable(null)} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
                  <ArrowLeft size={13} /> Tables
                </button>
                <div className="flex items-center justify-between">
                  <div><h2 className="text-xl font-bold text-gray-900">{activeTable}</h2><p className="text-sm text-gray-500 mt-0.5">{PP_TABLES[activeTable].description}</p></div>
                  <Button size="sm" variant="outline" className="gap-1.5 text-xs"><Plus size={12} /> Add Field</Button>
                </div>
                <Card className="border-gray-200 shadow-sm">
                  <CardHeader className="border-b py-3 px-5 bg-gray-50/50">
                    <div className="grid grid-cols-3 gap-4">
                      <span className="text-xs font-semibold text-gray-500 uppercase">Field Name</span>
                      <span className="text-xs font-semibold text-gray-500 uppercase">Type</span>
                      <span className="text-xs font-semibold text-gray-500 uppercase">Required</span>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    {PP_TABLES[activeTable].fields.map((f) => (
                      <div key={f.name} className="grid grid-cols-3 gap-4 px-5 py-3 border-b last:border-0 hover:bg-gray-50 transition-colors items-center">
                        <span className="text-sm font-medium text-gray-800">{f.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded border font-medium w-fit ${fieldTypeBadge(f.type)}`}>{f.type}</span>
                        <span>{f.required ? <CheckCircle2 size={14} className="text-green-500" /> : <span className="text-gray-300 text-xs">—</span>}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "data" && activeDataSection === "user-roles" && (
              <div className="max-w-4xl mx-auto space-y-4">
                <h2 className="text-xl font-bold text-gray-900">User Roles</h2>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { name: "Patients", users: 47, desc: "Self-registered patient accounts", color: "border-blue-200 bg-blue-50", tc: "text-blue-700" },
                    { name: "Staff", users: 18, desc: "Physicians, nurses, and clinical staff", color: "border-green-200 bg-green-50", tc: "text-green-700" },
                    { name: "Admin", users: 3, desc: "Full administrative access", color: "border-purple-200 bg-purple-50", tc: "text-purple-700" },
                  ].map((r) => (
                    <Card key={r.name} className={`border-2 ${r.color}`}>
                      <CardContent className="p-4">
                        <div className={`text-lg font-bold ${r.tc} mb-1`}>{r.name}</div>
                        <div className="text-sm text-gray-600 mb-3">{r.desc}</div>
                        <div className="text-2xl font-bold text-gray-900">{r.users}</div>
                        <div className="text-xs text-gray-400">users</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "data" && activeDataSection === "workflows" && (
              <div className="max-w-4xl mx-auto space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Workflows</h2>
                  <Button size="sm" variant="outline" className="gap-1.5 text-xs"><Plus size={12} /> Add Workflow</Button>
                </div>
                <Card className="border-gray-200 shadow-sm">
                  <CardContent className="p-0">
                    {[
                      { name: "Appointment Reminder Email", trigger: "24h before appointment", status: "Active", runs: 312 },
                      { name: "Refill Request Notification", trigger: "Refill Request submitted", status: "Active", runs: 4 },
                      { name: "New Patient Welcome", trigger: "Patient account created", status: "Active", runs: 47 },
                      { name: "Refill Approval Chain", trigger: "Refill Request status = Pending", status: "Active", runs: 4 },
                      { name: "Appointment Cancellation Notice", trigger: "Appointment status = Cancelled", status: "Active", runs: 8 },
                    ].map((w, i) => (
                      <div key={i} className="flex items-center gap-4 px-5 py-4 border-b last:border-0 hover:bg-gray-50 transition-colors">
                        <div className="w-8 h-8 rounded-lg bg-yellow-50 flex items-center justify-center shrink-0"><Zap size={15} className="text-yellow-600" /></div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-900">{w.name}</p>
                          <p className="text-xs text-gray-400 mt-0.5">Trigger: {w.trigger}</p>
                        </div>
                        <span className="text-[10px] bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full font-medium">{w.status}</span>
                        <span className="text-xs text-gray-400">{w.runs} runs</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "data" && activeDataSection === "permissions" && (
              <div className="max-w-4xl mx-auto space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Permissions</h2>
                  <p className="text-sm text-gray-400 mt-0.5">Control which roles can view, create, edit, or delete each object</p>
                </div>
                {[
                  { obj: "Patients", icon: Users, rows: [
                    { role: "Patients", roleColor: "bg-blue-50 text-blue-700 border-blue-200", view: true, create: false, edit: "own", del: false },
                    { role: "Staff", roleColor: "bg-green-50 text-green-700 border-green-200", view: true, create: true, edit: true, del: false },
                    { role: "Admin", roleColor: "bg-purple-50 text-purple-700 border-purple-200", view: true, create: true, edit: true, del: true },
                  ]},
                  { obj: "Appointments", icon: Calendar, rows: [
                    { role: "Patients", roleColor: "bg-blue-50 text-blue-700 border-blue-200", view: "own", create: true, edit: "own", del: false },
                    { role: "Staff", roleColor: "bg-green-50 text-green-700 border-green-200", view: true, create: true, edit: true, del: false },
                    { role: "Admin", roleColor: "bg-purple-50 text-purple-700 border-purple-200", view: true, create: true, edit: true, del: true },
                  ]},
                  { obj: "Prescriptions", icon: Pill, rows: [
                    { role: "Patients", roleColor: "bg-blue-50 text-blue-700 border-blue-200", view: "own", create: false, edit: false, del: false },
                    { role: "Staff", roleColor: "bg-green-50 text-green-700 border-green-200", view: true, create: true, edit: true, del: false },
                    { role: "Admin", roleColor: "bg-purple-50 text-purple-700 border-purple-200", view: true, create: true, edit: true, del: true },
                  ]},
                  { obj: "Refill Requests", icon: RefreshCw, rows: [
                    { role: "Patients", roleColor: "bg-blue-50 text-blue-700 border-blue-200", view: "own", create: true, edit: "own", del: false },
                    { role: "Staff", roleColor: "bg-green-50 text-green-700 border-green-200", view: true, create: false, edit: true, del: false },
                    { role: "Admin", roleColor: "bg-purple-50 text-purple-700 border-purple-200", view: true, create: true, edit: true, del: true },
                  ]},
                  { obj: "Messages", icon: MessageSquare, rows: [
                    { role: "Patients", roleColor: "bg-blue-50 text-blue-700 border-blue-200", view: "own", create: true, edit: false, del: false },
                    { role: "Staff", roleColor: "bg-green-50 text-green-700 border-green-200", view: true, create: true, edit: true, del: false },
                    { role: "Admin", roleColor: "bg-purple-50 text-purple-700 border-purple-200", view: true, create: true, edit: true, del: true },
                  ]},
                ].map(({ obj, icon: Icon, rows }) => {
                  const PermCell = ({ val }: { val: boolean | string }) => {
                    if (val === false) return <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gray-100 text-gray-300 text-xs font-bold">—</span>;
                    if (val === true) return <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-100"><CheckCircle2 size={13} className="text-green-600" /></span>;
                    return <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-yellow-50 border border-yellow-200 text-yellow-700 text-[9px] font-semibold uppercase tracking-wide">{val}</span>;
                  };
                  return (
                    <Card key={obj} className="border-gray-200 shadow-sm overflow-hidden">
                      <div className="px-5 py-2.5 bg-gray-50 border-b flex items-center gap-2">
                        <Icon size={14} className="text-gray-500" />
                        <h3 className="text-sm font-semibold text-gray-800">{obj}</h3>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead><tr className="border-b bg-gray-50/50">
                            <th className="text-left px-5 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider w-32">Role</th>
                            {["View", "Create", "Edit", "Delete"].map((h) => <th key={h} className="text-center px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">{h}</th>)}
                          </tr></thead>
                          <tbody>
                            {rows.map((r) => (
                              <tr key={r.role} className="border-b last:border-0 hover:bg-gray-50/40 transition-colors">
                                <td className="px-5 py-3"><span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${r.roleColor}`}>{r.role}</span></td>
                                <td className="text-center px-4 py-3"><PermCell val={r.view} /></td>
                                <td className="text-center px-4 py-3"><PermCell val={r.create} /></td>
                                <td className="text-center px-4 py-3"><PermCell val={r.edit} /></td>
                                <td className="text-center px-4 py-3"><PermCell val={r.del} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}

            {activeTab === "data" && activeDataSection === "api-keys" && (
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">API Keys</h2>
                    <p className="text-sm text-gray-400 mt-0.5">Authenticate external services and integrations against your Knack app</p>
                  </div>
                  <Button size="sm" className="gap-1.5 text-xs bg-primary hover:bg-primary/90"><Plus size={13} /> Generate Key</Button>
                </div>

                <Card className="border-gray-200 shadow-sm overflow-hidden">
                  <div className="px-5 py-2.5 bg-gray-50 border-b">
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Active Keys</h3>
                  </div>
                  {[
                    { name: "Production — Epic EHR Sync", key: "knk_live_8f2a...c94e", scopes: ["records:read", "records:write"], created: "Jan 14, 2025", lastUsed: "Just now" },
                    { name: "Twilio Webhook Handler", key: "knk_live_3d1b...7a2f", scopes: ["records:read", "workflows:trigger"], created: "Feb 3, 2025", lastUsed: "2 min ago" },
                    { name: "Stripe Billing Integration", key: "knk_live_a9c4...1e3d", scopes: ["records:read", "records:write"], created: "Mar 1, 2025", lastUsed: "1 hour ago" },
                    { name: "GitHub Actions CI Deploy", key: "knk_live_7e5f...0b8c", scopes: ["app:deploy"], created: "Jan 14, 2025", lastUsed: "Yesterday" },
                  ].map((k) => (
                    <div key={k.name} className="flex items-start gap-4 px-5 py-4 border-b last:border-0 hover:bg-gray-50/60 transition-colors">
                      <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center shrink-0 mt-0.5">
                        <Key size={14} className="text-gray-300" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-semibold text-gray-900">{k.name}</span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-medium text-green-700 bg-green-50 border border-green-200 rounded-full px-2 py-0.5"><span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />Active</span>
                        </div>
                        <div className="flex items-center gap-3 mb-2">
                          <code className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-mono">{k.key}</code>
                          <button className="text-[10px] text-primary hover:underline font-medium">Copy</button>
                        </div>
                        <div className="flex items-center gap-3">
                          {k.scopes.map((s) => <span key={s} className="text-[9px] font-semibold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded uppercase tracking-wide">{s}</span>)}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-[10px] text-gray-400 mb-0.5">Created {k.created}</div>
                        <div className="text-[10px] text-gray-400">Last used {k.lastUsed}</div>
                        <button className="mt-2 text-[10px] text-red-500 hover:underline font-medium">Revoke</button>
                      </div>
                    </div>
                  ))}
                </Card>

                <Card className="border-gray-200 shadow-sm overflow-hidden">
                  <div className="px-5 py-2.5 bg-gray-50 border-b">
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Read-only Keys</h3>
                  </div>
                  {[
                    { name: "Analytics Dashboard Reader", key: "knk_ro_2c6d...f1a9", scopes: ["records:read"], created: "Apr 5, 2025", lastUsed: "3 days ago" },
                  ].map((k) => (
                    <div key={k.name} className="flex items-start gap-4 px-5 py-4 border-b last:border-0 hover:bg-gray-50/60 transition-colors">
                      <div className="w-8 h-8 rounded-lg bg-gray-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Key size={14} className="text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-semibold text-gray-900">{k.name}</span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-full px-2 py-0.5">Read-only</span>
                        </div>
                        <div className="flex items-center gap-3 mb-2">
                          <code className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-mono">{k.key}</code>
                          <button className="text-[10px] text-primary hover:underline font-medium">Copy</button>
                        </div>
                        <div className="flex items-center gap-3">
                          {k.scopes.map((s) => <span key={s} className="text-[9px] font-semibold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded uppercase tracking-wide">{s}</span>)}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-[10px] text-gray-400 mb-0.5">Created {k.created}</div>
                        <div className="text-[10px] text-gray-400">Last used {k.lastUsed}</div>
                        <button className="mt-2 text-[10px] text-red-500 hover:underline font-medium">Revoke</button>
                      </div>
                    </div>
                  ))}
                </Card>

                <Card className="border-orange-100 bg-orange-50/40 shadow-sm p-4 flex items-start gap-3">
                  <AlertTriangle size={15} className="text-orange-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-orange-700">Never expose API keys in client-side code or public repositories. All keys are HIPAA-scoped and inherit your app's data access controls.</p>
                </Card>
              </div>
            )}

            {activeTab === "data" && activeDataSection === "integrations" && (() => {
              type Intg = { logo: React.ReactNode; name: string; desc: string; connected: boolean; since?: string };
              const IntgRow = ({ logo, name, desc, connected, since }: Intg) => (
                <div className="flex items-center gap-4 px-5 py-3.5 border-b last:border-0 hover:bg-gray-50/60 transition-colors group">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border border-gray-100 shadow-sm bg-white overflow-hidden">
                    {logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-900">{name}</span>
                      {connected
                        ? <span className="inline-flex items-center gap-1 text-[10px] font-medium text-green-700 bg-green-50 border border-green-200 rounded-full px-2 py-0.5"><span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />Connected</span>
                        : <span className="inline-flex items-center gap-1 text-[10px] font-medium text-gray-500 bg-gray-50 border border-gray-200 rounded-full px-2 py-0.5">Not connected</span>
                      }
                    </div>
                    <div className="text-xs text-gray-400 truncate">{connected && since ? `Connected ${since} · ` : ""}{desc}</div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {!connected && <Button variant="outline" size="sm" className="text-xs h-7 px-3">Connect</Button>}
                    <button className="w-7 h-7 flex items-center justify-center rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors" title={`Configure ${name}`}>
                      <Settings size={14} />
                    </button>
                  </div>
                </div>
              );

              const sections: Array<{ label: string; items: Intg[] }> = [
                {
                  label: "Healthcare",
                  items: [
                    {
                      logo: <svg viewBox="0 0 36 36" className="w-6 h-6"><rect width="36" height="36" rx="6" fill="#E31837"/><text x="18" y="25" textAnchor="middle" fontSize="14" fontWeight="800" fill="white" fontFamily="Arial">E</text></svg>,
                      name: "Epic Systems",
                      desc: "EHR patient records, scheduling & clinical data sync",
                      connected: true, since: "Jan 2025",
                    },
                    {
                      logo: <svg viewBox="0 0 36 36" className="w-6 h-6"><rect width="36" height="36" rx="6" fill="#003087"/><text x="18" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill="white" fontFamily="Arial">HL7</text></svg>,
                      name: "HL7 FHIR",
                      desc: "FHIR R4 standard — interoperable health data exchange",
                      connected: true, since: "Jan 2025",
                    },
                    {
                      logo: <svg viewBox="0 0 36 36" className="w-6 h-6"><rect width="36" height="36" rx="6" fill="#00A3E0"/><text x="18" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill="white" fontFamily="Arial">DS</text></svg>,
                      name: "DrChrono",
                      desc: "EHR, e-prescriptions and patient intake forms",
                      connected: false,
                    },
                    {
                      logo: <svg viewBox="0 0 36 36" className="w-6 h-6"><rect width="36" height="36" rx="6" fill="#F5A623"/><text x="18" y="25" textAnchor="middle" fontSize="11" fontWeight="800" fill="white" fontFamily="Arial">ZH</text></svg>,
                      name: "Zocdoc",
                      desc: "Online appointment booking and patient intake",
                      connected: false,
                    },
                  ],
                },
                {
                  label: "Communications & Payments",
                  items: [
                    {
                      logo: <svg viewBox="0 0 36 36" className="w-6 h-6"><rect width="36" height="36" rx="6" fill="#F22F46"/><path d="M10 10h16v16H10z" fill="none"/><text x="18" y="25" textAnchor="middle" fontSize="14" fontWeight="800" fill="white" fontFamily="Arial">T</text></svg>,
                      name: "Twilio",
                      desc: "SMS appointment reminders, 2FA and patient alerts",
                      connected: true, since: "Feb 2025",
                    },
                    {
                      logo: <svg viewBox="0 0 36 36" className="w-6 h-6"><rect width="36" height="36" rx="6" fill="#1A82E2"/><text x="18" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill="white" fontFamily="Arial">SG</text></svg>,
                      name: "SendGrid",
                      desc: "Transactional email — notifications, summaries, recalls",
                      connected: true, since: "Feb 2025",
                    },
                    {
                      logo: <svg viewBox="0 0 36 36" className="w-6 h-6"><rect width="36" height="36" rx="6" fill="#635BFF"/><text x="18" y="25" textAnchor="middle" fontSize="14" fontWeight="800" fill="white" fontFamily="Arial">S</text></svg>,
                      name: "Stripe",
                      desc: "Co-pay collection, billing portal and invoicing",
                      connected: true, since: "Mar 2025",
                    },
                    {
                      logo: <svg viewBox="0 0 36 36" className="w-6 h-6"><rect width="36" height="36" rx="6" fill="#003087"/><text x="18" y="25" textAnchor="middle" fontSize="9" fontWeight="700" fill="white" fontFamily="Arial">PayPal</text></svg>,
                      name: "PayPal",
                      desc: "Alternative payment method for patient billing",
                      connected: false,
                    },
                  ],
                },
                {
                  label: "Productivity & SaaS",
                  items: [
                    {
                      logo: <svg viewBox="0 0 36 36" className="w-6 h-6"><rect width="36" height="36" rx="6" fill="#4A154B"/><g transform="translate(8,8)"><rect x="0" y="8" width="4" height="9" rx="2" fill="#E01E5A"/><rect x="6" y="0" width="4" height="15" rx="2" fill="#36C5F0"/><rect x="12" y="5" width="4" height="12" rx="2" fill="#2EB67D"/><rect x="0" y="0" width="4" height="6" rx="2" fill="#ECB22E"/></g></svg>,
                      name: "Slack",
                      desc: "Staff alerts, on-call notifications and care team pings",
                      connected: true, since: "Feb 2025",
                    },
                    {
                      logo: <svg viewBox="0 0 36 36" className="w-6 h-6"><rect width="36" height="36" rx="6" fill="#0052CC"/><text x="18" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill="white" fontFamily="Arial">SF</text></svg>,
                      name: "Salesforce",
                      desc: "Sync patient leads, referrals and provider CRM data",
                      connected: false,
                    },
                    {
                      logo: <svg viewBox="0 0 36 36" className="w-6 h-6"><rect width="36" height="36" rx="6" fill="#FF4A00"/><text x="18" y="25" textAnchor="middle" fontSize="14" fontWeight="800" fill="white" fontFamily="Arial">Z</text></svg>,
                      name: "Zapier",
                      desc: "Automate workflows across 6,000+ apps without code",
                      connected: false,
                    },
                    {
                      logo: <svg viewBox="0 0 36 36" className="w-6 h-6"><rect width="36" height="36" rx="6" fill="#0078D4"/><text x="18" y="25" textAnchor="middle" fontSize="14" fontWeight="700" fill="white" fontFamily="Arial">M</text></svg>,
                      name: "Microsoft Teams",
                      desc: "Care team messaging and video telehealth sessions",
                      connected: false,
                    },
                  ],
                },
                {
                  label: "Developer & Infrastructure",
                  items: [
                    {
                      logo: <div className="w-full h-full flex items-center justify-center bg-gray-900 rounded-lg"><Github size={18} className="text-white" /></div>,
                      name: "GitHub",
                      desc: "Source control, CI/CD and automated deployment triggers",
                      connected: true, since: "Jan 2025",
                    },
                    {
                      logo: <svg viewBox="0 0 36 36" className="w-6 h-6"><rect width="36" height="36" rx="6" fill="#FF9900"/><text x="18" y="25" textAnchor="middle" fontSize="10" fontWeight="800" fill="white" fontFamily="Arial">AWS</text></svg>,
                      name: "AWS S3",
                      desc: "HIPAA-compliant document and imaging file storage",
                      connected: true, since: "Jan 2025",
                    },
                    {
                      logo: <svg viewBox="0 0 36 36" className="w-6 h-6"><rect width="36" height="36" rx="6" fill="#4285F4"/><text x="18" y="25" textAnchor="middle" fontSize="10" fontWeight="700" fill="white" fontFamily="Arial">GCP</text></svg>,
                      name: "Google Cloud",
                      desc: "Cloud storage and Vision API for document scanning",
                      connected: false,
                    },
                  ],
                },
              ];

              return (
                <div className="max-w-4xl mx-auto space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Integrations</h2>
                      <p className="text-sm text-gray-400 mt-0.5">6 connected · 9 available</p>
                    </div>
                    <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                      <ExternalLink size={13} /> Browse marketplace
                    </Button>
                  </div>
                  {sections.map((sec) => (
                    <Card key={sec.label} className="border-gray-200 shadow-sm overflow-hidden">
                      <div className="px-5 py-2.5 bg-gray-50 border-b flex items-center justify-between">
                        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{sec.label}</h3>
                        <span className="text-[10px] text-gray-400">{sec.items.filter((i) => i.connected).length}/{sec.items.length} connected</span>
                      </div>
                      <div>
                        {sec.items.map((item) => <IntgRow key={item.name} {...item} />)}
                      </div>
                    </Card>
                  ))}
                </div>
              );
            })()}

            {/* DEPLOYMENTS */}
            {activeTab === "deployments" && (
              <div className="max-w-4xl mx-auto space-y-6">
                <h2 className="text-xl font-bold text-gray-900">Deployments</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="border-green-200 bg-green-50/30 shadow-sm">
                    <CardHeader className="border-b pb-3 bg-green-50/50"><CardTitle className="text-base flex items-center gap-2 text-green-800"><Globe size={15} /> Production</CardTitle></CardHeader>
                    <CardContent className="pt-4 space-y-2.5">
                      <div className="flex items-center gap-2 bg-green-100 rounded-lg p-2.5 border border-green-200">
                        <CheckCircle2 size={14} className="text-green-600 shrink-0" />
                        <div><div className="text-xs font-semibold text-green-800">Healthy · Live</div><div className="text-[10px] text-green-600">apps.knack.com/patient-portal</div></div>
                      </div>
                      {[{ l: "Region", v: "US-East (HIPAA)" }, { l: "Last Deployed", v: "2 hours ago" }, { l: "BAA Status", v: "Active" }, { l: "SSL", v: "Valid — expires Nov 2026" }].map((r) => (
                        <div key={r.l} className="flex justify-between text-xs"><span className="text-gray-500">{r.l}</span><span className="font-medium text-gray-800">{r.v}</span></div>
                      ))}
                      <Link href="/app/ai/1/live">
                        <Button className="w-full mt-3 gap-1.5 bg-primary hover:bg-primary/90 text-xs" size="sm">
                          <MonitorPlay size={12} /> View Live App
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                  <Card className="border-gray-200 shadow-sm">
                    <CardHeader className="border-b pb-3"><CardTitle className="text-base flex items-center gap-2 text-gray-700"><History size={15} /> Deploy History</CardTitle></CardHeader>
                    <CardContent className="p-0">
                      {[
                        { label: "UI: Blue appt card + Get Directions btn", time: "2h ago", who: "Knack AI", ok: true },
                        { label: "Schema: Refill approval fields added", time: "2h ago", who: "Knack AI", ok: true },
                        { label: "Workflows: Approval chain created", time: "2h ago", who: "Knack AI", ok: true },
                        { label: "Initial app build", time: "3h ago", who: "Knack AI", ok: true },
                      ].map((d, i) => (
                        <div key={i} className="flex items-center gap-3 px-4 py-3 border-b last:border-0 text-xs">
                          <CheckCircle2 size={12} className="text-green-500 shrink-0" />
                          <div className="flex-1 min-w-0"><p className="font-medium text-gray-800 truncate">{d.label}</p><p className="text-gray-400">{d.who} · {d.time}</p></div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* SETTINGS */}
            {activeTab === "settings" && (
              <div className="max-w-4xl mx-auto space-y-6">
                <h2 className="text-xl font-bold text-gray-900">Settings</h2>
                <Card className="border-gray-200 shadow-sm">
                  <CardHeader className="border-b"><CardTitle className="text-base text-gray-800">General</CardTitle></CardHeader>
                  <CardContent className="pt-5 space-y-5">
                    {[{ l: "App Name", v: "Patient Portal" }, { l: "App URL", v: "apps.knack.com/patient-portal" }, { l: "Description", v: "HIPAA-compliant patient self-service portal" }].map((r) => (
                      <div key={r.l} className="flex items-center justify-between">
                        <label className="text-sm font-medium text-gray-700">{r.l}</label>
                        <span className="text-sm text-gray-500 bg-gray-50 px-3 py-1.5 rounded border border-gray-200 min-w-[220px] text-right">{r.v}</span>
                      </div>
                    ))}
                    <div className="flex items-center justify-between">
                      <div><label className="text-sm font-medium text-gray-700">HIPAA Compliance Mode</label><p className="text-xs text-gray-400 mt-0.5">Required for healthcare apps</p></div>
                      <Switch checked={hipaaEnabled} onCheckedChange={setHipaaEnabled} />
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-gray-200 shadow-sm">
                  <CardHeader className="border-b"><CardTitle className="text-base text-gray-800 flex items-center gap-2"><Sparkles size={15} className="text-violet-500" /> Knack AI Settings</CardTitle></CardHeader>
                  <CardContent className="pt-5 space-y-4">
                    {[{ l: "AI Model", v: "Claude (latest)" }, { l: "Build mode", v: "Knack AI (in-product)" }, { l: "Auto-deploy on change", v: "Enabled" }].map((r) => (
                      <div key={r.l} className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">{r.l}</span><span className="font-medium text-gray-800">{r.v}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
                <Card className="border-red-100 shadow-sm">
                  <CardHeader className="border-b border-red-100"><CardTitle className="text-base text-red-700 flex items-center gap-2"><AlertTriangle size={15} /> Danger Zone</CardTitle></CardHeader>
                  <CardContent className="pt-4 flex items-center justify-between">
                    <div><div className="text-sm font-medium text-gray-900">Reset App</div><div className="text-xs text-gray-500 mt-0.5">Permanently delete all generated code and deploy history.</div></div>
                    <Button variant="outline" size="sm" className="border-red-200 text-red-600 hover:bg-red-50">Reset</Button>
                  </CardContent>
                </Card>
              </div>
            )}

          </div>
        )}

      </div>
    </AppLayout>
  );
}
