import React, { useState } from "react";
import { Link } from "wouter";
import { AppLayout, useSidebar } from "@/components/layout/AppLayout";
import { AIChatPanel } from "@/components/chat/AIChatPanel";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  LayoutGrid, Database, Palette, Rocket, Settings2, ArrowLeft,
  LayoutDashboard, Activity, Table, Zap, Plug, Users, Globe,
  History, ScrollText, AlertTriangle, UserCog, Key, FileJson, Link2,
  Plus, ChevronRight, MonitorPlay, ExternalLink, CheckCircle2, Lock,
  ShieldCheck, FileText, FormInput, Layers, Eye, Paintbrush, Type,
  Settings, Phone, Calendar, Copy, Download
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";

type Tab = "overview" | "pages" | "data" | "themes" | "deployments" | "settings";
type DataSection = "tables" | "user-roles" | "permissions" | "workflows" | "integrations" | "api-keys" | "schema-export";
type OverviewSection = "overview" | "activity";

type TableFieldDef = { name: string; type: string; required?: boolean };
type TableDef = { description: string; records: number; fields: TableFieldDef[]; sampleCols: string[]; sampleRows: string[][] };

const SS_TABLES: Record<string, TableDef> = {
  "Staff": {
    description: "Employee profiles and roles", records: 18,
    fields: [
      { name: "Staff ID", type: "Auto Increment", required: true },
      { name: "First Name", type: "Short Text", required: true },
      { name: "Last Name", type: "Short Text", required: true },
      { name: "Email", type: "Email", required: true },
      { name: "Department", type: "Connection → Departments", required: true },
      { name: "Role", type: "Multiple Choice" },
      { name: "Employment Type", type: "Multiple Choice" },
      { name: "Phone", type: "Phone" },
      { name: "Start Date", type: "Date" },
    ],
    sampleCols: ["First Name", "Last Name", "Email", "Role", "Employment Type"],
    sampleRows: [
      ["David", "Osei", "d.osei@hospital.com", "Nurse", "Full-time"],
      ["Priya", "Sharma", "p.sharma@hospital.com", "Senior Nurse", "Full-time"],
      ["Carlos", "Rivera", "c.rivera@hospital.com", "Nurse", "Part-time"],
    ],
  },
  "Shifts": {
    description: "Scheduled shift records", records: 450,
    fields: [
      { name: "Shift ID", type: "Auto Increment", required: true },
      { name: "Staff Member", type: "Connection → Staff", required: true },
      { name: "Department", type: "Connection → Departments" },
      { name: "Date", type: "Date", required: true },
      { name: "Start Time", type: "Time", required: true },
      { name: "End Time", type: "Time", required: true },
      { name: "Shift Type", type: "Multiple Choice" },
      { name: "Status", type: "Multiple Choice" },
    ],
    sampleCols: ["Staff Member", "Department", "Date", "Start Time", "Status"],
    sampleRows: [
      ["David Osei", "Emergency", "May 28, 2026", "7:00 AM", "Confirmed"],
      ["Priya Sharma", "ICU", "May 28, 2026", "3:00 PM", "Confirmed"],
      ["Carlos Rivera", "Pediatrics", "May 29, 2026", "8:00 AM", "Open"],
    ],
  },
  "Departments": {
    description: "Hospital departments and units", records: 8,
    fields: [
      { name: "Dept ID", type: "Auto Increment", required: true },
      { name: "Name", type: "Short Text", required: true },
      { name: "Department Head", type: "Connection → Staff" },
      { name: "Location", type: "Short Text" },
      { name: "Staff Count", type: "Equation" },
      { name: "Description", type: "Paragraph Text" },
    ],
    sampleCols: ["Name", "Department Head", "Location", "Staff Count"],
    sampleRows: [
      ["Emergency", "Dr. Helen Marsh", "Building A, Floor 1", "12"],
      ["ICU", "Dr. Robert Kline", "Building B, Floor 3", "8"],
      ["Pediatrics", "Dr. Aisha Thomas", "Building C, Floor 2", "6"],
    ],
  },
  "Leave Requests": {
    description: "Time-off and leave submissions", records: 12,
    fields: [
      { name: "Request ID", type: "Auto Increment", required: true },
      { name: "Staff Member", type: "Connection → Staff", required: true },
      { name: "Leave Type", type: "Multiple Choice", required: true },
      { name: "Start Date", type: "Date", required: true },
      { name: "End Date", type: "Date", required: true },
      { name: "Status", type: "Multiple Choice" },
      { name: "Approved By", type: "Connection → Staff" },
      { name: "Notes", type: "Paragraph Text" },
    ],
    sampleCols: ["Staff Member", "Leave Type", "Start Date", "End Date", "Status"],
    sampleRows: [
      ["Carlos Rivera", "Annual Leave", "Jun 10, 2026", "Jun 14, 2026", "Pending"],
      ["David Osei", "Sick Leave", "May 23, 2026", "May 23, 2026", "Approved"],
      ["Priya Sharma", "Training", "Jun 5, 2026", "Jun 6, 2026", "Approved"],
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

function SidebarSection({ label, children, action }: { label: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div>
      <div className="px-3 mb-1 flex items-center justify-between">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{label}</span>
        {action}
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
  badge,
  onClick,
}: {
  icon?: React.ElementType;
  label: string;
  active?: boolean;
  sub?: boolean;
  badge?: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-md text-sm transition-colors text-left ${sub ? "pl-7" : ""} ${
        active
          ? "bg-primary/10 text-primary font-medium"
          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      }`}
    >
      {Icon && <Icon size={15} className={active ? "text-primary" : "text-muted-foreground"} />}
      <span className="flex-1 truncate">{label}</span>
      {badge && <span className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-medium">{badge}</span>}
    </button>
  );
}

const PAGES = {
  main: [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Shift Schedule", icon: FileText },
    { name: "Staff Directory", icon: Users },
    { name: "My Shifts", icon: FileText },
  ],
  profile: [
    { name: "Account Settings", icon: Settings },
  ],
};

function ClassicSidebar({ activeTab, setActiveTab, activePage, setActivePage, activeDataSection, setActiveDataSection, activeOverviewSection, setActiveOverviewSection, activeTable, setActiveTable }: {
  activeTab: Tab;
  setActiveTab: (t: Tab) => void;
  activePage: string;
  setActivePage: (p: string) => void;
  activeDataSection: DataSection;
  setActiveDataSection: (s: DataSection) => void;
  activeOverviewSection: OverviewSection;
  setActiveOverviewSection: (s: OverviewSection) => void;
  activeTable: string | null;
  setActiveTable: (t: string | null) => void;
}) {
  const { collapsed } = useSidebar();

  type CItem = { kind: "btn"; icon: React.ElementType; label: string; active?: boolean; onClick?: () => void } | { kind: "div" };

  const collapsedItemsByTab: Record<Tab, CItem[]> = {
    overview: [
      { kind: "btn", icon: LayoutDashboard, label: "Overview", active: activeOverviewSection === "overview", onClick: () => setActiveOverviewSection("overview") },
      { kind: "btn", icon: Activity, label: "Activity", active: activeOverviewSection === "activity", onClick: () => setActiveOverviewSection("activity") },
      { kind: "div" },
      { kind: "btn", icon: Database, label: "Data & Workflows", onClick: () => setActiveTab("data") },
      { kind: "btn", icon: FileText, label: "Pages", onClick: () => setActiveTab("pages") },
      { kind: "btn", icon: Palette, label: "Themes", onClick: () => setActiveTab("themes") },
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
      { kind: "btn", icon: Key, label: "API Keys", active: activeDataSection === "api-keys" },
      { kind: "btn", icon: FileJson, label: "Schema Export", active: activeDataSection === "schema-export" },
    ],
    pages: [
      { kind: "btn", icon: LayoutDashboard, label: "Dashboard", active: activePage === "Dashboard", onClick: () => setActivePage("Dashboard") },
      { kind: "btn", icon: FileText, label: "Shift Schedule", active: activePage === "Shift Schedule", onClick: () => setActivePage("Shift Schedule") },
      { kind: "btn", icon: Users, label: "Staff Directory", active: activePage === "Staff Directory", onClick: () => setActivePage("Staff Directory") },
      { kind: "btn", icon: FileText, label: "My Shifts", active: activePage === "My Shifts", onClick: () => setActivePage("My Shifts") },
      { kind: "div" },
      { kind: "btn", icon: Settings, label: "Account Settings", active: activePage === "Account Settings", onClick: () => setActivePage("Account Settings") },
    ],
    themes: [
      { kind: "btn", icon: Paintbrush, label: "Default Live App Theme" },
      { kind: "btn", icon: Paintbrush, label: "My Custom Theme", active: true },
      { kind: "div" },
      { kind: "btn", icon: Palette, label: "Colors" },
      { kind: "btn", icon: Type, label: "Typography" },
      { kind: "btn", icon: LayoutGrid, label: "Layout" },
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
        <div className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center my-1">
          <LayoutGrid size={12} className="text-primary" />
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
          <div className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center shrink-0">
            <LayoutGrid size={12} className="text-primary" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-foreground truncate">Staff Scheduling</div>
            <div className="text-[10px] text-muted-foreground">Classic Knack App</div>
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
              <SidebarItem icon={FileText} label="Pages" onClick={() => setActiveTab("pages")} />
              <SidebarItem icon={Palette} label="Themes" onClick={() => setActiveTab("themes")} />
              <SidebarItem icon={Rocket} label="Deployments" onClick={() => setActiveTab("deployments")} />
              <SidebarItem icon={Settings2} label="Settings" onClick={() => setActiveTab("settings")} />
            </SidebarSection>
          </>
        )}

        {activeTab === "pages" && (
          <>
            <SidebarSection
              label={`Main Pages (${PAGES.main.length})`}
              action={<button onClick={() => {}} className="text-primary hover:text-primary/80"><Plus size={13} /></button>}
            >
              {PAGES.main.map((page) => (
                <SidebarItem
                  key={page.name}
                  icon={page.icon}
                  label={page.name}
                  active={activePage === page.name}
                  onClick={() => setActivePage(page.name)}
                />
              ))}
            </SidebarSection>
            <SidebarSection
              label={`Profile Pages (${PAGES.profile.length})`}
              action={<button className="text-primary hover:text-primary/80"><Plus size={13} /></button>}
            >
              {PAGES.profile.map((page) => (
                <SidebarItem
                  key={page.name}
                  icon={page.icon}
                  label={page.name}
                  active={activePage === page.name}
                  onClick={() => setActivePage(page.name)}
                />
              ))}
            </SidebarSection>
          </>
        )}

        {activeTab === "data" && (
          <>
            <SidebarSection label="Data">
              <SidebarItem icon={Layers} label="Tables" active={activeDataSection === "tables" && !activeTable} badge="4" onClick={() => { setActiveDataSection("tables"); setActiveTable(null); }} />
              {activeDataSection === "tables" && ["Staff", "Shifts", "Departments", "Leave Requests"].map((t) => (
                <SidebarItem key={t} label={t} sub icon={Table} active={activeTable === t} onClick={() => { setActiveDataSection("tables"); setActiveTable(t); }} />
              ))}
            </SidebarSection>
            <SidebarSection label="Access">
              <SidebarItem icon={Users} label="User Roles" active={activeDataSection === "user-roles"} onClick={() => setActiveDataSection("user-roles")} />
              <SidebarItem icon={UserCog} label="Permissions" active={activeDataSection === "permissions"} onClick={() => setActiveDataSection("permissions")} />
            </SidebarSection>
            <SidebarSection label="Automation">
              <SidebarItem icon={Zap} label="Workflows" active={activeDataSection === "workflows"} badge="3" onClick={() => setActiveDataSection("workflows")} />
              <SidebarItem icon={Plug} label="Integrations" active={activeDataSection === "integrations"} badge="2" onClick={() => setActiveDataSection("integrations")} />
            </SidebarSection>
            <SidebarSection label="Developer">
              <SidebarItem icon={Key} label="API Keys" active={activeDataSection === "api-keys"} onClick={() => setActiveDataSection("api-keys")} />
              <SidebarItem icon={FileJson} label="Schema Export" active={activeDataSection === "schema-export"} onClick={() => setActiveDataSection("schema-export")} />
            </SidebarSection>
          </>
        )}

        {activeTab === "themes" && (
          <>
            <SidebarSection label="Themes">
              <SidebarItem icon={Paintbrush} label="Default Live App Theme" />
              <SidebarItem icon={Paintbrush} label="My Custom Theme" active badge="active" />
            </SidebarSection>
            <SidebarSection label="Customize">
              <SidebarItem icon={Palette} label="Colors" />
              <SidebarItem icon={Type} label="Typography" />
              <SidebarItem icon={LayoutGrid} label="Layout" />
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
              <SidebarItem icon={Link2} label="Custom Domain" />
            </SidebarSection>
            <SidebarSection label="Developer">
              <SidebarItem icon={Key} label="API & Code" />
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

const PAGE_CONTENT: Record<string, { sections: Array<{ type: string; label: string; fields?: string[] }> }> = {
  "Dashboard": {
    sections: [
      { type: "rich-text", label: "Welcome Banner" },
      { type: "report", label: "Shift Overview Chart", fields: ["Staff Count", "Shifts This Week", "Open Shifts"] },
      { type: "table", label: "Upcoming Shifts", fields: ["Staff Name", "Role", "Date", "Start Time", "End Time", "Department"] },
    ]
  },
  "Shift Schedule": {
    sections: [
      { type: "form", label: "Add Shift", fields: ["Staff Member", "Date", "Start Time", "End Time", "Department", "Notes"] },
      { type: "table", label: "All Shifts", fields: ["Staff Name", "Date", "Start", "End", "Department", "Status"] },
    ]
  },
  "Staff Directory": {
    sections: [
      { type: "table", label: "All Staff", fields: ["Name", "Role", "Department", "Email", "Phone", "Status"] },
    ]
  },
  "My Shifts": {
    sections: [
      { type: "table", label: "My Upcoming Shifts", fields: ["Date", "Start Time", "End Time", "Department"] },
      { type: "form", label: "Request Leave", fields: ["Leave Type", "Start Date", "End Date", "Notes"] },
    ]
  },
  "Account Settings": {
    sections: [
      { type: "form", label: "Profile", fields: ["First Name", "Last Name", "Email", "Phone"] },
      { type: "form", label: "Change Password", fields: ["Current Password", "New Password", "Confirm Password"] },
    ]
  },
};

function PageTypeIcon({ type }: { type: string }) {
  if (type === "form") return <FormInput className="h-4 w-4 text-purple-500" />;
  if (type === "table") return <Table className="h-4 w-4 text-blue-500" />;
  if (type === "rich-text") return <FileText className="h-4 w-4 text-gray-500" />;
  if (type === "report") return <LayoutDashboard className="h-4 w-4 text-orange-500" />;
  return <FileText className="h-4 w-4 text-gray-500" />;
}

function PageTypeLabel({ type }: { type: string }) {
  const labels: Record<string, string> = {
    "form": "Form",
    "table": "List/Grid",
    "rich-text": "Rich Text",
    "report": "Report / Chart",
  };
  return <span className="text-xs text-muted-foreground">{labels[type] ?? type}</span>;
}

export default function ClassicAppBuilder() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [hipaaEnabled, setHipaaEnabled] = useState(true);
  const [activeDataSection, setActiveDataSection] = useState<DataSection>("tables");
  const [activeOverviewSection, setActiveOverviewSection] = useState<OverviewSection>("overview");
  const [activePage, setActivePage] = useState("Dashboard");
  const [activeTable, setActiveTable] = useState<string | null>(null);

  const tabTriggerClass =
    "data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 h-14 font-medium text-gray-500 data-[state=active]:text-primary transition-none";

  const handleTabChange = (t: string) => {
    setActiveTab(t as Tab);
  };

  return (
    <AppLayout sidebarContent={
      <ClassicSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activePage={activePage}
        setActivePage={setActivePage}
        activeDataSection={activeDataSection}
        setActiveDataSection={setActiveDataSection}
        activeOverviewSection={activeOverviewSection}
        setActiveOverviewSection={setActiveOverviewSection}
        activeTable={activeTable}
        setActiveTable={setActiveTable}
      />
    }>
      <div className="flex flex-col h-full bg-gray-50">

        {/* App Header */}
        <header className="bg-white border-b px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-gray-900">Staff Scheduling</h1>
            <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/10 font-medium">
              <LayoutGrid className="w-3 h-3 mr-1" /> Classic Knack App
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
            <Link href="/app/classic/2/live">
              <Button variant="outline" className="border-gray-200 text-gray-700 bg-white shadow-sm" data-testid="button-view-live-classic">
                <MonitorPlay className="w-4 h-4 mr-2" /> View Live App
              </Button>
            </Link>
          </div>
        </header>

        {/* Tabs */}
        <div className="bg-white border-b px-6 shrink-0">
          <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
            <TabsList className="bg-transparent h-14 p-0 space-x-6 border-none">
              <TabsTrigger value="overview" className={tabTriggerClass} data-testid="tab-overview">Overview</TabsTrigger>
              <TabsTrigger value="data" className={tabTriggerClass} data-testid="tab-data">Data & Workflows</TabsTrigger>
              <TabsTrigger value="pages" className={tabTriggerClass} data-testid="tab-pages">Pages</TabsTrigger>
              <TabsTrigger value="themes" className={tabTriggerClass} data-testid="tab-themes">Themes</TabsTrigger>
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
                  <p className="text-sm text-gray-500 mt-0.5">All changes and events for Staff Scheduling</p>
                </div>
                <div className="flex items-center gap-2">
                  {["All", "Data", "Pages", "Deployments"].map((f) => (
                    <button key={f} className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${f === "All" ? "bg-primary text-white border-primary" : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"}`}>{f}</button>
                  ))}
                </div>
              </div>
              <Card className="border-gray-200 shadow-sm">
                <CardContent className="p-0">
                  {[
                    { icon: Zap, iconBg: "bg-yellow-100", iconColor: "text-yellow-600", title: "Automation triggered — Shift Reminder", detail: "Sent to 8 staff members with shifts tomorrow", actor: "System", time: "1 hour ago", tag: "Data" },
                    { icon: Database, iconBg: "bg-blue-100", iconColor: "text-blue-600", title: "Schema updated — Shifts table", detail: "Added 'break_duration' field (Number)", actor: "Jamie Torres", time: "3 hours ago", tag: "Data" },
                    { icon: FileText, iconBg: "bg-indigo-100", iconColor: "text-indigo-600", title: "Page updated — Shift Calendar", detail: "Grid view layout published to live app", actor: "Jamie Torres", time: "4 hours ago", tag: "Pages" },
                    { icon: Users, iconBg: "bg-green-100", iconColor: "text-green-600", title: "New user registered — Staff role", detail: "alex.morgan@hospital.org added to Staff Scheduling", actor: "System", time: "5 hours ago", tag: "Data" },
                    { icon: Rocket, iconBg: "bg-green-100", iconColor: "text-green-600", title: "Deployment updated — Live", detail: "App published at scheduling.knack.com/hospital", actor: "Jamie Torres", time: "1 day ago", tag: "Deployments" },
                    { icon: Key, iconBg: "bg-gray-100", iconColor: "text-gray-600", title: "New API key created — Production", detail: "Key prefix: knack_live_pk_•••••••••", actor: "Jamie Torres", time: "2 days ago", tag: "Data" },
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
                            { name: "Staff", count: "18 records" },
                            { name: "Shifts", count: "450 records" },
                            { name: "Departments", count: "8 records" },
                            { name: "Leave Requests", count: "12 records" },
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
                            { role: "Staff", color: "bg-blue-50 text-blue-700 border-blue-200" },
                            { role: "Manager", color: "bg-green-50 text-green-700 border-green-200" },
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
                            { name: "Shift Reminder SMS", active: true },
                            { name: "Leave Request Approved", active: true },
                            { name: "New Staff Welcome Email", active: true },
                          ].map((wf) => (
                            <div key={wf.name} className="flex items-center gap-2 text-sm text-gray-600">
                              <div className="w-1.5 h-1.5 rounded-full shrink-0 bg-green-400" />
                              <span className="truncate">{wf.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full mt-6" onClick={() => setActiveTab("data")} data-testid="button-open-data">
                      Open Data Builder <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </CardContent>
                </Card>

                {/* Pages card */}
                <Card className="border-gray-200 shadow-sm flex flex-col">
                  <CardHeader className="bg-gray-50/50 border-b pb-4">
                    <CardTitle className="flex items-center text-lg gap-2 text-gray-800">
                      <FileText className="h-5 w-5 text-gray-500" /> Pages
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">Visual no-code frontend.</p>
                  </CardHeader>
                  <CardContent className="pt-6 flex-1 flex flex-col">
                    <div className="space-y-3 flex-1">
                      <div>
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Main Pages</h4>
                        {PAGES.main.map((p) => (
                          <div key={p.name} className="flex items-center gap-2 py-1.5 text-sm text-gray-700">
                            <p.icon className="h-4 w-4 text-gray-400 shrink-0" />
                            {p.name}
                          </div>
                        ))}
                      </div>
                      <div className="border-t pt-3">
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Profile Pages</h4>
                        {PAGES.profile.map((p) => (
                          <div key={p.name} className="flex items-center gap-2 py-1.5 text-sm text-gray-700">
                            <p.icon className="h-4 w-4 text-gray-400 shrink-0" />
                            {p.name}
                          </div>
                        ))}
                      </div>
                    </div>
                    <Button variant="outline" className="w-full mt-6" onClick={() => setActiveTab("pages")} data-testid="button-open-pages">
                      Open Page Builder <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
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
                        <div>
                          <div className="text-xs text-gray-500 mb-1">Production URL</div>
                          <Link href="/app/classic/2/live" className="text-sm font-medium text-blue-600 hover:underline">apps.knack.com/staff-scheduling</Link>
                        </div>
                        <div className="mt-3">
                          <div className="text-xs text-gray-500 mb-1">Last Published</div>
                          <div className="text-sm font-medium text-gray-700">Yesterday at 3:14 PM</div>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full mt-6" onClick={() => setActiveTab("deployments")} data-testid="button-manage-deploy">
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
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { name: "Twilio", desc: "SMS shift reminders", connected: true, logoBg: "bg-[#F22F46]", logoText: "Tw", logoTextColor: "text-white text-[9px] font-black" },
                      { name: "Microsoft Outlook", desc: "Calendar sync", connected: true, logoBg: "bg-[#0078D4]", logoText: "OL", logoTextColor: "text-white text-[9px] font-black" },
                      { name: "GitHub", desc: "Source control", connected: true, logoBg: "bg-gray-900", logoSlug: "github/ffffff" },
                      { name: "ADP", desc: "Payroll export", connected: false, logoBg: "bg-gray-100", logoText: "ADP", logoTextColor: "text-gray-500 text-[9px] font-black" },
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

              {/* Activity */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Activity className="h-5 w-5 text-gray-500" /> Recent Activity
                </h3>
                <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
                  <div className="divide-y">
                    {[
                      { icon: FileText, color: "bg-primary/10 text-primary", title: "Page updated", sub: "Shift Schedule — added Department filter to list", time: "Yesterday, 3:14 PM" },
                      { icon: Database, color: "bg-blue-100 text-blue-600", title: "Schema updated", sub: "Added 'Department' field to Shifts table", time: "Yesterday, 2:50 PM" },
                      { icon: Palette, color: "bg-orange-100 text-orange-600", title: "Theme updated", sub: "Applied 'My Custom Theme' as the active theme", time: "2 days ago" },
                      { icon: Rocket, color: "bg-green-100 text-green-600", title: "App published", sub: "Staff Scheduling live at apps.knack.com/staff-scheduling", time: "3 days ago" },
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

          {/* ── PAGES ── */}
          {activeTab === "pages" && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex items-center justify-between bg-white border rounded-xl px-5 py-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">Page Builder</div>
                    <div className="text-xs text-gray-500">Visual no-code editor</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="gap-2" data-testid="button-preview-changes">
                    <Eye className="h-4 w-4" /> Preview Changes
                  </Button>
                  <Button size="sm" className="bg-primary hover:bg-primary/90 text-white gap-2" data-testid="button-save-page">
                    Save Changes
                  </Button>
                </div>
              </div>

              {/* Page title */}
              <div className="flex items-center gap-3 px-1">
                <div className="text-sm text-muted-foreground">Editing:</div>
                <div className="flex items-center gap-2">
                  {PAGES.main.concat(PAGES.profile).map((p) => (
                    <button
                      key={p.name}
                      onClick={() => setActivePage(p.name)}
                      className={`text-sm px-3 py-1 rounded-full font-medium transition-colors ${activePage === p.name ? "bg-primary text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Page content */}
              <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
                {/* Page header bar */}
                <div className="border-b px-5 py-3 bg-gray-50 flex items-center justify-between">
                  <div className="font-semibold text-gray-800">{activePage}</div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">{PAGE_CONTENT[activePage]?.sections.length ?? 0} elements</Badge>
                    <Button variant="outline" size="sm" className="h-7 text-xs gap-1.5">
                      <Plus className="h-3 w-3" /> Add Element
                    </Button>
                  </div>
                </div>

                {/* Page sections */}
                <div className="p-6 space-y-4">
                  {(PAGE_CONTENT[activePage]?.sections ?? []).map((section, i) => (
                    <div key={i} className="border rounded-xl overflow-hidden group hover:border-primary/50 transition-colors">
                      {/* Section header */}
                      <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border-b">
                        <PageTypeIcon type={section.type} />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-gray-900">{section.label}</div>
                          <PageTypeLabel type={section.type} />
                        </div>
                        <Button variant="ghost" size="sm" className="h-7 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                          Edit
                        </Button>
                      </div>

                      {/* Section fields preview */}
                      {section.fields && (
                        <div className="px-4 py-3">
                          {section.type === "form" && (
                            <div className="grid grid-cols-2 gap-3">
                              {section.fields.map((field) => (
                                <div key={field} className="border rounded-md px-3 py-2 text-sm text-gray-500 bg-gray-50">
                                  <div className="text-[10px] text-gray-400 uppercase tracking-wide mb-0.5">{field}</div>
                                  <div className="h-5 bg-gray-200/80 rounded w-full" />
                                </div>
                              ))}
                            </div>
                          )}
                          {(section.type === "table" || section.type === "report") && (
                            <div className="overflow-x-auto">
                              <div className="flex gap-0 border rounded-md overflow-hidden text-xs min-w-max">
                                {section.fields.map((field, fi) => (
                                  <div key={field} className="min-w-[100px]">
                                    <div className="bg-gray-100 border-b px-3 py-1.5 font-semibold text-gray-600">{field}</div>
                                    {[0, 1, 2].map((row) => (
                                      <div key={row} className={`px-3 py-2 text-gray-400 ${row < 2 ? "border-b" : ""} ${fi < (section.fields?.length ?? 0) - 1 ? "border-r" : ""}`}>
                                        <div className="h-3 bg-gray-200 rounded w-full" />
                                      </div>
                                    ))}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          {section.type === "rich-text" && (
                            <div className="space-y-1.5">
                              <div className="h-4 bg-gray-200 rounded w-3/4" />
                              <div className="h-3 bg-gray-100 rounded w-full" />
                              <div className="h-3 bg-gray-100 rounded w-5/6" />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}

                  <button className="w-full border-2 border-dashed border-gray-200 hover:border-primary/40 rounded-xl py-5 text-sm text-gray-400 hover:text-primary transition-colors flex items-center justify-center gap-2" data-testid="button-add-section">
                    <Plus className="h-4 w-4" /> Add Section
                  </button>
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
                      <p className="text-sm text-gray-500 mt-0.5">4 tables · 488 total records</p>
                    </div>
                    <Button size="sm" className="gap-1.5 text-sm"><Plus className="h-4 w-4" /> New Table</Button>
                  </div>
                  <Card className="border-gray-200 shadow-sm">
                    <CardContent className="p-0">
                      {[
                        { name: "Staff", records: 18, fields: 9, description: "Employee profiles and roles", updated: "1d ago" },
                        { name: "Shifts", records: 450, fields: 8, description: "Scheduled shift records", updated: "1h ago" },
                        { name: "Departments", records: 8, fields: 5, description: "Hospital departments and units", updated: "3d ago" },
                        { name: "Leave Requests", records: 12, fields: 7, description: "Time-off and leave submissions", updated: "5h ago" },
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

              {activeDataSection === "tables" && activeTable && SS_TABLES[activeTable] && (() => {
                const tbl = SS_TABLES[activeTable];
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
                        { role: "Admin", users: 2, color: "bg-red-100 text-red-700", description: "Full access to all records, settings, and billing", permissions: ["All tables", "All settings", "Billing", "User management"] },
                        { role: "Manager", users: 5, color: "bg-blue-100 text-blue-700", description: "Can view and edit shift records and approve leave requests", permissions: ["Staff", "Shifts", "Leave Requests", "Departments"] },
                        { role: "Staff", users: 18, color: "bg-gray-100 text-gray-700", description: "Can view their own shifts and submit leave requests", permissions: ["Own shifts only", "Leave Requests"] },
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
                      <span className="font-semibold">HIPAA Note:</span> Role-based access is enforced server-side. Staff cannot access other employees' records regardless of how they navigate.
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
                            {["Admin", "Manager", "Staff"].map((role) => (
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
                            { table: "Staff", admin: [true,true,true,true], manager: [true,false,true,false], staff: [true,false,false,false] },
                            { table: "Shifts", admin: [true,true,true,true], manager: [true,true,true,true], staff: [true,false,false,false] },
                            { table: "Departments", admin: [true,true,true,true], manager: [true,false,false,false], staff: [true,false,false,false] },
                            { table: "Leave Requests", admin: [true,true,true,true], manager: [true,false,true,true], staff: [true,true,false,false] },
                          ].map((row) => (
                            <tr key={row.table} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                              <td className="px-5 py-3.5 text-sm font-medium text-gray-800">{row.table}</td>
                              {[row.admin, row.manager, row.staff].map((perms, gi) => (
                                <td key={gi} className="px-4 py-3.5" colSpan={4}>
                                  <div className="flex justify-center gap-3">
                                    {perms.map((allowed, pi) => (
                                      <div key={pi} className="w-8 flex justify-center">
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
                        { name: "Shift Reminder SMS", trigger: "Shifts · 24h before start time", action: "Send SMS via Twilio", lastRun: "1h ago", active: true },
                        { name: "Leave Request Approved", trigger: "Leave Requests · Status → Approved", action: "Send Email", lastRun: "2d ago", active: true },
                        { name: "New Staff Welcome Email", trigger: "Staff · Record created", action: "Send Email", lastRun: "5d ago", active: true },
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
                      <p className="text-sm text-gray-500 mt-0.5">Connect Staff Scheduling to third-party services</p>
                    </div>
                    <Button variant="outline" size="sm" className="gap-1.5 text-sm"><Plus className="h-4 w-4" /> Browse Integrations</Button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { name: "Twilio", description: "Send shift reminders and leave notifications to staff via SMS", status: "Connected", statusColor: "bg-green-50 text-green-700", logoBg: "bg-[#F22F46]", logoText: "Tw", logoTextColor: "text-white text-[11px] font-black tracking-tight" },
                      { name: "Microsoft Outlook", description: "Sync approved shifts and leave to staff Outlook calendars automatically", status: "Connected", statusColor: "bg-green-50 text-green-700", logoBg: "bg-[#0078D4]", logoText: "OL", logoTextColor: "text-white text-[11px] font-black tracking-tight" },
                      { name: "ADP", description: "Export approved shifts directly to ADP for payroll processing", status: "Not configured", statusColor: "bg-gray-100 text-gray-600", logoBg: "bg-[#CC0000]", logoText: "ADP", logoTextColor: "text-white text-[11px] font-black tracking-tight" },
                    ].map((intg, i) => (
                      <Card key={i} className="border-gray-200 shadow-sm">
                        <CardContent className="pt-5 pb-5 px-5">
                          <div className="flex items-start justify-between mb-3">
                            <div className={`rounded-xl ${intg.logoBg} w-11 h-11 flex items-center justify-center shrink-0`}>
                              <span className={intg.logoTextColor}>{intg.logoText}</span>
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
                        { name: "Production API Key", prefix: "knack_live_pk_f7d3••••••••", created: "May 10, 2026", lastUsed: "1h ago", env: "Production" },
                        { name: "Development API Key", prefix: "knack_test_pk_a2b8••••••••", created: "May 10, 2026", lastUsed: "3d ago", env: "Development" },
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
                          <FileJson className="h-4 w-4" /> staff_scheduling_schema.json
                        </CardTitle>
                        <Button variant="ghost" size="sm" className="text-xs gap-1.5 h-7"><Copy className="h-3 w-3" /> Copy</Button>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      <pre className="text-xs text-gray-600 font-mono p-5 overflow-auto bg-gray-50 rounded-b-xl leading-relaxed">{`{
  "app": "Staff Scheduling",
  "version": "1.0.0",
  "generated": "2026-05-26T00:00:00Z",
  "tables": [
    {
      "name": "staff",
      "records": 18,
      "fields": [
        { "key": "name", "type": "Name", "required": true },
        { "key": "email", "type": "Email", "required": true },
        { "key": "department", "type": "Connection → departments", "required": true },
        { "key": "role", "type": "Single Choice", "options": ["Nurse","Physician","Admin","Technician"] },
        { "key": "start_date", "type": "Date", "required": false }
      ]
    },
    {
      "name": "shifts",
      "records": 450,
      "fields": [
        { "key": "staff", "type": "Connection → staff", "required": true },
        { "key": "department", "type": "Connection → departments", "required": true },
        { "key": "start_time", "type": "Date/Time", "required": true },
        { "key": "end_time", "type": "Date/Time", "required": true },
        { "key": "break_duration", "type": "Number", "required": false }
      ]
    },
    {
      "name": "leave_requests",
      "records": 12,
      "fields": [
        { "key": "staff", "type": "Connection → staff", "required": true },
        { "key": "start_date", "type": "Date", "required": true },
        { "key": "end_date", "type": "Date", "required": true },
        { "key": "reason", "type": "Paragraph Text", "required": false },
        { "key": "status", "type": "Single Choice", "options": ["Pending","Approved","Denied"] }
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

          {/* ── THEMES ── */}
          {activeTab === "themes" && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex items-center justify-between bg-white border rounded-xl px-5 py-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="bg-orange-50 p-2 rounded-lg">
                    <Palette className="h-5 w-5 text-orange-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">Themes</div>
                    <div className="text-xs text-gray-500">Customize how your live app looks</div>
                  </div>
                </div>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white gap-2" data-testid="button-new-theme">
                  <Plus className="h-4 w-4" /> New Theme
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-5">
                {[
                  {
                    name: "Default Live App Theme",
                    version: "v14 · Automatically updated",
                    active: false,
                    colors: ["#D946A6", "#7C3AED", "#0EA5E9", "#10B981", "#F59E0B"],
                    icon: "✦",
                  },
                  {
                    name: "My Custom Theme",
                    version: "v12 · Updated Dec 11, 2025",
                    active: true,
                    colors: ["#1A56DB", "#0F766E", "#DC2626", "#7C3AED", "#B45309"],
                    icon: "✿",
                  },
                ].map((theme) => (
                  <Card key={theme.name} className={`border-2 shadow-sm transition-all ${theme.active ? "border-primary shadow-[0_4px_20px_rgb(217,70,166,0.12)]" : "border-gray-200 hover:border-gray-300"}`}>
                    <CardContent className="p-5">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="h-14 w-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-2xl font-bold shrink-0">
                          {theme.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <div className="text-sm font-semibold text-gray-900">{theme.name}</div>
                            {theme.active && <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-xs border-0">Active</Badge>}
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5">{theme.version}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mb-4">
                        {theme.colors.map((c) => (
                          <div key={c} className="w-6 h-6 rounded-full border border-gray-200 shadow-sm" style={{ backgroundColor: c }} />
                        ))}
                      </div>

                      {theme.active ? (
                        <Button variant="outline" size="sm" className="w-full text-xs" data-testid="button-customize-theme">
                          <Paintbrush className="h-3 w-3 mr-1.5" /> Customize
                        </Button>
                      ) : (
                        <Button size="sm" className="w-full text-xs bg-primary hover:bg-primary/90 text-white" data-testid="button-apply-theme">
                          Apply Theme
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Color palette preview */}
              <Card className="border-gray-200 shadow-sm">
                <CardHeader className="bg-gray-50/50 border-b pb-4">
                  <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
                    <Palette className="h-4 w-4" /> Active Theme: My Custom Theme
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-5">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Colors</div>
                      <div className="space-y-2">
                        {[
                          { label: "Primary", hex: "#1A56DB" },
                          { label: "Secondary", hex: "#0F766E" },
                          { label: "Accent", hex: "#7C3AED" },
                          { label: "Background", hex: "#F9FAFB" },
                        ].map((c) => (
                          <div key={c.label} className="flex items-center gap-3">
                            <div className="w-7 h-7 rounded-md border border-gray-200 shadow-sm" style={{ backgroundColor: c.hex }} />
                            <div>
                              <div className="text-xs font-medium text-gray-800">{c.label}</div>
                              <div className="text-[10px] font-mono text-gray-400">{c.hex}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Typography</div>
                      <div className="space-y-2">
                        {[
                          { label: "Heading Font", value: "Inter" },
                          { label: "Body Font", value: "Inter" },
                          { label: "Base Size", value: "16px" },
                          { label: "Border Radius", value: "8px" },
                        ].map((t) => (
                          <div key={t.label} className="flex items-center justify-between py-1.5 border-b last:border-0">
                            <div className="text-xs text-gray-500">{t.label}</div>
                            <div className="text-xs font-medium text-gray-900">{t.value}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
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
                    <div className="font-semibold text-gray-900 text-sm">Deployments</div>
                    <div className="text-xs text-gray-500">HIPAA-compliant · Knack hosted</div>
                  </div>
                </div>
                <Button className="gap-2 bg-primary hover:bg-primary/90 text-white" data-testid="button-publish">
                  Publish Now <Rocket className="h-4 w-4" />
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <Card className="col-span-1 border-gray-200 shadow-sm">
                  <CardHeader className="bg-gray-50/50 border-b pb-4">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
                        <div className="bg-green-50 p-1.5 rounded-md">
                          <Globe className="h-4 w-4 text-green-600" />
                        </div>
                        Production
                      </CardTitle>
                      <Badge className="text-xs border bg-green-50 text-green-700 border-green-200">Live</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4 space-y-3">
                    <div>
                      <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">URL</div>
                      <Link href="/app/classic/2/live" className="text-xs font-medium text-blue-600 hover:underline truncate block">apps.knack.com/staff-scheduling</Link>
                    </div>
                    <div>
                      <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Last Published</div>
                      <div className="text-xs text-gray-700">Yesterday at 3:14 PM</div>
                    </div>
                    <Link href="/app/classic/2/live">
                      <Button variant="outline" size="sm" className="w-full text-xs gap-1.5 mt-2">
                        <ExternalLink className="h-3 w-3" /> Open
                      </Button>
                    </Link>
                  </CardContent>
                </Card>

                <Card className="col-span-2 border-gray-200 shadow-sm">
                  <CardHeader className="bg-gray-50/50 border-b pb-4">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
                        <div className="bg-green-50 p-1.5 rounded-md">
                          <ShieldCheck className="h-4 w-4 text-green-600" />
                        </div>
                        HIPAA Compliant Hosting
                      </CardTitle>
                      <Switch checked={hipaaEnabled} onCheckedChange={setHipaaEnabled} />
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        "AWS HIPAA-eligible infrastructure",
                        "Business Associate Agreement (BAA)",
                        "ePHI encrypted at rest and in transit",
                        "Audit logging enabled",
                        "Access controls and user roles",
                        "Automatic security updates",
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                          <CheckCircle2 className="h-3.5 w-3.5 text-green-500 shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                    <button className="text-xs text-primary font-medium mt-4 hover:underline block">View Audit Log</button>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-gray-200 shadow-sm">
                <CardHeader className="bg-gray-50/50 border-b pb-4">
                  <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
                    <History className="h-4 w-4" /> Publish History
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  {[
                    { message: "Updated Shift Schedule page — added Department filter", time: "Yesterday, 3:14 PM", by: "Mike Swindell" },
                    { message: "Applied My Custom Theme", time: "2 days ago", by: "Mike Swindell" },
                    { message: "Initial publish — Staff Scheduling app", time: "3 days ago", by: "Knack AI" },
                  ].map((d, i) => (
                    <div key={i} className="flex items-center gap-4 px-5 py-3.5 border-b last:border-0 hover:bg-gray-50 transition-colors">
                      <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900 truncate">{d.message}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{d.by} · {d.time}</div>
                      </div>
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
                    { label: "App Name", value: "Staff Scheduling" },
                    { label: "App URL", value: "apps.knack.com/staff-scheduling" },
                    { label: "Description", value: "Nurse and doctor shift scheduling for clinical staff" },
                  ]
                },
                {
                  section: "Build Mode",
                  icon: LayoutGrid,
                  items: [
                    { label: "Frontend Type", value: "Classic Knack (No-Code Builder)", type: "badge" },
                    { label: "Hosting", value: "Knack HIPAA Environment", type: "badge" },
                    { label: "Theme", value: "My Custom Theme", type: "badge" },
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
                    {group.items.map((item: any) => (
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
                      <div className="text-xs text-gray-500 mt-0.5">Permanently delete all pages, data, and publish history.</div>
                    </div>
                    <Button variant="outline" size="sm" className="border-red-200 text-red-600 hover:bg-red-50" data-testid="button-reset-classic">
                      Reset
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

        </div>
      </div>
      <AIChatPanel appName="Staff Scheduling" mode="classic" />
    </AppLayout>
  );
}
