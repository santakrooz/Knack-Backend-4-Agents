import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import {
  Asterisk, Shield, Sparkles, Send, ChevronRight, Plus, Layers,
  Users, Workflow, Globe, CheckCircle2, Clock, Calendar, Pill,
  RefreshCw, MessageSquare, Home, AlertCircle, ArrowUpRight,
  MonitorPlay, Rocket, Settings2, Database, FileCode2, LayoutGrid,
  Zap, Lock, Terminal, ChevronDown, X, MoreHorizontal, GitBranch,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// ─── Types ────────────────────────────────────────────────────────────────────

type LeftTab = "chat" | "schema" | "pages" | "deploy";
type PreviewPage = "dashboard" | "appointments" | "prescriptions";

// ─── Conversation data ────────────────────────────────────────────────────────

type MessageRole = "user" | "ai";
type MessageBlock =
  | { type: "text"; content: string }
  | { type: "schema"; tables: Array<{ name: string; fields: number; description: string }> }
  | { type: "roles"; roles: Array<{ name: string; color: string }> }
  | { type: "workflows"; items: string[] }
  | { type: "diff"; lines: string[] }
  | { type: "success"; label: string };

interface Message {
  id: number;
  role: MessageRole;
  time: string;
  blocks: MessageBlock[];
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: 1,
    role: "user",
    time: "5 min ago",
    blocks: [
      { type: "text", content: "Build me a HIPAA-compliant patient portal for Acme Healthcare. Patients should be able to book appointments, view prescriptions, request refills, and securely message their care team." },
    ],
  },
  {
    id: 2,
    role: "ai",
    time: "4 min ago",
    blocks: [
      { type: "text", content: "Creating your patient portal. Here's what I'm building:" },
      {
        type: "schema",
        tables: [
          { name: "Patients", fields: 14, description: "Demographics and contact info" },
          { name: "Appointments", fields: 11, description: "Visits linked to patients and staff" },
          { name: "Staff", fields: 9, description: "Physicians, nurses, admin users" },
          { name: "Prescriptions", fields: 8, description: "Medications tied to records" },
          { name: "Refill Requests", fields: 6, description: "Pending refill submissions" },
        ],
      },
      {
        type: "roles",
        roles: [
          { name: "Patients", color: "bg-blue-100 text-blue-700" },
          { name: "Staff", color: "bg-green-100 text-green-700" },
          { name: "Admin", color: "bg-purple-100 text-purple-700" },
        ],
      },
      {
        type: "workflows",
        items: [
          "Appointment Reminder Email (24h before visit)",
          "Refill Request Notification (to assigned physician)",
          "New Patient Welcome (on registration)",
        ],
      },
      { type: "success", label: "Patient portal built and deployed to preview" },
    ],
  },
  {
    id: 3,
    role: "user",
    time: "2 min ago",
    blocks: [
      { type: "text", content: "Add a prescription refill request form with a doctor approval step before the pharmacy can fulfill." },
    ],
  },
  {
    id: 4,
    role: "ai",
    time: "1 min ago",
    blocks: [
      { type: "text", content: "Added the refill approval workflow. The Refill Requests table now has a status field and a two-step chain:" },
      {
        type: "workflows",
        items: [
          "Patient submits refill request",
          "Physician receives email and approves/declines",
          "If approved: pharmacy is notified for fulfillment",
          "Patient is notified of decision either way",
        ],
      },
      {
        type: "diff",
        lines: [
          "+ field: Approval Status (Multiple Choice: Pending, Approved, Declined)",
          "+ field: Reviewed By (Connection: Staff)",
          "+ field: Review Notes (Paragraph Text)",
          "~ workflow: Refill Request Notification — updated with approval chain",
        ],
      },
    ],
  },
  {
    id: 5,
    role: "user",
    time: "Just now",
    blocks: [
      { type: "text", content: "Make the upcoming appointment card blue and add a Get Directions button." },
    ],
  },
  {
    id: 6,
    role: "ai",
    time: "Just now",
    blocks: [
      { type: "text", content: "Done! Updated the appointment card styling and added the Get Directions button. Check the preview." },
      {
        type: "diff",
        lines: [
          "~ AppointmentCard: background #2563eb, text white",
          "+ <Button>Get Directions</Button> — links to appointment.location",
        ],
      },
    ],
  },
];

// ─── Small UI atoms ────────────────────────────────────────────────────────────

function UserAvatar() {
  return (
    <div className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600 shrink-0">MS</div>
  );
}

function AIAvatar() {
  return (
    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center shrink-0">
      <Sparkles size={12} className="text-white" />
    </div>
  );
}

function SchemaCard({ tables }: { tables: Array<{ name: string; fields: number; description: string }> }) {
  return (
    <div className="mt-2 bg-gray-50 border border-gray-200 rounded-xl overflow-hidden text-xs">
      <div className="px-3 py-2 border-b bg-gray-100 flex items-center gap-1.5 font-semibold text-gray-600">
        <Database size={11} /> Schema — {tables.length} tables created
      </div>
      {tables.map((t) => (
        <div key={t.name} className="flex items-center gap-2 px-3 py-2 border-b last:border-0 hover:bg-white transition-colors">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
          <span className="font-medium text-gray-800 w-28">{t.name}</span>
          <span className="text-gray-400">{t.fields} fields</span>
          <span className="text-gray-400 hidden sm:block">·</span>
          <span className="text-gray-400 truncate hidden sm:block">{t.description}</span>
        </div>
      ))}
    </div>
  );
}

function RolesCard({ roles }: { roles: Array<{ name: string; color: string }> }) {
  return (
    <div className="mt-2 flex items-center gap-1.5 flex-wrap">
      <span className="text-[11px] text-gray-500 font-medium flex items-center gap-1"><Users size={10} /> Roles:</span>
      {roles.map((r) => (
        <span key={r.name} className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${r.color}`}>{r.name}</span>
      ))}
    </div>
  );
}

function WorkflowCard({ items }: { items: string[] }) {
  return (
    <div className="mt-2 bg-violet-50 border border-violet-100 rounded-xl overflow-hidden text-xs">
      <div className="px-3 py-2 border-b border-violet-100 flex items-center gap-1.5 font-semibold text-violet-700">
        <Zap size={11} /> Workflows
      </div>
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-2 px-3 py-1.5 border-b border-violet-100 last:border-0">
          <div className="w-1.5 h-1.5 rounded-full bg-violet-400" />
          <span className="text-gray-700">{item}</span>
        </div>
      ))}
    </div>
  );
}

function DiffCard({ lines }: { lines: string[] }) {
  return (
    <div className="mt-2 bg-gray-900 rounded-xl overflow-hidden text-[11px] font-mono">
      <div className="px-3 py-1.5 border-b border-gray-700 text-gray-400 text-[10px] font-sans">Changes</div>
      {lines.map((line, i) => (
        <div key={i} className={`px-3 py-1 ${line.startsWith("+") ? "text-green-400" : line.startsWith("~") ? "text-yellow-300" : "text-gray-400"}`}>
          {line}
        </div>
      ))}
    </div>
  );
}

function SuccessCard({ label }: { label: string }) {
  return (
    <div className="mt-2 flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-3 py-2 text-xs font-medium text-green-700">
      <CheckCircle2 size={13} className="shrink-0" /> {label}
    </div>
  );
}

function ChatMessage({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex gap-2.5 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      {isUser ? <UserAvatar /> : <AIAvatar />}
      <div className={`flex-1 min-w-0 ${isUser ? "items-end" : "items-start"} flex flex-col`}>
        <div className={`max-w-[85%] ${isUser ? "ml-auto" : ""}`}>
          {msg.blocks.map((block, i) => {
            if (block.type === "text") {
              return (
                <div key={i} className={`text-sm px-3.5 py-2.5 rounded-2xl leading-relaxed ${
                  isUser
                    ? "bg-primary text-white rounded-tr-sm"
                    : "bg-white border border-gray-200 text-gray-800 rounded-tl-sm shadow-sm"
                }`}>
                  {block.content}
                </div>
              );
            }
            if (block.type === "schema") return <SchemaCard key={i} tables={block.tables} />;
            if (block.type === "roles") return <RolesCard key={i} roles={block.roles} />;
            if (block.type === "workflows") return <WorkflowCard key={i} items={block.items} />;
            if (block.type === "diff") return <DiffCard key={i} lines={block.lines} />;
            if (block.type === "success") return <SuccessCard key={i} label={block.label} />;
            return null;
          })}
        </div>
        <span className="text-[10px] text-gray-400 mt-1 px-1">{msg.time}</span>
      </div>
    </div>
  );
}

// ─── Patient Portal Mini-Preview ───────────────────────────────────────────────

function PortalPreview({ page }: { page: PreviewPage }) {
  if (page === "appointments") {
    return (
      <div className="flex-1 overflow-y-auto p-5 space-y-3">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h2 className="font-bold text-gray-900">My Appointments</h2>
            <p className="text-xs text-gray-400 mt-0.5">Upcoming and past visits</p>
          </div>
          <button className="flex items-center gap-1 bg-blue-600 text-white text-xs font-medium px-3 py-1.5 rounded-lg"><Plus size={11} /> Book</button>
        </div>
        {[
          { doctor: "Dr. Elena Reyes", spec: "Internal Medicine", date: "Jun 3", time: "10:30 AM", status: "Confirmed", statusColor: "bg-green-100 text-green-700" },
          { doctor: "Dr. Marcus Obi", spec: "Cardiology", date: "Jun 11", time: "2:15 PM", status: "Pending", statusColor: "bg-yellow-100 text-yellow-700" },
          { doctor: "Dr. Elena Reyes", spec: "Internal Medicine", date: "Apr 15", time: "10:30 AM", status: "Completed", statusColor: "bg-gray-100 text-gray-500" },
        ].map((a, i) => (
          <div key={i} className="flex items-center gap-3 bg-white rounded-xl border p-3">
            <div className={`text-center min-w-[36px] rounded-lg p-1.5 ${a.status === "Completed" ? "bg-gray-100" : "bg-blue-600"}`}>
              <div className={`text-[8px] font-bold uppercase ${a.status === "Completed" ? "text-gray-400" : "text-white/80"}`}>{a.date.split(" ")[0]}</div>
              <div className={`text-sm font-bold ${a.status === "Completed" ? "text-gray-500" : "text-white"}`}>{a.date.split(" ")[1]}</div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-gray-900">{a.doctor}</div>
              <div className="text-[10px] text-gray-400">{a.spec} · {a.time}</div>
            </div>
            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${a.statusColor}`}>{a.status}</span>
          </div>
        ))}
      </div>
    );
  }

  if (page === "prescriptions") {
    return (
      <div className="flex-1 overflow-y-auto p-5 space-y-3">
        <div className="mb-2">
          <h2 className="font-bold text-gray-900">My Prescriptions</h2>
          <p className="text-xs text-gray-400 mt-0.5">4 active medications</p>
        </div>
        {[
          { name: "Metformin 500mg", prescriber: "Dr. Reyes", daysLeft: 18, status: "Active", statusColor: "bg-green-100 text-green-700" },
          { name: "Lisinopril 10mg", prescriber: "Dr. Obi", daysLeft: 35, status: "Active", statusColor: "bg-green-100 text-green-700" },
          { name: "Atorvastatin 20mg", prescriber: "Dr. Obi", daysLeft: 4, status: "Refill needed", statusColor: "bg-red-100 text-red-700" },
        ].map((p, i) => (
          <div key={i} className="bg-white rounded-xl border p-3">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <div className="text-xs font-semibold text-gray-900">{p.name}</div>
                <div className="text-[10px] text-gray-400">Prescribed by {p.prescriber}</div>
              </div>
              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0 ${p.statusColor}`}>{p.status}</span>
            </div>
            <div className="flex items-center justify-between text-[10px] text-gray-400 pt-2 border-t">
              <span>{p.daysLeft}d supply left</span>
              <button className="text-blue-600 font-medium">Request refill</button>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Dashboard (default)
  return (
    <div className="flex-1 overflow-y-auto p-5 space-y-4">
      <div>
        <h2 className="font-bold text-gray-900">Welcome back, Sarah</h2>
        <p className="text-xs text-gray-400 mt-0.5">Health summary — May 27, 2026</p>
      </div>
      {/* Alert */}
      <div className="bg-red-50 border border-red-200 rounded-xl px-3 py-2 flex items-start gap-2 text-xs">
        <AlertCircle size={13} className="text-red-500 mt-0.5 shrink-0" />
        <span className="text-red-700"><span className="font-semibold">Refill needed:</span> Atorvastatin 20mg — 4 days remaining.</span>
      </div>
      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2.5">
        {[
          { label: "Upcoming Appts", value: "2", icon: Calendar, color: "bg-blue-50 text-blue-600" },
          { label: "Prescriptions", value: "4", icon: Pill, color: "bg-green-50 text-green-600" },
          { label: "Messages", value: "1", icon: MessageSquare, color: "bg-purple-50 text-purple-600" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border p-3 flex items-center gap-2">
            <div className={`p-2 rounded-lg ${s.color}`}><s.icon size={13} /></div>
            <div>
              <div className="text-lg font-bold text-gray-900 leading-none">{s.value}</div>
              <div className="text-[9px] text-gray-400 mt-0.5">{s.label}</div>
            </div>
          </div>
        ))}
      </div>
      {/* Next Appointment Card - now blue (per the latest chat edit) */}
      <div className="bg-blue-600 rounded-xl p-4 text-white">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-blue-200 mb-2">Next Appointment</div>
        <div className="flex items-start gap-3">
          <div className="bg-white/20 rounded-lg p-2 text-center min-w-[36px]">
            <div className="text-[9px] font-bold uppercase text-white/80">Jun</div>
            <div className="text-base font-bold leading-none">3</div>
          </div>
          <div>
            <div className="text-sm font-bold">Dr. Elena Reyes</div>
            <div className="text-xs text-blue-200">Internal Medicine</div>
            <div className="flex items-center gap-1 text-xs text-blue-200 mt-1"><Clock size={10} /> 10:30 AM · Main Campus, Room 214</div>
          </div>
        </div>
        <div className="flex gap-2 mt-4">
          <button className="flex-1 bg-white/10 hover:bg-white/20 transition-colors text-white text-xs font-medium py-1.5 rounded-lg">Reschedule</button>
          <button className="flex-1 bg-white text-blue-700 text-xs font-semibold py-1.5 rounded-lg">Get Directions</button>
        </div>
      </div>
      {/* Quick actions */}
      <div className="bg-white rounded-xl border p-3">
        <div className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Quick Actions</div>
        <div className="grid grid-cols-4 gap-2">
          {[
            { icon: Plus, label: "Book Appt", color: "bg-blue-50 text-blue-600" },
            { icon: RefreshCw, label: "Refill", color: "bg-green-50 text-green-600" },
            { icon: MessageSquare, label: "Message", color: "bg-purple-50 text-purple-600" },
            { icon: ArrowUpRight, label: "Records", color: "bg-orange-50 text-orange-600" },
          ].map((a) => (
            <div key={a.label} className="flex flex-col items-center gap-1.5 p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
              <div className={`p-2 rounded-lg ${a.color}`}><a.icon size={13} /></div>
              <span className="text-[9px] font-medium text-gray-600">{a.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Schema Tab Content ────────────────────────────────────────────────────────

function SchemaTabContent() {
  const tables = [
    { name: "Patients", fields: 14, records: 47, color: "bg-blue-50 text-blue-700" },
    { name: "Appointments", fields: 11, records: 312, color: "bg-green-50 text-green-700" },
    { name: "Staff", fields: 9, records: 18, color: "bg-purple-50 text-purple-700" },
    { name: "Prescriptions", fields: 8, records: 63, color: "bg-orange-50 text-orange-700" },
    { name: "Refill Requests", fields: 6, records: 4, color: "bg-red-50 text-red-700" },
  ];
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-gray-900">5 tables · 444 records</div>
        <button className="flex items-center gap-1 text-xs text-primary font-medium hover:underline"><Plus size={11} /> Add table</button>
      </div>
      <div className="space-y-2">
        {tables.map((t) => (
          <div key={t.name} className="bg-white rounded-xl border p-3 flex items-center gap-3 hover:bg-gray-50 transition-colors cursor-pointer group">
            <div className={`px-2 py-1 rounded-lg text-xs font-bold ${t.color}`}>{t.name[0]}</div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-gray-900">{t.name}</div>
              <div className="text-xs text-gray-400">{t.fields} fields · {t.records} records</div>
            </div>
            <ChevronRight size={13} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
          </div>
        ))}
      </div>
      <div className="border rounded-xl p-3 bg-violet-50 border-violet-100">
        <div className="text-xs font-semibold text-violet-700 mb-2 flex items-center gap-1"><Users size={11} /> Roles & Access</div>
        <div className="flex gap-2">
          {[
            { name: "Patients", c: "bg-blue-100 text-blue-700" },
            { name: "Staff", c: "bg-green-100 text-green-700" },
            { name: "Admin", c: "bg-purple-100 text-purple-700" },
          ].map((r) => (
            <span key={r.name} className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${r.c}`}>{r.name}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Pages Tab Content ────────────────────────────────────────────────────────

function PagesTabContent() {
  const pages = [
    { name: "Dashboard", desc: "Health summary overview", icon: Home },
    { name: "My Appointments", desc: "Book and manage visits", icon: Calendar },
    { name: "My Prescriptions", desc: "Active medications", icon: Pill },
    { name: "Refill Requests", desc: "Submit and track refills", icon: RefreshCw },
    { name: "Messages", desc: "Secure care team chat", icon: MessageSquare },
  ];
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-gray-900">5 pages generated</div>
        <button className="flex items-center gap-1 text-xs text-primary font-medium hover:underline"><Plus size={11} /> Add page</button>
      </div>
      {pages.map((p) => (
        <div key={p.name} className="bg-white rounded-xl border p-3 flex items-center gap-3 hover:bg-gray-50 transition-colors cursor-pointer group">
          <div className="p-2 bg-gray-100 rounded-lg">
            <p.icon size={13} className="text-gray-500" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-gray-900">{p.name}</div>
            <div className="text-xs text-gray-400">{p.desc}</div>
          </div>
          <ChevronRight size={13} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
        </div>
      ))}
      <div className="border border-dashed rounded-xl p-3 text-center text-xs text-gray-400 cursor-pointer hover:bg-gray-50 transition-colors">
        <Plus size={14} className="mx-auto mb-1 text-gray-300" />
        Describe a page to generate it
      </div>
    </div>
  );
}

// ─── Deploy Tab Content ────────────────────────────────────────────────────────

function DeployTabContent() {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
        <CheckCircle2 size={16} className="text-green-600 mt-0.5 shrink-0" />
        <div>
          <div className="text-sm font-semibold text-green-800">Production: Live</div>
          <div className="text-xs text-green-600 mt-0.5">apps.knack.com/patient-portal · Deployed 2h ago</div>
        </div>
      </div>
      {[
        { label: "Environment", value: "Production" },
        { label: "Region", value: "US-East (HIPAA)" },
        { label: "Last Deploy", value: "2 hours ago" },
        { label: "Commit", value: "8f4a2b1" },
        { label: "HIPAA Tier", value: "Active" },
      ].map((row) => (
        <div key={row.label} className="flex items-center justify-between text-sm">
          <span className="text-gray-500">{row.label}</span>
          <span className="font-medium text-gray-900">{row.value}</span>
        </div>
      ))}
      <Link href="/app/ai/1/live">
        <Button className="w-full gap-2 bg-primary hover:bg-primary/90">
          <MonitorPlay size={14} /> View Live App
        </Button>
      </Link>
      <Button variant="outline" className="w-full gap-2">
        <Rocket size={14} /> Deploy Latest
      </Button>
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function KnackAIBuilder() {
  const [leftTab, setLeftTab] = useState<LeftTab>("chat");
  const [previewPage, setPreviewPage] = useState<PreviewPage>("dashboard");
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = () => {
    const text = inputValue.trim();
    if (!text) return;
    const newId = messages.length + 1;
    setMessages((prev) => [
      ...prev,
      { id: newId, role: "user", time: "Just now", blocks: [{ type: "text", content: text }] },
    ]);
    setInputValue("");
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: newId + 1,
          role: "ai",
          time: "Just now",
          blocks: [{ type: "text", content: "Done! I've updated the app based on your request. Check the preview to see the changes." }],
        },
      ]);
    }, 1800);
  };

  const leftTabClass = (tab: LeftTab) =>
    `px-3 py-2 text-xs font-medium transition-colors border-b-2 ${leftTab === tab ? "border-primary text-primary" : "border-transparent text-gray-500 hover:text-gray-800"}`;

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden font-sans">

      {/* ── Top Header ── */}
      <header className="h-14 bg-white border-b flex items-center px-4 gap-4 shrink-0">
        <Link href="/">
          <div className="flex items-center gap-1.5 cursor-pointer text-primary">
            <Asterisk size={22} strokeWidth={3} />
            <span className="text-base font-bold tracking-tight">knack</span>
          </div>
        </Link>
        <div className="w-px h-5 bg-gray-200" />
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-900">Patient Portal</span>
          <div className="flex items-center gap-1 bg-gradient-to-r from-pink-50 to-violet-50 border border-pink-200 text-[10px] font-bold px-2 py-1 rounded-full text-violet-700">
            <Sparkles size={9} /> Knack AI
          </div>
        </div>
        <div className="flex items-center gap-1.5 ml-1">
          <div className="flex items-center gap-1 bg-green-50 border border-green-200 text-[10px] font-semibold px-2 py-1 rounded-full text-green-700">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500" />
            </span>
            Live
          </div>
          <div className="flex items-center gap-1 bg-blue-50 border border-blue-200 text-[10px] font-semibold px-2 py-1 rounded-full text-blue-700">
            <Shield size={9} /> HIPAA
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-gray-400 hidden lg:block">apps.knack.com/patient-portal</span>
          <Link href="/app/ai/1/live">
            <Button variant="outline" size="sm" className="gap-1.5 text-xs h-8 border-gray-200">
              <MonitorPlay size={13} /> View Live App
            </Button>
          </Link>
          <Button size="sm" className="gap-1.5 text-xs h-8 bg-primary hover:bg-primary/90">
            <Rocket size={13} /> Deploy
          </Button>
        </div>
      </header>

      {/* ── Body: Chat + Preview ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* ── Left: Chat Panel ── */}
        <div className="w-[420px] shrink-0 flex flex-col bg-white border-r">
          {/* Tab row */}
          <div className="flex border-b px-1">
            {(["chat", "schema", "pages", "deploy"] as LeftTab[]).map((tab) => (
              <button key={tab} className={leftTabClass(tab)} onClick={() => setLeftTab(tab)}>
                {tab === "chat" && "Chat"}
                {tab === "schema" && "Schema"}
                {tab === "pages" && "Pages"}
                {tab === "deploy" && "Deploy"}
              </button>
            ))}
          </div>

          {leftTab === "chat" && (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5 bg-gray-50">
                {messages.map((msg) => (
                  <ChatMessage key={msg.id} msg={msg} />
                ))}
                {isTyping && (
                  <div className="flex gap-2.5">
                    <AIAvatar />
                    <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-3 border-t bg-white">
                <div className="flex items-end gap-2 bg-gray-50 border border-gray-200 rounded-2xl px-3 py-2.5 focus-within:border-primary/50 focus-within:bg-white transition-all">
                  <textarea
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                    placeholder="Ask Knack AI to change something..."
                    rows={1}
                    className="flex-1 bg-transparent text-sm resize-none outline-none text-gray-800 placeholder-gray-400 leading-relaxed max-h-32"
                    style={{ minHeight: "20px" }}
                  />
                  <button
                    onClick={handleSend}
                    disabled={!inputValue.trim()}
                    className="p-1.5 rounded-xl bg-primary text-white hover:bg-primary/90 disabled:opacity-30 disabled:cursor-not-allowed transition-all shrink-0"
                  >
                    <Send size={14} />
                  </button>
                </div>
                <p className="text-[10px] text-gray-400 mt-1.5 text-center">Knack AI · Powered by Claude · HIPAA-compliant</p>
              </div>
            </>
          )}

          {leftTab === "schema" && <SchemaTabContent />}
          {leftTab === "pages" && <PagesTabContent />}
          {leftTab === "deploy" && <DeployTabContent />}
        </div>

        {/* ── Right: Preview Panel ── */}
        <div className="flex-1 flex flex-col overflow-hidden bg-gray-100">
          {/* Preview toolbar */}
          <div className="h-10 bg-white border-b flex items-center gap-3 px-4 shrink-0">
            <div className="flex items-center gap-0.5 bg-gray-100 rounded-lg p-0.5">
              {(["dashboard", "appointments", "prescriptions"] as PreviewPage[]).map((p) => (
                <button
                  key={p}
                  onClick={() => setPreviewPage(p)}
                  className={`text-xs font-medium px-2.5 py-1 rounded-md transition-colors capitalize ${previewPage === p ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"}`}
                >
                  {p === "dashboard" ? "Dashboard" : p === "appointments" ? "Appointments" : "Prescriptions"}
                </button>
              ))}
            </div>
            <div className="ml-auto flex items-center gap-2 text-xs text-gray-400">
              <div className="w-2 h-2 rounded-full bg-green-400" />
              Live preview
            </div>
          </div>

          {/* Browser chrome */}
          <div className="flex-1 flex items-stretch overflow-hidden p-5">
            <div className="flex-1 rounded-2xl border border-gray-200 shadow-xl bg-white overflow-hidden flex flex-col">
              {/* Fake browser bar */}
              <div className="h-9 bg-gray-100 border-b flex items-center gap-2 px-3 shrink-0">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 flex items-center bg-white rounded-md border border-gray-200 px-3 py-1 mx-2 max-w-xs">
                  <Lock size={9} className="text-gray-400 mr-1.5 shrink-0" />
                  <span className="text-[10px] text-gray-500 font-mono truncate">apps.knack.com/patient-portal</span>
                </div>
              </div>

              {/* Portal layout */}
              <div className="flex flex-1 overflow-hidden">
                {/* Mini sidebar */}
                <div className="w-36 bg-white border-r flex flex-col shrink-0">
                  <div className="p-3 border-b">
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center">
                        <Shield size={9} className="text-white" />
                      </div>
                      <div>
                        <div className="text-[9px] font-bold text-gray-900">Acme Healthcare</div>
                        <div className="text-[8px] text-gray-400">Patient Portal</div>
                      </div>
                    </div>
                  </div>
                  <nav className="p-1.5 space-y-0.5 flex-1">
                    {[
                      { icon: Home, label: "Dashboard", page: "dashboard" as PreviewPage },
                      { icon: Calendar, label: "Appointments", page: "appointments" as PreviewPage },
                      { icon: Pill, label: "Prescriptions", page: "prescriptions" as PreviewPage },
                      { icon: RefreshCw, label: "Refills", page: null },
                      { icon: MessageSquare, label: "Messages", page: null },
                    ].map((item) => (
                      <button
                        key={item.label}
                        onClick={() => item.page && setPreviewPage(item.page)}
                        className={`w-full flex items-center gap-1.5 px-2 py-1.5 rounded-md text-[10px] font-medium transition-colors ${previewPage === item.page ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"}`}
                      >
                        <item.icon size={10} />
                        {item.label}
                      </button>
                    ))}
                  </nav>
                  <div className="p-1.5 border-t">
                    <div className="flex items-center gap-1.5 px-2 py-1.5">
                      <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-[8px] font-bold text-blue-700">SJ</div>
                      <span className="text-[9px] font-medium text-gray-700">Sarah Johnson</span>
                    </div>
                  </div>
                </div>

                {/* Preview content */}
                <PortalPreview page={previewPage} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
