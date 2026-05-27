import { useState, useEffect } from "react";
import { Link } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Wand2, Github, CheckCircle2, Database, Zap, Shield, Users,
  Key, MonitorPlay, Settings, BarChart3, Globe, Bell, Search,
  RefreshCw, ExternalLink, ChevronRight, Layers, FileCode2,
  Lock, Activity, Rocket, History, GitBranch, ShieldCheck, AlertTriangle,
  Plus, Copy, Table, GitCommit, Clock, Plug,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import SetupWizard from "@/components/SetupWizard";
import LovableModal from "@/components/LovableModal";

const TABS = ["Overview", "Data & Workflows", "Frontend", "Deployments", "Settings"] as const;
type Tab = typeof TABS[number];

type DataSection = "tables" | "workflows" | "integrations" | "api-keys";

const LOVABLE_PROMPT =
  "Build the full Patient Intake Portal — Dashboard with health summary, Patient Intake multi-step form with insurance verification, Appointments booking flow, Prescriptions with refill status, and a secure Messages page (HIPAA-compliant, no localStorage). Connect to the Knack backend via the API keys in knack.config.json. Stack: React + TypeScript + Tailwind CSS + shadcn/ui.";

export default function LovableAppBuilder() {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const [showWizard, setShowWizard] = useState(false);
  const [activeDataSection, setActiveDataSection] = useState<DataSection>("tables");
  const [lovableOpen, setLovableOpen] = useState(false);
  const [lovablePrompt, setLovablePrompt] = useState<string | undefined>();

  const handleOpenLovable = (prompt?: string) => {
    setShowWizard(false);
    setLovablePrompt(prompt);
    setLovableOpen(true);
  };

  useEffect(() => {
    if (!window.location.search.includes("sim=1")) return;
    const timer = setTimeout(() => setLovableOpen(true), 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AppLayout>
      {/* App header bar */}
      <div className="border-b bg-white sticky top-0 z-10">
        <div className="px-6 py-3 flex items-center gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center shrink-0">
              <Wand2 size={17} className="text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-gray-900 text-base truncate">Patient Intake Portal</h1>
                <Badge className="bg-pink-100 text-pink-700 border-pink-200 border text-[10px] px-1.5 py-0 hover:bg-pink-100 shrink-0">
                  Knack for Lovable
                </Badge>
                <span className="flex items-center gap-1 text-[10px] font-medium text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                  Live
                </span>
              </div>
              <p className="text-xs text-gray-400 truncate">apps.knack.com/patient-intake-portal</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/app/lovable/9/live">
              <Button variant="outline" size="sm" className="gap-2">
                <MonitorPlay size={14} /> View Live App
              </Button>
            </Link>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-6 flex gap-1 border-t border-gray-100">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors -mb-px ${
                activeTab === tab
                  ? "border-pink-500 text-pink-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8 max-w-7xl mx-auto">

        {/* ── Overview ── */}
        {activeTab === "Overview" && (
          <div className="space-y-5">
            {/* Frontend Panel */}
            <div className="bg-gradient-to-r from-pink-50 to-violet-50 border border-pink-200 rounded-2xl p-5 flex items-center gap-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center shrink-0">
                <Wand2 size={20} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <div className="font-bold text-gray-900 text-base">Lovable Frontend</div>
                  <span className="bg-pink-100 text-pink-700 border border-pink-200 text-[10px] font-medium px-1.5 py-0.5 rounded-full">React · TypeScript · Tailwind</span>
                </div>
                <div className="text-sm text-gray-600">Your Knack backend is live. Lovable has your schema, API keys, and a full scaffold committed to GitHub. Open Lovable to build in your browser — no terminal required.</div>
              </div>
              <div className="shrink-0 flex items-center gap-2">
                <div className="flex items-center gap-1.5 text-xs text-green-700 bg-green-50 border border-green-200 px-2.5 py-1.5 rounded-lg font-medium">
                  <CheckCircle2 size={12} /> Deployed
                </div>
                <Button className="gap-2 bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-700 hover:to-violet-700 text-white border-0" onClick={() => handleOpenLovable(LOVABLE_PROMPT)}>
                  <Wand2 size={13} /> Open in Lovable
                </Button>
              </div>
            </div>

            {/* Main grid */}
            <div className="grid grid-cols-3 gap-5">
              {/* Left: Backend + GitHub */}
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
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">GitHub — What Knack Committed</h3>
                  <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                    <div className="flex items-center gap-2.5 px-4 py-2.5 bg-gray-50 border-b border-gray-200">
                      <Github size={12} className="text-gray-500 shrink-0" />
                      <span className="font-mono text-xs text-gray-500">a3f8c12</span>
                      <span className="text-xs text-gray-700 font-medium flex-1">feat: Initial Patient Intake Portal setup — Knack AI Builder</span>
                      <span className="text-[10px] text-gray-400">just now</span>
                    </div>
                    <div className="divide-y divide-gray-100">
                      {[
                        { name: "KNACK.md", desc: "Backend schema, API docs & build context for Lovable" },
                        { name: "knack.config.json", desc: "API endpoint, keys & HIPAA region config" },
                        { name: "src/", desc: "React + Tailwind scaffold, routing, API client stubs" },
                        { name: ".lovable/", desc: "Lovable project config (auto-detected on import)" },
                      ].map((f) => (
                        <div key={f.name} className="flex items-center gap-3 px-4 py-2">
                          <FileCode2 size={11} className="text-gray-400 shrink-0" />
                          <span className="font-mono text-xs text-gray-700 w-36 shrink-0">{f.name}</span>
                          <span className="text-[11px] text-gray-400">{f.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right sidebar */}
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
                        <div className="text-[10px] text-green-600">Deployed 1h ago</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 p-2 bg-green-50/60 rounded-lg border border-green-100">
                      <ShieldCheck size={12} className="text-green-600 shrink-0" />
                      <span className="text-xs font-medium text-green-700">HIPAA Compliant</span>
                    </div>
                    {[{ l: "Region", v: "US-East (HIPAA)" }, { l: "BAA", v: "Active" }, { l: "SSL", v: "Valid" }, { l: "Uptime", v: "99.9%" }].map((r) => (
                      <div key={r.l} className="flex items-center justify-between">
                        <span className="text-gray-500 text-xs">{r.l}</span>
                        <span className="font-medium text-gray-800 text-xs">{r.v}</span>
                      </div>
                    ))}
                    <div className="border-t pt-2.5 space-y-2">
                      <div>
                        <div className="text-[10px] text-gray-400 mb-0.5">Production URL</div>
                        <Link href="/app/lovable/9/live" className="text-xs font-medium text-blue-600 hover:underline block">apps.knack.com/patient-intake-portal</Link>
                      </div>
                      <div>
                        <div className="text-[10px] text-gray-400 mb-0.5">Last Deployed</div>
                        <div className="text-xs text-gray-700">1 hour ago via Lovable</div>
                      </div>
                    </div>
                    <button onClick={() => setActiveTab("Deployments")} className="text-xs text-pink-600 font-medium hover:underline">View Audit Log</button>
                  </CardContent>
                </Card>

                <Card className="border-gray-200 shadow-sm flex-1">
                  <CardContent className="pt-4 px-4 pb-4 space-y-2.5">
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">App Stats</div>
                    {[
                      { label: "Records", value: "512" },
                      { label: "Storage", value: "18 MB" },
                      { label: "Tasks run", value: "3,200" },
                      { label: "Uptime", value: "99.9%" },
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
                      <span className="text-[10px] font-normal text-gray-400">3 connected · 4 available</span>
                      <button className="text-[10px] text-pink-600 font-semibold hover:underline" onClick={() => { setActiveDataSection("integrations"); setActiveTab("Data & Workflows"); }}>Manage</button>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="grid grid-cols-2">
                    {[
                      { bg: "#E31837", text: "E", name: "Epic Systems", desc: "EHR patient records & scheduling", connected: true },
                      { bg: "#F22F46", text: "T", name: "Twilio", desc: "Appointment reminders & 2FA", connected: true },
                      { bg: "#635BFF", text: "S", name: "Stripe", desc: "Co-pay collection & billing", connected: true },
                      { bg: "#4C00FF", text: "DS", name: "DocuSign", desc: "Consent forms & HIPAA auth", connected: false },
                    ].map((intg) => (
                      <div key={intg.name} className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 odd:border-r hover:bg-gray-50/60 transition-colors">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: intg.bg }}>
                          <span className="text-white text-[10px] font-black">{intg.text}</span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-semibold text-gray-900">{intg.name}</span>
                            {intg.connected && <span className="inline-flex items-center gap-1 text-[9px] font-medium text-green-700 bg-green-50 border border-green-200 rounded-full px-1.5 py-0.5"><span className="w-1 h-1 rounded-full bg-green-500 inline-block" />Connected</span>}
                          </div>
                          <div className="text-[10px] text-gray-400 mt-0.5">{intg.desc}</div>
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
                    { icon: Wand2, ib: "bg-pink-100", ic: "text-pink-600", title: "Appointments flow built via Lovable", time: "1h ago" },
                    { icon: Zap, ib: "bg-yellow-100", ic: "text-yellow-600", title: "Refill workflow connected", time: "3h ago" },
                    { icon: Database, ib: "bg-blue-100", ic: "text-blue-600", title: "Prescriptions schema updated", time: "5h ago" },
                    { icon: CheckCircle2, ib: "bg-green-100", ic: "text-green-600", title: "App deployed to production", time: "1d ago" },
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

        {/* ── Data & Workflows ── */}
        {activeTab === "Data & Workflows" && (
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Sub-nav */}
            <div className="flex gap-1 bg-gray-100 p-1 rounded-lg w-fit">
              {(["tables", "workflows", "integrations", "api-keys"] as DataSection[]).map((s) => {
                const labels: Record<DataSection, string> = { tables: "Tables", workflows: "Workflows", integrations: "Integrations", "api-keys": "API Keys" };
                return (
                  <button
                    key={s}
                    onClick={() => setActiveDataSection(s)}
                    className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${activeDataSection === s ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                  >
                    {labels[s]}
                  </button>
                );
              })}
            </div>

            {/* Tables */}
            {activeDataSection === "tables" && (
              <>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-gray-900">Data Tables</h2>
                  <Button size="sm" variant="outline" className="gap-2">
                    <Plus size={13} /> Add Table
                  </Button>
                </div>
                {[
                  { name: "Patients", records: 512, fields: 47, desc: "Demographics, insurance, PHI-encrypted" },
                  { name: "Appointments", records: 312, fields: 12, desc: "Scheduling, status, provider links" },
                  { name: "Staff", records: 18, fields: 8, desc: "Providers, specialties, calendars" },
                  { name: "Prescriptions", records: 89, fields: 10, desc: "Medications, dosage, refill tracking" },
                  { name: "Refill Requests", records: 24, fields: 6, desc: "Status tracking, approval workflow" },
                ].map((table) => (
                  <div key={table.name} className="border border-gray-200 rounded-xl p-4 bg-white flex items-center gap-4 hover:border-pink-200 transition-colors cursor-pointer">
                    <div className="w-9 h-9 rounded-lg bg-pink-50 text-pink-600 flex items-center justify-center shrink-0">
                      <Table size={15} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-gray-900 text-sm">{table.name}</div>
                      <div className="text-xs text-gray-500">{table.desc}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm font-semibold text-gray-900">{table.records.toLocaleString()}</div>
                      <div className="text-[10px] text-gray-400">{table.fields} fields</div>
                    </div>
                    <ChevronRight size={14} className="text-gray-400 shrink-0" />
                  </div>
                ))}
              </>
            )}

            {/* Workflows */}
            {activeDataSection === "workflows" && (
              <>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">Workflows</h2>
                    <p className="text-sm text-gray-500 mt-0.5">Automate actions when data changes</p>
                  </div>
                  <Button size="sm" className="gap-1.5 bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-700 hover:to-violet-700 text-white border-0">
                    <Plus className="h-4 w-4" /> New Workflow
                  </Button>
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
                    <h2 className="text-lg font-bold text-gray-900">Integrations</h2>
                    <p className="text-sm text-gray-500 mt-0.5">Connect Patient Intake Portal to third-party services</p>
                  </div>
                  <Button variant="outline" size="sm" className="gap-1.5">
                    <Plus className="h-4 w-4" /> Browse Integrations
                  </Button>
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
                    <h2 className="text-lg font-bold text-gray-900">API Keys</h2>
                    <p className="text-sm text-gray-500 mt-0.5">Authenticate Lovable and other external requests to the Knack REST API</p>
                  </div>
                  <Button size="sm" className="gap-1.5 bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-700 hover:to-violet-700 text-white border-0">
                    <Plus className="h-4 w-4" /> Create API Key
                  </Button>
                </div>
                <Card className="border-gray-200 shadow-sm">
                  <CardContent className="p-0">
                    {[
                      { name: "Production API Key", prefix: "knack_live_pk_a8f2••••••••", created: "May 14, 2026", lastUsed: "1h ago", env: "Production" },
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
          </div>
        )}

        {/* ── Frontend ── */}
        {activeTab === "Frontend" && (
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Header bar */}
            <div className="flex items-center justify-between bg-white border rounded-xl px-5 py-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="bg-pink-50 p-2 rounded-lg">
                  <Wand2 className="h-5 w-5 text-pink-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-base">Lovable Frontend</div>
                  <div className="text-xs text-gray-500">TypeScript · React · Tailwind CSS</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg font-medium">
                  <CheckCircle2 className="h-4 w-4" /> Deployed
                </div>
                <Button
                  size="sm"
                  className="gap-2 bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-700 hover:to-violet-700 text-white border-0"
                  onClick={() => handleOpenLovable()}
                >
                  <Wand2 className="h-4 w-4" /> Open in Lovable
                </Button>
              </div>
            </div>

            {/* GitHub + commit history grid */}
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
                      <span className="text-sm font-medium text-gray-900">mikeswi/patient-intake-portal</span>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-xs border-0">Connected</Badge>
                    </div>
                    <div className="text-xs text-gray-500">Default branch: <span className="font-mono text-gray-700">main</span></div>
                    <Button variant="outline" size="sm" className="w-full gap-2 text-xs">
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
                      Lovable auto-commits every change to GitHub. Open Lovable to keep building — your Knack backend config is already loaded from <span className="font-mono text-gray-700">KNACK.md</span>.
                    </p>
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
                      { hash: "a3f8c12", message: "Added Appointments booking flow with provider selection", author: "Lovable", time: "1 hour ago", deployed: true },
                      { hash: "f7b3e29", message: "Built Patient Intake multi-step form with insurance verification", author: "Lovable", time: "3 hours ago", deployed: true },
                      { hash: "9c4d1f7", message: "Connected Prescriptions page to Knack refill workflow", author: "Lovable", time: "5 hours ago", deployed: true },
                      { hash: "e2a1b83", message: "Initial scaffold: Patient Intake Portal frontend", author: "Knack AI", time: "1 day ago", deployed: true },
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

            {/* Lovable info card */}
            <div className="border border-pink-200 rounded-2xl p-5 bg-gradient-to-br from-pink-50 to-violet-50 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center">
                  <Wand2 size={18} className="text-white" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Lovable is your frontend builder</div>
                  <div className="text-sm text-gray-600">Your Knack backend is connected. Open Lovable to build, preview, and publish in your browser.</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "No terminal needed", sub: "Runs in your browser" },
                  { label: "Live preview", sub: "See changes instantly" },
                  { label: "GitHub sync", sub: "Auto-commits on save" },
                ].map((f) => (
                  <div key={f.label} className="bg-white/70 border border-pink-100 rounded-lg p-3 text-center">
                    <CheckCircle2 size={14} className="text-emerald-500 mx-auto mb-1" />
                    <div className="text-xs font-semibold text-gray-800">{f.label}</div>
                    <div className="text-[10px] text-gray-500">{f.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pages */}
            <div>
              <h3 className="font-semibold text-gray-900 text-sm mb-3">Pages</h3>
              <div className="space-y-2">
                {[
                  { name: "Dashboard", route: "/", status: "scaffolded" },
                  { name: "Patient Intake", route: "/intake", status: "scaffolded" },
                  { name: "My Appointments", route: "/appointments", status: "scaffolded" },
                  { name: "My Prescriptions", route: "/prescriptions", status: "scaffolded" },
                  { name: "Messages", route: "/messages", status: "scaffolded" },
                ].map((page) => (
                  <div key={page.name} className="border border-gray-200 rounded-xl p-3.5 bg-white flex items-center gap-3">
                    <FileCode2 size={14} className="text-pink-400 shrink-0" />
                    <span className="font-medium text-sm text-gray-800 flex-1">{page.name}</span>
                    <span className="font-mono text-xs text-gray-400">{page.route}</span>
                    <span className="text-[10px] font-medium text-yellow-600 bg-yellow-50 border border-yellow-200 rounded-full px-2 py-0.5">
                      {page.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Deployments ── */}
        {activeTab === "Deployments" && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between bg-white border rounded-xl px-5 py-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="bg-pink-50 p-2 rounded-lg">
                  <Rocket className="h-5 w-5 text-pink-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-base">Deployments</div>
                  <div className="text-xs text-gray-500">HIPAA-compliant · Knack hosted</div>
                </div>
              </div>
              <Button className="gap-2 bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-700 hover:to-violet-700 text-white border-0">
                Deploy Now <Rocket className="h-4 w-4" />
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[
                { env: "Production", icon: Globe, iconClass: "text-green-600", iconBg: "bg-green-50", url: "apps.knack.com/patient-intake-portal", status: "Live", statusClass: "bg-green-50 text-green-700 border-green-200", lastDeploy: "1 hour ago via Lovable", commit: "a3f8c12" },
                { env: "Staging", icon: GitBranch, iconClass: "text-blue-600", iconBg: "bg-blue-50", url: "staging.knack.com/patient-intake-portal", status: "Live", statusClass: "bg-blue-50 text-blue-700 border-blue-200", lastDeploy: "2 hours ago via Lovable", commit: "f7b3e29" },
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
                      <Link href={e.env === "Production" ? "/app/lovable/9/live" : "#"} className="text-xs font-medium text-blue-600 hover:underline truncate block">{e.url}</Link>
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
                    <Switch defaultChecked />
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
                  <button className="text-xs text-pink-600 font-medium pt-1 hover:underline block">View Audit Log</button>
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
                  { commit: "a3f8c12", message: "Added Appointments booking flow with provider selection", env: "Production", time: "1 hour ago", by: "Lovable" },
                  { commit: "f7b3e29", message: "Built Patient Intake multi-step form with insurance verification", env: "Staging", time: "3 hours ago", by: "Lovable" },
                  { commit: "9c4d1f7", message: "Connected Prescriptions page to Knack refill workflow", env: "Production", time: "5 hours ago", by: "Lovable" },
                  { commit: "a3f8c12", message: "Initial scaffold: Patient Intake Portal frontend", env: "Production", time: "1 day ago", by: "Knack AI" },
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

        {/* ── Settings ── */}
        {activeTab === "Settings" && (
          <div className="max-w-4xl mx-auto space-y-6">
            <h2 className="text-lg font-bold text-gray-900">Settings</h2>
            {[
              { icon: Globe, label: "Custom Domain", value: "apps.knack.com/patient-intake-portal", action: "Change" },
              { icon: Shield, label: "HIPAA Region", value: "US-East — AES-256 encryption enabled", action: "Configure" },
              { icon: Key, label: "API Keys", value: "2 keys active (read + write)", action: "Manage" },
              { icon: Github, label: "GitHub Repository", value: "mikeswi/patient-intake-portal · main", action: "Open" },
              { icon: Lock, label: "BAA Status", value: "Business Associate Agreement signed", action: "View" },
              { icon: Activity, label: "Audit Log", value: "HIPAA-compliant event logging enabled", action: "View" },
            ].map((item) => (
              <div key={item.label} className="border border-gray-200 rounded-xl p-4 bg-white flex items-center gap-4">
                <div className="w-9 h-9 rounded-lg bg-gray-50 text-gray-500 flex items-center justify-center shrink-0">
                  <item.icon size={15} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm text-gray-900">{item.label}</div>
                  <div className="text-xs text-gray-500 truncate">{item.value}</div>
                </div>
                <Button variant="outline" size="sm" className="shrink-0">{item.action}</Button>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Modals */}
      <SetupWizard
        open={showWizard}
        onClose={() => setShowWizard(false)}
        onOpenClaude={handleOpenLovable}
        mode="lovable"
      />
      <LovableModal
        open={lovableOpen}
        onClose={() => setLovableOpen(false)}
        initialPrompt={lovablePrompt}
      />
    </AppLayout>
  );
}
