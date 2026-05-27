import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  ArrowLeft, Bell, Calendar, ChevronRight, Clock, FileText,
  Home, LogOut, MessageSquare, Pill, Plus, RefreshCw,
  Search, Settings, Shield, User, X, CheckCircle2, AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Page = "dashboard" | "appointments" | "prescriptions" | "refills" | "messages";

const APPOINTMENTS = [
  { id: 1, doctor: "Dr. Elena Reyes", specialty: "Internal Medicine", date: "Jun 3, 2026", time: "10:30 AM", location: "Main Campus, Room 214", status: "Confirmed", statusColor: "bg-green-100 text-green-700" },
  { id: 2, doctor: "Dr. Marcus Obi", specialty: "Cardiology", date: "Jun 11, 2026", time: "2:15 PM", location: "Heart Center, Suite 400", status: "Pending", statusColor: "bg-yellow-100 text-yellow-700" },
  { id: 3, doctor: "Dr. Linda Park", specialty: "Dermatology", date: "Jul 1, 2026", time: "9:00 AM", location: "Outpatient Clinic, Room 108", status: "Confirmed", statusColor: "bg-green-100 text-green-700" },
  { id: 4, doctor: "Dr. Elena Reyes", specialty: "Internal Medicine", date: "Apr 15, 2026", time: "10:30 AM", location: "Main Campus, Room 214", status: "Completed", statusColor: "bg-gray-100 text-gray-600" },
  { id: 5, doctor: "Dr. Sam Torres", specialty: "General Practice", date: "Mar 20, 2026", time: "3:00 PM", location: "North Clinic, Room 12", status: "Completed", statusColor: "bg-gray-100 text-gray-600" },
];

const PRESCRIPTIONS = [
  { id: 1, name: "Metformin 500mg", prescriber: "Dr. Elena Reyes", instructions: "Take 1 tablet twice daily with meals", refills: 3, nextRefill: "Jun 15, 2026", status: "Active", statusColor: "bg-green-100 text-green-700", daysLeft: 18 },
  { id: 2, name: "Lisinopril 10mg", prescriber: "Dr. Marcus Obi", instructions: "Take 1 tablet once daily in the morning", refills: 5, nextRefill: "Jul 2, 2026", status: "Active", statusColor: "bg-green-100 text-green-700", daysLeft: 35 },
  { id: 3, name: "Atorvastatin 20mg", prescriber: "Dr. Marcus Obi", instructions: "Take 1 tablet at bedtime", refills: 0, nextRefill: null, status: "Refill needed", statusColor: "bg-red-100 text-red-700", daysLeft: 4 },
  { id: 4, name: "Vitamin D3 2000IU", prescriber: "Dr. Elena Reyes", instructions: "Take 1 capsule daily with food", refills: 11, nextRefill: "Aug 10, 2026", status: "Active", statusColor: "bg-green-100 text-green-700", daysLeft: 74 },
];

const REFILLS = [
  { id: 1, name: "Atorvastatin 20mg", prescriber: "Dr. Marcus Obi", submitted: "May 26, 2026", status: "Pending pharmacy review", statusColor: "bg-yellow-100 text-yellow-700", icon: AlertCircle, iconColor: "text-yellow-500" },
  { id: 2, name: "Metformin 500mg", prescriber: "Dr. Elena Reyes", submitted: "May 10, 2026", status: "Ready for pickup", statusColor: "bg-green-100 text-green-700", icon: CheckCircle2, iconColor: "text-green-500" },
];

const MESSAGES = [
  { id: 1, from: "Dr. Elena Reyes", subject: "Follow-up: Lab Results from Apr 15 Visit", preview: "Hi Sarah, I reviewed your recent bloodwork and everything looks within range. Your HbA1c has improved to 6.8%...", date: "May 20", unread: false },
  { id: 2, from: "Acme Healthcare Billing", subject: "Your statement is ready", preview: "Your statement for services rendered in April 2026 is now available. Total balance: $42.00...", date: "May 18", unread: false },
  { id: 3, from: "Appointment Reminders", subject: "Reminder: Appointment on Jun 3 at 10:30 AM", preview: "This is a reminder for your upcoming appointment with Dr. Elena Reyes on June 3, 2026 at 10:30 AM...", date: "May 28", unread: true },
];

function NavItem({ icon: Icon, label, active, onClick }: { icon: React.ElementType; label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
        active ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
      }`}
    >
      <Icon size={16} />
      {label}
    </button>
  );
}

export default function PatientPortalLive() {
  const [activePage, setActivePage] = useState<Page>("dashboard");
  const [notifOpen, setNotifOpen] = useState(false);
  const [location] = useLocation();
  const builderHref = location.startsWith("/app/ai/") ? "/app/ai/1" : "/app/cc/1";

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
      {/* Builder Preview Banner */}
      <div className="bg-gray-900 text-white text-xs flex items-center justify-between px-4 py-2 shrink-0 z-50">
        <div className="flex items-center gap-2">
          <Shield size={12} className="text-blue-400" />
          <span className="text-gray-400">Previewing live app:</span>
          <span className="font-semibold">Patient Portal</span>
          <span className="text-gray-500 mx-1">—</span>
          <span className="text-gray-400">apps.knack.com/patient-portal</span>
        </div>
        <Link href={builderHref}>
          <button className="flex items-center gap-1.5 text-gray-300 hover:text-white transition-colors">
            <ArrowLeft size={11} />
            Back to Builder
          </button>
        </Link>
      </div>

      {/* App Header */}
      <header className="bg-white border-b shrink-0">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
              <Shield size={14} className="text-white" />
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900">Acme Healthcare</div>
              <div className="text-[10px] text-gray-400">Patient Portal</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input placeholder="Search…" className="pl-8 pr-3 py-1.5 border rounded-lg text-sm w-48 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400" />
            </div>
            <button onClick={() => setNotifOpen(!notifOpen)} className="relative p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
              <Bell size={16} className="text-gray-600" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded-lg transition-colors">
              <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-700">SJ</div>
              <span className="text-sm font-medium text-gray-700 hidden sm:block">Sarah Johnson</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 max-w-6xl mx-auto w-full px-6 py-6 gap-6">
        {/* Sidebar */}
        <aside className="w-52 shrink-0">
          <nav className="space-y-0.5">
            <NavItem icon={Home} label="Dashboard" active={activePage === "dashboard"} onClick={() => setActivePage("dashboard")} />
            <NavItem icon={Calendar} label="My Appointments" active={activePage === "appointments"} onClick={() => setActivePage("appointments")} />
            <NavItem icon={Pill} label="My Prescriptions" active={activePage === "prescriptions"} onClick={() => setActivePage("prescriptions")} />
            <NavItem icon={RefreshCw} label="Refill Requests" active={activePage === "refills"} onClick={() => setActivePage("refills")} />
            <NavItem icon={MessageSquare} label={`Messages${MESSAGES.filter(m => m.unread).length ? ` (${MESSAGES.filter(m => m.unread).length})` : ""}`} active={activePage === "messages"} onClick={() => setActivePage("messages")} />
          </nav>
          <div className="mt-6 pt-6 border-t space-y-0.5">
            <NavItem icon={User} label="My Profile" active={false} onClick={() => {}} />
            <NavItem icon={Settings} label="Settings" active={false} onClick={() => {}} />
            <NavItem icon={LogOut} label="Sign Out" active={false} onClick={() => {}} />
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 space-y-5">

          {activePage === "dashboard" && (
            <>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Welcome back, Sarah</h1>
                <p className="text-sm text-gray-500 mt-0.5">Here's your health summary for today, May 27, 2026.</p>
              </div>

              {/* Alert */}
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-start gap-3">
                <AlertCircle size={16} className="text-red-500 mt-0.5 shrink-0" />
                <div className="text-sm">
                  <span className="font-semibold text-red-800">Refill needed: </span>
                  <span className="text-red-700">Atorvastatin 20mg has 4 days of supply remaining.</span>
                  <button onClick={() => setActivePage("refills")} className="ml-2 text-red-600 font-semibold hover:underline">Request refill</button>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Upcoming Appointments", value: "2", icon: Calendar, color: "bg-blue-50 text-blue-600" },
                  { label: "Active Prescriptions", value: "4", icon: Pill, color: "bg-green-50 text-green-600" },
                  { label: "Unread Messages", value: "1", icon: MessageSquare, color: "bg-purple-50 text-purple-600" },
                ].map((stat) => (
                  <Card key={stat.label} className="border-gray-200 shadow-sm">
                    <CardContent className="p-4 flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl ${stat.color}`}>
                        <stat.icon size={18} />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                        <div className="text-xs text-gray-500">{stat.label}</div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-5">
                {/* Next Appointment */}
                <Card className="border-gray-200 shadow-sm">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-sm font-semibold text-gray-900">Next Appointment</h2>
                      <button onClick={() => setActivePage("appointments")} className="text-xs text-blue-600 hover:underline font-medium">View all</button>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-600 text-white rounded-lg p-2 text-center min-w-[40px]">
                          <div className="text-[10px] font-semibold uppercase leading-none mb-0.5">Jun</div>
                          <div className="text-lg font-bold leading-none">3</div>
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900">Dr. Elena Reyes</div>
                          <div className="text-xs text-gray-500">Internal Medicine</div>
                          <div className="flex items-center gap-1 text-xs text-gray-500 mt-1.5">
                            <Clock size={11} /> 10:30 AM · Main Campus, Room 214
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button size="sm" variant="outline" className="text-xs border-blue-200 text-blue-700 bg-white hover:bg-blue-50 flex-1">Reschedule</Button>
                        <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700 text-white flex-1">Get Directions</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Prescriptions */}
                <Card className="border-gray-200 shadow-sm">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-sm font-semibold text-gray-900">Active Prescriptions</h2>
                      <button onClick={() => setActivePage("prescriptions")} className="text-xs text-blue-600 hover:underline font-medium">View all</button>
                    </div>
                    <div className="space-y-3">
                      {PRESCRIPTIONS.filter(p => p.status === "Active" || p.status === "Refill needed").slice(0, 3).map(p => (
                        <div key={p.id} className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <div className={`p-1 rounded ${p.status === "Refill needed" ? "bg-red-100" : "bg-green-100"}`}>
                              <Pill size={12} className={p.status === "Refill needed" ? "text-red-600" : "text-green-600"} />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-medium text-gray-800 truncate">{p.name}</div>
                              <div className="text-[10px] text-gray-400">{p.daysLeft}d remaining</div>
                            </div>
                          </div>
                          <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0 ${p.statusColor}`}>{p.status}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card className="border-gray-200 shadow-sm">
                <CardContent className="p-5">
                  <h2 className="text-sm font-semibold text-gray-900 mb-4">Quick Actions</h2>
                  <div className="grid grid-cols-4 gap-3">
                    {[
                      { icon: Plus, label: "Book Appointment", color: "bg-blue-50 text-blue-600", onClick: () => setActivePage("appointments") },
                      { icon: RefreshCw, label: "Request Refill", color: "bg-green-50 text-green-600", onClick: () => setActivePage("refills") },
                      { icon: MessageSquare, label: "Message Doctor", color: "bg-purple-50 text-purple-600", onClick: () => setActivePage("messages") },
                      { icon: FileText, label: "Medical Records", color: "bg-orange-50 text-orange-600", onClick: () => {} },
                    ].map((a) => (
                      <button key={a.label} onClick={a.onClick} className="flex flex-col items-center gap-2 p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors text-center">
                        <div className={`p-2.5 rounded-lg ${a.color}`}><a.icon size={16} /></div>
                        <span className="text-[11px] font-medium text-gray-700">{a.label}</span>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {activePage === "appointments" && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-bold text-gray-900">My Appointments</h1>
                  <p className="text-sm text-gray-500 mt-0.5">Manage your upcoming and past visits.</p>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2"><Plus size={14} /> Book Appointment</Button>
              </div>
              <Card className="border-gray-200 shadow-sm">
                <CardContent className="p-0">
                  {APPOINTMENTS.map((appt, i) => (
                    <div key={appt.id} className={`flex items-center gap-4 px-5 py-4 ${i < APPOINTMENTS.length - 1 ? "border-b" : ""} hover:bg-gray-50 transition-colors`}>
                      <div className={`text-center min-w-[48px] rounded-lg p-2 ${appt.status === "Completed" ? "bg-gray-100" : "bg-blue-600"}`}>
                        <div className={`text-[10px] font-semibold uppercase leading-none mb-0.5 ${appt.status === "Completed" ? "text-gray-500" : "text-white/80"}`}>{appt.date.split(" ")[0]}</div>
                        <div className={`text-lg font-bold leading-none ${appt.status === "Completed" ? "text-gray-600" : "text-white"}`}>{appt.date.split(" ")[1].replace(",", "")}</div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-gray-900">{appt.doctor}</div>
                        <div className="text-xs text-gray-500">{appt.specialty}</div>
                        <div className="flex items-center gap-1 text-[11px] text-gray-400 mt-1">
                          <Clock size={10} /> {appt.time} · {appt.location}
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${appt.statusColor}`}>{appt.status}</span>
                        {appt.status !== "Completed" && (
                          <Button size="sm" variant="outline" className="text-xs border-gray-200">Reschedule</Button>
                        )}
                        <ChevronRight size={14} className="text-gray-300" />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </>
          )}

          {activePage === "prescriptions" && (
            <>
              <div>
                <h1 className="text-xl font-bold text-gray-900">My Prescriptions</h1>
                <p className="text-sm text-gray-500 mt-0.5">{PRESCRIPTIONS.length} active medications on file.</p>
              </div>
              <div className="space-y-3">
                {PRESCRIPTIONS.map(p => (
                  <Card key={p.id} className="border-gray-200 shadow-sm">
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <div className={`p-2.5 rounded-xl mt-0.5 shrink-0 ${p.status === "Refill needed" ? "bg-red-100" : "bg-green-100"}`}>
                            <Pill size={16} className={p.status === "Refill needed" ? "text-red-600" : "text-green-600"} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-gray-900">{p.name}</div>
                            <div className="text-xs text-gray-500 mt-0.5">Prescribed by {p.prescriber}</div>
                            <div className="text-xs text-gray-600 mt-1.5 italic">"{p.instructions}"</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${p.statusColor}`}>{p.status}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t">
                        <div className="flex items-center gap-6 text-xs text-gray-500">
                          <div><span className="font-medium text-gray-700">{p.refills}</span> refills remaining</div>
                          <div><span className="font-medium text-gray-700">{p.daysLeft}</span> days supply left</div>
                          {p.nextRefill && <div>Next refill: <span className="font-medium text-gray-700">{p.nextRefill}</span></div>}
                        </div>
                        {p.status === "Refill needed" ? (
                          <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700 text-white gap-1.5" onClick={() => setActivePage("refills")}>
                            <RefreshCw size={12} /> Request Refill
                          </Button>
                        ) : (
                          <Button size="sm" variant="outline" className="text-xs border-gray-200">Request Early Refill</Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}

          {activePage === "refills" && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Refill Requests</h1>
                  <p className="text-sm text-gray-500 mt-0.5">Track and submit prescription refill requests.</p>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2"><Plus size={14} /> New Request</Button>
              </div>
              <div className="space-y-3">
                {REFILLS.map(r => (
                  <Card key={r.id} className="border-gray-200 shadow-sm">
                    <CardContent className="p-5 flex items-center gap-4">
                      <r.icon size={18} className={r.iconColor} />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-gray-900">{r.name}</div>
                        <div className="text-xs text-gray-500">{r.prescriber} · Submitted {r.submitted}</div>
                      </div>
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full shrink-0 ${r.statusColor}`}>{r.status}</span>
                    </CardContent>
                  </Card>
                ))}
                {REFILLS.length === 0 && (
                  <div className="text-center py-12 text-sm text-gray-400">No refill requests submitted yet.</div>
                )}
              </div>
            </>
          )}

          {activePage === "messages" && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Messages</h1>
                  <p className="text-sm text-gray-500 mt-0.5">Secure messages from your care team.</p>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2"><Plus size={14} /> New Message</Button>
              </div>
              <Card className="border-gray-200 shadow-sm">
                <CardContent className="p-0">
                  {MESSAGES.map((msg, i) => (
                    <div key={msg.id} className={`flex items-start gap-4 px-5 py-4 ${i < MESSAGES.length - 1 ? "border-b" : ""} hover:bg-gray-50 transition-colors cursor-pointer ${msg.unread ? "bg-blue-50/40" : ""}`}>
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-700 shrink-0 mt-0.5">
                        {msg.from.split(" ").map(w => w[0]).join("").slice(0, 2)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-0.5">
                          <span className={`text-sm font-semibold ${msg.unread ? "text-gray-900" : "text-gray-700"}`}>{msg.from}</span>
                          <span className="text-xs text-gray-400 shrink-0">{msg.date}</span>
                        </div>
                        <div className={`text-sm ${msg.unread ? "font-semibold text-gray-800" : "text-gray-600"}`}>{msg.subject}</div>
                        <div className="text-xs text-gray-400 mt-0.5 truncate">{msg.preview}</div>
                      </div>
                      {msg.unread && <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 shrink-0" />}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </>
          )}

        </main>
      </div>
    </div>
  );
}
