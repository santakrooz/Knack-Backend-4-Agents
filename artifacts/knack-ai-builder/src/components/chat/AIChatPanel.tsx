import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send, Minimize2 } from "lucide-react";

interface AIChatPanelProps {
  appName?: string;
  mode?: "claude" | "classic";
}

const SUGGESTIONS = [
  "Add a field to the Patients table",
  "Create a new workflow for approvals",
  "Add a dashboard chart for appointments",
  "Set up email notifications for new records",
];

interface Msg {
  id: number;
  role: "user" | "ai";
  text: string;
}

const INITIAL_MSGS: Msg[] = [
  {
    id: 1,
    role: "ai",
    text: "Hi! I'm Knack AI. I can help you make changes to this app — add fields, create workflows, update the schema, or anything else. What would you like to change?",
  },
];

export function AIChatPanel({ appName = "your app", mode = "claude" }: AIChatPanelProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>(INITIAL_MSGS);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    const id = messages.length + 1;
    setMessages((prev) => [...prev, { id, role: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: id + 1,
          role: "ai",
          text: "Done! I've made that change to the app. You may need to refresh your builder view to see the updated schema.",
        },
      ]);
    }, 1600);
  };

  return (
    <>
      {/* ── Floating trigger button ── */}
      <AnimatePresence>
        {!open && (
          <motion.button
            key="trigger"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-gradient-to-r from-violet-600 to-pink-600 text-white px-4 py-2.5 rounded-full shadow-lg hover:shadow-xl transition-shadow text-sm font-semibold"
          >
            <Sparkles size={15} />
            Ask Knack AI
          </motion.button>
        )}
      </AnimatePresence>

      {/* ── Slide-in panel ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-[380px] bg-white border-l shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="h-14 border-b flex items-center justify-between px-4 shrink-0 bg-gradient-to-r from-violet-50 to-pink-50">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-600 to-pink-600 flex items-center justify-center">
                  <Sparkles size={13} className="text-white" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">Knack AI</div>
                  <div className="text-[10px] text-gray-500">Powered by Claude</div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setOpen(false)}
                  className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                  title="Close"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-gray-50">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                  {msg.role === "ai" ? (
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-600 to-pink-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Sparkles size={10} className="text-white" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center text-[9px] font-bold text-gray-600 shrink-0 mt-0.5">MS</div>
                  )}
                  <div
                    className={`max-w-[80%] text-sm px-3 py-2 rounded-2xl leading-relaxed ${
                      msg.role === "user"
                        ? "bg-primary text-white rounded-tr-sm"
                        : "bg-white border border-gray-200 text-gray-800 rounded-tl-sm shadow-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-600 to-pink-600 flex items-center justify-center shrink-0">
                    <Sparkles size={10} className="text-white" />
                  </div>
                  <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick suggestions (show when only initial message) */}
            {messages.length === 1 && (
              <div className="px-4 py-2 bg-gray-50 border-t space-y-1.5">
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Suggestions</p>
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => { setInput(s); }}
                    className="w-full text-left text-xs px-3 py-2 bg-white border border-gray-200 rounded-lg hover:border-violet-300 hover:bg-violet-50 text-gray-700 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t bg-white">
              <div className="flex items-end gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 focus-within:border-violet-300 focus-within:bg-white transition-all">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
                  placeholder="Ask Knack AI to change something..."
                  rows={1}
                  className="flex-1 bg-transparent text-sm resize-none outline-none text-gray-800 placeholder-gray-400 leading-relaxed max-h-24"
                  style={{ minHeight: "20px" }}
                />
                <button
                  onClick={send}
                  disabled={!input.trim()}
                  className="p-1.5 rounded-lg bg-gradient-to-br from-violet-600 to-pink-600 text-white hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed transition-all shrink-0"
                >
                  <Send size={13} />
                </button>
              </div>
              <p className="text-[10px] text-gray-400 mt-1.5 text-center">Knack AI · Powered by Claude · HIPAA-compliant</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
