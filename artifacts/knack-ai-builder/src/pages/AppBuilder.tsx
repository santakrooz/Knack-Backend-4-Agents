import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Terminal, MonitorPlay, Github, Database, Code2, Rocket, ShieldCheck, Activity, Copy, ArrowRight, Table, Users, Settings2, FileCode2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import builderScreenshot from "@assets/image_1779832356967.png";
import { Input } from "@/components/ui/input";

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
            <div className="h-full flex flex-col border rounded-xl overflow-hidden bg-white">
              <div className="bg-gray-900 text-gray-200 px-4 py-3 flex justify-between items-center border-b border-gray-800">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-purple-400" />
                  <span className="font-medium text-sm tracking-wide">Claude Code Integration</span>
                </div>
                <div className="flex gap-2">
                  <Badge variant="outline" className="border-gray-700 bg-gray-800 text-gray-300">TypeScript</Badge>
                  <Badge variant="outline" className="border-gray-700 bg-gray-800 text-gray-300">React</Badge>
                </div>
              </div>
              
              <div className="flex-1 flex overflow-hidden">
                {/* File Tree Left */}
                <div className="w-64 border-r border-gray-200 bg-gray-50/50 p-4 overflow-y-auto">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Repository Files</div>
                  <div className="space-y-1 font-mono text-sm text-gray-700">
                    <div className="flex items-center gap-2 py-1"><div className="w-4">📁</div> src</div>
                    <div className="flex items-center gap-2 py-1 pl-4"><div className="w-4">📁</div> components</div>
                    <div className="flex items-center gap-2 py-1 pl-8 text-gray-500"><div className="w-4">📄</div> Button.tsx</div>
                    <div className="flex items-center gap-2 py-1 pl-8 text-gray-500"><div className="w-4">📄</div> AppointmentCard.tsx</div>
                    <div className="flex items-center gap-2 py-1 pl-4"><div className="w-4">📁</div> pages</div>
                    <div className="flex items-center gap-2 py-1 pl-8 text-gray-500"><div className="w-4">📄</div> Dashboard.tsx</div>
                    <div className="flex items-center gap-2 py-1 pl-8 text-purple-600 bg-purple-50 rounded"><div className="w-4">📄</div> Scheduler.tsx</div>
                    <div className="flex items-center gap-2 py-1 pl-4 text-gray-500"><div className="w-4">📄</div> App.tsx</div>
                    <div className="flex items-center gap-2 py-1"><div className="w-4">📄</div> package.json</div>
                    <div className="flex items-center gap-2 py-1"><div className="w-4">📄</div> tailwind.config.js</div>
                  </div>
                </div>

                {/* Right Area Split */}
                <div className="flex-1 flex flex-col">
                  {/* Live Preview Area */}
                  <div className="flex-1 bg-gray-100 flex items-center justify-center relative p-8">
                    <div className="absolute top-4 left-4 bg-white/80 backdrop-blur text-xs px-3 py-1 rounded-full shadow-sm border font-medium text-gray-600">
                      Live Preview
                    </div>
                    <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl border border-gray-200 h-[400px] overflow-hidden flex flex-col">
                      <div className="h-10 bg-gray-50 border-b flex items-center px-4 gap-2">
                        <div className="flex gap-1.5">
                          <div className="w-3 h-3 rounded-full bg-red-400"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                          <div className="w-3 h-3 rounded-full bg-green-400"></div>
                        </div>
                        <div className="mx-auto bg-white border rounded text-[10px] text-gray-400 px-10 py-1 font-mono">
                          localhost:5173/scheduler
                        </div>
                      </div>
                      <div className="flex-1 p-6 flex flex-col items-center justify-center text-gray-400">
                        <div className="w-16 h-16 bg-gray-100 rounded-full mb-4 flex items-center justify-center">
                          <MonitorPlay className="h-8 w-8 text-gray-300" />
                        </div>
                        <p>App preview running...</p>
                      </div>
                    </div>
                  </div>

                  {/* Terminal / Chat Context */}
                  <div className="h-64 border-t bg-white flex flex-col">
                    <div className="px-4 py-2 border-b bg-gray-50 text-xs font-semibold text-gray-500 uppercase flex justify-between items-center">
                      <span>Claude Code Instructions</span>
                      <Button variant="ghost" size="sm" className="h-6 text-xs text-purple-600">Open Full Log</Button>
                    </div>
                    <div className="flex-1 p-4 font-mono text-sm overflow-y-auto space-y-4">
                      <div className="flex gap-3 text-gray-600">
                        <div className="text-gray-400 shrink-0">14:02:11</div>
                        <div><span className="text-blue-600 font-bold">User:</span> Update the appointment scheduler UI to use a calendar view instead of a list. Use react-day-picker.</div>
                      </div>
                      <div className="flex gap-3 text-gray-800">
                        <div className="text-gray-400 shrink-0">14:02:15</div>
                        <div><span className="text-purple-600 font-bold">Claude:</span> I'll update the scheduler to use a calendar view.
                        <br/>1. Installing `react-day-picker` and `date-fns`...
                        <br/>2. Modifying `src/pages/Scheduler.tsx`...
                        <br/>3. Rebuilding Tailwind styles...</div>
                      </div>
                      <div className="flex gap-3 text-green-600">
                        <div className="text-gray-400 shrink-0">14:02:45</div>
                        <div>✓ Changes committed and synced to Knack staging environment.</div>
                      </div>
                    </div>
                    <div className="p-3 border-t bg-gray-50 flex items-center gap-3">
                      <Input placeholder="Tell Claude what to build next..." className="font-mono text-sm h-10" />
                      <Button className="bg-[#111] hover:bg-[#222] text-white">Send</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "backend" && (
            <div className="h-full flex flex-col items-center justify-center rounded-xl border-2 border-dashed bg-gray-50/50 p-6 text-center">
              <div className="flex items-center gap-2 mb-4">
                <Database className="h-6 w-6 text-gray-500" />
                <h3 className="text-xl font-bold text-gray-900">Knack Backend Builder</h3>
              </div>
              <p className="text-gray-500 max-w-md mb-6 text-sm">
                Managing tables, records, user roles, and backend workflows inside the Knack environment.
              </p>
              <div className="w-full max-w-5xl rounded-lg shadow-lg overflow-hidden border border-gray-200">
                <img src={builderScreenshot} alt="Knack Visual Builder" className="w-full h-auto object-contain" />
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
