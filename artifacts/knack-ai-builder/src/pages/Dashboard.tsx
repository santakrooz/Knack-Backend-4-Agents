import React from "react";
import { Link, useLocation } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, MoreHorizontal, Info, MonitorPlay, Settings, FileCode2 } from "lucide-react";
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
  { id: "1", name: "Patient Portal", records: "1,204", storage: "45 MB", tasks: "8,921", description: "Patient intake and records", type: "claude-code" },
  { id: "2", name: "Staff Scheduling", records: "450", storage: "12 MB", tasks: "2,100", description: "Nurse and doctor shift management", type: "classic" },
  { id: "3", name: "HIPAA Compliance Tracker", records: "89", storage: "5 MB", tasks: "140", description: "Internal compliance auditing", type: "classic" },
  { id: "4", name: "Medical Office Template 1", records: "0", storage: "1 MB", tasks: "0", description: "Starter template for new offices", type: "classic" },
  { id: "5", name: "Property Management", records: "3,400", storage: "120 MB", tasks: "12k", description: "Facility maintenance and leases", type: "classic" },
  { id: "6", name: "Student Certification Tracker", records: "600", storage: "8 MB", tasks: "450", description: "CPR and training certifications", type: "classic" },
  { id: "7", name: "Seminar Registration System", records: "2,100", storage: "40 MB", tasks: "5,000", description: "Hospital event registrations", type: "classic" },
  { id: "8", name: "Vacation Rental Manager", records: "150", storage: "22 MB", tasks: "800", description: "Corporate housing management", type: "classic" },
];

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

        <div className="bg-[#E6F6F9] border border-[#BDE6EE] rounded-lg p-4 flex items-start sm:items-center gap-3 text-sm text-[#0F5A6B]">
          <Info className="h-5 w-5 shrink-0 mt-0.5 sm:mt-0" />
          <div className="flex-1">
            <span className="font-semibold">Next-Gen Builder is here!</span> You'll start in Next-Gen for Builder and Live App by default.
          </div>
          <div className="flex items-center gap-2 bg-white rounded-md p-1 border shadow-sm">
            <button className="px-3 py-1 text-xs font-medium text-muted-foreground rounded">Classic</button>
            <button className="px-3 py-1 text-xs font-medium bg-muted rounded shadow-sm text-foreground">Next-Gen</button>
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
                const appPath = app.type === 'claude-code' ? `/app/cc/${app.id}` : `/app/classic/${app.id}`;
                return (
                <TableRow key={app.id} className="group cursor-pointer hover:bg-gray-50/50 transition-colors" onClick={() => setLocation(appPath)}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      {app.name}
                      {app.type === 'claude-code' && (
                        <Badge variant="secondary" className="bg-purple-100 text-purple-700 hover:bg-purple-100 text-[10px] px-1.5 py-0">Claude Code</Badge>
                      )}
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
                      <Button variant="outline" size="sm" className="h-8" onClick={() => setLocation(appPath)}>
                        {app.type === 'claude-code' ? <FileCode2 className="h-4 w-4 mr-1.5" /> : <Settings className="h-4 w-4 mr-1.5" />}
                        Builder
                      </Button>
                      <Button variant="outline" size="sm" className="h-8">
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
