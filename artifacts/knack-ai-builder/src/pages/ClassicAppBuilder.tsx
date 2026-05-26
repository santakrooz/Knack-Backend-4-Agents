import React, { useState } from "react";
import { Link } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  LayoutGrid, Database, Palette, Rocket, Settings2, ArrowLeft,
  LayoutDashboard, Activity, Table, Zap, Plug, Users, Globe,
  History, ScrollText, AlertTriangle, UserCog, Key, FileJson, Link2,
  Plus, ChevronRight, MonitorPlay, ExternalLink, CheckCircle2, Lock,
  ShieldCheck, FileText, FormInput, Layers, Eye, Paintbrush, Type,
  Settings
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";

type Tab = "overview" | "pages" | "data" | "themes" | "deployments" | "settings";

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

function ClassicSidebar({ activeTab, setActiveTab, activePage, setActivePage }: {
  activeTab: Tab;
  setActiveTab: (t: Tab) => void;
  activePage: string;
  setActivePage: (p: string) => void;
}) {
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
              <SidebarItem icon={LayoutDashboard} label="Overview" active onClick={() => setActiveTab("overview")} />
              <SidebarItem icon={Activity} label="Activity" />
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
              <SidebarItem icon={Layers} label="Tables" active badge="4" />
              {["Staff", "Shifts", "Departments", "Leave Requests"].map((t) => (
                <SidebarItem key={t} label={t} sub icon={Table} />
              ))}
            </SidebarSection>
            <SidebarSection label="Access">
              <SidebarItem icon={Users} label="User Roles" />
              <SidebarItem icon={UserCog} label="Permissions" />
            </SidebarSection>
            <SidebarSection label="Automation">
              <SidebarItem icon={Zap} label="Workflows" badge="3" />
              <SidebarItem icon={Plug} label="Integrations" badge="2" />
            </SidebarSection>
            <SidebarSection label="Developer">
              <SidebarItem icon={Key} label="API Keys" />
              <SidebarItem icon={FileJson} label="Schema Export" />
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
  const [activePage, setActivePage] = useState("Dashboard");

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
            <Button variant="outline" className="border-gray-200 text-gray-700 bg-white shadow-sm" data-testid="button-view-live-classic">
              <MonitorPlay className="w-4 h-4 mr-2" /> View Live App
            </Button>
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
          {activeTab === "overview" && (
            <div className="max-w-7xl mx-auto space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Data card */}
                <Card className="border-gray-200 shadow-sm flex flex-col">
                  <CardHeader className="bg-gray-50/50 border-b pb-4">
                    <CardTitle className="flex items-center text-lg gap-2 text-gray-800">
                      <Database className="h-5 w-5 text-gray-500" /> Data & Workflows
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">Managed securely by Knack.</p>
                  </CardHeader>
                  <CardContent className="pt-6 flex-1 flex flex-col">
                    <div className="space-y-2 flex-1">
                      <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Schema</h4>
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
                          <a href="#" className="text-sm font-medium text-blue-600 hover:underline">apps.knack.com/staff-scheduling</a>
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
            <div className="max-w-6xl mx-auto space-y-4">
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
            <div className="max-w-5xl mx-auto space-y-6">
              <div className="grid grid-cols-3 gap-6">
                <div className="col-span-2 space-y-4">
                  <Card className="border-gray-200 shadow-sm">
                    <CardHeader className="bg-gray-50/50 border-b pb-4">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
                          <Table className="h-4 w-4" /> Tables
                        </CardTitle>
                        <span className="text-xs text-gray-400">4 tables · 488 total records</span>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      {[
                        { name: "Staff", records: 18, fields: 9, description: "Employee profiles and roles" },
                        { name: "Shifts", records: 450, fields: 8, description: "Scheduled shift records" },
                        { name: "Departments", records: 8, fields: 5, description: "Hospital departments and units" },
                        { name: "Leave Requests", records: 12, fields: 7, description: "Time-off and leave submissions" },
                      ].map((table, i) => (
                        <div key={i} className="flex items-center gap-4 px-5 py-3.5 border-b last:border-0 hover:bg-gray-50 transition-colors cursor-pointer group">
                          <div className="bg-gray-100 group-hover:bg-primary/10 p-1.5 rounded transition-colors">
                            <Table className="h-4 w-4 text-gray-500 group-hover:text-primary transition-colors" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-gray-900">{table.name}</div>
                            <div className="text-xs text-gray-500 truncate">{table.description}</div>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-gray-400 shrink-0">
                            <span><span className="font-medium text-gray-700">{table.records}</span> records</span>
                            <span><span className="font-medium text-gray-700">{table.fields}</span> fields</span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 transition-colors" />
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card className="border-gray-200 shadow-sm">
                    <CardHeader className="bg-gray-50/50 border-b pb-4">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
                          <Zap className="h-4 w-4 text-yellow-500" /> Automations
                        </CardTitle>
                        <span className="text-xs text-gray-400">3 active</span>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      {[
                        { name: "Shift Reminder", trigger: "24h before Shift start time", active: true },
                        { name: "Leave Request Approved", trigger: "Leave Request status → Approved", active: true },
                        { name: "New Staff Welcome Email", trigger: "Staff record created", active: true },
                      ].map((flow, i) => (
                        <div key={i} className="flex items-center gap-4 px-5 py-3.5 border-b last:border-0 hover:bg-gray-50 transition-colors cursor-pointer">
                          <div className={`w-2 h-2 rounded-full shrink-0 ${flow.active ? "bg-green-400" : "bg-gray-300"}`} />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-gray-900">{flow.name}</div>
                            <div className="text-xs text-gray-500">Trigger: {flow.trigger}</div>
                          </div>
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${flow.active ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                            {flow.active ? "Active" : "Paused"}
                          </span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                <div className="col-span-1 space-y-4">
                  <Card className="border-gray-200 shadow-sm">
                    <CardHeader className="bg-gray-50/50 border-b pb-4">
                      <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
                        <Users className="h-4 w-4" /> User Roles
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-4 space-y-3">
                      {[
                        { role: "Admin", users: 2, access: "Full access", color: "bg-red-50 text-red-700" },
                        { role: "Manager", users: 5, access: "View + edit shifts", color: "bg-blue-50 text-blue-700" },
                        { role: "Staff", users: 18, access: "Own shifts only", color: "bg-gray-100 text-gray-700" },
                      ].map((r, i) => (
                        <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{r.role}</div>
                            <div className="text-xs text-gray-400">{r.access}</div>
                          </div>
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${r.color}`}>{r.users} users</span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card className="border-gray-200 shadow-sm">
                    <CardHeader className="bg-gray-50/50 border-b pb-4">
                      <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
                        <Plug className="h-4 w-4" /> Integrations
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-4 space-y-3">
                      {[
                        { name: "Twilio SMS", status: "Connected", dot: "bg-green-400" },
                        { name: "Outlook Calendar", status: "Connected", dot: "bg-green-400" },
                        { name: "ADP Payroll", status: "Not configured", dot: "bg-gray-300" },
                      ].map((intg, i) => (
                        <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                          <span className="text-sm text-gray-800">{intg.name}</span>
                          <div className="flex items-center gap-1.5 text-xs text-gray-500">
                            <div className={`w-1.5 h-1.5 rounded-full ${intg.dot}`} />
                            {intg.status}
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card className="border-gray-200 shadow-sm bg-gray-50/50">
                    <CardContent className="pt-5 pb-5">
                      <div className="flex items-start gap-3">
                        <Lock className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-xs font-semibold text-gray-800 mb-1">HIPAA Compliant</div>
                          <div className="text-xs text-gray-500 leading-relaxed">All data encrypted at rest and in transit in Amazon's HIPAA-eligible infrastructure.</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}

          {/* ── THEMES ── */}
          {activeTab === "themes" && (
            <div className="max-w-3xl mx-auto space-y-6">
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
                      <a href="#" className="text-xs font-medium text-blue-600 hover:underline truncate block">apps.knack.com/staff-scheduling</a>
                    </div>
                    <div>
                      <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Last Published</div>
                      <div className="text-xs text-gray-700">Yesterday at 3:14 PM</div>
                    </div>
                    <Button variant="outline" size="sm" className="w-full text-xs gap-1.5 mt-2">
                      <ExternalLink className="h-3 w-3" /> Open
                    </Button>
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
            <div className="max-w-2xl mx-auto space-y-6">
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
    </AppLayout>
  );
}
