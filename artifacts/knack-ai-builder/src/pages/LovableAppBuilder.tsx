import { useState } from "react";
import { Link } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Wand2, Github, CheckCircle2, Database, Zap, Shield, Users,
  Key, MonitorPlay, Settings, BarChart3, Globe, Bell, Search,
  RefreshCw, ExternalLink, ChevronRight, Layers, FileCode2,
  Lock, Activity,
} from "lucide-react";
import SetupWizard from "@/components/SetupWizard";
import LovableModal from "@/components/LovableModal";

const TABS = ["Overview", "Data", "Frontend", "Settings"] as const;
type Tab = typeof TABS[number];

const LOVABLE_PROMPT =
  "Build the full Patient Intake Portal — Dashboard with health summary, Patient Intake multi-step form with insurance verification, Appointments booking flow, Prescriptions with refill status, and a secure Messages page (HIPAA-compliant, no localStorage). Connect to the Knack backend via the API keys in knack.config.json. Stack: React + TypeScript + Tailwind CSS + shadcn/ui.";

export default function LovableAppBuilder() {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const [showWizard, setShowWizard] = useState(true);
  const [lovableOpen, setLovableOpen] = useState(false);
  const [lovablePrompt, setLovablePrompt] = useState<string | undefined>();

  const handleOpenLovable = (prompt?: string) => {
    setShowWizard(false);
    setLovablePrompt(prompt);
    setLovableOpen(true);
  };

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
            <Link href="/app/lovable/1/live">
              <Button variant="outline" size="sm" className="gap-2">
                <MonitorPlay size={14} /> View Live
              </Button>
            </Link>
            <Button
              size="sm"
              className="gap-2 bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-700 hover:to-violet-700 text-white border-0"
              onClick={() => handleOpenLovable(LOVABLE_PROMPT)}
            >
              <Wand2 size={14} /> Open in Lovable
            </Button>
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
          <div className="space-y-6">
            {/* Hero status */}
            <div className="bg-gradient-to-r from-pink-50 to-violet-50 border border-pink-200 rounded-2xl p-6 flex items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center shrink-0 shadow-lg">
                <Wand2 size={26} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-bold text-gray-900 mb-1">Lovable is building your frontend</h2>
                <p className="text-sm text-gray-600 max-w-xl">
                  Your Knack backend is live. Lovable has your schema, API keys, and a full project scaffold committed to GitHub. Open Lovable to start building and iterating in your browser — no terminal required.
                </p>
              </div>
              <Button
                className="shrink-0 bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-700 hover:to-violet-700 text-white border-0 gap-2"
                onClick={() => handleOpenLovable(LOVABLE_PROMPT)}
              >
                <Wand2 size={14} /> Open in Lovable
              </Button>
            </div>

            {/* Two-column layout */}
            <div className="grid grid-cols-3 gap-6">
              {/* Backend summary */}
              <div className="col-span-2 space-y-4">
                <h3 className="font-semibold text-gray-900 text-sm">Backend — Knack (Live)</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Database, label: "5 Tables", sub: "Patients · Appointments · Staff · Prescriptions · Refills", color: "text-blue-600 bg-blue-50" },
                    { icon: Zap, label: "5 Workflows", sub: "Reminder · Approval · Welcome · Notify · Sync", color: "text-yellow-600 bg-yellow-50" },
                    { icon: Users, label: "3 Roles", sub: "Patients · Staff · Admin", color: "text-purple-600 bg-purple-50" },
                    { icon: Shield, label: "HIPAA Active", sub: "US-East · AES-256 · BAA included", color: "text-green-600 bg-green-50" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3 border border-gray-200 rounded-xl p-4 bg-white">
                      <div className={`p-2 rounded-lg ${item.color} shrink-0`}>
                        <item.icon size={15} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-gray-900">{item.label}</div>
                        <div className="text-[11px] text-gray-500 truncate">{item.sub}</div>
                      </div>
                      <CheckCircle2 size={13} className="ml-auto text-green-400 shrink-0" />
                    </div>
                  ))}
                </div>

                {/* GitHub commit */}
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-3">GitHub — What Knack Committed</h3>
                  <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                    <div className="flex items-center gap-2.5 px-4 py-2.5 bg-gray-50 border-b border-gray-200">
                      <Github size={13} className="text-gray-500 shrink-0" />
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
                          <FileCode2 size={12} className="text-gray-400 shrink-0" />
                          <span className="font-mono text-xs text-gray-700 w-40 shrink-0">{f.name}</span>
                          <span className="text-[11px] text-gray-400">{f.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right sidebar */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900 text-sm">Quick Actions</h3>
                <div className="space-y-2">
                  <Button
                    className="w-full justify-start gap-2 bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-700 hover:to-violet-700 text-white border-0"
                    onClick={() => handleOpenLovable(LOVABLE_PROMPT)}
                  >
                    <Wand2 size={14} /> Open in Lovable
                  </Button>
                  <Link href="/app/lovable/1/live">
                    <Button variant="outline" className="w-full justify-start gap-2">
                      <MonitorPlay size={14} /> View Live App
                    </Button>
                  </Link>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Github size={14} /> Open on GitHub
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <ExternalLink size={14} /> Knack Admin
                  </Button>
                </div>

                <div className="border border-gray-200 rounded-xl p-4 bg-white space-y-3 mt-2">
                  <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">App Stats</div>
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
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Data ── */}
        {activeTab === "Data" && (
          <div className="max-w-4xl mx-auto space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Data Tables</h2>
              <Button size="sm" variant="outline" className="gap-2">
                <Database size={13} /> Add Table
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
                  <Layers size={15} />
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
          </div>
        )}

        {/* ── Frontend ── */}
        {activeTab === "Frontend" && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Frontend — Lovable</h2>
                <p className="text-sm text-gray-500 mt-0.5">Built with React + TypeScript + Tailwind CSS in Lovable's browser editor</p>
              </div>
              <Button
                className="gap-2 bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-700 hover:to-violet-700 text-white border-0"
                onClick={() => handleOpenLovable()}
              >
                <Wand2 size={14} /> Open in Lovable
              </Button>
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
              <Button
                className="w-full bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-700 hover:to-violet-700 text-white border-0 gap-2 h-10"
                onClick={() => handleOpenLovable(LOVABLE_PROMPT)}
              >
                <Wand2 size={14} /> Open in Lovable
              </Button>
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
