import React, { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Asterisk, RefreshCw, Terminal, LayoutGrid, ArrowLeft, Github, CheckCircle2, FileText, Users, BarChart3, Sparkles, Shield, Zap, Globe, Wand2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SetupWizard from "@/components/SetupWizard";

type BuildPath = "knack-ai" | "claude" | "lovable" | "classic" | null;

export default function CreateApp() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [description, setDescription] = useState("");
  const [buildPath, setBuildPath] = useState<BuildPath>(null);
  const [appName, setAppName] = useState("Patient Portal");
  const [connectGithub, setConnectGithub] = useState(true);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [showSetup, setShowSetup] = useState(false);
  const [githubAuthed, setGithubAuthed] = useState(false);
  const [githubAuthOpen, setGithubAuthOpen] = useState(false);

  const nextStep = () => setStep(s => Math.min(3, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  const handleCreate = () => {
    if (buildPath === "classic") {
      setLocation("/app/classic/2");
    } else if (buildPath === "claude") {
      setShowSetup(true);
    } else if (buildPath === "lovable") {
      setShowSetup(true);
    } else {
      setLocation("/app/ai/1");
    }
  };

  const handleSetupComplete = (_prompt: string) => {
    setShowSetup(false);
    if (buildPath === "lovable") {
      setLocation("/app/lovable/9?sim=1");
    } else {
      setLocation("/app/cc/1?sim=1");
    }
  };

  const modeColor = buildPath === "knack-ai"
    ? "bg-gradient-to-br from-violet-600 to-pink-600"
    : buildPath === "claude"
    ? "bg-purple-600"
    : buildPath === "lovable"
    ? "bg-gradient-to-br from-pink-600 to-violet-600"
    : "bg-primary";

  return (
    <>
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="h-16 border-b bg-white flex items-center px-6 sticky top-0 z-10">
        <div className="flex items-center gap-2 text-primary cursor-pointer" onClick={() => setLocation("/")}>
          <Asterisk size={28} strokeWidth={3} />
          <span className="text-xl font-bold tracking-tight">knack</span>
        </div>
        <div className="mx-auto flex items-center gap-2">
          {[1, 2, 3].map((i) => (
            <React.Fragment key={i}>
              <div className={`h-2 w-16 rounded-full transition-colors ${i <= step ? "bg-primary" : "bg-gray-200"}`} />
            </React.Fragment>
          ))}
        </div>
        <Button variant="ghost" onClick={() => setLocation("/")}>Cancel</Button>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-5xl">
          <AnimatePresence mode="wait">

            {/* STEP 1: Describe your app */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-2xl shadow-lg border p-8 md:p-12 mx-auto max-w-2xl"
              >
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center p-3 bg-primary/10 text-primary rounded-full mb-4">
                    <Asterisk size={32} strokeWidth={2.5} />
                  </div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-3">What Would You Like To Build?</h1>
                  <p className="text-gray-500 text-lg">Describe your app, or start from a common template.</p>
                </div>

                <div className="space-y-6">
                  <Textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="E.g., I want to build a patient portal where patients can view their lab results, schedule appointments, and securely message their doctors..."
                    className="min-h-[160px] text-lg p-4 resize-none focus-visible:ring-primary"
                  />

                  <div className="flex items-center justify-between text-sm">
                    <button className="flex items-center gap-1.5 text-primary hover:text-primary/80 font-medium transition-colors">
                      <RefreshCw size={14} />
                      Need some inspiration? Start with an editable example
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {["Operations Dashboard", "Patient Intake System", "Client Portal", "Custom CRM"].map((chip) => (
                      <button
                        key={chip}
                        onClick={() => setDescription(`I want to build a ${chip.toLowerCase()} that...`)}
                        className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-full transition-colors"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>

                  <div className="pt-4 flex justify-end">
                    <Button
                      size="lg"
                      className="bg-primary hover:bg-primary/90 text-white px-8 h-12 text-lg"
                      onClick={nextStep}
                      disabled={!description.trim()}
                    >
                      Continue
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 2: Choose Build Mode */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="w-full"
              >
                <div className="text-center mb-8">
                  <h1 className="text-3xl font-bold text-gray-900 mb-3">How would you like to build your app?</h1>
                  <p className="text-gray-500 text-lg">All modes deploy securely into Knack's HIPAA-compliant environment.</p>
                </div>

                <div className="space-y-4 max-w-5xl mx-auto">

                  {/* Card 1: Knack AI — PRIMARY, full width featured */}
                  <motion.div
                    whileHover={{ y: -2 }}
                    className={`relative p-7 rounded-2xl border-2 transition-all cursor-pointer bg-white overflow-hidden ${
                      buildPath === "knack-ai"
                        ? "border-violet-500 shadow-[0_8px_30px_rgb(139,92,246,0.2)] ring-1 ring-violet-500/50"
                        : "border-gray-200 hover:border-violet-300 shadow-sm hover:shadow-md"
                    }`}
                    onClick={() => setBuildPath("knack-ai")}
                  >
                    {/* Background shimmer */}
                    <div className="absolute inset-0 bg-gradient-to-r from-violet-50/60 via-pink-50/40 to-transparent pointer-events-none" />
                    <div className="absolute top-0 right-0 bg-gradient-to-l from-violet-600 to-pink-600 text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl">
                      PRIMARY — RECOMMENDED
                    </div>

                    <div className="relative flex items-start gap-6">
                      <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-violet-600 to-pink-600 flex items-center justify-center shrink-0 shadow-lg">
                        <Sparkles size={26} className="text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2 mb-1">
                          <h3 className="text-2xl font-bold text-gray-900">Knack AI</h3>
                          <span className="text-sm text-violet-600 font-medium">Powered by Claude</span>
                        </div>
                        <p className="text-gray-600 mb-4 max-w-2xl">
                          The fastest path from idea to production app. Describe what you need in plain language — Knack AI generates the data schema, roles, workflows, integrations, and a full React frontend, all deployed in Knack's HIPAA-compliant environment in minutes.
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <span className="px-2.5 py-1 bg-violet-100 text-violet-700 rounded text-xs font-medium flex items-center gap-1"><Sparkles size={10} /> AI-powered chat</span>
                          <span className="px-2.5 py-1 bg-pink-50 text-pink-700 rounded text-xs font-medium">Full-stack generation</span>
                          <span className="px-2.5 py-1 bg-green-50 text-green-700 rounded text-xs font-medium flex items-center gap-1"><Shield size={10} /> HIPAA hosted</span>
                          <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium flex items-center gap-1"><Zap size={10} /> One-click deploy</span>
                        </div>
                      </div>
                      {buildPath === "knack-ai" && (
                        <CheckCircle2 className="h-6 w-6 text-violet-600 shrink-0 mt-1" />
                      )}
                    </div>
                    <div className="relative mt-5 pt-4 border-t border-gray-100 text-sm text-gray-500 font-medium">
                      Best for: Healthcare ops, compliance-sensitive teams, non-developers, anyone who wants production results in minutes
                    </div>
                  </motion.div>

                  {/* Cards 2, 3 & 4: three columns */}
                  <div className="grid md:grid-cols-3 gap-4">

                    {/* Card 2: Knack for Claude */}
                    <motion.div
                      whileHover={{ y: -2 }}
                      className={`relative p-6 rounded-2xl border-2 transition-all cursor-pointer flex flex-col bg-white overflow-hidden ${
                        buildPath === "claude"
                          ? "border-purple-500 shadow-[0_8px_30px_rgb(168,85,247,0.15)] ring-1 ring-purple-500/50"
                          : "border-gray-200 hover:border-purple-300 shadow-sm hover:shadow-md"
                      }`}
                      onClick={() => setBuildPath("claude")}
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className="h-11 w-11 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                          <Terminal size={22} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-900 mb-0.5">Knack for Claude</h3>
                          <p className="text-purple-600 text-sm font-medium">Claude Code + Knack Backend</p>
                        </div>
                        {buildPath === "claude" && <CheckCircle2 className="h-5 w-5 text-purple-600 shrink-0" />}
                      </div>
                      <p className="text-gray-600 text-sm mb-4 flex-1">
                        Use Claude Code in your terminal to build a custom TypeScript/React frontend. Knack provides the HIPAA-compliant backend via MCP. Best for developers who want full code control.
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs font-medium">TypeScript / React</span>
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs font-medium">MCP Integration</span>
                        <span className="px-2 py-0.5 bg-green-50 text-green-700 rounded text-xs font-medium">HIPAA hosted</span>
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs font-medium">GitHub sync</span>
                      </div>
                      <div className="pt-3 border-t border-gray-100 text-xs text-gray-500 font-medium">
                        Best for: Developers, custom UI requirements, complex integrations
                      </div>
                    </motion.div>

                    {/* Card 3: Knack for Lovable */}
                    <motion.div
                      whileHover={{ y: -2 }}
                      className={`relative p-6 rounded-2xl border-2 transition-all cursor-pointer flex flex-col bg-white overflow-hidden ${
                        buildPath === "lovable"
                          ? "border-pink-500 shadow-[0_8px_30px_rgb(236,72,153,0.15)] ring-1 ring-pink-500/50"
                          : "border-gray-200 hover:border-pink-300 shadow-sm hover:shadow-md"
                      }`}
                      onClick={() => setBuildPath("lovable")}
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-pink-500 to-violet-600 text-white flex items-center justify-center shrink-0">
                          <Wand2 size={20} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-900 mb-0.5">Knack for Lovable</h3>
                          <p className="text-pink-600 text-sm font-medium">Lovable + Knack Backend</p>
                        </div>
                        {buildPath === "lovable" && <CheckCircle2 className="h-5 w-5 text-pink-600 shrink-0" />}
                      </div>
                      <p className="text-gray-600 text-sm mb-4 flex-1">
                        Use Lovable's browser-based AI editor to build a React frontend. Knack provides the HIPAA-compliant backend via GitHub. No terminal needed — build and ship entirely from your browser.
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        <span className="px-2 py-0.5 bg-pink-50 text-pink-700 rounded text-xs font-medium">Browser-based</span>
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs font-medium">React + Tailwind</span>
                        <span className="px-2 py-0.5 bg-green-50 text-green-700 rounded text-xs font-medium">HIPAA hosted</span>
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs font-medium">GitHub sync</span>
                      </div>
                      <div className="pt-3 border-t border-gray-100 text-xs text-gray-500 font-medium">
                        Best for: Developers who prefer a visual AI editor over the terminal
                      </div>
                    </motion.div>

                    {/* Card 4: Knack Classic */}
                    <motion.div
                      whileHover={{ y: -2 }}
                      className={`relative p-6 rounded-2xl border-2 transition-all cursor-pointer flex flex-col bg-white overflow-hidden ${
                        buildPath === "classic"
                          ? "border-primary shadow-[0_8px_30px_rgb(217,70,166,0.15)] ring-1 ring-primary/50"
                          : "border-gray-200 hover:border-primary/30 shadow-sm hover:shadow-md"
                      }`}
                      onClick={() => setBuildPath("classic")}
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className="h-11 w-11 rounded-xl bg-gray-100 text-gray-600 flex items-center justify-center shrink-0">
                          <LayoutGrid size={22} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-900 mb-0.5">Knack Classic Builder</h3>
                          <p className="text-gray-500 text-sm font-medium">Visual no-code builder</p>
                        </div>
                        {buildPath === "classic" && <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />}
                      </div>
                      <p className="text-gray-600 text-sm mb-4 flex-1">
                        Build your frontend using Knack's visual drag-and-drop builder. Schema-driven, no code required. The proven path for teams that want full control without writing a line of code.
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs font-medium">No-code</span>
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs font-medium">Visual builder</span>
                        <span className="px-2 py-0.5 bg-green-50 text-green-700 rounded text-xs font-medium">HIPAA hosted</span>
                      </div>
                      <div className="pt-3 border-t border-gray-100 text-xs text-gray-500 font-medium">
                        Best for: Non-technical teams, quick setup, existing Knack customers
                      </div>
                    </motion.div>
                  </div>
                </div>

                <div className="mt-10 flex justify-between max-w-5xl mx-auto">
                  <Button variant="outline" size="lg" onClick={prevStep} className="h-12 px-6">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                  </Button>
                  <Button
                    size="lg"
                    onClick={nextStep}
                    disabled={!buildPath}
                    className="bg-primary hover:bg-primary/90 text-white h-12 px-8 text-lg min-w-[140px]"
                  >
                    Continue
                  </Button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Setup Project */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-2xl shadow-lg border p-8 md:p-12 mx-auto max-w-2xl"
              >
                <div className="text-center mb-8">
                  <div className={`inline-flex items-center justify-center p-3 rounded-full mb-4 ${
                    buildPath === "knack-ai" ? "bg-violet-100 text-violet-600" :
                    buildPath === "claude" ? "bg-purple-100 text-purple-600" :
                    buildPath === "lovable" ? "bg-pink-100 text-pink-600" :
                    "bg-primary/10 text-primary"
                  }`}>
                    {buildPath === "knack-ai" ? <Sparkles size={28} /> : buildPath === "claude" ? <Terminal size={28} /> : buildPath === "lovable" ? <Wand2 size={28} /> : <LayoutGrid size={28} />}
                  </div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-3">Set Up Your Project</h1>
                  <p className="text-gray-500 text-lg">Just a few final details to get started.</p>
                </div>

                <div className="space-y-8">
                  <div className="space-y-3">
                    <Label htmlFor="appName" className="text-base font-semibold text-gray-900">App Name</Label>
                    <Input
                      id="appName"
                      value={appName}
                      onChange={(e) => setAppName(e.target.value)}
                      className="h-12 text-lg"
                    />
                  </div>

                  {buildPath === "knack-ai" && (
                    <div className="border border-violet-200 rounded-xl p-5 bg-violet-50/50 space-y-3">
                      <div className="flex items-center gap-2">
                        <Shield size={16} className="text-violet-600" />
                        <span className="text-sm font-semibold text-violet-900">HIPAA Compliance</span>
                        <span className="text-[10px] bg-green-100 text-green-700 font-bold px-1.5 py-0.5 rounded uppercase">Enabled</span>
                      </div>
                      <p className="text-sm text-violet-700">Your app will be hosted in Knack's HIPAA-compliant environment. A Business Associate Agreement (BAA) is included at no extra cost.</p>
                      <div className="grid grid-cols-2 gap-3 pt-2">
                        {[
                          { icon: Globe, label: "US-East region", sub: "HIPAA-compliant hosting" },
                          { icon: Shield, label: "BAA included", sub: "Automatically applied" },
                          { icon: Zap, label: "Auto-deploy", sub: "On every AI change" },
                          { icon: Users, label: "RBAC ready", sub: "3 roles pre-configured" },
                        ].map((item) => (
                          <div key={item.label} className="flex items-center gap-2 bg-white rounded-lg p-2.5 border border-violet-100">
                            <item.icon size={14} className="text-violet-500 shrink-0" />
                            <div>
                              <div className="text-xs font-semibold text-gray-800">{item.label}</div>
                              <div className="text-[10px] text-gray-500">{item.sub}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {(buildPath === "claude" || buildPath === "lovable") && (
                    <div className="border rounded-xl p-6 bg-gray-50/50 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-base font-semibold text-gray-900 flex items-center gap-2">
                            Connect GitHub{" "}
                            <span className={`text-[10px] uppercase px-1.5 py-0.5 rounded font-bold ${buildPath === "lovable" ? "bg-pink-50 text-pink-600 border border-pink-200" : "bg-purple-50 text-purple-600 border border-purple-200"}`}>
                              Recommended
                            </span>
                          </Label>
                          <p className="text-sm text-gray-500">
                            {buildPath === "lovable"
                              ? "Knack commits your scaffold to GitHub, then Lovable imports and builds from it."
                              : "Claude Code commits your generated frontend to GitHub and Knack deploys from your repo."}
                          </p>
                        </div>
                        <Switch checked={connectGithub} onCheckedChange={setConnectGithub} />
                      </div>
                      {connectGithub && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="pt-4 border-t border-gray-200 space-y-3"
                        >
                          {!githubAuthed ? (
                            <>
                              <p className="text-sm text-gray-600">
                                {buildPath === "lovable"
                                  ? "Knack will push KNACK.md, knack.config.json, and a React scaffold to your repo. Lovable imports the repo and starts building immediately."
                                  : "GitHub keeps your Claude Code frontend in sync with your Knack app. Claude Code commits changes and Knack deploys automatically."}
                              </p>
                              <Button
                                variant="outline"
                                className="w-full h-11 bg-white hover:bg-gray-50 text-gray-900"
                                onClick={() => setGithubAuthOpen(true)}
                              >
                                <Github className="mr-2 h-5 w-5" />
                                Connect GitHub Account
                              </Button>
                              <p className="text-xs text-gray-500 text-center">
                                Don't have GitHub? You can skip this and connect later.
                              </p>
                            </>
                          ) : (
                            <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-4 py-3">
                              <CheckCircle2 size={18} className="text-green-500 shrink-0" />
                              <div>
                                <div className="text-sm font-semibold text-green-800">Connected as @mikeswindell</div>
                                <div className="text-xs text-green-600">
                                  {buildPath === "lovable"
                                    ? "Lovable will use this account to import your repo"
                                    : "Claude Code will commit to repositories in this account"}
                                </div>
                              </div>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </div>
                  )}

                  {buildPath === "classic" && (
                    <div className="space-y-4">
                      <div>
                        <Label className="text-base font-semibold text-gray-900 block mb-1">Start from a template</Label>
                        <p className="text-sm text-gray-500 mb-4">Pick a starting point — you can change everything in the builder.</p>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { id: "blank", label: "Blank App", desc: "Start from scratch", icon: FileText },
                            { id: "scheduling", label: "Staff Scheduling", desc: "Shifts, staff, and leave requests", icon: Users },
                            { id: "intake", label: "Patient Intake", desc: "Forms, records, and appointments", icon: FileText },
                            { id: "reporting", label: "Operations Dashboard", desc: "Charts, tables, and KPIs", icon: BarChart3 },
                          ].map((tpl) => (
                            <button
                              key={tpl.id}
                              onClick={() => setSelectedTemplate(tpl.id)}
                              className={`relative text-left p-4 rounded-xl border-2 transition-all ${
                                selectedTemplate === tpl.id
                                  ? "border-primary bg-primary/5 shadow-sm"
                                  : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                              }`}
                            >
                              {selectedTemplate === tpl.id && (
                                <CheckCircle2 className="absolute top-3 right-3 h-4 w-4 text-primary" />
                              )}
                              <tpl.icon className={`h-6 w-6 mb-2 ${selectedTemplate === tpl.id ? "text-primary" : "text-gray-400"}`} />
                              <div className="font-semibold text-sm text-gray-900">{tpl.label}</div>
                              <div className="text-xs text-gray-500 mt-0.5">{tpl.desc}</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="pt-6 flex justify-between items-center border-t">
                    <Button variant="ghost" onClick={prevStep}>
                      <ArrowLeft className="mr-2 h-4 w-4" /> Back
                    </Button>
                    <Button
                      size="lg"
                      onClick={handleCreate}
                      className="bg-primary hover:bg-primary/90 text-white h-12 px-8 text-lg shadow-md hover:shadow-lg transition-all"
                    >
                      {buildPath === "knack-ai" ? "Build with Knack AI" : "Create App"}
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </main>
    </div>
      <SetupWizard
        open={showSetup}
        onClose={() => setShowSetup(false)}
        mode={buildPath === "lovable" ? "lovable" : "claude"}
        onOpenClaude={handleSetupComplete}
        githubAccountConnected={githubAuthed}
      />

      {/* Mock GitHub OAuth dialog */}
      {githubAuthOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
            <div className="bg-[#24292f] px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Github size={18} className="text-white" />
                <span className="text-white font-semibold text-sm">GitHub</span>
              </div>
              <button onClick={() => setGithubAuthOpen(false)} className="text-white/50 hover:text-white transition-colors">
                <X size={15} />
              </button>
            </div>
            <div className="px-6 py-6 space-y-5">
              <div className="text-center">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#24292f] flex items-center justify-center shadow">
                    <Github size={19} className="text-white" />
                  </div>
                  <span className="text-gray-300 text-xl font-light">+</span>
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-pink-600 flex items-center justify-center shadow">
                    <Asterisk size={16} className="text-white" />
                  </div>
                </div>
                <h2 className="font-bold text-gray-900 text-base">Authorize Knack</h2>
                <p className="text-sm text-gray-500 mt-1 leading-snug">
                  Knack by Knack Technologies, Inc. wants to access your GitHub account.
                </p>
              </div>

              <div className="border border-gray-200 rounded-xl divide-y divide-gray-100 bg-gray-50/50">
                {[
                  { label: "Repositories", detail: "Read and write access to your repositories" },
                  { label: "Commit status", detail: "Read and write commit statuses" },
                  { label: "Workflow", detail: "Update GitHub Actions workflow files" },
                ].map((p) => (
                  <div key={p.label} className="px-4 py-3 flex items-start gap-3">
                    <CheckCircle2 size={13} className="text-green-500 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-gray-800">{p.label}</div>
                      <div className="text-[11px] text-gray-500 mt-0.5">{p.detail}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <Button
                  className="w-full bg-[#2da44e] hover:bg-[#2c974b] text-white h-10 font-semibold text-sm"
                  onClick={() => { setGithubAuthed(true); setGithubAuthOpen(false); }}
                >
                  Authorize Knack
                </Button>
                <Button variant="outline" className="w-full h-10 text-sm text-gray-700" onClick={() => setGithubAuthOpen(false)}>
                  Cancel
                </Button>
              </div>
              <p className="text-[11px] text-gray-400 text-center leading-relaxed">
                Authorizing will redirect to <span className="font-mono text-gray-500">knack.com</span>. You can revoke access at any time in GitHub Settings.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
