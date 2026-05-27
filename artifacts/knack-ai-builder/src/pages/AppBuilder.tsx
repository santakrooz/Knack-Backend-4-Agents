import React, { useState } from "react";
import { Link } from "wouter";
import { AppLayout, useSidebar } from "@/components/layout/AppLayout";
import { AIChatPanel } from "@/components/chat/AIChatPanel";
import ClaudeCodeModal from "@/components/ClaudeCodeModal";
import SetupWizard from "@/components/SetupWizard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Terminal, Github, Database, Code2, Rocket, ShieldCheck, Activity, Copy,
  Table, Users, Settings2, FileCode2, Zap, Plug, GitCommit, CheckCircle2,
  Clock, ExternalLink, ChevronRight, Lock, MonitorPlay, ArrowLeft, LayoutDashboard,
  GitBranch, BookOpen, Key, Globe, Cpu, FileJson, History, ScrollText,
  UserCog, Link2, AlertTriangle, Layers, Plus, Download, MoreHorizontal, Mail, Eye
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";

type Tab = "overview" | "data" | "frontend" | "deployments" | "settings";
type DataSection = "tables" | "user-roles" | "permissions" | "workflows" | "integrations" | "api-keys" | "schema-export";
type OverviewSection = "overview" | "activity";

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
      { name: "Address", type: "Address" },
      { name: "Insurance Provider", type: "Multiple Choice" },
      { name: "Primary Physician", type: "Connection → Staff" },
      { name: "MRN", type: "Short Text", required: true },
      { name: "Status", type: "Multiple Choice" },
      { name: "Emergency Contact", type: "Short Text" },
      { name: "Allergies", type: "Paragraph Text" },
      { name: "Notes", type: "Paragraph Text" },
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
      { name: "Duration (min)", type: "Number" },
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
      { name: "Start Date", type: "Date" },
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
      { name: "Date Prescribed", type: "Date" },
      { name: "Refills Remaining", type: "Number" },
    ],
    sampleCols: ["Patient", "Medication", "Dosage", "Frequency", "Refills Remaining"],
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
      { name: "Notes", type: "Paragraph Text" },
      { name: "Processed By", type: "Connection → Staff" },
    ],
    sampleCols: ["Patient", "Prescription", "Requested On", "Status"],
    sampleRows: [
      ["James Okafor", "Metformin 500mg", "May 26, 2026", "Pending"],
      ["Sarah Chen", "Lisinopril 10mg", "May 24, 2026", "Approved"],
      ["Maria Santos", "Atorvastatin 20mg", "May 20, 2026", "Denied"],
    ],
  },
};

function fieldTypeBadge(type: string) {
  const t = type.toLowerCase();
  if (t.startsWith("connection")) return "bg-indigo-50 text-indigo-700 border-indigo-200";
  if (t.includes("choice")) return "bg-teal-50 text-teal-700 border-teal-200";
  if (t.includes("date") || t.includes("time")) return "bg-orange-50 text-orange-700 border-orange-200";
  if (t.includes("email")) return "bg-purple-50 text-purple-700 border-purple-200";
  if (t.includes("phone")) return "bg-green-50 text-green-700 border-green-200";
  if (t.includes("number") || t.includes("auto") || t.includes("equation")) return "bg-blue-50 text-blue-700 border-blue-200";
  if (t.includes("yes/no")) return "bg-emerald-50 text-emerald-700 border-emerald-200";
  return "bg-gray-100 text-gray-600 border-gray-200";
}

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

function SidebarItem({
  icon: Icon,
  label,
  active = false,
  sub = false,
  onClick,
  badge,
}: {
  icon?: React.ElementType;
  label: string;
  active?: boolean;
  sub?: boolean;
  onClick?: () => void;
  badge?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-md text-sm transition-colors text-left ${
        sub ? "pl-7" : ""
      } ${
        active
          ? "bg-primary/10 text-primary font-medium"
          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      }`}
    >
      {Icon && <Icon size={15} className={active ? "text-primary" : "text-muted-foreground"} />}
      <span className="flex-1 truncate">{label}</span>
      {badge && (
        <span className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-medium">{badge}</span>
      )}
    </button>
  );
}

function AppContextSidebar({
  activeTab,
  setActiveTab,
  activeDataSection,
  setActiveDataSection,
  activeOverviewSection,
  setActiveOverviewSection,
  activeTable,
  setActiveTable,
}: {
  activeTab: Tab;
  setActiveTab: (t: Tab) => void;
  activeDataSection: DataSection;
  setActiveDataSection: (s: DataSection) => void;
  activeOverviewSection: OverviewSection;
  activeTable: string | null;
  setActiveTable: (t: string | null) => void;
  setActiveOverviewSection: (s: OverviewSection) => void;
}) {
  const { collapsed } = useSidebar();

  type CItem = { kind: "btn"; icon: React.ElementType; label: string; active?: boolean; onClick?: () => void } | { kind: "div" };

  const collapsedItemsByTab: Record<Tab, CItem[]> = {
    overview: [
      { kind: "btn", icon: LayoutDashboard, label: "Overview", active: activeOverviewSection === "overview", onClick: () => setActiveOverviewSection("overview") },
      { kind: "btn", icon: Activity, label: "Activity", active: activeOverviewSection === "activity", onClick: () => setActiveOverviewSection("activity") },
      { kind: "div" },
      { kind: "btn", icon: Database, label: "Data & Workflows", onClick: () => setActiveTab("data") },
      { kind: "btn", icon: Code2, label: "Frontend", onClick: () => setActiveTab("frontend") },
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
      { kind: "btn", icon: FileJson, label: "Schema Export", active: activeDataSection === "schema-export" },
    ],
    frontend: [
      { kind: "btn", icon: Code2, label: "Overview", active: true },
      { kind: "btn", icon: GitCommit, label: "Commits" },
      { kind: "btn", icon: GitBranch, label: "Branches" },
      { kind: "div" },
      { kind: "btn", icon: BookOpen, label: "Setup Guide" },
      { kind: "btn", icon: Cpu, label: "MCP Config" },
      { kind: "btn", icon: Link2, label: "Connected App" },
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
      { kind: "btn", icon: GitCommit, label: "Rollbacks" },
      { kind: "div" },
      { kind: "btn", icon: Globe, label: "Custom Domain" },
      { kind: "btn", icon: ShieldCheck, label: "SSL & Security" },
    ],
    settings: [
      { kind: "btn", icon: Settings2, label: "General", active: true },
      { kind: "btn", icon: Globe, label: "App URL" },
      { kind: "btn", icon: Users, label: "User Logins" },
      { kind: "div" },
      { kind: "btn", icon: Key, label: "API Keys" },
      { kind: "div" },
      { kind: "btn", icon: AlertTriangle, label: "Danger Zone" },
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
        <div className="w-6 h-6 rounded bg-purple-100 flex items-center justify-center my-1">
          <Terminal size={12} className="text-purple-600" />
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
          <div className="w-6 h-6 rounded bg-purple-100 flex items-center justify-center shrink-0">
            <Terminal size={12} className="text-purple-600" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-foreground truncate">Patient Portal</div>
            <div className="text-[10px] text-muted-foreground">Claude Code App</div>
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
              <SidebarItem icon={Code2} label="Frontend" onClick={() => setActiveTab("frontend")} />
              <SidebarItem icon={Rocket} label="Deployments" onClick={() => setActiveTab("deployments")} />
              <SidebarItem icon={Settings2} label="Settings" onClick={() => setActiveTab("settings")} />
            </SidebarSection>
          </>
        )}

        {activeTab === "data" && (
          <>
            <SidebarSection label="Data">
              <SidebarItem icon={Layers} label="Tables" active={activeDataSection === "tables" && !activeTable} badge="5" onClick={() => { setActiveDataSection("tables"); setActiveTable(null); }} />
              {activeDataSection === "tables" && ["Patients", "Appointments", "Staff", "Prescriptions", "Refill Requests"].map((t) => (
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
              <SidebarItem icon={FileJson} label="Schema Export" active={activeDataSection === "schema-export"} onClick={() => setActiveDataSection("schema-export")} />
            </SidebarSection>
          </>
        )}

        {activeTab === "frontend" && (
          <>
            <SidebarSection label="Repository">
              <SidebarItem icon={Code2} label="Overview" active />
              <SidebarItem icon={GitCommit} label="Commits" badge="4" />
              <SidebarItem icon={GitBranch} label="Branches" />
            </SidebarSection>
            <SidebarSection label="Claude Code">
              <SidebarItem icon={BookOpen} label="Setup Guide" />
              <SidebarItem icon={Cpu} label="MCP Config" />
              <SidebarItem icon={Link2} label="Connected App" />
            </SidebarSection>
            <SidebarSection label="Build">
              <SidebarItem icon={Rocket} label="Deployments" />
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
              <SidebarItem icon={GitCommit} label="Rollbacks" />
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
              <SidebarItem icon={Link2} label="Custom Domain" />
            </SidebarSection>
            <SidebarSection label="Developer">
              <SidebarItem icon={Key} label="API & Code" />
              <SidebarItem icon={Github} label="GitHub" />
              <SidebarItem icon={FileJson} label="Data & Compliance" />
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

export default function AppBuilder() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [showWizard, setShowWizard] = useState(false);
  const [claudeModalOpen, setClaudeModalOpen] = useState(false);
  const [claudeInitialPrompt, setClaudeInitialPrompt] = useState<string | undefined>();

  const handleOpenClaude = (prompt?: string) => {
    setShowWizard(false);
    setClaudeInitialPrompt(prompt);
    setClaudeModalOpen(true);
  };
  const [hipaaEnabled, setHipaaEnabled] = useState(true);
  const [activeDataSection, setActiveDataSection] = useState<DataSection>("tables");
  const [activeOverviewSection, setActiveOverviewSection] = useState<OverviewSection>("overview");
  const [activeTable, setActiveTable] = useState<string | null>(null);

  const tabTriggerClass =
    "data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 h-14 font-medium text-gray-500 data-[state=active]:text-primary transition-none";

  return (
    <AppLayout sidebarContent={<AppContextSidebar activeTab={activeTab} setActiveTab={setActiveTab} activeDataSection={activeDataSection} setActiveDataSection={setActiveDataSection} activeOverviewSection={activeOverviewSection} setActiveOverviewSection={setActiveOverviewSection} activeTable={activeTable} setActiveTable={setActiveTable} />}>
      <div className="flex flex-col h-full bg-gray-50">

        {/* App Header */}
        <header className="bg-white border-b px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-gray-900">Patient Portal</h1>
            <Badge variant="secondary" className="bg-purple-100 text-purple-700 hover:bg-purple-100 font-medium">
              <Terminal className="w-3 h-3 mr-1" /> Claude Code App
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-md border border-green-200 text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Live App Ready
            </div>
            <Link href="/app/cc/1/live">
              <Button variant="outline" className="border-gray-200 text-gray-700 bg-white shadow-sm" data-testid="button-view-live-app">
                <MonitorPlay className="w-4 h-4 mr-2" /> View Live App
              </Button>
            </Link>
          </div>
        </header>

        {/* Tab Navigation */}
        <div className="bg-white border-b px-6 shrink-0">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as Tab)} className="w-full">
            <TabsList className="bg-transparent h-14 p-0 space-x-6 border-none">
              <TabsTrigger value="overview" className={tabTriggerClass} data-testid="tab-overview">Overview</TabsTrigger>
              <TabsTrigger value="data" className={tabTriggerClass} data-testid="tab-data">Data & Workflows</TabsTrigger>
              <TabsTrigger value="frontend" className={tabTriggerClass} data-testid="tab-frontend">Frontend (Claude Code)</TabsTrigger>
              <TabsTrigger value="deployments" className={tabTriggerClass} data-testid="tab-deployments">Deployments</TabsTrigger>
              <TabsTrigger value="settings" className={tabTriggerClass} data-testid="tab-settings">Settings</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-auto p-6 md:p-8">

          {/* ── OVERVIEW ── */}
          {activeTab === "overview" && activeOverviewSection === "activity" && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Activity</h2>
                  <p className="text-sm text-gray-500 mt-0.5">All changes and events for Patient Portal</p>
                </div>
                <div className="flex items-center gap-2">
                  {["All", "Data", "Frontend", "Deployments"].map((f) => (
                    <button key={f} className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${f === "All" ? "bg-primary text-white border-primary" : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"}`}>{f}</button>
                  ))}
                </div>
              </div>
              <Card className="border-gray-200 shadow-sm">
                <CardContent className="p-0">
                  {[
                    { icon: Terminal, iconBg: "bg-purple-100", iconColor: "text-purple-600", title: "Frontend deployment successful", detail: "Commit 8f4a2b1 — Updated appointment scheduler UI to calendar view", actor: "Claude Code", time: "2 hours ago", tag: "Frontend" },
                    { icon: Database, iconBg: "bg-blue-100", iconColor: "text-blue-600", title: "Schema updated — Appointments table", detail: "Added 'status' field (Single Choice: Scheduled, Completed, Cancelled)", actor: "Mike Swindell", time: "3 hours ago", tag: "Data" },
                    { icon: Zap, iconBg: "bg-yellow-100", iconColor: "text-yellow-600", title: "Automation triggered — Appointment Reminder Email", detail: "Sent to 12 patients with appointments tomorrow", actor: "System", time: "5 hours ago", tag: "Data" },
                    { icon: Users, iconBg: "bg-green-100", iconColor: "text-green-600", title: "New user registered — Patients role", detail: "sarah.chen@email.com added to Patient Portal", actor: "System", time: "6 hours ago", tag: "Data" },
                    { icon: Terminal, iconBg: "bg-purple-100", iconColor: "text-purple-600", title: "Frontend deployment successful", detail: "Commit 3c9e51d — Added patient search and filter to dashboard", actor: "Claude Code", time: "5 hours ago", tag: "Frontend" },
                    { icon: Rocket, iconBg: "bg-green-100", iconColor: "text-green-600", title: "App created", detail: "Initialized Patient Portal with Claude Code build path", actor: "Mike Swindell", time: "1 day ago", tag: "Deployments" },
                    { icon: Key, iconBg: "bg-gray-100", iconColor: "text-gray-600", title: "New API key created — Production", detail: "Key prefix: knack_live_pk_•••••••••", actor: "Mike Swindell", time: "1 day ago", tag: "Data" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4 px-5 py-4 border-b last:border-0 hover:bg-gray-50 transition-colors">
                      <div className={`${item.iconBg} p-2 rounded-full shrink-0 mt-0.5`}><item.icon className={`h-4 w-4 ${item.iconColor}`} /></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-medium text-gray-900">{item.title}</span>
                          <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-medium">{item.tag}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5 truncate">{item.detail}</p>
                        <p className="text-xs text-gray-400 mt-1">{item.actor} · {item.time}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "overview" && activeOverviewSection === "overview" && (
            <div className="max-w-7xl mx-auto space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Data & Workflows card */}
                <Card className="border-gray-200 shadow-sm flex flex-col">
                  <CardHeader className="bg-gray-50/50 border-b pb-4">
                    <CardTitle className="flex items-center text-lg gap-2 text-gray-800">
                      <Database className="h-5 w-5 text-gray-500" /> Data & Workflows
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">Managed securely by Knack.</p>
                  </CardHeader>
                  <CardContent className="pt-6 flex-1 flex flex-col">
                    <div className="space-y-4 flex-1">
                      <div>
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Schema</h4>
                        <div className="space-y-2">
                          {[
                            { name: "Patients", count: "47 records" },
                            { name: "Appointments", count: "312 records" },
                            { name: "Staff", count: "18 records" },
                          ].map((t) => (
                            <div key={t.name} className="flex items-center justify-between text-sm">
                              <span className="flex items-center gap-2 text-gray-700"><Table className="h-4 w-4 text-gray-400" /> {t.name}</span>
                              <span className="text-gray-500">{t.count}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Roles & Access</h4>
                        <div className="flex items-center gap-2 flex-wrap">
                          {[
                            { role: "Patients", color: "bg-blue-50 text-blue-700 border-blue-200" },
                            { role: "Staff", color: "bg-green-50 text-green-700 border-green-200" },
                            { role: "Admin", color: "bg-purple-50 text-purple-700 border-purple-200" },
                          ].map((r) => (
                            <span key={r.role} className={`text-xs font-medium px-2.5 py-1 rounded-full border ${r.color}`}>{r.role}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Workflows</h4>
                        <div className="space-y-1.5">
                          {[
                            { name: "Appointment Reminder Email", active: true },
                            { name: "New Patient Welcome", active: true },
                            { name: "Refill Request Notification", active: true },
                            { name: "Staff Shift Alert", active: false },
                          ].map((wf) => (
                            <div key={wf.name} className="flex items-center gap-2 text-sm text-gray-600">
                              <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${wf.active ? "bg-green-400" : "bg-yellow-400"}`} />
                              <span className="truncate">{wf.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full mt-6" onClick={() => setActiveTab("data")} data-testid="button-open-data-builder">
                      Open Data Builder <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </CardContent>
                </Card>

                {/* Frontend card */}
                <Card className="border-purple-200 shadow-sm flex flex-col relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 to-primary" />
                  <CardHeader className="bg-white border-b pb-4">
                    <CardTitle className="flex items-center text-lg gap-2 text-gray-800">
                      <Code2 className="h-5 w-5 text-purple-600" /> Frontend (Claude Code)
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">AI-generated TypeScript UI.</p>
                  </CardHeader>
                  <CardContent className="pt-6 flex-1 flex flex-col bg-white">
                    <div className="space-y-4 flex-1">
                      <div className="flex items-center gap-3 bg-green-50 text-green-700 p-3 rounded-lg border border-green-100">
                        <ShieldCheck className="h-5 w-5" />
                        <span className="font-medium text-sm">Frontend build is Ready</span>
                      </div>
                      <div className="flex items-center justify-between border rounded-lg p-3">
                        <div className="flex items-center gap-2 text-sm">
                          <Github className="h-5 w-5 text-gray-600" />
                          <span className="font-medium text-gray-700">mikeswi/patient-portal</span>
                        </div>
                        <span className="text-xs text-gray-500">Connected</span>
                      </div>
                      <div className="bg-gray-900 rounded-lg p-4 font-mono text-xs text-gray-300 relative group">
                        <div className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-400 hover:text-white hover:bg-gray-800">
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                        <div className="text-gray-500 mb-1"># Connect Claude Code CLI to Knack:</div>
                        <div className="text-green-400 font-medium">claude mcp add knack-mcp</div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {["React", "TypeScript", "Tailwind"].map((t) => (
                          <span key={t} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{t}</span>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2 mt-6">
                      <Button className="w-full bg-[#111] hover:bg-[#222] text-white" onClick={() => handleOpenClaude()} data-testid="button-open-claude-code">
                        <Terminal className="h-4 w-4 mr-2" /> Open in Claude Code
                      </Button>
                      <Button variant="outline" className="w-full border-purple-200 text-purple-700 hover:bg-purple-50" onClick={() => setActiveTab("frontend")} data-testid="button-view-frontend">
                        <FileCode2 className="h-4 w-4 mr-2" /> View Code & Logs
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Deployment card */}
                <Card className="border-gray-200 shadow-sm flex flex-col">
                  <CardHeader className="bg-gray-50/50 border-b pb-4">
                    <CardTitle className="flex items-center text-lg gap-2 text-gray-800">
                      <Rocket className="h-5 w-5 text-blue-500" /> Deployment & Security
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">Hosted in Knack's secure environment.</p>
                  </CardHeader>
                  <CardContent className="pt-6 flex-1 flex flex-col">
                    <div className="space-y-6 flex-1">
                      <div className="flex items-start gap-4">
                        <div className="mt-0.5 bg-green-100 p-2 rounded-full text-green-600">
                          <ShieldCheck className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">HIPAA Compliant Hosting</h4>
                          <p className="text-sm text-gray-500 mt-1">Environment meets all regulatory requirements for ePHI.</p>
                          <button onClick={() => setActiveTab("deployments")} className="text-primary text-sm font-medium mt-2 inline-block hover:underline">View Audit Log</button>
                        </div>
                      </div>
                      <div className="border-t pt-5">
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Live Environment</h4>
                        <div className="space-y-3">
                          <div>
                            <div className="text-xs text-gray-500 mb-1">Production URL</div>
                            <Link href="/app/cc/1/live" className="text-sm font-medium text-blue-600 hover:underline">apps.knack.com/patient-portal</Link>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 mb-1">Last Deployed</div>
                            <div className="text-sm font-medium text-gray-700">2 hours ago via Claude Code</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full mt-6" onClick={() => setActiveTab("deployments")} data-testid="button-manage-deployments">
                      Manage Environments <Settings2 className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Integrations row */}
              <Card className="border-gray-200 shadow-sm">
                <CardContent className="pt-4 pb-4 px-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                      <Plug className="h-4 w-4 text-gray-400" /> Integrations
                    </div>
                    <button onClick={() => { setActiveTab("data"); setActiveDataSection("integrations"); }} className="text-xs text-primary font-medium hover:underline">Manage all</button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {[
                      { name: "Epic EHR", desc: "Patient record sync", connected: true, logoBg: "bg-[#C8102E]", logoText: "Epic", logoTextColor: "text-white text-[9px] font-black" },
                      { name: "Stripe", desc: "Co-pay billing", connected: true, logoBg: "bg-[#F6F9FC]", logoSlug: "stripe/635BFF" },
                      { name: "Twilio", desc: "SMS notifications", connected: true, logoBg: "bg-[#F22F46]", logoText: "Tw", logoTextColor: "text-white text-[9px] font-black" },
                      { name: "GitHub", desc: "Source control", connected: true, logoBg: "bg-gray-900", logoSlug: "github/ffffff" },
                      { name: "DocuSign", desc: "Consent forms", connected: false, logoBg: "bg-[#4C00FF]", logoText: "DS", logoTextColor: "text-white text-[9px] font-black" },
                    ].map((intg) => (
                      <div key={intg.name} className={`flex items-center gap-2.5 p-2.5 rounded-lg border ${intg.connected ? "border-gray-200 bg-white" : "border-dashed border-gray-200 bg-gray-50/50 opacity-60"}`}>
                        <div className={`rounded-lg ${intg.logoBg} w-8 h-8 flex items-center justify-center shrink-0`}>
                          {intg.logoSlug
                            ? <img src={`https://cdn.simpleicons.org/${intg.logoSlug}`} alt={intg.name} className="h-3.5 w-3.5" />
                            : <span className={intg.logoTextColor}>{intg.logoText}</span>}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-gray-800 truncate">{intg.name}</div>
                          <div className="text-xs text-gray-400 truncate">{intg.desc}</div>
                          <div className={`text-[10px] font-medium mt-0.5 ${intg.connected ? "text-green-600" : "text-gray-400"}`}>
                            {intg.connected ? "Connected" : "Not configured"}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Activity Feed */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Activity className="h-5 w-5 text-gray-500" /> Recent Activity
                </h3>
                <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
                  <div className="divide-y">
                    {[
                      { icon: Terminal, color: "bg-purple-100 text-purple-600", title: "Frontend deployment successful", sub: "Commit: Updated appointment scheduler UI (8f4a2b)", time: "2 hours ago" },
                      { icon: Database, color: "bg-blue-100 text-blue-600", title: "Schema updated", sub: "Added 'status' field to Appointments table", time: "3 hours ago" },
                      { icon: Rocket, color: "bg-green-100 text-green-600", title: "App created", sub: "Initialized Patient Portal with Claude Code build path", time: "1 day ago" },
                    ].map((item, i) => (
                      <div key={i} className="p-4 flex items-start gap-4 hover:bg-gray-50 transition-colors">
                        <div className={`${item.color} p-2 rounded-full`}><item.icon className="h-4 w-4" /></div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{item.title}</p>
                          <p className="text-sm text-gray-500">{item.sub}</p>
                          <p className="text-xs text-gray-400 mt-1">{item.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── FRONTEND ── */}
          {activeTab === "frontend" && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex items-center justify-between bg-white border rounded-xl px-5 py-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="bg-purple-100 p-2 rounded-lg">
                    <Code2 className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-base">Claude Code Frontend</div>
                    <div className="text-xs text-gray-500">TypeScript · React · Tailwind CSS</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg font-medium">
                    <CheckCircle2 className="h-4 w-4" /> Deployed
                  </div>
                  <Link href="/app/cc/1/live">
                    <Button variant="outline" size="sm" className="gap-2" data-testid="button-view-live">
                      <MonitorPlay className="h-4 w-4" /> View Live App
                    </Button>
                  </Link>
                  <Button size="sm" className="bg-[#111] hover:bg-[#222] text-white gap-2" onClick={() => handleOpenClaude()} data-testid="button-open-claude">
                    <Terminal className="h-4 w-4" /> Open in Claude Code
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="col-span-1 space-y-4">
                  <Card className="border-gray-200 shadow-sm">
                    <CardHeader className="bg-gray-50/50 border-b pb-4">
                      <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
                        <Github className="h-4 w-4" /> GitHub Repository
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-900">mikeswi/patient-portal</span>
                        <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-xs border-0">Connected</Badge>
                      </div>
                      <div className="text-xs text-gray-500">Default branch: <span className="font-mono text-gray-700">main</span></div>
                      <Button variant="outline" size="sm" className="w-full gap-2 text-xs" data-testid="button-open-github">
                        <ExternalLink className="h-3 w-3" /> Open on GitHub
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border-gray-200 shadow-sm">
                    <CardHeader className="bg-gray-50/50 border-b pb-4">
                      <CardTitle className="text-base font-semibold text-gray-800">Continue Building</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-xs text-gray-500 leading-relaxed">
                        Open Claude Code in your terminal or claude.ai and add the Knack MCP to give Claude access to your backend schema.
                      </p>
                      <div className="bg-gray-900 rounded-lg p-3 font-mono text-xs text-green-400 relative group" data-testid="code-mcp-command">
                        <div className="text-gray-500 mb-1 text-[10px]"># In your terminal</div>
                        <div>claude mcp add knack-mcp</div>
                        <button className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-white" data-testid="button-copy-mcp">
                          <Copy className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-xs text-gray-400">Claude will automatically read your Knack schema and build type-safe API calls for you.</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="col-span-2">
                  <Card className="border-gray-200 shadow-sm h-full">
                    <CardHeader className="bg-gray-50/50 border-b pb-4">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
                          <GitCommit className="h-4 w-4" /> Commit History
                        </CardTitle>
                        <span className="text-xs text-gray-400">Synced from GitHub</span>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      {[
                        { hash: "8f4a2b1", message: "Updated appointment scheduler UI to calendar view", author: "Claude Code", time: "2 hours ago", deployed: true },
                        { hash: "3c9e51d", message: "Added patient search and filter to dashboard", author: "Claude Code", time: "5 hours ago", deployed: true },
                        { hash: "a17f883", message: "Connected Patients table to appointment booking form", author: "Claude Code", time: "1 day ago", deployed: true },
                        { hash: "d204cc7", message: "Initial scaffold: Patient Portal frontend", author: "Knack AI", time: "1 day ago", deployed: true },
                      ].map((commit, i) => (
                        <div key={i} className="flex items-start gap-4 px-5 py-4 border-b last:border-0 hover:bg-gray-50 transition-colors">
                          <div className="mt-0.5 shrink-0">
                            {commit.deployed
                              ? <CheckCircle2 className="h-4 w-4 text-green-500" />
                              : <Clock className="h-4 w-4 text-yellow-500" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-gray-900 truncate">{commit.message}</div>
                            <div className="text-xs text-gray-500 mt-0.5 flex items-center gap-2">
                              <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-[10px] text-gray-600">{commit.hash}</span>
                              <span>{commit.author}</span>
                              <span>·</span>
                              <span>{commit.time}</span>
                            </div>
                          </div>
                          {commit.deployed && (
                            <Badge className="shrink-0 bg-green-50 text-green-700 border-green-200 hover:bg-green-50 text-xs font-normal">
                              Deployed
                            </Badge>
                          )}
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}

          {/* ── DATA & WORKFLOWS ── */}
          {activeTab === "data" && (
            <div className="max-w-4xl mx-auto space-y-6">

              {/* Tables */}
              {activeDataSection === "tables" && !activeTable && (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Tables</h2>
                      <p className="text-sm text-gray-500 mt-0.5">5 tables · 444 total records</p>
                    </div>
                    <Button size="sm" className="gap-1.5 text-sm"><Plus className="h-4 w-4" /> New Table</Button>
                  </div>
                  <Card className="border-gray-200 shadow-sm">
                    <CardContent className="p-0">
                      {[
                        { name: "Patients", records: 47, fields: 14, description: "Patient demographics and contact info", updated: "2h ago" },
                        { name: "Appointments", records: 312, fields: 11, description: "Scheduled visits linked to patients and staff", updated: "3h ago" },
                        { name: "Staff", records: 18, fields: 9, description: "Physicians, nurses, and admin users", updated: "1d ago" },
                        { name: "Prescriptions", records: 63, fields: 8, description: "Medications tied to patient records", updated: "2d ago" },
                        { name: "Refill Requests", records: 4, fields: 6, description: "Pending medication refill submissions", updated: "3d ago" },
                      ].map((table, i) => (
                        <div key={i} onClick={() => setActiveTable(table.name)} className="flex items-center gap-4 px-5 py-4 border-b last:border-0 hover:bg-gray-50 transition-colors cursor-pointer group">
                          <div className="bg-gray-100 group-hover:bg-primary/10 p-2 rounded-lg transition-colors shrink-0">
                            <Table className="h-4 w-4 text-gray-500 group-hover:text-primary transition-colors" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-gray-900">{table.name}</div>
                            <div className="text-xs text-gray-500 truncate mt-0.5">{table.description}</div>
                          </div>
                          <div className="flex items-center gap-6 text-xs text-gray-400 shrink-0">
                            <div className="text-center">
                              <div className="font-semibold text-gray-800 text-sm">{table.records}</div>
                              <div>records</div>
                            </div>
                            <div className="text-center">
                              <div className="font-semibold text-gray-800 text-sm">{table.fields}</div>
                              <div>fields</div>
                            </div>
                            <div className="text-right">
                              <div className="text-gray-400">Updated</div>
                              <div className="text-gray-600 font-medium">{table.updated}</div>
                            </div>
                          </div>
                          <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 transition-colors ml-2" />
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </>
              )}

              {activeDataSection === "tables" && activeTable && PP_TABLES[activeTable] && (() => {
                const tbl = PP_TABLES[activeTable];
                return (
                  <div className="space-y-6">
                    <div className="flex items-center gap-2">
                      <button onClick={() => setActiveTable(null)} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 font-medium transition-colors">
                        <ArrowLeft className="h-3.5 w-3.5" /> Tables
                      </button>
                      <span className="text-gray-300">/</span>
                      <span className="text-sm font-semibold text-gray-900">{activeTable}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">{activeTable}</h2>
                        <p className="text-sm text-gray-500 mt-0.5">{tbl.description} · {tbl.records} records · {tbl.fields.length} fields</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="text-sm">Import CSV</Button>
                        <Button size="sm" className="gap-1.5 text-sm"><Plus className="h-4 w-4" /> Add Field</Button>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Fields</h3>
                      <Card className="border-gray-200 shadow-sm">
                        <CardContent className="p-0">
                          {tbl.fields.map((f, i) => (
                            <div key={i} className="flex items-center gap-3 px-4 py-2.5 border-b last:border-0 hover:bg-gray-50 transition-colors group cursor-pointer">
                              <span className="w-5 text-center text-[11px] text-gray-300 font-mono group-hover:text-gray-400">{i + 1}</span>
                              <span className="flex-1 text-sm font-medium text-gray-800">{f.name}</span>
                              <div className="flex items-center gap-2 shrink-0">
                                <span className={`text-[10px] font-medium px-2 py-0.5 rounded border ${fieldTypeBadge(f.type)}`}>{f.type}</span>
                                {f.required && <span className="text-[10px] text-red-400 font-semibold">Required</span>}
                              </div>
                              <ChevronRight className="h-3.5 w-3.5 text-gray-200 group-hover:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Sample Records</h3>
                        <span className="text-xs text-gray-400">{tbl.records} total</span>
                      </div>
                      <Card className="border-gray-200 shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead className="bg-gray-50 border-b">
                              <tr>
                                {tbl.sampleCols.map((col) => (
                                  <th key={col} className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500 whitespace-nowrap">{col}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                              {tbl.sampleRows.map((row, ri) => (
                                <tr key={ri} className="hover:bg-gray-50 transition-colors">
                                  {row.map((cell, ci) => (
                                    <td key={ci} className="px-4 py-3 text-gray-700 whitespace-nowrap">{cell}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        <div className="border-t px-4 py-2 flex items-center justify-between bg-gray-50">
                          <span className="text-xs text-gray-400">Showing 3 of {tbl.records} records</span>
                          <button className="text-xs text-primary font-medium hover:underline">View all</button>
                        </div>
                      </Card>
                    </div>
                  </div>
                );
              })()}

              {/* User Roles */}
              {activeDataSection === "user-roles" && (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">User Roles</h2>
                      <p className="text-sm text-gray-500 mt-0.5">Control who can access your app and what they can do</p>
                    </div>
                    <Button size="sm" className="gap-1.5 text-sm"><Plus className="h-4 w-4" /> New Role</Button>
                  </div>
                  <Card className="border-gray-200 shadow-sm">
                    <CardContent className="p-0">
                      {[
                        { role: "Admin", users: 3, color: "bg-red-100 text-red-700", description: "Full access to all records, settings, and billing", permissions: ["All tables", "All settings", "Billing", "User management"] },
                        { role: "Staff", users: 15, color: "bg-blue-100 text-blue-700", description: "Can view and edit patient records and appointments", permissions: ["Patients", "Appointments", "Prescriptions"] },
                        { role: "Patients", users: 47, color: "bg-gray-100 text-gray-700", description: "Can only view and update their own records", permissions: ["Own records only", "Refill Requests"] },
                      ].map((r, i) => (
                        <div key={i} className="flex items-start gap-4 px-5 py-5 border-b last:border-0 hover:bg-gray-50 transition-colors cursor-pointer group">
                          <div className={`text-xs font-semibold px-2.5 py-1 rounded-full ${r.color} shrink-0 mt-0.5`}>{r.role}</div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-gray-900 mb-1">{r.role}</div>
                            <div className="text-xs text-gray-500 mb-2">{r.description}</div>
                            <div className="flex flex-wrap gap-1.5">
                              {r.permissions.map((p) => (
                                <span key={p} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">{p}</span>
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <span className="text-xs text-gray-500 font-medium">{r.users} users</span>
                            <Button variant="outline" size="sm" className="text-xs h-7">Edit</Button>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl px-5 py-4 flex items-start gap-3">
                    <ShieldCheck className="h-4 w-4 text-blue-600 mt-0.5 shrink-0" />
                    <div className="text-xs text-blue-700 leading-relaxed">
                      <span className="font-semibold">HIPAA Note:</span> User roles are enforced server-side. Patients can never access other patients' records regardless of URL manipulation.
                    </div>
                  </div>
                </>
              )}

              {/* Permissions */}
              {activeDataSection === "permissions" && (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Permissions</h2>
                      <p className="text-sm text-gray-500 mt-0.5">Define what each role can do to each table</p>
                    </div>
                  </div>
                  <Card className="border-gray-200 shadow-sm overflow-hidden">
                    <CardContent className="p-0">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-gray-50 border-b">
                            <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 w-40">Table</th>
                            {["Admin", "Staff", "Patients"].map((role) => (
                              <th key={role} className="text-center px-4 py-3" colSpan={4}>
                                <span className="text-xs font-semibold text-gray-700">{role}</span>
                                <div className="flex justify-center gap-3 mt-1">
                                  {["View", "Create", "Edit", "Delete"].map((a) => (
                                    <span key={a} className="text-[9px] text-gray-400 w-8">{a}</span>
                                  ))}
                                </div>
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { table: "Patients", admin: [true,true,true,true], staff: [true,true,true,false], patients: [true,false,true,false] },
                            { table: "Appointments", admin: [true,true,true,true], staff: [true,true,true,true], patients: [true,true,false,false] },
                            { table: "Staff", admin: [true,true,true,true], staff: [true,false,false,false], patients: [false,false,false,false] },
                            { table: "Prescriptions", admin: [true,true,true,true], staff: [true,true,true,false], patients: [true,false,false,false] },
                            { table: "Refill Requests", admin: [true,true,true,true], staff: [true,false,true,true], patients: [true,true,false,false] },
                          ].map((row) => (
                            <tr key={row.table} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                              <td className="px-5 py-3.5 text-sm font-medium text-gray-800">{row.table}</td>
                              {[row.admin, row.staff, row.patients].map((perms, gi) => (
                                <td key={gi} className="px-4 py-3.5" colSpan={4}>
                                  <div className="flex justify-center gap-3">
                                    {perms.map((allowed, pi) => (
                                      <div key={pi} className={`w-8 flex justify-center`}>
                                        {allowed
                                          ? <CheckCircle2 className="h-4 w-4 text-green-500" />
                                          : <div className="h-4 w-4 rounded-full border-2 border-gray-200" />}
                                      </div>
                                    ))}
                                  </div>
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </CardContent>
                  </Card>
                </>
              )}

              {/* Workflows */}
              {activeDataSection === "workflows" && (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Workflows</h2>
                      <p className="text-sm text-gray-500 mt-0.5">Automate actions when data changes</p>
                    </div>
                    <Button size="sm" className="gap-1.5 text-sm"><Plus className="h-4 w-4" /> New Workflow</Button>
                  </div>
                  <Card className="border-gray-200 shadow-sm">
                    <CardContent className="p-0">
                      {[
                        { name: "Appointment Reminder Email", trigger: "Appointments · 24h before Date", action: "Send Email", lastRun: "2h ago", active: true },
                        { name: "New Patient Welcome", trigger: "Patients · Record created", action: "Send Email", lastRun: "5h ago", active: true },
                        { name: "Refill Request Notification", trigger: "Refill Requests · Record created", action: "Send Email + SMS", lastRun: "1d ago", active: true },
                        { name: "Staff Shift Alert", trigger: "Appointments · Assigned to Staff", action: "Send Notification", lastRun: "2d ago", active: false },
                        { name: "Patient Record Audit Log", trigger: "Patients · Record edited", action: "Write to Audit Log", lastRun: "3h ago", active: true },
                      ].map((wf, i) => (
                        <div key={i} className="flex items-center gap-4 px-5 py-4 border-b last:border-0 hover:bg-gray-50 transition-colors cursor-pointer">
                          <div className={`w-2 h-2 rounded-full shrink-0 ${wf.active ? "bg-green-400" : "bg-gray-300"}`} />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-gray-900">{wf.name}</div>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-xs text-gray-500">Trigger: {wf.trigger}</span>
                              <span className="text-gray-300">·</span>
                              <span className="text-xs text-gray-500">Action: {wf.action}</span>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <div className="text-[10px] text-gray-400">Last run</div>
                            <div className="text-xs text-gray-600 font-medium">{wf.lastRun}</div>
                          </div>
                          <span className={`text-xs font-medium px-2.5 py-1 rounded-full shrink-0 ${wf.active ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                            {wf.active ? "Active" : "Paused"}
                          </span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </>
              )}

              {/* Integrations */}
              {activeDataSection === "integrations" && (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Integrations</h2>
                      <p className="text-sm text-gray-500 mt-0.5">Connect Patient Portal to third-party services</p>
                    </div>
                    <Button variant="outline" size="sm" className="gap-1.5 text-sm"><Plus className="h-4 w-4" /> Browse Integrations</Button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { name: "Epic EHR", description: "Sync patient records bi-directionally with Epic's clinical system", status: "Connected", statusColor: "bg-green-50 text-green-700", logoBg: "bg-[#C8102E]", logoText: "Epic", logoTextColor: "text-white text-[11px] font-black tracking-tight" },
                      { name: "Stripe", description: "Process co-pays and billing for appointments and services", status: "Connected", statusColor: "bg-green-50 text-green-700", logoBg: "bg-[#F6F9FC]", logoSlug: "stripe/635BFF" },
                      { name: "Twilio", description: "Send appointment reminders and notifications via text message", status: "Connected", statusColor: "bg-green-50 text-green-700", logoBg: "bg-[#F22F46]", logoText: "Tw", logoTextColor: "text-white text-[11px] font-black tracking-tight" },
                      { name: "DocuSign", description: "Collect patient consent forms and HIPAA authorizations electronically", status: "Not configured", statusColor: "bg-gray-100 text-gray-600", logoBg: "bg-[#4C00FF]", logoText: "DS", logoTextColor: "text-white text-[11px] font-black tracking-tight" },
                    ].map((intg, i) => (
                      <Card key={i} className="border-gray-200 shadow-sm">
                        <CardContent className="pt-5 pb-5 px-5">
                          <div className="flex items-start justify-between mb-3">
                            <div className={`rounded-xl ${intg.logoBg} w-11 h-11 flex items-center justify-center shrink-0`}>
                              {intg.logoSlug
                                ? <img src={`https://cdn.simpleicons.org/${intg.logoSlug}`} alt={intg.name} className="h-5 w-5" />
                                : <span className={intg.logoTextColor}>{intg.logoText}</span>}
                            </div>
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${intg.statusColor}`}>{intg.status}</span>
                          </div>
                          <div className="text-sm font-semibold text-gray-900 mb-1">{intg.name}</div>
                          <div className="text-xs text-gray-500 mb-4 leading-relaxed">{intg.description}</div>
                          <Button variant={intg.status === "Connected" ? "outline" : "default"} size="sm" className="w-full text-xs">
                            {intg.status === "Connected" ? "Manage" : "Connect"}
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </>
              )}

              {/* API Keys */}
              {activeDataSection === "api-keys" && (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">API Keys</h2>
                      <p className="text-sm text-gray-500 mt-0.5">Authenticate external requests to the Knack REST API</p>
                    </div>
                    <Button size="sm" className="gap-1.5 text-sm"><Plus className="h-4 w-4" /> Create API Key</Button>
                  </div>
                  <Card className="border-gray-200 shadow-sm">
                    <CardContent className="p-0">
                      {[
                        { name: "Production API Key", prefix: "knack_live_pk_a8f2••••••••", created: "May 14, 2026", lastUsed: "2h ago", env: "Production" },
                        { name: "Development API Key", prefix: "knack_test_pk_c3b9••••••••", created: "May 14, 2026", lastUsed: "1d ago", env: "Development" },
                      ].map((key, i) => (
                        <div key={i} className="flex items-center gap-4 px-5 py-5 border-b last:border-0">
                          <div className="bg-gray-100 p-2 rounded-lg shrink-0"><Key className="h-4 w-4 text-gray-500" /></div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-0.5">
                              <span className="text-sm font-semibold text-gray-900">{key.name}</span>
                              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${key.env === "Production" ? "bg-green-50 text-green-700" : "bg-blue-50 text-blue-700"}`}>{key.env}</span>
                            </div>
                            <div className="font-mono text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded mt-1 inline-block">{key.prefix}</div>
                          </div>
                          <div className="text-right text-xs text-gray-500 shrink-0 space-y-0.5">
                            <div>Created {key.created}</div>
                            <div>Last used {key.lastUsed}</div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <Button variant="outline" size="sm" className="h-8 w-8 p-0"><Copy className="h-3.5 w-3.5" /></Button>
                            <Button variant="outline" size="sm" className="text-xs h-8 text-red-600 hover:text-red-700 hover:bg-red-50">Revoke</Button>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                  <div className="bg-amber-50 border border-amber-100 rounded-xl px-5 py-4 flex items-start gap-3">
                    <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
                    <div className="text-xs text-amber-700 leading-relaxed">
                      <span className="font-semibold">Keep your API keys secret.</span> Never expose them in client-side code or public repositories. Rotate keys immediately if compromised.
                    </div>
                  </div>
                </>
              )}

              {/* Schema Export */}
              {activeDataSection === "schema-export" && (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Schema Export</h2>
                      <p className="text-sm text-gray-500 mt-0.5">Export your database schema for documentation or migrations</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="gap-1.5 text-sm"><Download className="h-4 w-4" /> Download JSON</Button>
                      <Button variant="outline" size="sm" className="gap-1.5 text-sm"><Download className="h-4 w-4" /> Download CSV</Button>
                    </div>
                  </div>
                  <Card className="border-gray-200 shadow-sm">
                    <CardHeader className="bg-gray-50/50 border-b pb-4">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
                          <FileJson className="h-4 w-4" /> patient_portal_schema.json
                        </CardTitle>
                        <Button variant="ghost" size="sm" className="text-xs gap-1.5 h-7"><Copy className="h-3 w-3" /> Copy</Button>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      <pre className="text-xs text-gray-600 font-mono p-5 overflow-auto bg-gray-50 rounded-b-xl leading-relaxed">{`{
  "app": "Patient Portal",
  "version": "1.0.0",
  "generated": "2026-05-26T00:00:00Z",
  "tables": [
    {
      "name": "patients",
      "records": 47,
      "fields": [
        { "key": "first_name", "type": "Short Text", "required": true },
        { "key": "last_name", "type": "Short Text", "required": true },
        { "key": "date_of_birth", "type": "Date", "required": true },
        { "key": "email", "type": "Email", "required": true },
        { "key": "phone", "type": "Phone", "required": false },
        { "key": "primary_physician", "type": "Connection → staff", "required": false },
        { "key": "hipaa_consent", "type": "Yes/No", "required": true }
      ]
    },
    {
      "name": "appointments",
      "records": 312,
      "fields": [
        { "key": "patient", "type": "Connection → patients", "required": true },
        { "key": "staff", "type": "Connection → staff", "required": true },
        { "key": "date_time", "type": "Date/Time", "required": true },
        { "key": "status", "type": "Single Choice", "options": ["Scheduled","Completed","Cancelled"] },
        { "key": "notes", "type": "Paragraph Text", "required": false }
      ]
    },
    {
      "name": "staff",
      "records": 18,
      "fields": [
        { "key": "name", "type": "Name", "required": true },
        { "key": "role", "type": "Single Choice", "options": ["Physician","Nurse","Admin"] },
        { "key": "email", "type": "Email", "required": true },
        { "key": "department", "type": "Short Text", "required": false }
      ]
    }
  ]
}`}</pre>
                    </CardContent>
                  </Card>
                </>
              )}

            </div>
          )}

          {/* ── DEPLOYMENTS ── */}
          {activeTab === "deployments" && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex items-center justify-between bg-white border rounded-xl px-5 py-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-50 p-2 rounded-lg">
                    <Rocket className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-base">Deployments</div>
                    <div className="text-xs text-gray-500">HIPAA-compliant · Knack hosted</div>
                  </div>
                </div>
                <Button className="gap-2 bg-primary hover:bg-primary/90 text-white" data-testid="button-deploy">
                  Deploy Now <Rocket className="h-4 w-4" />
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { env: "Production", icon: Globe, iconClass: "text-green-600", iconBg: "bg-green-50", url: "apps.knack.com/patient-portal", status: "Live", statusClass: "bg-green-50 text-green-700 border-green-200", lastDeploy: "2 hours ago via Claude Code", commit: "8f4a2b1" },
                  { env: "Staging", icon: GitBranch, iconClass: "text-blue-600", iconBg: "bg-blue-50", url: "staging.knack.com/patient-portal", status: "Live", statusClass: "bg-blue-50 text-blue-700 border-blue-200", lastDeploy: "3 hours ago", commit: "3c9e51d" },
                ].map((e, i) => (
                  <Card key={i} className="col-span-1 border-gray-200 shadow-sm">
                    <CardHeader className="bg-gray-50/50 border-b pb-4">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
                          <div className={`${e.iconBg} p-1.5 rounded-md`}>
                            <e.icon className={`h-4 w-4 ${e.iconClass}`} />
                          </div>
                          {e.env}
                        </CardTitle>
                        <Badge className={`text-xs border ${e.statusClass}`}>{e.status}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-4 space-y-3">
                      <div>
                        <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">URL</div>
                        <Link href={e.env === "Production" ? "/app/cc/1/live" : "#"} className="text-xs font-medium text-blue-600 hover:underline truncate block">{e.url}</Link>
                      </div>
                      <div>
                        <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Last Deploy</div>
                        <div className="text-xs text-gray-700">{e.lastDeploy}</div>
                        <div className="font-mono text-[10px] text-gray-400 mt-0.5">{e.commit}</div>
                      </div>
                      <Button variant="outline" size="sm" className="w-full text-xs gap-1.5 mt-2">
                        <ExternalLink className="h-3 w-3" /> Open
                      </Button>
                    </CardContent>
                  </Card>
                ))}
                <Card className="col-span-1 border-gray-200 shadow-sm">
                  <CardHeader className="bg-gray-50/50 border-b pb-4">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
                        <div className="bg-green-50 p-1.5 rounded-md">
                          <ShieldCheck className="h-4 w-4 text-green-600" />
                        </div>
                        HIPAA Compliant
                      </CardTitle>
                      <Switch checked={hipaaEnabled} onCheckedChange={setHipaaEnabled} />
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4 space-y-2.5">
                    {[
                      "AWS HIPAA-eligible infrastructure",
                      "Business Associate Agreement (BAA)",
                      "ePHI encrypted at rest and in transit",
                      "Audit logging enabled",
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircle2 className="h-3.5 w-3.5 text-green-500 shrink-0" />
                        {item}
                      </div>
                    ))}
                    <button className="text-xs text-primary font-medium pt-1 hover:underline block">View Audit Log</button>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-gray-200 shadow-sm">
                <CardHeader className="bg-gray-50/50 border-b pb-4">
                  <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
                    <History className="h-4 w-4" /> Deploy History
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  {[
                    { commit: "8f4a2b1", message: "Updated appointment scheduler UI to calendar view", env: "Production", time: "2 hours ago", by: "Claude Code" },
                    { commit: "3c9e51d", message: "Added patient search and filter to dashboard", env: "Staging", time: "5 hours ago", by: "Claude Code" },
                    { commit: "a17f883", message: "Connected Patients table to appointment booking form", env: "Production", time: "1 day ago", by: "Claude Code" },
                    { commit: "d204cc7", message: "Initial scaffold: Patient Portal frontend", env: "Production", time: "1 day ago", by: "Knack AI" },
                  ].map((d, i) => (
                    <div key={i} className="flex items-center gap-4 px-5 py-3.5 border-b last:border-0 hover:bg-gray-50 transition-colors">
                      <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900 truncate">{d.message}</div>
                        <div className="text-xs text-gray-400 flex items-center gap-2 mt-0.5">
                          <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-[10px]">{d.commit}</span>
                          <span>{d.by}</span>
                          <span>·</span>
                          <span>{d.time}</span>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs shrink-0">{d.env}</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          )}

          {/* ── SETTINGS ── */}
          {activeTab === "settings" && (
            <div className="max-w-4xl mx-auto space-y-6">
              {[
                {
                  section: "General",
                  icon: Settings2,
                  items: [
                    { label: "App Name", value: "Patient Portal", type: "input" },
                    { label: "App URL", value: "apps.knack.com/patient-portal", type: "input" },
                    { label: "Description", value: "HIPAA-compliant patient intake and scheduling portal", type: "input" },
                  ]
                },
                {
                  section: "Build Mode",
                  icon: Code2,
                  items: [
                    { label: "Frontend Type", value: "Claude Code (TypeScript/React)", type: "badge" },
                    { label: "GitHub Repository", value: "mikeswi/patient-portal", type: "badge" },
                    { label: "Hosting", value: "Knack HIPAA Environment", type: "badge" },
                  ]
                }
              ].map((group) => (
                <Card key={group.section} className="border-gray-200 shadow-sm">
                  <CardHeader className="bg-gray-50/50 border-b pb-4">
                    <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
                      <group.icon className="h-4 w-4" /> {group.section}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-5 space-y-4">
                    {group.items.map((item) => (
                      <div key={item.label} className="flex items-center justify-between py-2 border-b last:border-0">
                        <div className="text-sm text-gray-500">{item.label}</div>
                        {item.type === "badge"
                          ? <Badge variant="outline" className="text-xs font-normal">{item.value}</Badge>
                          : <div className="text-sm font-medium text-gray-900">{item.value}</div>
                        }
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}

              <Card className="border-red-200 shadow-sm">
                <CardHeader className="bg-gray-50/50 border-b pb-4">
                  <CardTitle className="text-base font-semibold text-red-600 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" /> Danger Zone
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium text-gray-900">Reset App</div>
                      <div className="text-xs text-gray-500 mt-0.5">Permanently delete all frontend code and deployment history.</div>
                    </div>
                    <Button variant="outline" size="sm" className="border-red-200 text-red-600 hover:bg-red-50" data-testid="button-reset-app">
                      Reset
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

        </div>
      </div>
      <AIChatPanel appName="Patient Portal" mode="claude" />
      <SetupWizard
        open={showWizard}
        onClose={() => setShowWizard(false)}
        onOpenClaude={handleOpenClaude}
      />
      <ClaudeCodeModal
        open={claudeModalOpen}
        onClose={() => setClaudeModalOpen(false)}
        initialPrompt={claudeInitialPrompt}
      />
    </AppLayout>
  );
}
