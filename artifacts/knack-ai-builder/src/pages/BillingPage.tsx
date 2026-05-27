import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CreditCard, CheckCircle2, BarChart3, FileText, Shield,
  Download, Zap, Users, Database, Globe,
} from "lucide-react";

const INVOICES = [
  { date: "May 1, 2026", amount: "$749.00", status: "Paid", id: "INV-2026-05" },
  { date: "Apr 1, 2026", amount: "$749.00", status: "Paid", id: "INV-2026-04" },
  { date: "Mar 1, 2026", amount: "$749.00", status: "Paid", id: "INV-2026-03" },
  { date: "Feb 1, 2026", amount: "$749.00", status: "Paid", id: "INV-2026-02" },
];

const USAGE = [
  { label: "Apps", used: 3, limit: 10, unit: "" },
  { label: "Records", used: 1284, limit: 50000, unit: "" },
  { label: "Storage", used: 48, limit: 500, unit: " MB" },
  { label: "API calls", used: 12400, limit: 500000, unit: "/mo" },
];

export default function BillingPage() {
  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto px-6 py-8 space-y-8">

        <div>
          <h1 className="text-2xl font-bold text-gray-900">Plan & Billing</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your subscription, usage, and payment details.</p>
        </div>

        {/* Current plan */}
        <Card className="border-primary/30 shadow-sm bg-gradient-to-br from-violet-50/60 to-pink-50/40">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Zap size={15} className="text-primary" /> Current Plan
              </CardTitle>
              <Badge className="bg-primary/10 text-primary border-primary/20 text-xs font-semibold">Enterprise HIPAA</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-gray-900">$749</span>
              <span className="text-sm text-gray-500">/ month · billed monthly</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { icon: Shield, label: "HIPAA hosting + BAA included" },
                { icon: Database, label: "50,000 records" },
                { icon: Globe, label: "US-East region (AES-256)" },
                { icon: Users, label: "Unlimited users" },
                { icon: Zap, label: "500K API calls / month" },
                { icon: CheckCircle2, label: "Priority support + SLA" },
              ].map((f) => (
                <div key={f.label} className="flex items-center gap-2 text-xs text-gray-700">
                  <f.icon size={12} className="text-primary shrink-0" />
                  {f.label}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3 pt-1">
              <Button variant="outline" size="sm" className="h-8 text-xs bg-white">Change plan</Button>
              <span className="text-xs text-gray-400">Renews Jun 1, 2026</span>
            </div>
          </CardContent>
        </Card>

        {/* Usage */}
        <Card className="border-gray-200 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <BarChart3 size={15} className="text-primary" /> Current Usage
              <span className="text-xs text-gray-400 font-normal ml-1">— May 2026</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {USAGE.map((u) => {
              const pct = Math.round((u.used / u.limit) * 100);
              return (
                <div key={u.label} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">{u.label}</span>
                    <span className="text-xs text-gray-500">
                      {u.used.toLocaleString()}{u.unit} <span className="text-gray-300">/ {u.limit.toLocaleString()}{u.unit}</span>
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${pct > 80 ? "bg-amber-400" : "bg-primary"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="text-[10px] text-gray-400">{pct}% used</div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Payment method */}
        <Card className="border-gray-200 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <CreditCard size={15} className="text-primary" /> Payment Method
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3.5 border border-gray-200 rounded-xl bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-7 rounded bg-gray-900 flex items-center justify-center">
                  <span className="text-white text-[9px] font-bold tracking-wider">VISA</span>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-800">Visa ending in 4242</div>
                  <div className="text-xs text-gray-500 mt-0.5">Expires 09 / 2028</div>
                </div>
              </div>
              <Badge className="text-[10px] bg-green-50 text-green-700 border-green-200 font-medium">Default</Badge>
            </div>
            <Button variant="outline" size="sm" className="h-8 text-xs">Update payment method</Button>
          </CardContent>
        </Card>

        {/* BAA */}
        <Card className="border-green-200 shadow-sm bg-green-50/40">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Shield size={15} className="text-green-600" /> Business Associate Agreement (BAA)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <CheckCircle2 size={16} className="text-green-500 shrink-0" />
              <div>
                <div className="text-sm font-semibold text-green-800">BAA active — signed Apr 15, 2026</div>
                <div className="text-xs text-green-700 mt-0.5">
                  Your BAA with Knack Technologies, Inc. is active and covers all apps in your account.
                </div>
              </div>
            </div>
            <Button variant="outline" size="sm" className="h-8 text-xs border-green-200 text-green-700 hover:bg-green-100 gap-1.5">
              <Download size={12} /> Download BAA PDF
            </Button>
          </CardContent>
        </Card>

        {/* Invoices */}
        <Card className="border-gray-200 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <FileText size={15} className="text-primary" /> Invoices
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-gray-100">
              {INVOICES.map((inv) => (
                <div key={inv.id} className="flex items-center justify-between py-3">
                  <div>
                    <div className="text-sm font-medium text-gray-800">{inv.date}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{inv.id}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-gray-900">{inv.amount}</span>
                    <Badge className="text-[10px] bg-green-50 text-green-700 border-green-200 font-medium">{inv.status}</Badge>
                    <button className="text-gray-400 hover:text-gray-600 transition-colors">
                      <Download size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Danger zone */}
        <Card className="border-red-200 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold text-red-600">Cancel subscription</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Canceling will downgrade your account at the end of the current billing period. All your data and apps will remain accessible in read-only mode for 30 days.
            </p>
            <Button variant="outline" size="sm" className="h-8 text-xs border-red-200 text-red-600 hover:bg-red-50">
              Cancel subscription
            </Button>
          </CardContent>
        </Card>

      </div>
    </AppLayout>
  );
}
