import { useState, useEffect } from "react";
import {
  Github, CheckCircle2, Circle, Loader2, X, ArrowRight,
  Database, Zap, Shield, Key, Users, Terminal, Asterisk,
  FileText, FileJson, FolderOpen, GitCommit, Copy, MonitorPlay,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type Phase = "github" | "building" | "ready";

const BUILD_STEPS = [
  { label: "Creating Patients table", detail: "47 fields · PHI-encrypted" },
  { label: "Creating Appointments table", detail: "12 fields · calendar-linked" },
  { label: "Creating Staff table", detail: "8 fields · specialty + schedule" },
  { label: "Creating Prescriptions table", detail: "10 fields · refill tracking" },
  { label: "Creating Refill Requests table", detail: "6 fields · workflow-connected" },
  { label: "Setting up Appointment Reminder workflow", detail: "Trigger: 24h before" },
  { label: "Setting up Refill Approval Chain", detail: "Trigger: on request" },
  { label: "Setting up New Patient Welcome workflow", detail: "Trigger: on signup" },
  { label: "Configuring HIPAA encryption & BAA", detail: "US-East region · AES-256" },
  { label: "Assigning role permissions", detail: "Patients · Staff · Admin" },
  { label: "Generating API keys & MCP config", detail: "Read + write scopes" },
];

const STEP_LABELS_CLAUDE = ["Connect GitHub", "Build Backend", "Open in Claude"];
const STEP_LABELS_LOVABLE = ["Connect GitHub", "Build Backend", "Open in Lovable"];

interface Props {
  open: boolean;
  onClose: () => void;
  onOpenClaude: (prompt: string) => void;
  mode?: "claude" | "lovable";
  githubAccountConnected?: boolean;
}

export default function SetupWizard({ open, onClose, onOpenClaude, mode = "claude", githubAccountConnected = false }: Props) {
  const [phase, setPhase] = useState<Phase>("github");
  const [githubConnecting, setGithubConnecting] = useState(false);
  const [githubConnected, setGithubConnected] = useState(false);
  const [repoValue, setRepoValue] = useState("mikeswi/patient-portal");
  const [buildStep, setBuildStep] = useState(-1);
  const [buildDone, setBuildDone] = useState(false);

  useEffect(() => {
    if (!open) {
      setPhase("github");
      setGithubConnecting(false);
      setGithubConnected(false);
      setBuildStep(-1);
      setBuildDone(false);
    }
  }, [open]);

  useEffect(() => {
    if (phase !== "building") return;
    setBuildStep(-1);
    setBuildDone(false);
    BUILD_STEPS.forEach((_, i) => {
      setTimeout(() => setBuildStep(i), i * 380 + 300);
    });
    setTimeout(() => setBuildDone(true), BUILD_STEPS.length * 380 + 700);
  }, [phase]);

  const handleConnectGitHub = () => {
    setGithubConnecting(true);
    setTimeout(() => {
      setGithubConnecting(false);
      setGithubConnected(true);
    }, 1400);
  };

  const CLAUDE_PROMPT =
    "Build the Patient Portal frontend. I need: Dashboard with health summary and upcoming appointments, My Appointments page with booking + reschedule, My Prescriptions with refill status tracking, Refill Requests flow connected to the Knack workflow, and a secure Messages page (PHI-compliant, no localStorage). Connect to the Knack backend using the MCP. Stack: React + TypeScript + Tailwind CSS + shadcn/ui.";

  const STEP_LABELS = mode === "lovable" ? STEP_LABELS_LOVABLE : STEP_LABELS_CLAUDE;
  const phaseIndex = phase === "github" ? 0 : phase === "building" ? 1 : 2;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">

        {/* Header */}
        <div className={`px-6 py-4 flex items-center justify-between ${mode === "lovable" ? "bg-gradient-to-r from-pink-600 to-violet-700" : "bg-gradient-to-r from-gray-900 to-gray-800"}`}>
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center">
              <Asterisk size={15} className="text-white" />
            </div>
            <span className="text-white font-semibold text-sm">
              {mode === "lovable" ? "Knack for Lovable — Setup" : "Knack for Claude — Setup"}
            </span>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Progress */}
        <div className="flex border-b border-gray-100">
          {STEP_LABELS.map((label, i) => (
            <div key={label} className={`flex-1 flex flex-col items-center py-3 gap-1 text-[11px] font-medium border-r last:border-r-0 transition-colors ${
              i < phaseIndex ? "text-green-600 bg-green-50/50" :
              i === phaseIndex ? "text-gray-900 bg-gray-50" : "text-gray-400"
            }`}>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                i < phaseIndex ? "bg-green-500" :
                i === phaseIndex ? "bg-gray-900" : "bg-gray-200"
              }`}>
                {i < phaseIndex
                  ? <CheckCircle2 size={12} className="text-white" />
                  : <span className="text-white text-[9px] font-bold">{i + 1}</span>
                }
              </div>
              {label}
            </div>
          ))}
        </div>

        {/* Body */}
        <div className="px-8 py-7">

          {/* ── Phase 1: GitHub ── */}
          {phase === "github" && (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center shrink-0">
                  <Github size={20} className="text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900 text-base">
                    {mode === "lovable"
                      ? "Connect your Lovable GitHub repository"
                      : "Connect your Claude Code GitHub repository"}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {mode === "lovable"
                      ? "Knack will push your scaffold here, then Lovable imports and builds from it automatically."
                      : "Knack commits your scaffold here. Claude Code reads it automatically via CLAUDE.md."}
                  </p>
                </div>
              </div>

              {/* If GitHub account was already connected in step 3, show account badge */}
              {githubAccountConnected && (
                <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-4 py-2.5">
                  <CheckCircle2 size={15} className="text-green-500 shrink-0" />
                  <div>
                    <div className="text-xs font-semibold text-green-800">GitHub account connected — @mikeswindell</div>
                    <div className="text-[11px] text-green-600">Select a repository below to continue</div>
                  </div>
                </div>
              )}

              {!githubConnected ? (
                <div className="space-y-3">
                  <div className="border border-gray-200 rounded-xl p-4 space-y-3 bg-gray-50">
                    <div>
                      <label className="text-xs font-medium text-gray-600 block mb-1.5">Repository</label>
                      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2">
                        <Github size={14} className="text-gray-400 shrink-0" />
                        <input
                          value={repoValue}
                          onChange={(e) => setRepoValue(e.target.value)}
                          className="flex-1 text-sm text-gray-800 outline-none bg-transparent font-mono"
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <Shield size={11} className="text-green-500" />
                      {mode === "lovable"
                        ? "Lovable will import this repo and build from it automatically"
                        : "Claude Code will commit to feature branches and open PRs for each change"}
                    </div>
                  </div>
                  <Button
                    className="w-full bg-gray-900 hover:bg-gray-800 text-white gap-2"
                    onClick={handleConnectGitHub}
                    disabled={githubConnecting}
                  >
                    {githubConnecting ? (
                      <><Loader2 size={14} className="animate-spin" /> Connecting to repo…</>
                    ) : (
                      <><Github size={14} /> Connect to repo</>
                    )}
                  </Button>
                  <button
                    className="w-full text-xs text-gray-400 hover:text-gray-600 transition-colors py-1"
                    onClick={() => setPhase("building")}
                  >
                    Skip for now — connect GitHub later
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-4 py-3">
                    <CheckCircle2 size={18} className="text-green-500 shrink-0" />
                    <div>
                      <div className="text-sm font-semibold text-green-800">Connected: {repoValue}</div>
                      <div className="text-xs text-green-600">
                        {mode === "lovable"
                          ? "Default branch: main · Lovable will import and build from this repo"
                          : "Default branch: main · Claude Code will push to feature branches"}
                      </div>
                    </div>
                  </div>
                  <Button
                    className="w-full bg-gray-900 hover:bg-gray-800 text-white gap-2"
                    onClick={() => setPhase("building")}
                  >
                    Build backend in Knack <ArrowRight size={14} />
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* ── Phase 2: Building ── */}
          {phase === "building" && (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-pink-600 flex items-center justify-center shrink-0">
                  <Database size={18} className="text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900 text-base">Building your backend in Knack</h2>
                  <p className="text-sm text-gray-500">Generating tables, workflows, roles, and API keys from your app description.</p>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-1.5 max-h-64 overflow-y-auto">
                {BUILD_STEPS.map((step, i) => {
                  const done = i <= buildStep;
                  const active = i === buildStep + 1 && !buildDone;
                  return (
                    <div key={i} className={`flex items-center gap-2.5 py-0.5 transition-opacity duration-300 ${done || buildDone ? "opacity-100" : active ? "opacity-60" : "opacity-25"}`}>
                      {buildDone || done ? (
                        <CheckCircle2 size={13} className="text-green-500 shrink-0" />
                      ) : active ? (
                        <Loader2 size={13} className="text-violet-500 animate-spin shrink-0" />
                      ) : (
                        <Circle size={13} className="text-gray-300 shrink-0" />
                      )}
                      <span className="text-xs text-gray-700 flex-1">{step.label}</span>
                      <span className="text-[10px] text-gray-400 shrink-0">{step.detail}</span>
                    </div>
                  );
                })}
              </div>

              {buildDone && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-medium text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                    <CheckCircle2 size={15} className="text-green-500" />
                    Backend ready — 5 tables · 5 workflows · 3 roles · API keys generated
                  </div>
                  <Button
                    className="w-full bg-gray-900 hover:bg-gray-800 text-white gap-2"
                    onClick={() => setPhase("ready")}
                  >
                    {mode === "lovable" ? "Continue to Lovable" : "Continue to Claude"} <ArrowRight size={14} />
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* ── Phase 3: Ready ── */}
          {phase === "ready" && (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center shrink-0">
                  <Github size={20} className="text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900 text-base">Knack pushed your project to GitHub</h2>
                  <p className="text-sm text-gray-500">8 files committed to <span className="font-mono text-gray-700">mikeswi/patient-portal</span></p>
                </div>
              </div>

              {/* Commit card */}
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <div className="flex items-center gap-2.5 px-4 py-2.5 bg-gray-50 border-b border-gray-200">
                  <GitCommit size={13} className="text-gray-400 shrink-0" />
                  <span className="font-mono text-xs text-gray-500">a3f8c12</span>
                  <span className="text-xs text-gray-700 font-medium flex-1">feat: Initial Patient Portal setup — Knack AI Builder</span>
                  <span className="text-[10px] text-gray-400 shrink-0">just now</span>
                </div>
                <div className="divide-y divide-gray-100">
                  {[
                    { icon: FileText, name: "CLAUDE.md", desc: "Project context, schema & API docs for Claude", color: "text-blue-500" },
                    { icon: FileJson, name: ".claude/mcp.json", desc: "Knack MCP pre-configured with your API keys", color: "text-yellow-500" },
                    { icon: FolderOpen, name: ".claude/commands/", desc: "3 slash commands: build-page, add-field, sync-schema", color: "text-purple-500" },
                    { icon: FolderOpen, name: "src/", desc: "Project scaffold — routing, API client, 4 page stubs", color: "text-green-500" },
                  ].map((f) => (
                    <div key={f.name} className="flex items-center gap-3 px-4 py-2">
                      <f.icon size={12} className={`${f.color} shrink-0`} />
                      <span className="font-mono text-xs text-gray-800 w-44 shrink-0">{f.name}</span>
                      <span className="text-[11px] text-gray-400 truncate">{f.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bootstrap steps */}
              <div>
                <div className="text-xs font-semibold text-gray-700 mb-2.5">Two steps to start building:</div>
                <div className="space-y-2">
                  {[
                    { step: "1", cmd: "git clone git@github.com:mikeswi/patient-portal.git && cd patient-portal", label: "Clone your repo" },
                    { step: "2", cmd: "claude", label: "Start Claude Code in the project folder" },
                  ].map((item) => (
                    <div key={item.step} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-gray-900 text-white text-[10px] font-bold flex items-center justify-center shrink-0">{item.step}</div>
                      <div className="flex-1 bg-gray-900 rounded-lg px-3 py-2 font-mono text-xs flex items-center gap-2 min-w-0">
                        <span className="text-gray-500 shrink-0">$</span>
                        <span className="text-emerald-400 truncate">{item.cmd}</span>
                        <button
                          className="ml-auto text-gray-600 hover:text-gray-300 transition-colors shrink-0"
                          onClick={() => navigator.clipboard?.writeText(item.cmd)}
                          title="Copy"
                        >
                          <Copy size={10} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-gray-400 mt-2.5 leading-relaxed">
                  Claude will read <span className="font-mono text-gray-500">CLAUDE.md</span> and connect to your Knack backend automatically via <span className="font-mono text-gray-500">.claude/mcp.json</span> — no additional setup needed.
                </p>
              </div>

              {/* CTAs */}
              {mode === "claude" ? (
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 gap-2 border-gray-200 text-gray-700 hover:bg-gray-50" onClick={onClose}>
                    <Github size={14} /> View on GitHub
                  </Button>
                  <Button className="flex-1 bg-gray-900 hover:bg-gray-800 text-white gap-2" onClick={() => onOpenClaude(CLAUDE_PROMPT)}>
                    <MonitorPlay size={14} /> Preview Claude session
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-[11px] text-gray-400 leading-relaxed">
                    No terminal needed — Lovable runs entirely in your browser. Clicking below imports your repo and connects to your Knack backend automatically via <span className="font-mono text-gray-500">KNACK.md</span>.
                  </p>
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1 gap-2 border-gray-200 text-gray-700 hover:bg-gray-50" onClick={onClose}>
                      <Github size={14} /> View on GitHub
                    </Button>
                    <Button
                      className="flex-1 gap-2 bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-700 hover:to-violet-700 text-white border-0"
                      onClick={() => onOpenClaude(CLAUDE_PROMPT)}
                    >
                      <MonitorPlay size={14} /> Open in Lovable
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
