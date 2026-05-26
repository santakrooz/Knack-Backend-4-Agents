import React, { useState } from "react";
import { Link } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Terminal, Github, Database, Code2, Rocket, ShieldCheck, Activity, Copy,
  Table, Users, Settings2, FileCode2, Zap, Plug, GitCommit, CheckCircle2,
  Clock, ExternalLink, ChevronRight, Lock, MonitorPlay, ArrowLeft, LayoutDashboard,
  GitBranch, BookOpen, Key, Globe, Cpu, FileJson, History, ScrollText,
  UserCog, Link2, AlertTriangle, Layers
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";

type Tab = "overview" | "data" | "frontend" | "deployments" | "settings";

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
}: {
  activeTab: Tab;
  setActiveTab: (t: Tab) => void;
}) {
  const [expandedTable, setExpandedTable] = useState<string | null>(null);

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
              <SidebarItem icon={LayoutDashboard} label="Overview" active onClick={() => setActiveTab("overview")} />
              <SidebarItem icon={Activity} label="Activity" onClick={() => setActiveTab("overview")} />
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
              <SidebarItem icon={Layers} label="Tables" active badge="5" />
              {["Patients", "Appointments", "Staff", "Prescriptions", "Refill Requests"].map((t) => (
                <SidebarItem key={t} label={t} sub icon={Table} />
              ))}
            </SidebarSection>
            <SidebarSection label="Access">
              <SidebarItem icon={Users} label="User Roles" />
              <SidebarItem icon={UserCog} label="Permissions" />
            </SidebarSection>
            <SidebarSection label="Automation">
              <SidebarItem icon={Zap} label="Workflows" badge="5" />
              <SidebarItem icon={Plug} label="Integrations" badge="3" />
            </SidebarSection>
            <SidebarSection label="Developer">
              <SidebarItem icon={Key} label="API Keys" />
              <SidebarItem icon={FileJson} label="Schema Export" />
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
  const [hipaaEnabled, setHipaaEnabled] = useState(true);

  const tabTriggerClass =
    "data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 h-14 font-medium text-gray-500 data-[state=active]:text-primary transition-none";

  return (
    <AppLayout sidebarContent={<AppContextSidebar activeTab={activeTab} setActiveTab={setActiveTab} />}>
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
            <Button variant="outline" className="border-gray-200 text-gray-700 bg-white shadow-sm" data-testid="button-view-live-app">
              <MonitorPlay className="w-4 h-4 mr-2" /> View Live App
            </Button>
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
          {activeTab === "overview" && (
            <div className="max-w-7xl mx-auto space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Backend card */}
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
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-4">Roles & Access</h4>
                        <div className="flex items-center gap-2 flex-wrap">
                          {["Patients", "Staff", "Admin"].map((r) => (
                            <Badge key={r} variant="outline" className="text-xs">{r}</Badge>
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
                      <Button className="w-full bg-[#111] hover:bg-[#222] text-white" data-testid="button-open-claude-code">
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
                            <a href="#" className="text-sm font-medium text-blue-600 hover:underline">apps.knack.com/patient-portal</a>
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
            <div className="max-w-5xl mx-auto space-y-6">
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
                  <Button variant="outline" size="sm" className="gap-2" data-testid="button-view-live">
                    <MonitorPlay className="h-4 w-4" /> View Live App
                  </Button>
                  <Button size="sm" className="bg-[#111] hover:bg-[#222] text-white gap-2" data-testid="button-open-claude">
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
            <div className="max-w-5xl mx-auto space-y-6">
              <div className="grid grid-cols-3 gap-6">
                <div className="col-span-2 space-y-4">
                  <Card className="border-gray-200 shadow-sm">
                    <CardHeader className="bg-gray-50/50 border-b pb-4">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
                          <Table className="h-4 w-4" /> Tables
                        </CardTitle>
                        <span className="text-xs text-gray-400">5 tables · 444 total records</span>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      {[
                        { name: "Patients", records: 47, fields: 14, description: "Patient demographics and contact info" },
                        { name: "Appointments", records: 312, fields: 11, description: "Scheduled visits linked to patients and staff" },
                        { name: "Staff", records: 18, fields: 9, description: "Physicians, nurses, and admin users" },
                        { name: "Prescriptions", records: 63, fields: 8, description: "Medications tied to patient records" },
                        { name: "Refill Requests", records: 4, fields: 6, description: "Pending medication refill submissions" },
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
                        <span className="text-xs text-gray-400">5 active</span>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      {[
                        { name: "Appointment Reminder Email", trigger: "24h before Appointment Date", active: true },
                        { name: "New Patient Welcome", trigger: "Patient record created", active: true },
                        { name: "Refill Request Notification", trigger: "Refill Request submitted", active: true },
                        { name: "Staff Shift Alert", trigger: "Appointment assigned to Staff", active: false },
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
                        { role: "Admin", users: 3, access: "Full access", color: "bg-red-50 text-red-700" },
                        { role: "Staff", users: 15, access: "Records + scheduling", color: "bg-blue-50 text-blue-700" },
                        { role: "Patients", users: 47, access: "Own records only", color: "bg-gray-100 text-gray-700" },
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
                        { name: "Epic EHR", status: "Connected", dot: "bg-green-400" },
                        { name: "Stripe Billing", status: "Connected", dot: "bg-green-400" },
                        { name: "Twilio SMS", status: "Connected", dot: "bg-green-400" },
                        { name: "DocuSign", status: "Not configured", dot: "bg-gray-300" },
                      ].map((intg, i) => (
                        <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                          <span className="text-sm text-gray-800">{intg.name}</span>
                          <div className="flex items-center gap-1.5 text-xs text-gray-500">
                            <div className={`w-1.5 h-1.5 rounded-full ${intg.dot}`} />
                            {intg.status}
                          </div>
                        </div>
                      ))}
                      <Button variant="outline" size="sm" className="w-full mt-2 text-xs gap-1.5" data-testid="button-add-integration">
                        <Plug className="h-3 w-3" /> Add Integration
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border-gray-200 shadow-sm bg-gray-50/50">
                    <CardContent className="pt-5 pb-5">
                      <div className="flex items-start gap-3">
                        <Lock className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-xs font-semibold text-gray-800 mb-1">HIPAA Compliant</div>
                          <div className="text-xs text-gray-500 leading-relaxed">All data is encrypted at rest and in transit. Hosted in Amazon's HIPAA-eligible infrastructure.</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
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
                        <a href="#" className="text-xs font-medium text-blue-600 hover:underline truncate block">{e.url}</a>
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
            <div className="max-w-2xl mx-auto space-y-6">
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
    </AppLayout>
  );
}
