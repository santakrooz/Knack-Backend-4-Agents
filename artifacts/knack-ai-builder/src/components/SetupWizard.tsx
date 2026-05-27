import { useState, useEffect } from "react";
import {
  Github, CheckCircle2, Circle, Loader2, X, ArrowRight,
  Database, Zap, Shield, Key, Users, Terminal, Asterisk,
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

const STEP_LABELS = ["Connect GitHub", "Build Backend", "Open in Claude"];

interface Props {
  open: boolean;
  onClose: () => void;
  onOpenClaude: (prompt: string) => void;
}

export default function SetupWizard({ open, onClose, onOpenClaude }: Props) {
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

  const phaseIndex = phase === "github" ? 0 : phase === "building" ? 1 : 2;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">

        {/* Header */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center">
              <Asterisk size={15} className="text-white" />
            </div>
            <span className="text-white font-semibold text-sm">Knack for Claude — Setup</span>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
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
                  <h2 className="font-bold text-gray-900 text-base">Connect your GitHub repository</h2>
                  <p className="text-sm text-gray-500">Claude will commit your generated frontend code here automatically.</p>
                </div>
              </div>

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
                      Claude will create a branch and open a PR for each change
                    </div>
                  </div>
                  <Button
                    className="w-full bg-gray-900 hover:bg-gray-800 text-white gap-2"
                    onClick={handleConnectGitHub}
                    disabled={githubConnecting}
                  >
                    {githubConnecting ? (
                      <><Loader2 size={14} className="animate-spin" /> Connecting to GitHub…</>
                    ) : (
                      <><Github size={14} /> Connect to GitHub</>
                    )}
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-4 py-3">
                    <CheckCircle2 size={18} className="text-green-500 shrink-0" />
                    <div>
                      <div className="text-sm font-semibold text-green-800">Connected: {repoValue}</div>
                      <div className="text-xs text-green-600">Default branch: main · Claude will push to feature branches</div>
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
                    Continue to Claude <ArrowRight size={14} />
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* ── Phase 3: Ready ── */}
          {phase === "ready" && (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shrink-0">
                  <Terminal size={18} className="text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900 text-base">Open in Claude Code to build the frontend</h2>
                  <p className="text-sm text-gray-500">Claude will connect to your Knack backend via MCP and scaffold the full React app.</p>
                </div>
              </div>

              {/* What's ready */}
              <div className="grid grid-cols-2 gap-2">
                {[
                  { icon: Database, label: "5 tables", sub: "Knack backend", color: "bg-blue-50 text-blue-600" },
                  { icon: Zap, label: "5 workflows", sub: "Automated", color: "bg-yellow-50 text-yellow-600" },
                  { icon: Users, label: "3 roles", sub: "Patients · Staff · Admin", color: "bg-purple-50 text-purple-600" },
                  { icon: Key, label: "API keys", sub: "MCP configured", color: "bg-green-50 text-green-600" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2.5 border border-gray-200 rounded-xl p-3">
                    <div className={`p-1.5 rounded-lg ${item.color}`}>
                      <item.icon size={13} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900">{item.label}</div>
                      <div className="text-[10px] text-gray-400">{item.sub}</div>
                    </div>
                    <CheckCircle2 size={13} className="ml-auto text-green-400 shrink-0" />
                  </div>
                ))}
              </div>

              {/* MCP command */}
              <div>
                <div className="text-xs font-medium text-gray-500 mb-1.5">Claude will run this to connect your backend:</div>
                <div className="bg-gray-900 rounded-lg px-3 py-2.5 font-mono text-xs flex items-center gap-2">
                  <span className="text-gray-500">$</span>
                  <span className="text-green-400">claude mcp add knack-mcp</span>
                  <span className="ml-auto text-[9px] text-gray-600 font-sans">knack-mcp</span>
                </div>
              </div>

              {/* Prompt preview */}
              <div>
                <div className="text-xs font-medium text-gray-500 mb-1.5">Prompt that will be sent to Claude:</div>
                <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-xs text-gray-600 leading-relaxed italic">
                  "{CLAUDE_PROMPT.slice(0, 160)}…"
                </div>
              </div>

              <Button
                className="w-full bg-[#ff6b35] hover:bg-[#e55a25] text-white gap-2 h-11 text-sm font-semibold"
                onClick={() => onOpenClaude(CLAUDE_PROMPT)}
              >
                <Terminal size={15} /> Open in Claude Code
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
