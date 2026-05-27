import { useState } from "react";
import { Link } from "wouter";
import {
  ArrowLeft, Bell, Calendar, ChevronLeft, ChevronRight,
  Clock, Home, LayoutGrid, LogOut, Plus, Settings,
  Shield, Users, FileText, CheckCircle2, XCircle, AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type Page = "dashboard" | "schedule" | "directory" | "myshifts" | "leave";

const DAYS = ["Mon 6/2", "Tue 6/3", "Wed 6/4", "Thu 6/5", "Fri 6/6", "Sat 6/7", "Sun 6/8"];

const SHIFTS: Record<string, Array<{ name: string; role: string; time: string; dept: string; color: string }[]>> = {
  "Mon 6/2": [
    [{ name: "Jamie Torres", role: "Nurse", time: "7am–3pm", dept: "ICU", color: "bg-blue-100 text-blue-800 border-blue-200" }, { name: "Alex Kim", role: "Physician", time: "8am–4pm", dept: "ER", color: "bg-green-100 text-green-800 border-green-200" }],
    [{ name: "Maria Santos", role: "Admin", time: "9am–5pm", dept: "Front Desk", color: "bg-purple-100 text-purple-800 border-purple-200" }],
    [{ name: "Open shift", role: "Nurse", time: "3pm–11pm", dept: "ICU", color: "bg-red-50 text-red-600 border-red-200 border-dashed" }],
  ],
  "Tue 6/3": [
    [{ name: "Jamie Torres", role: "Nurse", time: "7am–3pm", dept: "ICU", color: "bg-blue-100 text-blue-800 border-blue-200" }, { name: "Sam Patel", role: "Physician", time: "8am–6pm", dept: "Cardiology", color: "bg-green-100 text-green-800 border-green-200" }],
    [{ name: "Riley Chen", role: "Nurse", time: "3pm–11pm", dept: "ER", color: "bg-blue-100 text-blue-800 border-blue-200" }],
    [],
  ],
  "Wed 6/4": [
    [{ name: "Alex Kim", role: "Physician", time: "7am–5pm", dept: "ER", color: "bg-green-100 text-green-800 border-green-200" }],
    [{ name: "Maria Santos", role: "Admin", time: "9am–5pm", dept: "Front Desk", color: "bg-purple-100 text-purple-800 border-purple-200" }, { name: "Jamie Torres", role: "Nurse", time: "11am–7pm", dept: "ICU", color: "bg-blue-100 text-blue-800 border-blue-200" }],
    [{ name: "Open shift", role: "Nurse", time: "11pm–7am", dept: "ER", color: "bg-red-50 text-red-600 border-red-200 border-dashed" }],
  ],
  "Thu 6/5": [
    [{ name: "Sam Patel", role: "Physician", time: "8am–6pm", dept: "Cardiology", color: "bg-green-100 text-green-800 border-green-200" }],
    [{ name: "Riley Chen", role: "Nurse", time: "7am–3pm", dept: "ER", color: "bg-blue-100 text-blue-800 border-blue-200" }],
    [{ name: "Open shift", role: "Admin", time: "9am–5pm", dept: "Front Desk", color: "bg-red-50 text-red-600 border-red-200 border-dashed" }],
  ],
  "Fri 6/6": [
    [{ name: "Jamie Torres", role: "Nurse", time: "7am–3pm", dept: "ICU", color: "bg-blue-100 text-blue-800 border-blue-200" }, { name: "Alex Kim", role: "Physician", time: "8am–4pm", dept: "ER", color: "bg-green-100 text-green-800 border-green-200" }],
    [{ name: "Maria Santos", role: "Admin", time: "9am–5pm", dept: "Front Desk", color: "bg-purple-100 text-purple-800 border-purple-200" }],
    [],
  ],
  "Sat 6/7": [
    [{ name: "Riley Chen", role: "Nurse", time: "7am–7pm", dept: "ER", color: "bg-blue-100 text-blue-800 border-blue-200" }],
    [],
    [{ name: "Open shift", role: "Physician", time: "7am–7pm", dept: "ER", color: "bg-red-50 text-red-600 border-red-200 border-dashed" }],
  ],
  "Sun 6/8": [
    [{ name: "Sam Patel", role: "Physician", time: "9am–5pm", dept: "Cardiology", color: "bg-green-100 text-green-800 border-green-200" }],
    [],
    [{ name: "Open shift", role: "Nurse", time: "7am–7pm", dept: "ICU", color: "bg-red-50 text-red-600 border-red-200 border-dashed" }],
  ],
};

const STAFF = [
  { name: "Jamie Torres", role: "Nurse", dept: "ICU", email: "j.torres@acme.org", phone: "(555) 201-1234", status: "On shift" },
  { name: "Alex Kim", role: "Physician", dept: "ER", email: "a.kim@acme.org", phone: "(555) 201-5678", status: "On shift" },
  { name: "Maria Santos", role: "Admin", dept: "Front Desk", email: "m.santos@acme.org", phone: "(555) 201-9876", status: "Available" },
  { name: "Riley Chen", role: "Nurse", dept: "ER", email: "r.chen@acme.org", phone: "(555) 201-4321", status: "Off duty" },
  { name: "Sam Patel", role: "Physician", dept: "Cardiology", email: "s.patel@acme.org", phone: "(555) 201-7654", status: "Available" },
  { name: "Dana Wright", role: "Nurse", dept: "ICU", email: "d.wright@acme.org", phone: "(555) 201-2345", status: "Leave" },
  { name: "Chris Moore", role: "Nurse", dept: "Pediatrics", email: "c.moore@acme.org", phone: "(555) 201-6789", status: "Available" },
  { name: "Priya Nair", role: "Admin", dept: "HR", email: "p.nair@acme.org", phone: "(555) 201-3456", status: "Available" },
];

const LEAVE_REQUESTS = [
  { id: 1, staff: "Dana Wright", type: "Medical Leave", from: "May 26", to: "Jun 6", days: 9, status: "Approved", statusIcon: CheckCircle2, statusColor: "text-green-600", badgeColor: "bg-green-100 text-green-700" },
  { id: 2, staff: "Riley Chen", type: "Vacation", from: "Jun 16", to: "Jun 20", days: 5, status: "Pending", statusIcon: AlertCircle, statusColor: "text-yellow-600", badgeColor: "bg-yellow-100 text-yellow-700" },
  { id: 3, staff: "Chris Moore", type: "Personal Day", from: "Jun 10", to: "Jun 10", days: 1, status: "Pending", statusIcon: AlertCircle, statusColor: "text-yellow-600", badgeColor: "bg-yellow-100 text-yellow-700" },
  { id: 4, staff: "Jamie Torres", type: "Vacation", from: "Jul 4", to: "Jul 11", days: 8, status: "Approved", statusIcon: CheckCircle2, statusColor: "text-green-600", badgeColor: "bg-green-100 text-green-700" },
];

const MY_SHIFTS = [
  { date: "Mon Jun 2", time: "7:00 AM – 3:00 PM", dept: "ICU", role: "Nurse", status: "Confirmed" },
  { date: "Tue Jun 3", time: "7:00 AM – 3:00 PM", dept: "ICU", role: "Nurse", status: "Confirmed" },
  { date: "Wed Jun 4", time: "11:00 AM – 7:00 PM", dept: "ICU", role: "Nurse", status: "Confirmed" },
  { date: "Fri Jun 6", time: "7:00 AM – 3:00 PM", dept: "ICU", role: "Nurse", status: "Confirmed" },
  { date: "Mon Jun 9", time: "7:00 AM – 3:00 PM", dept: "ICU", role: "Nurse", status: "Pending" },
];

function NavItem({ icon: Icon, label, active, onClick }: { icon: React.ElementType; label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors text-left ${
        active ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100"
      }`}
    >
      <Icon size={16} />
      {label}
    </button>
  );
}

function StatusDot({ status }: { status: string }) {
  const map: Record<string, string> = {
    "On shift": "bg-green-500",
    "Available": "bg-blue-400",
    "Off duty": "bg-gray-300",
    "Leave": "bg-yellow-400",
  };
  return <span className={`inline-block w-2 h-2 rounded-full ${map[status] ?? "bg-gray-300"} mr-1.5`} />;
}

export default function StaffSchedulingLive() {
  const [activePage, setActivePage] = useState<Page>("dashboard");

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 font-sans">
      {/* Builder Preview Banner */}
      <div className="bg-gray-900 text-white text-xs flex items-center justify-between px-4 py-2 shrink-0 z-50">
        <div className="flex items-center gap-2">
          <Shield size={12} className="text-indigo-400" />
          <span className="text-gray-400">Previewing live app:</span>
          <span className="font-semibold">Staff Scheduling</span>
          <span className="text-gray-500 mx-1">—</span>
          <span className="text-gray-400">apps.knack.com/staff-scheduling</span>
        </div>
        <Link href="/app/classic/2">
          <button className="flex items-center gap-1.5 text-gray-300 hover:text-white transition-colors">
            <ArrowLeft size={11} />
            Back to Builder
          </button>
        </Link>
      </div>

      {/* App Header */}
      <header className="bg-indigo-700 text-white shrink-0">
        <div className="max-w-full px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-white/20 flex items-center justify-center">
              <LayoutGrid size={14} className="text-white" />
            </div>
            <div className="text-sm font-bold">Staff Scheduling</div>
          </div>
          <div className="flex items-center gap-3 text-white/90">
            <button className="p-1.5 hover:bg-white/10 rounded transition-colors relative">
              <Bell size={15} />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-yellow-400 rounded-full"></span>
            </button>
            <div className="flex items-center gap-2 cursor-pointer hover:bg-white/10 px-2 py-1 rounded transition-colors">
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold text-white">MS</div>
              <span className="text-sm font-medium">Mike Swindell</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-52 bg-white border-r shrink-0 flex flex-col">
          <nav className="p-3 space-y-0.5 flex-1">
            <NavItem icon={Home} label="Dashboard" active={activePage === "dashboard"} onClick={() => setActivePage("dashboard")} />
            <NavItem icon={Calendar} label="Shift Schedule" active={activePage === "schedule"} onClick={() => setActivePage("schedule")} />
            <NavItem icon={Users} label="Staff Directory" active={activePage === "directory"} onClick={() => setActivePage("directory")} />
            <NavItem icon={Clock} label="My Shifts" active={activePage === "myshifts"} onClick={() => setActivePage("myshifts")} />
            <NavItem icon={FileText} label="Leave Requests" active={activePage === "leave"} onClick={() => setActivePage("leave")} />
          </nav>
          <div className="p-3 border-t space-y-0.5">
            <NavItem icon={Settings} label="Settings" active={false} onClick={() => {}} />
            <NavItem icon={LogOut} label="Sign Out" active={false} onClick={() => {}} />
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 min-w-0 p-6 space-y-5">

          {activePage === "dashboard" && (
            <>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-sm text-gray-500 mt-0.5">Week of June 2–8, 2026</p>
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: "Shifts This Week", value: "28", icon: Calendar, color: "bg-indigo-50 text-indigo-600" },
                  { label: "Staff On Duty", value: "5", icon: Users, color: "bg-green-50 text-green-600" },
                  { label: "Open Shifts", value: "4", icon: AlertCircle, color: "bg-red-50 text-red-500" },
                  { label: "Leave Requests", value: "2", icon: FileText, color: "bg-yellow-50 text-yellow-600" },
                ].map(s => (
                  <Card key={s.label} className="border-gray-200 shadow-sm bg-white">
                    <CardContent className="p-4 flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl ${s.color}`}><s.icon size={18} /></div>
                      <div>
                        <div className="text-2xl font-bold text-gray-900">{s.value}</div>
                        <div className="text-xs text-gray-500">{s.label}</div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-5">
                <div className="col-span-2">
                  <Card className="border-gray-200 shadow-sm bg-white">
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-semibold text-gray-900">Today's Shifts — Mon Jun 2</h2>
                        <button onClick={() => setActivePage("schedule")} className="text-xs text-indigo-600 hover:underline font-medium">View full schedule</button>
                      </div>
                      <div className="space-y-2">
                        {(SHIFTS["Mon 6/2"] ?? []).flat().map((s, i) => (
                          <div key={i} className={`flex items-center gap-3 px-3 py-2 rounded-lg border text-xs font-medium ${s.color}`}>
                            <Clock size={11} />
                            <span className="font-semibold">{s.time}</span>
                            <span>·</span>
                            <span>{s.name}</span>
                            <span className="text-gray-400">—</span>
                            <span>{s.dept}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
                <Card className="border-gray-200 shadow-sm bg-white">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-sm font-semibold text-gray-900">Pending Approvals</h2>
                      <button onClick={() => setActivePage("leave")} className="text-xs text-indigo-600 hover:underline font-medium">View all</button>
                    </div>
                    <div className="space-y-3">
                      {LEAVE_REQUESTS.filter(r => r.status === "Pending").map(r => (
                        <div key={r.id} className="text-xs">
                          <div className="font-semibold text-gray-800">{r.staff}</div>
                          <div className="text-gray-500">{r.type} · {r.from}–{r.to}</div>
                          <div className="flex gap-2 mt-1.5">
                            <button className="px-2 py-0.5 bg-green-100 text-green-700 rounded font-medium hover:bg-green-200 transition-colors">Approve</button>
                            <button className="px-2 py-0.5 bg-red-50 text-red-600 rounded font-medium hover:bg-red-100 transition-colors">Decline</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          )}

          {activePage === "schedule" && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Shift Schedule</h1>
                  <p className="text-sm text-gray-500 mt-0.5">Week of June 2–8, 2026</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="gap-1"><ChevronLeft size={14} /></Button>
                  <span className="text-sm font-medium text-gray-700 px-2">Jun 2–8</span>
                  <Button variant="outline" size="sm" className="gap-1"><ChevronRight size={14} /></Button>
                  <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white gap-1.5 ml-2"><Plus size={14} /> Add Shift</Button>
                </div>
              </div>
              <Card className="border-gray-200 shadow-sm bg-white overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="text-left px-4 py-3 text-gray-500 font-semibold w-24">Slot</th>
                        {DAYS.map(d => (
                          <th key={d} className={`text-center px-3 py-3 font-semibold whitespace-nowrap ${d === "Mon 6/2" ? "text-indigo-600" : "text-gray-500"}`}>{d}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {["Morning", "Afternoon", "Night"].map((slot, si) => (
                        <tr key={slot} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-4 py-3 font-semibold text-gray-600 align-top whitespace-nowrap">{slot}</td>
                          {DAYS.map(d => (
                            <td key={d} className="px-2 py-2 align-top min-w-[110px]">
                              <div className="space-y-1">
                                {(SHIFTS[d]?.[si] ?? []).map((s, i) => (
                                  <div key={i} className={`px-2 py-1.5 rounded border text-[10px] font-medium leading-tight ${s.color}`}>
                                    <div className="font-semibold truncate">{s.name}</div>
                                    <div className="opacity-70">{s.time}</div>
                                  </div>
                                ))}
                                {(SHIFTS[d]?.[si] ?? []).length === 0 && (
                                  <div className="h-8 rounded border border-dashed border-gray-200 flex items-center justify-center">
                                    <Plus size={10} className="text-gray-300" />
                                  </div>
                                )}
                              </div>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </>
          )}

          {activePage === "directory" && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Staff Directory</h1>
                  <p className="text-sm text-gray-500 mt-0.5">{STAFF.length} staff members</p>
                </div>
                <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white gap-1.5"><Plus size={14} /> Add Staff</Button>
              </div>
              <Card className="border-gray-200 shadow-sm bg-white">
                <CardContent className="p-0">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        {["Name", "Role", "Department", "Contact", "Status"].map(h => (
                          <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {STAFF.map((s, i) => (
                        <tr key={i} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-700">
                                {s.name.split(" ").map(w => w[0]).join("")}
                              </div>
                              <span className="font-medium text-gray-900">{s.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-gray-600">{s.role}</td>
                          <td className="px-4 py-3 text-gray-600">{s.dept}</td>
                          <td className="px-4 py-3 text-gray-500 text-xs">
                            <div>{s.email}</div>
                            <div>{s.phone}</div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-xs flex items-center whitespace-nowrap">
                              <StatusDot status={s.status} />
                              {s.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </>
          )}

          {activePage === "myshifts" && (
            <>
              <div>
                <h1 className="text-xl font-bold text-gray-900">My Shifts</h1>
                <p className="text-sm text-gray-500 mt-0.5">Your upcoming and recent shift history.</p>
              </div>
              <Card className="border-gray-200 shadow-sm bg-white">
                <CardContent className="p-0">
                  {MY_SHIFTS.map((s, i) => (
                    <div key={i} className={`flex items-center gap-4 px-5 py-4 ${i < MY_SHIFTS.length - 1 ? "border-b" : ""} hover:bg-gray-50 transition-colors`}>
                      <div className="bg-indigo-600 text-white rounded-lg p-2 text-center min-w-[44px]">
                        <div className="text-[9px] font-semibold uppercase leading-none mb-0.5">{s.date.split(" ")[1]}</div>
                        <div className="text-base font-bold leading-none">{s.date.split(" ")[2]}</div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-gray-900">{s.dept} — {s.role}</div>
                        <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                          <Clock size={11} /> {s.time}
                        </div>
                      </div>
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${s.status === "Confirmed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{s.status}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </>
          )}

          {activePage === "leave" && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Leave Requests</h1>
                  <p className="text-sm text-gray-500 mt-0.5">{LEAVE_REQUESTS.filter(r => r.status === "Pending").length} pending approval</p>
                </div>
                <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white gap-1.5"><Plus size={14} /> New Request</Button>
              </div>
              <Card className="border-gray-200 shadow-sm bg-white">
                <CardContent className="p-0">
                  {LEAVE_REQUESTS.map((r, i) => (
                    <div key={r.id} className={`flex items-center gap-4 px-5 py-4 ${i < LEAVE_REQUESTS.length - 1 ? "border-b" : ""} hover:bg-gray-50 transition-colors`}>
                      <r.statusIcon size={18} className={r.statusColor} />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-gray-900">{r.staff}</div>
                        <div className="text-xs text-gray-500">{r.type} · {r.from} – {r.to} · {r.days} day{r.days !== 1 ? "s" : ""}</div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${r.badgeColor}`}>{r.status}</span>
                        {r.status === "Pending" && (
                          <div className="flex gap-1.5">
                            <button className="p-1 rounded bg-green-100 hover:bg-green-200 transition-colors"><CheckCircle2 size={13} className="text-green-700" /></button>
                            <button className="p-1 rounded bg-red-50 hover:bg-red-100 transition-colors"><XCircle size={13} className="text-red-600" /></button>
                          </div>
                        )}
                      </div>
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
