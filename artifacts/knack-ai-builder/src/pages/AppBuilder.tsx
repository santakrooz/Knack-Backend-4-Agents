import React, { useState } from "react";
import { useLocation } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Terminal, Github, Database, Code2, Rocket, ShieldCheck, Activity, Copy, ArrowRight, Table, Users, Settings2, FileCode2, Zap, Plug, GitCommit, CheckCircle2, Clock, ExternalLink, ChevronRight, Lock, MonitorPlay } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function AppBuilder() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <AppLayout>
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
            <Button variant="outline" className="border-gray-200 text-gray-700 bg-white shadow-sm">
              <MonitorPlay className="w-4 h-4 mr-2" /> View Live App
            </Button>
          </div>
        </header>

        {/* Tab Navigation */}
        <div className="bg-white border-b px-6 shrink-0">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="bg-transparent h-14 p-0 space-x-6 border-none">
              <TabsTrigger value="overview" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 h-14 font-medium text-gray-500 data-[state=active]:text-primary transition-none">
                Overview
              </TabsTrigger>
              <TabsTrigger value="backend" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 h-14 font-medium text-gray-500 data-[state=active]:text-primary transition-none">
                Backend (Data & Workflows)
              </TabsTrigger>
              <TabsTrigger value="frontend" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 h-14 font-medium text-gray-500 data-[state=active]:text-primary transition-none">
                Frontend (Claude Code)
              </TabsTrigger>
              <TabsTrigger value="deployments" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 h-14 font-medium text-gray-500 data-[state=active]:text-primary transition-none">
                Deployments
              </TabsTrigger>
              <TabsTrigger value="settings" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 h-14 font-medium text-gray-500 data-[state=active]:text-primary transition-none">
                Settings
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-auto p-6 md:p-8">
          
          {activeTab === "overview" && (
            <div className="max-w-7xl mx-auto space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Column 1: Backend */}
                <Card className="border-gray-200 shadow-sm flex flex-col">
                  <CardHeader className="bg-gray-50/50 border-b pb-4">
                    <CardTitle className="flex items-center text-lg gap-2 text-gray-800">
                      <Database className="h-5 w-5 text-gray-500" />
                      Backend (Knack)
                    </CardTitle>
                    <CardDescription>Managed securely by Knack.</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6 flex-1 flex flex-col">
                    <div className="space-y-4 flex-1">
                      <div>
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Schema</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2 text-gray-700"><Table className="h-4 w-4 text-gray-400" /> Patients</span>
                            <span className="text-gray-500">47 records</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2 text-gray-700"><Table className="h-4 w-4 text-gray-400" /> Appointments</span>
                            <span className="text-gray-500">312 records</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2 text-gray-700"><Table className="h-4 w-4 text-gray-400" /> Staff</span>
                            <span className="text-gray-500">18 records</span>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-6">Roles & Access</h4>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">Patients</Badge>
                          <Badge variant="outline">Staff</Badge>
                          <Badge variant="outline">Admin</Badge>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full mt-6" onClick={() => setActiveTab("backend")}>
                      Open Data Builder <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>

                {/* Column 2: Frontend */}
                <Card className="border-purple-200 shadow-sm flex flex-col relative overflow-hidden bg-purple-50/10">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 to-primary"></div>
                  <CardHeader className="bg-white border-b pb-4">
                    <CardTitle className="flex items-center text-lg gap-2 text-gray-800">
                      <Code2 className="h-5 w-5 text-purple-600" />
                      Frontend (Claude Code)
                    </CardTitle>
                    <CardDescription>AI-generated TypeScript UI.</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6 flex-1 flex flex-col bg-white">
                    <div className="space-y-5 flex-1">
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
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">React</span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">TypeScript</span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">Tailwind</span>
                      </div>
                    </div>
                    <div className="space-y-2 mt-6">
                      <Button className="w-full bg-[#111] hover:bg-[#222] text-white">
                        <Terminal className="h-4 w-4 mr-2" /> Open in Claude Code
                      </Button>
                      <Button variant="outline" className="w-full border-purple-200 text-purple-700 hover:bg-purple-50" onClick={() => setActiveTab("frontend")}>
                        <FileCode2 className="h-4 w-4 mr-2" /> View Code & Logs
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Column 3: Deployment */}
                <Card className="border-gray-200 shadow-sm flex flex-col">
                  <CardHeader className="bg-gray-50/50 border-b pb-4">
                    <CardTitle className="flex items-center text-lg gap-2 text-gray-800">
                      <Rocket className="h-5 w-5 text-blue-500" />
                      Deployment & Security
                    </CardTitle>
                    <CardDescription>Hosted in Knack's secure environment.</CardDescription>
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
                          <a href="#" className="text-primary text-sm font-medium mt-2 inline-block hover:underline">View Audit Log</a>
                        </div>
                      </div>

                      <div className="border-t pt-5">
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Live Environment</h4>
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
                    <Button variant="outline" className="w-full mt-6">
                      Manage Environments <Settings2 className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>

              </div>

              {/* Activity Feed */}
              <div className="mt-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Activity className="h-5 w-5 text-gray-500" />
                  Recent Activity
                </h3>
                <div className="bg-white rounded-xl border shadow-sm p-0 overflow-hidden">
                  <div className="divide-y">
                    <div className="p-4 flex items-start gap-4 hover:bg-gray-50 transition-colors">
                      <div className="bg-purple-100 text-purple-600 p-2 rounded-full"><Terminal className="h-4 w-4" /></div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Frontend deployment successful</p>
                        <p className="text-sm text-gray-500">Commit: Updated appointment scheduler UI (8f4a2b)</p>
                        <p className="text-xs text-gray-400 mt-1">2 hours ago</p>
                      </div>
                    </div>
                    <div className="p-4 flex items-start gap-4 hover:bg-gray-50 transition-colors">
                      <div className="bg-blue-100 text-blue-600 p-2 rounded-full"><Database className="h-4 w-4" /></div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Schema updated</p>
                        <p className="text-sm text-gray-500">Added 'status' field to Appointments table</p>
                        <p className="text-xs text-gray-400 mt-1">3 hours ago</p>
                      </div>
                    </div>
                    <div className="p-4 flex items-start gap-4 hover:bg-gray-50 transition-colors">
                      <div className="bg-green-100 text-green-600 p-2 rounded-full"><Rocket className="h-4 w-4" /></div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">App created</p>
                        <p className="text-sm text-gray-500">Initialized Patient Portal with Claude Code build path</p>
                        <p className="text-xs text-gray-400 mt-1">1 day ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {activeTab === "frontend" && (
            <div className="max-w-5xl mx-auto space-y-6">

              {/* Status bar */}
              <div className="flex items-center justify-between bg-white border rounded-xl px-5 py-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="bg-purple-100 p-2 rounded-lg">
                    <Code2 className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">Claude Code Frontend</div>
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

                {/* Left: GitHub + how to continue */}
                <div className="col-span-1 space-y-4">
                  <Card className="border-gray-200 shadow-sm">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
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
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-semibold text-gray-700">Continue Building</CardTitle>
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
                      <p className="text-xs text-gray-400">
                        Claude will automatically read your Knack schema and build type-safe API calls for you.
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Right: Commit history */}
                <div className="col-span-2">
                  <Card className="border-gray-200 shadow-sm h-full">
                    <CardHeader className="border-b pb-4">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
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

          {activeTab === "backend" && (
            <div className="max-w-5xl mx-auto space-y-6">

              {/* Top bar */}
              <div className="flex items-center justify-between bg-white border rounded-xl px-5 py-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="bg-gray-100 p-2 rounded-lg">
                    <Database className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">Knack Backend</div>
                    <div className="text-xs text-gray-500">Database · Users · Workflows · Integrations</div>
                  </div>
                </div>
                <Button className="gap-2 bg-primary hover:bg-primary/90 text-white" data-testid="button-open-knack-builder">
                  Open Knack Builder <ExternalLink className="h-4 w-4" />
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-6">

                {/* Tables */}
                <div className="col-span-2 space-y-4">
                  <Card className="border-gray-200 shadow-sm">
                    <CardHeader className="border-b pb-4">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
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

                  {/* Workflows */}
                  <Card className="border-gray-200 shadow-sm">
                    <CardHeader className="border-b pb-4">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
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

                {/* Right column: Roles + Integrations */}
                <div className="col-span-1 space-y-4">

                  <Card className="border-gray-200 shadow-sm">
                    <CardHeader className="border-b pb-4">
                      <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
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
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${r.color}`}>
                            {r.users} users
                          </span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card className="border-gray-200 shadow-sm">
                    <CardHeader className="border-b pb-4">
                      <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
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

          {(activeTab === "deployments" || activeTab === "settings") && (
            <div className="h-full flex items-center justify-center text-muted-foreground bg-gray-50/50 rounded-xl border">
              Select Overview, Backend, or Frontend to explore the prototype.
            </div>
          )}

        </div>
      </div>
    </AppLayout>
  );
}
