import { useState, useEffect, useRef } from "react";
import {
  X, Terminal, CheckCircle2, Circle, ChevronRight, Folder,
  FolderOpen, FileCode2, FileJson, FileCog, Loader2, Send,
  Cpu, Zap,
} from "lucide-react";

interface Message {
  role: "user" | "claude" | "system";
  content: string;
  typing?: boolean;
}

const INITIAL_MESSAGES: Message[] = [
  {
    role: "claude",
    content:
      "I've connected to your **Patient Portal** backend via the Knack MCP. Here's what I can see:\n\n**Schema (5 tables)**\n- `Patients` — 47 records · fields: name, email, DOB, insurance_id, primary_physician\n- `Appointments` — 312 records · fields: patient, staff, datetime, status, notes\n- `Staff` — 18 records · fields: name, role, specialty, calendar_id\n- `Prescriptions` — 89 records · fields: patient, medication, dosage, refills_remaining\n- `Refill Requests` — 24 records · fields: patient, prescription, submitted_at, status\n\n**Roles** — Patients · Staff · Admin\n**Workflows** — 5 active (Appointment Reminder, Refill Approval Chain, New Patient Welcome…)\n\nWhat would you like to build?",
  },
];

const CANNED_RESPONSES: { triggers: string[]; response: string }[] = [
  {
    triggers: ["dashboard", "overview", "home page", "landing"],
    response:
      "I'll update the Dashboard page. Let me read the current component and improve it based on your schema.\n\n```tsx\n// src/pages/Dashboard.tsx\nexport function Dashboard() {\n  const { data: appointments } = useAppointments();\n  const { data: prescriptions } = usePrescriptions();\n  // ...\n}\n```\n\nI'm pulling in the latest appointment and prescription counts from the Knack API. Want me to add a refill-needed alert banner as well?",
  },
  {
    triggers: ["appointment", "booking", "schedule", "book"],
    response:
      "Got it — I'll add a booking flow. I can see you have a `Appointments` table with a `status` field and a `Staff` table with specialty info.\n\n```tsx\n// src/components/BookAppointment.tsx\nfunction BookAppointment() {\n  const { data: staff } = useStaff();\n  const createAppt = useCreateAppointment();\n  // ...\n}\n```\n\nShould the form filter staff by specialty, or show all providers?",
  },
  {
    triggers: ["refill", "prescription", "medication", "rx"],
    response:
      "I can build a refill request workflow. Your `Refill Requests` table has `status` with values: `pending_pharmacy_review`, `ready_for_pickup`, and `denied`.\n\n```tsx\n// Triggering the Refill Approval Chain workflow\nawait knack.workflows.trigger('refill-approval-chain', {\n  patient_id: patient.id,\n  prescription_id: rx.id,\n});\n```\n\nI'll wire the button to the Knack workflow and update the UI to show the pending state. Should I also send an SMS via the Twilio integration?",
  },
  {
    triggers: ["message", "chat", "doctor", "inbox", "communication"],
    response:
      "I'll scaffold a secure messaging component between patients and staff. Since you have HIPAA requirements I'll make sure all message content stays server-side and doesn't get cached in localStorage.\n\n```tsx\n// src/pages/Messages.tsx — end-to-end encrypted display\nconst { data: messages } = useMessages({\n  patient_id: currentUser.id,\n  // Fetched server-side via Knack API, never stored locally\n});\n```\n\nWant unread count badges in the sidebar nav too?",
  },
  {
    triggers: ["nav", "sidebar", "navigation", "menu"],
    response:
      "I'll update the sidebar navigation. Looking at your current layout in `src/components/Sidebar.tsx` — I'll add active state transitions and make it responsive for mobile viewports.\n\n```tsx\n<NavItem icon={Home}      label=\"Dashboard\"        href=\"/\" />\n<NavItem icon={Calendar}  label=\"My Appointments\"  href=\"/appointments\" />\n<NavItem icon={Pill}      label=\"My Prescriptions\" href=\"/prescriptions\" />\n<NavItem icon={RefreshCw} label=\"Refill Requests\"  href=\"/refills\" badge={pendingRefills} />\n<NavItem icon={Mail}      label=\"Messages\"         href=\"/messages\" badge={unread} />\n```\n\nShould I add a collapsed mobile variant with icon-only display?",
  },
  {
    triggers: ["style", "design", "color", "theme", "ui", "look", "feel"],
    response:
      "I'll update the visual theme. Your Tailwind config currently uses blue-600 as the primary. Let me check if you want a color change or layout polish.\n\n```ts\n// tailwind.config.ts\ntheme: {\n  extend: {\n    colors: {\n      primary: '#2563EB', // blue-600 — change this\n    }\n  }\n}\n```\n\nDo you have a specific brand color in mind, or should I generate a HIPAA-appropriate palette (calming, high contrast for accessibility)?",
  },
  {
    triggers: ["deploy", "publish", "live", "production"],
    response:
      "Your app is already deployed to `apps.knack.com/patient-portal` in the US-East HIPAA region. I can trigger a new deployment after making changes:\n\n```bash\n$ knack deploy --env production --region us-east-1\n  Building… done in 12s\n  Running BAA compliance checks… passed\n  Deploying to CDN… done\n✓ Deployed to https://apps.knack.com/patient-portal\n```\n\nAll deployments automatically run the HIPAA compliance check before going live. Want me to set up a staging environment first?",
  },
];

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const { triggers, response } of CANNED_RESPONSES) {
    if (triggers.some((t) => lower.includes(t))) return response;
  }
  return `I'll take care of that. Let me check your schema and existing components first.\n\n\`\`\`bash\n$ knack schema inspect\nReading Patient Portal schema…\n✓ 5 tables, 5 workflows, 3 roles\n\`\`\`\n\nI have everything I need. I'll write the code now — want me to explain each change as I go, or just make the edits and show you the diff?`;
}

const FILE_TREE = [
  { name: "patient-portal", type: "root" as const, depth: 0 },
  { name: "src", type: "dir" as const, depth: 1 },
  { name: "components", type: "dir" as const, depth: 2 },
  { name: "Dashboard.tsx", type: "file" as const, depth: 3, active: true },
  { name: "Appointments.tsx", type: "file" as const, depth: 3 },
  { name: "Prescriptions.tsx", type: "file" as const, depth: 3 },
  { name: "Sidebar.tsx", type: "file" as const, depth: 3 },
  { name: "pages", type: "dir" as const, depth: 2 },
  { name: "layout.tsx", type: "file" as const, depth: 3 },
  { name: "api", type: "dir" as const, depth: 2 },
  { name: "knack.ts", type: "file" as const, depth: 3 },
  { name: "hooks.ts", type: "file" as const, depth: 3 },
  { name: "tailwind.config.ts", type: "file" as const, depth: 1 },
  { name: "package.json", type: "file" as const, depth: 1 },
];

function renderMarkdown(text: string) {
  return text.split("\n").map((line, i) => {
    if (line.startsWith("```")) {
      return null;
    }
    if (line.startsWith("**") && line.endsWith("**")) {
      return (
        <div key={i} className="font-semibold text-gray-100 mt-2 mb-0.5">
          {line.slice(2, -2)}
        </div>
      );
    }
    if (line.startsWith("- ")) {
      const content = line.slice(2);
      const parts = content.split(/(`[^`]+`)/g);
      return (
        <div key={i} className="flex items-start gap-1.5 text-gray-300 text-sm leading-relaxed">
          <span className="text-gray-500 mt-1.5 shrink-0">·</span>
          <span>
            {parts.map((p, j) =>
              p.startsWith("`") ? (
                <code key={j} className="text-emerald-400 bg-gray-800 rounded px-1 text-xs font-mono">
                  {p.slice(1, -1)}
                </code>
              ) : (
                p
              )
            )}
          </span>
        </div>
      );
    }
    if (line.startsWith("```")) return null;
    const codeBlockMatch = text.match(/```[a-z]*\n([\s\S]*?)```/g);
    if (codeBlockMatch && line === "") return <div key={i} className="mb-1" />;
    if (line === "") return <div key={i} className="h-1" />;
    const parts = line.split(/(`[^`]+`)/g);
    return (
      <p key={i} className="text-gray-300 text-sm leading-relaxed">
        {parts.map((p, j) =>
          p.startsWith("`") ? (
            <code key={j} className="text-emerald-400 bg-gray-800 rounded px-1 text-xs font-mono">
              {p.slice(1, -1)}
            </code>
          ) : (
            p
          )
        )}
      </p>
    );
  });
}

function renderCodeBlocks(text: string) {
  const blocks: React.ReactNode[] = [];
  let remaining = text;
  let key = 0;

  while (remaining.includes("```")) {
    const start = remaining.indexOf("```");
    const beforeCode = remaining.slice(0, start);
    if (beforeCode) {
      blocks.push(<div key={key++}>{renderMarkdown(beforeCode)}</div>);
    }
    const end = remaining.indexOf("```", start + 3);
    if (end === -1) break;
    const codeContent = remaining.slice(start + 3, end);
    const lines = codeContent.split("\n");
    const lang = lines[0];
    const code = lines.slice(1).join("\n");
    blocks.push(
      <div key={key++} className="my-2 rounded-lg overflow-hidden border border-gray-700">
        <div className="bg-gray-800 px-3 py-1.5 flex items-center justify-between">
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wide">{lang || "bash"}</span>
          <span className="text-[9px] text-gray-500">knack-mcp</span>
        </div>
        <pre className="bg-[#0d1117] p-3 overflow-x-auto text-xs font-mono text-emerald-300 leading-relaxed">
          {code}
        </pre>
      </div>
    );
    remaining = remaining.slice(end + 3);
  }
  if (remaining) {
    blocks.push(<div key={key++}>{renderMarkdown(remaining)}</div>);
  }
  return blocks;
}

const FRONTEND_BUILD_RESPONSE = `I'll scaffold the full Patient Portal frontend now. I have your schema connected via the Knack MCP.

**My plan:**
- \`Dashboard.tsx\` — health summary, refill alerts, upcoming appointments + prescriptions side-by-side
- \`Appointments.tsx\` — appointment list with booking + reschedule flows
- \`Prescriptions.tsx\` — active meds with days remaining and refill status badges
- \`RefillRequests.tsx\` — submit & track, connected to the Refill Approval Chain workflow
- \`Messages.tsx\` — secure patient ↔ staff messaging (PHI-safe, no localStorage)

**Scaffolding the project:**
\`\`\`bash
$ npx create-knack-app patient-portal-frontend
  ✓ React 18 + TypeScript + Tailwind CSS + shadcn/ui
  ✓ Knack MCP client configured
  ✓ API hooks generated for all 5 tables
  ✓ HIPAA-compliant session handling (server-side only)
\`\`\`
**Writing Dashboard.tsx first:**
\`\`\`tsx
// src/pages/Dashboard.tsx
import { useAppointments, usePrescriptions } from '@/api/knack';
import { RefillAlert } from '@/components/RefillAlert';

export function Dashboard() {
  const { data: appointments } = useAppointments({ upcoming: true });
  const { data: prescriptions } = usePrescriptions();
  const refillNeeded = prescriptions?.filter(p => p.daysLeft < 7);

  return (
    <main className="space-y-6 p-6">
      {refillNeeded?.map(rx => <RefillAlert key={rx.id} rx={rx} />)}
      <div className="grid grid-cols-2 gap-5">
        <NextAppointment data={appointments?.[0]} />
        <ActivePrescriptions data={prescriptions} />
      </div>
      <QuickActions />
    </main>
  );
}
\`\`\`
Should I continue with all 5 pages, or review the Dashboard layout first?`;

interface Props {
  open: boolean;
  onClose: () => void;
  initialPrompt?: string;
}

export default function ClaudeCodeModal({ open, onClose, initialPrompt }: Props) {
  const [phase, setPhase] = useState<"connecting" | "ready">("connecting");
  const [connectStep, setConnectStep] = useState(0);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activeFile, setActiveFile] = useState("Dashboard.tsx");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!open) return;
    setPhase("connecting");
    setConnectStep(0);
    setMessages([]);
    setInput("");

    const steps = [0, 1, 2, 3];
    steps.forEach((step, idx) => {
      setTimeout(() => setConnectStep(step + 1), idx * 600 + 400);
    });
    setTimeout(() => {
      setPhase("ready");
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setMessages(INITIAL_MESSAGES);

        if (initialPrompt) {
          // Auto-send the prompt after greeting settles
          setTimeout(() => {
            setMessages((m) => [...m, { role: "user", content: initialPrompt }]);
            setIsTyping(true);
            setTimeout(() => {
              setIsTyping(false);
              setMessages((m) => [...m, { role: "claude", content: FRONTEND_BUILD_RESPONSE }]);
            }, 1800);
          }, 1000);
        }
      }, 1200);
    }, 2800);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (phase === "ready" && !isTyping) {
      inputRef.current?.focus();
    }
  }, [phase, isTyping]);

  const handleSend = () => {
    const text = input.trim();
    if (!text || isTyping) return;
    setInput("");
    const userMsg: Message = { role: "user", content: text };
    setMessages((m) => [...m, userMsg]);
    setIsTyping(true);
    setTimeout(
      () => {
        setIsTyping(false);
        setMessages((m) => [...m, { role: "claude", content: getResponse(text) }]);
      },
      900 + Math.random() * 700
    );
  };

  if (!open) return null;

  const CONNECT_STEPS = [
    { label: "cd patient-portal && claude", done: connectStep > 0, cmd: true },
    { label: "Reading CLAUDE.md…", done: connectStep > 1 },
    { label: "Loading MCP config from .claude/mcp.json…", done: connectStep > 2 },
    { label: "Knack MCP connected — 5 tables, 5 workflows, 3 roles", done: connectStep > 3, success: true },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="w-[92vw] max-w-6xl h-[86vh] bg-[#0d1117] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-700/60">

        {/* Title bar */}
        <div className="h-10 bg-[#161b22] border-b border-gray-700/60 flex items-center px-4 gap-3 shrink-0">
          <div className="flex gap-1.5">
            <button onClick={onClose} className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <div className="flex items-center gap-2 mx-auto">
            <Terminal size={13} className="text-gray-400" />
            <span className="text-gray-300 text-xs font-medium">Claude Code</span>
            <span className="text-gray-600 text-xs">—</span>
            <span className="text-gray-400 text-xs font-mono">~/patient-portal</span>
            {phase === "ready" && (
              <span className="ml-2 flex items-center gap-1 text-[10px] font-medium text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-2 py-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                Knack MCP connected
              </span>
            )}
          </div>
          <button onClick={onClose} className="ml-auto text-gray-500 hover:text-gray-300 transition-colors">
            <X size={14} />
          </button>
        </div>

        {phase === "connecting" ? (
          /* ── Connecting phase ── */
          <div className="flex-1 flex items-center justify-center">
            <div className="w-full max-w-md px-6">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-[#ff6b35]/10 border border-[#ff6b35]/30 flex items-center justify-center">
                  <Cpu size={20} className="text-[#ff6b35]" />
                </div>
                <div>
                  <div className="text-gray-100 font-semibold text-base">Launching Claude Code</div>
                  <div className="text-gray-500 text-xs">Patient Portal · Knack MCP</div>
                </div>
              </div>
              <div className="space-y-3 font-mono text-sm">
                {CONNECT_STEPS.map((step, i) => (
                  <div key={i} className={`flex items-center gap-3 transition-opacity duration-300 ${connectStep <= i ? "opacity-30" : "opacity-100"}`}>
                    {step.done ? (
                      step.success ? (
                        <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                      ) : (
                        <CheckCircle2 size={14} className="text-gray-500 shrink-0" />
                      )
                    ) : connectStep === i ? (
                      <Loader2 size={14} className="text-[#ff6b35] animate-spin shrink-0" />
                    ) : (
                      <Circle size={14} className="text-gray-700 shrink-0" />
                    )}
                    <span className={step.cmd ? "text-emerald-400" : step.success ? "text-emerald-400" : "text-gray-400"}>
                      {step.cmd && <span className="text-gray-600 mr-1">$</span>}
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* ── Ready phase — split view ── */
          <div className="flex flex-1 overflow-hidden">

            {/* File tree sidebar */}
            <div className="w-52 bg-[#0d1117] border-r border-gray-700/60 flex flex-col shrink-0 overflow-y-auto">
              <div className="px-3 py-2 text-[10px] font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-700/40">Explorer</div>
              <div className="py-1">
                {FILE_TREE.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => item.type === "file" && setActiveFile(item.name)}
                    className={`w-full flex items-center gap-1.5 px-3 py-0.5 text-xs transition-colors group
                      ${item.active || item.name === activeFile
                        ? "bg-[#1c2128] text-gray-100"
                        : "text-gray-400 hover:text-gray-200 hover:bg-[#161b22]"
                      }`}
                    style={{ paddingLeft: `${item.depth * 12 + 8}px` }}
                  >
                    {item.type === "root" ? (
                      <><FolderOpen size={12} className="text-blue-400 shrink-0" /><span className="font-medium text-gray-200">{item.name}</span></>
                    ) : item.type === "dir" ? (
                      <><FolderOpen size={12} className="text-yellow-600 shrink-0" /><span>{item.name}</span></>
                    ) : item.name.endsWith(".json") ? (
                      <><FileJson size={12} className="text-yellow-400 shrink-0" /><span>{item.name}</span></>
                    ) : item.name.endsWith(".ts") || item.name.endsWith(".tsx") ? (
                      <><FileCode2 size={12} className="text-blue-400 shrink-0" /><span>{item.name}</span></>
                    ) : (
                      <><FileCog size={12} className="text-gray-500 shrink-0" /><span>{item.name}</span></>
                    )}
                  </button>
                ))}
              </div>
              {/* MCP status */}
              <div className="mt-auto border-t border-gray-700/40 p-3 space-y-2">
                <div className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">MCP Servers</div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span className="text-[11px] text-gray-300 font-mono">knack-mcp</span>
                  <span className="ml-auto text-[9px] text-emerald-400">active</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-600 shrink-0" />
                  <span className="text-[11px] text-gray-500 font-mono">filesystem</span>
                  <span className="ml-auto text-[9px] text-gray-500">idle</span>
                </div>
              </div>
            </div>

            {/* Chat area */}
            <div className="flex-1 flex flex-col overflow-hidden">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
                    {msg.role === "claude" && (
                      <div className="w-7 h-7 rounded-lg bg-[#ff6b35]/10 border border-[#ff6b35]/30 flex items-center justify-center shrink-0 mt-0.5">
                        <Zap size={13} className="text-[#ff6b35]" />
                      </div>
                    )}
                    <div className={`max-w-2xl rounded-2xl px-4 py-3 ${
                      msg.role === "user"
                        ? "bg-blue-600 text-white text-sm rounded-br-sm"
                        : "bg-[#161b22] border border-gray-700/50 rounded-tl-sm"
                    }`}>
                      {msg.role === "user" ? (
                        <p className="text-sm leading-relaxed">{msg.content}</p>
                      ) : (
                        <div className="space-y-1">{renderCodeBlocks(msg.content)}</div>
                      )}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex gap-3">
                    <div className="w-7 h-7 rounded-lg bg-[#ff6b35]/10 border border-[#ff6b35]/30 flex items-center justify-center shrink-0 mt-0.5">
                      <Zap size={13} className="text-[#ff6b35]" />
                    </div>
                    <div className="bg-[#161b22] border border-gray-700/50 rounded-2xl rounded-tl-sm px-4 py-3">
                      <div className="flex gap-1 items-center h-5">
                        {[0, 1, 2].map((i) => (
                          <span key={i} className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: `${i * 150}ms` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="border-t border-gray-700/60 px-4 py-3 bg-[#0d1117]">
                <div className="flex items-end gap-3 bg-[#161b22] border border-gray-600/60 rounded-xl px-3 py-2.5 focus-within:border-gray-500 transition-colors">
                  <ChevronRight size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                  <textarea
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                      }
                    }}
                    placeholder="Ask Claude to build something…"
                    rows={1}
                    className="flex-1 bg-transparent text-sm text-gray-200 placeholder-gray-600 resize-none outline-none leading-relaxed max-h-28 font-mono"
                    style={{ minHeight: "20px" }}
                  />
                  <button
                    onClick={handleSend}
                    disabled={!input.trim() || isTyping}
                    className="p-1.5 rounded-lg bg-[#ff6b35] text-white hover:bg-[#e55a25] disabled:opacity-30 disabled:cursor-not-allowed transition-all shrink-0"
                  >
                    <Send size={12} />
                  </button>
                </div>
                <p className="text-[10px] text-gray-600 mt-1.5 text-center">
                  Claude Code · Knack MCP · Patient Portal · HIPAA-compliant environment
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
