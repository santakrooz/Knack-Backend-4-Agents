import { useState, useEffect, useRef } from "react";
import {
  X, Loader2, CheckCircle2, Circle, Wand2, Send,
  RefreshCw, Globe, Smartphone, Monitor,
} from "lucide-react";

interface Message {
  role: "user" | "lovable";
  content: string;
}

const INITIAL_MESSAGE: Message = {
  role: "lovable",
  content:
    "I've connected your **Patient Intake Portal** backend from Knack.\n\nHere's what I found in KNACK.md:\n\n- **5 tables** — Patients · Appointments · Staff · Prescriptions · Refill Requests\n- **5 workflows** — Appointment Reminder, Refill Approval, New Patient Welcome…\n- **HIPAA config** — US-East · AES-256 · BAA included\n\nI've scaffolded the base app with routing, API hooks, and Tailwind already wired to your Knack backend. What would you like to build first?",
};

const CANNED_RESPONSES: { triggers: string[]; response: string }[] = [
  {
    triggers: ["dashboard", "home", "overview", "summary"],
    response:
      "Building the Dashboard now.\n\nI'm pulling in upcoming appointments and prescription data from your Knack backend. I'll add a refill-needed alert banner for any prescriptions with fewer than 7 days remaining.\n\nPreview is updating on the right — want me to adjust the layout or add any additional widgets?",
  },
  {
    triggers: ["appointment", "book", "schedule", "calendar"],
    response:
      "Adding the Appointments page with a booking flow.\n\nI can see your `Staff` table has `specialty` and `calendar_id` fields. I'll build a time-slot picker that filters by specialty. The booking form will write directly to the `Appointments` table in Knack.\n\nShould I show all providers by default or start with the patient's primary physician?",
  },
  {
    triggers: ["refill", "prescription", "medication", "rx"],
    response:
      "Building the Refill Requests flow.\n\nI'm wiring the submit button to the `Refill Approval Chain` workflow in Knack — it'll automatically notify the prescribing physician and update the prescription status.\n\nI've added a status tracker so patients can see `Pending Review → Approved → Ready for Pickup`. Should I also trigger an SMS via Twilio when the status changes?",
  },
  {
    triggers: ["message", "chat", "inbox", "secure", "hipaa"],
    response:
      "Adding the secure Messages page.\n\nSince this app is HIPAA-compliant, I'll make sure all message content is fetched server-side and never cached in localStorage or the browser. Messages are encrypted in transit and at rest per your Knack HIPAA config.\n\nShould I add unread badges in the sidebar navigation?",
  },
  {
    triggers: ["color", "theme", "style", "brand", "design", "look"],
    response:
      "Updating the visual theme.\n\nCurrent primary is `blue-600`. I can switch to a healthcare-friendly palette — calming blues and greens are common, but I can match any brand color you provide.\n\nWhat hex code or color direction would you like? I can also generate an accessible HIPAA-appropriate palette if you'd prefer.",
  },
  {
    triggers: ["publish", "deploy", "live", "production"],
    response:
      "Your app is already connected to Knack's HIPAA-compliant hosting. When you click **Publish** in the top bar, it'll deploy to `apps.knack.com/patient-intake-portal` in the US-East region.\n\nAll deployments automatically run a BAA compliance check before going live. Want me to set up a staging preview first?",
  },
  {
    triggers: ["intake", "form", "onboard", "new patient"],
    response:
      "Building the Patient Intake form.\n\nI'll create a multi-step form that collects demographics, insurance info, and consent signatures. It writes directly to the `Patients` table in Knack and triggers the `New Patient Welcome` workflow on submission.\n\nShould I include an insurance verification step, or keep it simple for now?",
  },
];

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const { triggers, response } of CANNED_RESPONSES) {
    if (triggers.some((t) => lower.includes(t))) return response;
  }
  return "On it. Let me check your Knack schema and the current component structure before making changes.\n\nI'll update the preview on the right as soon as I'm done. Want me to explain the changes as I go, or just show you the result?";
}

function renderMessage(text: string) {
  return text.split("\n").map((line, i) => {
    if (line === "") return <div key={i} className="h-1" />;
    if (line.startsWith("**") && line.endsWith("**")) {
      return <div key={i} className="font-semibold text-gray-800 mt-1.5">{line.slice(2, -2)}</div>;
    }
    if (line.startsWith("- ")) {
      const content = line.slice(2);
      const parts = content.split(/(`[^`]+`)/g);
      return (
        <div key={i} className="flex items-start gap-1.5 text-gray-600 text-sm">
          <span className="text-pink-400 mt-1.5 shrink-0">·</span>
          <span>
            {parts.map((p, j) =>
              p.startsWith("`") ? (
                <code key={j} className="text-pink-600 bg-pink-50 rounded px-1 text-xs font-mono border border-pink-100">
                  {p.slice(1, -1)}
                </code>
              ) : p
            )}
          </span>
        </div>
      );
    }
    const parts = line.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
    return (
      <p key={i} className="text-gray-600 text-sm leading-relaxed">
        {parts.map((p, j) => {
          if (p.startsWith("`")) return <code key={j} className="text-pink-600 bg-pink-50 rounded px-1 text-xs font-mono border border-pink-100">{p.slice(1, -1)}</code>;
          if (p.startsWith("**")) return <strong key={j} className="text-gray-800 font-semibold">{p.slice(2, -2)}</strong>;
          return p;
        })}
      </p>
    );
  });
}

interface Props {
  open: boolean;
  onClose: () => void;
  initialPrompt?: string;
}

export default function LovableModal({ open, onClose, initialPrompt }: Props) {
  const [phase, setPhase] = useState<"connecting" | "ready">("connecting");
  const [connectStep, setConnectStep] = useState(0);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!open) return;
    setPhase("connecting");
    setConnectStep(0);
    setMessages([]);
    setInput("");

    [0, 1, 2, 3].forEach((_, idx) => {
      setTimeout(() => setConnectStep(idx + 1), idx * 700 + 400);
    });
    setTimeout(() => {
      setPhase("ready");
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setMessages([INITIAL_MESSAGE]);
        if (initialPrompt) {
          setTimeout(() => {
            setMessages((m) => [...m, { role: "user", content: initialPrompt }]);
            setIsTyping(true);
            setTimeout(() => {
              setIsTyping(false);
              setMessages((m) => [...m, {
                role: "lovable",
                content: "Building the full Patient Intake Portal now.\n\nHere's what I'm creating:\n\n- **Dashboard** — health summary, upcoming appointments, refill alerts\n- **Patient Intake** — multi-step form, insurance verification, consent\n- **Appointments** — booking flow with provider selection\n- **Prescriptions** — active meds with refill status and days remaining\n- **Messages** — HIPAA-safe patient ↔ staff messaging\n\nAll 5 pages are wired to your Knack backend via the API keys in `knack.config.json`. Preview is loading on the right — want to start with any specific page?",
              }]);
            }, 1800);
          }, 900);
        }
      }, 1100);
    }, 3200);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (phase === "ready" && !isTyping) inputRef.current?.focus();
  }, [phase, isTyping]);

  const handleSend = () => {
    const text = input.trim();
    if (!text || isTyping) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", content: text }]);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((m) => [...m, { role: "lovable", content: getResponse(text) }]);
    }, 900 + Math.random() * 600);
  };

  if (!open) return null;

  const CONNECT_STEPS = [
    { label: "Importing mikeswi/patient-intake-portal from GitHub…", done: connectStep > 0 },
    { label: "Reading KNACK.md…", done: connectStep > 1 },
    { label: "Detecting stack: React + TypeScript + Tailwind CSS…", done: connectStep > 2 },
    { label: "Knack backend connected — 5 tables, 5 workflows, 3 roles", done: connectStep > 3, success: true },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-[97vw] max-w-[1440px] h-[92vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200">

        {/* Title bar */}
        <div className="h-11 bg-gray-50 border-b border-gray-200 flex items-center px-4 gap-3 shrink-0">
          <div className="flex gap-1.5">
            <button onClick={onClose} className="w-3 h-3 rounded-full bg-red-400 hover:bg-red-500 transition-colors" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="flex items-center gap-2 mx-auto">
            <div className="w-5 h-5 rounded-md bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center">
              <Wand2 size={11} className="text-white" />
            </div>
            <span className="text-gray-700 text-xs font-semibold">Lovable</span>
            <span className="text-gray-300 text-xs">—</span>
            <span className="text-gray-500 text-xs">Patient Intake Portal</span>
            {phase === "ready" && (
              <span className="ml-2 flex items-center gap-1 text-[10px] font-medium text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                Knack connected
              </span>
            )}
          </div>
          <button onClick={onClose} className="ml-auto text-gray-400 hover:text-gray-600 transition-colors">
            <X size={14} />
          </button>
        </div>

        {phase === "connecting" ? (
          /* ── Connecting phase ── */
          <div className="flex-1 flex items-center justify-center bg-white">
            <div className="w-full max-w-sm px-6 text-center">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Wand2 size={26} className="text-white" />
              </div>
              <h2 className="text-gray-800 font-bold text-lg mb-1">Setting up your project</h2>
              <p className="text-gray-400 text-sm mb-8">Importing from GitHub and connecting your backend</p>
              <div className="space-y-3 text-left">
                {CONNECT_STEPS.map((step, i) => (
                  <div key={i} className={`flex items-center gap-3 transition-opacity duration-300 ${connectStep <= i ? "opacity-30" : "opacity-100"}`}>
                    {step.done ? (
                      <CheckCircle2 size={15} className={step.success ? "text-emerald-500 shrink-0" : "text-gray-300 shrink-0"} />
                    ) : connectStep === i ? (
                      <Loader2 size={15} className="text-pink-500 animate-spin shrink-0" />
                    ) : (
                      <Circle size={15} className="text-gray-200 shrink-0" />
                    )}
                    <span className={`text-sm ${step.success && step.done ? "text-emerald-600 font-medium" : "text-gray-500"}`}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* ── Ready phase — chat left, preview right ── */
          <div className="flex flex-1 overflow-hidden">

            {/* Chat panel */}
            <div className="w-[320px] shrink-0 flex flex-col border-r border-gray-200 bg-white">
              {/* Chat header */}
              <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center shrink-0">
                  <Wand2 size={12} className="text-white" />
                </div>
                <span className="text-sm font-semibold text-gray-700">Lovable AI</span>
                <div className="ml-auto flex items-center gap-1 text-[10px] font-medium text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-full px-2 py-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                  knack-mcp
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex gap-2.5 ${msg.role === "user" ? "justify-end" : ""}`}>
                    {msg.role === "lovable" && (
                      <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Wand2 size={11} className="text-white" />
                      </div>
                    )}
                    <div className={`max-w-[280px] rounded-2xl px-3.5 py-2.5 ${
                      msg.role === "user"
                        ? "bg-gray-900 text-white text-sm rounded-br-sm"
                        : "bg-gray-50 border border-gray-200 rounded-tl-sm"
                    }`}>
                      {msg.role === "user" ? (
                        <p className="text-sm leading-relaxed">{msg.content}</p>
                      ) : (
                        <div className="space-y-0.5">{renderMessage(msg.content)}</div>
                      )}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex gap-2.5">
                    <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Wand2 size={11} className="text-white" />
                    </div>
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl rounded-tl-sm px-3.5 py-3">
                      <div className="flex gap-1 items-center h-4">
                        {[0, 1, 2].map((i) => (
                          <span key={i} className="w-1.5 h-1.5 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: `${i * 150}ms` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="border-t border-gray-200 p-3 bg-white">
                <div className="flex items-end gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 focus-within:border-pink-300 focus-within:ring-1 focus-within:ring-pink-100 transition-all">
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
                    placeholder="Tell Lovable what to build…"
                    rows={1}
                    className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 resize-none outline-none leading-relaxed max-h-24"
                    style={{ minHeight: "20px" }}
                  />
                  <button
                    onClick={handleSend}
                    disabled={!input.trim() || isTyping}
                    className="w-7 h-7 rounded-lg bg-gradient-to-br from-pink-500 to-violet-600 text-white flex items-center justify-center disabled:opacity-30 hover:opacity-90 transition-opacity shrink-0"
                  >
                    <Send size={12} />
                  </button>
                </div>
              </div>
            </div>

            {/* Preview panel */}
            <div className="flex-1 flex flex-col bg-gray-100 overflow-hidden">
              {/* Preview toolbar */}
              <div className="h-10 bg-white border-b border-gray-200 flex items-center px-4 gap-3 shrink-0">
                <div className="flex items-center gap-1.5 flex-1 bg-gray-100 rounded-lg px-3 py-1.5">
                  <Globe size={11} className="text-gray-400" />
                  <span className="text-xs text-gray-500 font-mono">apps.knack.com/patient-intake-portal</span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setPreviewDevice("desktop")}
                    className={`p-1.5 rounded-md transition-colors ${previewDevice === "desktop" ? "bg-gray-100 text-gray-700" : "text-gray-400 hover:text-gray-600"}`}
                  >
                    <Monitor size={13} />
                  </button>
                  <button
                    onClick={() => setPreviewDevice("mobile")}
                    className={`p-1.5 rounded-md transition-colors ${previewDevice === "mobile" ? "bg-gray-100 text-gray-700" : "text-gray-400 hover:text-gray-600"}`}
                  >
                    <Smartphone size={13} />
                  </button>
                  <button className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 transition-colors">
                    <RefreshCw size={13} />
                  </button>
                </div>
              </div>
              {/* Preview content */}
              <div className="flex-1 overflow-hidden flex items-center justify-center p-4">
                {previewDevice === "mobile" ? (
                  <div className="w-[375px] h-full max-h-[680px] bg-white rounded-xl shadow-xl overflow-hidden">
                    <iframe
                      src={`${import.meta.env.BASE_URL}app/ai/1/live`.replace(/\/+/g, "/").replace(/^(?!\/)/, "/")}
                      className="w-full h-full border-0"
                      title="Patient Portal Preview"
                    />
                  </div>
                ) : (
                  <div className="w-full h-full bg-white rounded-xl shadow-xl overflow-hidden relative">
                    <iframe
                      src={`${import.meta.env.BASE_URL}app/ai/1/live`.replace(/\/+/g, "/").replace(/^(?!\/)/, "/")}
                      className="absolute top-0 left-0 border-0"
                      style={{
                        width: "calc(100% / 0.82)",
                        height: "calc(100% / 0.82)",
                        transform: "scale(0.82)",
                        transformOrigin: "top left",
                      }}
                      title="Patient Portal Preview"
                    />
                  </div>
                )}
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
