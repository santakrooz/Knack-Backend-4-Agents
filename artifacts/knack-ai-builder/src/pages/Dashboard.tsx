import React from "react";
import { Link, useLocation } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, MoreHorizontal, MonitorPlay, Settings, FileCode2, Sparkles, Shield, ArrowRight } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

const mockApps = [
  { id: "1", name: "Patient Portal", records: "1,204", storage: "45 MB", tasks: "8,921", description: "Patient intake and records", type: "ai" },
  { id: "2", name: "Staff Scheduling", records: "450", storage: "12 MB", tasks: "2,100", description: "Nurse and doctor shift management", type: "classic" },
  { id: "3", name: "HIPAA Compliance Tracker", records: "89", storage: "5 MB", tasks: "140", description: "Internal compliance auditing", type: "classic" },
  { id: "4", name: "Medical Office Template 1", records: "0", storage: "1 MB", tasks: "0", description: "Starter template for new offices", type: "classic" },
  { id: "5", name: "Property Management", records: "3,400", storage: "120 MB", tasks: "12k", description: "Facility maintenance and leases", type: "classic" },
  { id: "6", name: "Student Certification Tracker", records: "600", storage: "8 MB", tasks: "450", description: "CPR and training certifications", type: "classic" },
  { id: "7", name: "Seminar Registration System", records: "2,100", storage: "40 MB", tasks: "5,000", description: "Hospital event registrations", type: "claude-code" },
  { id: "8", name: "Vacation Rental Manager", records: "150", storage: "22 MB", tasks: "800", description: "Corporate housing management", type: "classic" },
  { id: "9", name: "Patient Intake Portal", records: "512", storage: "18 MB", tasks: "3,200", description: "Digital intake forms and onboarding", type: "lovable" },
];

function appPath(app: typeof mockApps[0]) {
  if (app.type === "ai") return `/app/ai/${app.id}`;
  if (app.type === "claude-code") return `/app/cc/${app.id}`;
  if (app.type === "lovable") return `/app/lovable/${app.id}`;
  return `/app/classic/${app.id}`;
}

function livePath(app: typeof mockApps[0]) {
  if (app.type === "ai") return `/app/ai/${app.id}/live`;
  if (app.type === "claude-code") return `/app/cc/${app.id}/live`;
  if (app.type === "lovable") return `/app/lovable/${app.id}/live`;
  return `/app/classic/${app.id}/live`;
}

function TypeBadge({ type }: { type: string }) {
  if (type === "ai") {
    return (
      <Badge variant="secondary" className="bg-gradient-to-r from-pink-100 to-violet-100 text-violet-700 hover:from-pink-100 hover:to-violet-100 border-violet-200 border text-[10px] px-1.5 py-0 gap-0.5">
        <Sparkles size={8} className="mr-0.5" /> Knack AI
      </Badge>
    );
  }
  if (type === "claude-code") {
    return (
      <Badge variant="secondary" className="bg-purple-100 text-purple-700 hover:bg-purple-100 border-purple-200 border text-[10px] px-1.5 py-0">
        Knack for Claude
      </Badge>
    );
  }
  if (type === "lovable") {
    return (
      <Badge variant="secondary" className="bg-pink-100 text-pink-700 hover:bg-pink-100 border-pink-200 border text-[10px] px-1.5 py-0">
        Knack for Lovable
      </Badge>
    );
  }
  return null;
}

export default function Dashboard() {
  const [, setLocation] = useLocation();

  return (
    <AppLayout>
      <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Apps</h1>
            <div className="flex gap-4 mt-2 border-b">
              <button className="pb-2 border-b-2 border-primary text-primary font-medium text-sm">
                My Apps (20)
              </button>
              <button className="pb-2 border-b-2 border-transparent text-muted-foreground hover:text-foreground font-medium text-sm transition-colors">
                Shared Apps (0)
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3 self-end sm:self-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search apps..." className="pl-9 w-[250px] bg-white" />
            </div>
            <Button onClick={() => setLocation("/create")} data-testid="button-create-app" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              Create New App
            </Button>
          </div>
        </div>

        {/* Knack AI Feature Banner */}
        <div className="relative overflow-hidden bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 rounded-xl p-5 text-white">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
          <div className="relative flex items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-white/20 rounded-xl shrink-0">
                <Sparkles size={22} className="text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-base font-bold">Knack AI is here</span>
                  <span className="bg-white/20 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">Primary</span>
                </div>
                <p className="text-sm text-white/80 max-w-xl">Describe your app in plain language and Knack AI builds it — data schema, roles, workflows, and a full React frontend — all deployed in Knack's HIPAA-compliant environment.</p>
                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center gap-1 text-[11px] text-white/70">
                    <Shield size={10} /> HIPAA-compliant
                  </div>
                  <div className="w-px h-3 bg-white/30" />
                  <div className="text-[11px] text-white/70">Powered by Claude</div>
                  <div className="w-px h-3 bg-white/30" />
                  <div className="text-[11px] text-white/70">One-click deploy</div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                onClick={() => setLocation("/create")}
                className="bg-white text-violet-700 hover:bg-white/90 font-semibold gap-1.5 shadow-lg"
              >
                Try Knack AI <ArrowRight size={14} />
              </Button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <Table>
            <TableHeader className="bg-gray-50/50">
              <TableRow>
                <TableHead className="w-[300px]">Name</TableHead>
                <TableHead>Records</TableHead>
                <TableHead>Storage</TableHead>
                <TableHead>Tasks</TableHead>
                <TableHead className="hidden md:table-cell">Description</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockApps.map((app) => {
                const path = appPath(app);
                const live = livePath(app);
                return (
                  <TableRow key={app.id} className="group cursor-pointer hover:bg-gray-50/50 transition-colors" onClick={() => setLocation(path)}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        {app.name}
                        <TypeBadge type={app.type} />
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{app.records}</TableCell>
                    <TableCell className="text-muted-foreground">{app.storage}</TableCell>
                    <TableCell className="text-muted-foreground">{app.tasks}</TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground truncate max-w-[200px]">
                      {app.description}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity" onClick={e => e.stopPropagation()}>
                        <Button variant="outline" size="sm" className="h-8" onClick={() => setLocation(path)}>
                          {app.type === "ai" ? <Sparkles className="h-3.5 w-3.5 mr-1.5" /> : app.type === "claude-code" ? <FileCode2 className="h-4 w-4 mr-1.5" /> : <Settings className="h-4 w-4 mr-1.5" />}
                          Builder
                        </Button>
                        <Button variant="outline" size="sm" className="h-8" onClick={() => setLocation(live)}>
                          <MonitorPlay className="h-4 w-4 mr-1.5" />
                          Live App
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Settings</DropdownMenuItem>
                            <DropdownMenuItem>Duplicate</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </AppLayout>
  );
}
