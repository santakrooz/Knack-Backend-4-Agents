import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { UserCircle, Building2, Bell, Globe, Camera, CheckCircle2 } from "lucide-react";

export default function AccountPage() {
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState({
    deployments: true,
    billing: true,
    security: true,
    product: false,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto px-6 py-8 space-y-8">

        <div>
          <h1 className="text-2xl font-bold text-gray-900">Account</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your profile and preferences.</p>
        </div>

        {/* Profile */}
        <Card className="border-gray-200 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <UserCircle size={15} className="text-primary" /> Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center gap-5">
              <div className="relative">
                <Avatar className="h-16 w-16 bg-primary/20 text-primary">
                  <AvatarFallback className="text-xl font-bold">M</AvatarFallback>
                </Avatar>
                <button className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-gray-700 transition-colors">
                  <Camera size={11} />
                </button>
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-900">Mike Swindell</div>
                <div className="text-xs text-gray-500 mt-0.5">mike@acmehealthcare.com</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-gray-600">First name</Label>
                <Input defaultValue="Mike" className="h-9 text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-gray-600">Last name</Label>
                <Input defaultValue="Swindell" className="h-9 text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-gray-600">Email</Label>
                <Input defaultValue="mike@acmehealthcare.com" className="h-9 text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-gray-600">Job title</Label>
                <Input defaultValue="VP of Operations" className="h-9 text-sm" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Organization */}
        <Card className="border-gray-200 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Building2 size={15} className="text-primary" /> Organization
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-gray-600">Company name</Label>
                <Input defaultValue="Acme Healthcare" className="h-9 text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-gray-600">Industry</Label>
                <Input defaultValue="Healthcare" className="h-9 text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-gray-600">Company size</Label>
                <Input defaultValue="51–200 employees" className="h-9 text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-gray-600">Website</Label>
                <Input defaultValue="acmehealthcare.com" className="h-9 text-sm" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card className="border-gray-200 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Globe size={15} className="text-primary" /> Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-gray-600">Timezone</Label>
                <Input defaultValue="America/New_York (UTC-5)" className="h-9 text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-gray-600">Date format</Label>
                <Input defaultValue="MM/DD/YYYY" className="h-9 text-sm" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="border-gray-200 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Bell size={15} className="text-primary" /> Email Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { key: "deployments" as const, label: "App deployments", desc: "Get notified when an app is deployed or fails" },
              { key: "billing" as const, label: "Billing & invoices", desc: "Receipts, payment failures, and renewal reminders" },
              { key: "security" as const, label: "Security alerts", desc: "New sign-ins, password changes, and suspicious activity" },
              { key: "product" as const, label: "Product updates", desc: "New features, tips, and Knack announcements" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-800">{item.label}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{item.desc}</div>
                </div>
                <Switch
                  checked={notifications[item.key]}
                  onCheckedChange={(v) => setNotifications((n) => ({ ...n, [item.key]: v }))}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex justify-end gap-3 pb-4">
          <Button variant="outline" className="h-9 px-5 text-sm">Discard changes</Button>
          <Button className="h-9 px-5 text-sm gap-2 bg-primary hover:bg-primary/90" onClick={handleSave}>
            {saved ? <><CheckCircle2 size={14} /> Saved</> : "Save changes"}
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
