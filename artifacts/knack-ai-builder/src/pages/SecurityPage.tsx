import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Shield, Lock, Smartphone, Monitor, Key, AlertTriangle,
  CheckCircle2, Clock, LogOut, Eye, EyeOff,
} from "lucide-react";

const SESSIONS = [
  { device: "Chrome on macOS", location: "New York, NY", last: "Active now", current: true },
  { device: "Safari on iPhone", location: "New York, NY", last: "2 hours ago", current: false },
  { device: "Chrome on Windows", location: "Boston, MA", last: "3 days ago", current: false },
];

const AUDIT_LOG = [
  { event: "App deployed", detail: "Patient Portal — v1.4.2", time: "Today, 2:14 PM" },
  { event: "Password changed", detail: "Via account settings", time: "May 21, 2026" },
  { event: "New API key created", detail: "patient-portal-prod", time: "May 18, 2026" },
  { event: "Sign-in", detail: "Chrome on macOS · New York, NY", time: "May 15, 2026" },
  { event: "Two-factor enabled", detail: "Authenticator app connected", time: "Apr 30, 2026" },
];

export default function SecurityPage() {
  const [twoFAEnabled, setTwoFAEnabled] = useState(true);
  const [ssoEnabled, setSsoEnabled] = useState(false);
  const [showKey, setShowKey] = useState(false);

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto px-6 py-8 space-y-8">

        <div>
          <h1 className="text-2xl font-bold text-gray-900">Security</h1>
          <p className="text-sm text-gray-500 mt-1">Manage authentication, sessions, and access controls.</p>
        </div>

        {/* HIPAA notice */}
        <div className="flex items-start gap-3 bg-green-50 border border-green-200 rounded-xl px-4 py-3.5">
          <CheckCircle2 size={16} className="text-green-500 shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-semibold text-green-800">HIPAA Security Rule — Active</div>
            <div className="text-xs text-green-700 mt-0.5">
              Your account meets all HIPAA Security Rule requirements. BAA is active, encryption is enabled, and audit logging is on.
            </div>
          </div>
        </div>

        {/* Password */}
        <Card className="border-gray-200 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Lock size={15} className="text-primary" /> Password
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-gray-800">Current password</div>
                <div className="text-xs text-gray-500 mt-0.5">Last changed May 21, 2026</div>
              </div>
              <Button variant="outline" size="sm" className="h-8 text-xs">Change password</Button>
            </div>
          </CardContent>
        </Card>

        {/* Two-factor auth */}
        <Card className="border-gray-200 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Smartphone size={15} className="text-primary" /> Two-factor authentication
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-gray-800">Authenticator app</div>
                <div className="text-xs text-gray-500 mt-0.5">Use an authenticator app to generate one-time codes.</div>
              </div>
              <Switch checked={twoFAEnabled} onCheckedChange={setTwoFAEnabled} />
            </div>
            {twoFAEnabled && (
              <div className="flex items-center gap-2 text-xs text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                <CheckCircle2 size={12} className="shrink-0" />
                Two-factor authentication is active. Backup codes saved.
              </div>
            )}
            <div className="flex items-center justify-between border-t pt-4">
              <div>
                <div className="text-sm font-medium text-gray-800">SAML / SSO</div>
                <div className="text-xs text-gray-500 mt-0.5">Require staff to sign in via your identity provider.</div>
              </div>
              <Switch checked={ssoEnabled} onCheckedChange={setSsoEnabled} />
            </div>
          </CardContent>
        </Card>

        {/* API key */}
        <Card className="border-gray-200 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Key size={15} className="text-primary" /> API Access
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="text-xs font-medium text-gray-600 mb-1.5">Personal API key</div>
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
                <code className="flex-1 text-xs text-gray-700 font-mono">
                  {showKey ? "kn_live_aXq92mRp4TtLuW8nBvZdQeYo3CsKfHjG" : "kn_live_••••••••••••••••••••••••••••••••"}
                </code>
                <button className="text-gray-400 hover:text-gray-600 transition-colors" onClick={() => setShowKey(!showKey)}>
                  {showKey ? <EyeOff size={13} /> : <Eye size={13} />}
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-2">This key has read + write access. Never share it publicly.</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="h-8 text-xs">Regenerate key</Button>
            </div>
          </CardContent>
        </Card>

        {/* Active sessions */}
        <Card className="border-gray-200 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Monitor size={15} className="text-primary" /> Active sessions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {SESSIONS.map((s, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b last:border-b-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                    {s.device.includes("iPhone") ? <Smartphone size={14} className="text-gray-500" /> : <Monitor size={14} className="text-gray-500" />}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-800 flex items-center gap-2">
                      {s.device}
                      {s.current && <Badge className="text-[10px] px-1.5 py-0 bg-green-100 text-green-700 border-0 font-medium">Current</Badge>}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">{s.location} · {s.last}</div>
                  </div>
                </div>
                {!s.current && (
                  <button className="text-xs text-red-500 hover:text-red-600 flex items-center gap-1 font-medium">
                    <LogOut size={11} /> Revoke
                  </button>
                )}
              </div>
            ))}
            <Button variant="outline" size="sm" className="h-8 text-xs text-red-600 border-red-200 hover:bg-red-50 mt-1">
              <LogOut size={12} className="mr-1.5" /> Sign out all other sessions
            </Button>
          </CardContent>
        </Card>

        {/* Audit log */}
        <Card className="border-gray-200 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <AlertTriangle size={15} className="text-primary" /> Audit log
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-0 divide-y divide-gray-100">
              {AUDIT_LOG.map((entry, i) => (
                <div key={i} className="flex items-start gap-3 py-3">
                  <Clock size={12} className="text-gray-400 mt-1 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-medium text-gray-800">{entry.event}</span>
                    <span className="text-xs text-gray-500 ml-2">{entry.detail}</span>
                  </div>
                  <div className="text-xs text-gray-400 shrink-0">{entry.time}</div>
                </div>
              ))}
            </div>
            <Button variant="ghost" size="sm" className="h-8 text-xs text-primary mt-2">View full audit log</Button>
          </CardContent>
        </Card>

      </div>
    </AppLayout>
  );
}
