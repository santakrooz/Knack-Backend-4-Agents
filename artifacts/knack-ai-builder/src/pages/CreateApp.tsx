import React, { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Asterisk, RefreshCw, Terminal, LayoutGrid, ArrowLeft, Github, CheckCircle2, FileText, Users, BarChart3 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CreateApp() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [description, setDescription] = useState("");
  const [buildPath, setBuildPath] = useState<"claude" | "classic" | null>(null);
  const [appName, setAppName] = useState("Patient Portal");
  const [connectGithub, setConnectGithub] = useState(true);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  const nextStep = () => setStep(s => Math.min(3, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  const handleCreate = () => {
    if (buildPath === "classic") {
      setLocation("/app/classic/2");
    } else {
      setLocation("/app/cc/1");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="h-16 border-b bg-white flex items-center px-6 sticky top-0 z-10">
        <div className="flex items-center gap-2 text-primary cursor-pointer" onClick={() => setLocation("/")}>
          <Asterisk size={28} strokeWidth={3} />
          <span className="text-xl font-bold tracking-tight">knack</span>
        </div>
        <div className="mx-auto flex items-center gap-2">
          {[1, 2, 3].map((i) => (
            <React.Fragment key={i}>
              <div className={`h-2 w-16 rounded-full transition-colors ${i <= step ? "bg-primary" : "bg-gray-200"}`} />
            </React.Fragment>
          ))}
        </div>
        <Button variant="ghost" onClick={() => setLocation("/")}>Cancel</Button>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-4xl">
          <AnimatePresence mode="wait">
            
            {/* STEP 1: What do you want to build? */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-2xl shadow-lg border p-8 md:p-12 mx-auto max-w-2xl"
              >
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center p-3 bg-primary/10 text-primary rounded-full mb-4">
                    <Asterisk size={32} strokeWidth={2.5} />
                  </div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-3">What Would You Like To Build?</h1>
                  <p className="text-gray-500 text-lg">Describe your app, or start from a common template.</p>
                </div>

                <div className="space-y-6">
                  <Textarea 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="E.g., I want to build a patient portal where patients can view their lab results, schedule appointments, and securely message their doctors..."
                    className="min-h-[160px] text-lg p-4 resize-none focus-visible:ring-primary"
                  />

                  <div className="flex items-center justify-between text-sm">
                    <button className="flex items-center gap-1.5 text-primary hover:text-primary/80 font-medium transition-colors">
                      <RefreshCw size={14} />
                      Need some inspiration? Start with an editable example
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {["Operations Dashboard", "Patient Intake System", "Client Portal", "Custom CRM"].map((chip) => (
                      <button 
                        key={chip}
                        onClick={() => setDescription(`I want to build a ${chip.toLowerCase()} that...`)}
                        className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-full transition-colors"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>

                  <div className="pt-4 flex justify-end">
                    <Button 
                      size="lg" 
                      className="bg-primary hover:bg-primary/90 text-white px-8 h-12 text-lg"
                      onClick={nextStep}
                      disabled={!description.trim()}
                    >
                      Continue
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 2: Choose Build Path */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="w-full"
              >
                <div className="text-center mb-10">
                  <h1 className="text-3xl font-bold text-gray-900 mb-3">How would you like to build your app?</h1>
                  <p className="text-gray-500 text-lg">Both paths deploy securely into Knack's HIPAA-compliant environment.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                  
                  {/* Card A: Claude Code */}
                  <motion.div
                    whileHover={{ y: -4 }}
                    className={`relative p-8 rounded-2xl border-2 transition-all cursor-pointer flex flex-col bg-white overflow-hidden ${
                      buildPath === 'claude' 
                        ? 'border-purple-500 shadow-[0_8px_30px_rgb(168,85,247,0.15)] ring-1 ring-purple-500/50' 
                        : 'border-gray-200 hover:border-purple-300 shadow-sm hover:shadow-md'
                    }`}
                    onClick={() => setBuildPath('claude')}
                  >
                    <div className="absolute top-0 right-0 bg-purple-100 text-purple-700 text-xs font-bold px-3 py-1 rounded-bl-lg">
                      NEW & RECOMMENDED
                    </div>
                    
                    <div className="h-14 w-14 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-6">
                      <Terminal size={28} />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">Claude Code Frontend</h3>
                    <p className="text-purple-600 font-medium mb-4">AI-generated TypeScript/React</p>
                    
                    <p className="text-gray-600 mb-6 flex-1">
                      Describe your frontend and Claude Code builds it in TypeScript/React. Your backend (database, users, workflows, integrations) lives securely in Knack. Deploy both into Knack's HIPAA-compliant environment.
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">TypeScript/React</span>
                      <span className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">AI-Generated</span>
                      <span className="px-2.5 py-1 bg-green-50 text-green-700 rounded text-xs font-medium">HIPAA Hosted</span>
                      <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium">GitHub Sync</span>
                    </div>

                    <div className="pt-4 border-t border-gray-100 text-sm text-gray-500 font-medium">
                      Best for: Custom UI, complex workflows, developer-grade frontends
                    </div>
                  </motion.div>

                  {/* Card B: Classic */}
                  <motion.div
                    whileHover={{ y: -4 }}
                    className={`relative p-8 rounded-2xl border-2 transition-all cursor-pointer flex flex-col bg-white overflow-hidden ${
                      buildPath === 'classic' 
                        ? 'border-primary shadow-[0_8px_30px_rgb(217,70,166,0.15)] ring-1 ring-primary/50' 
                        : 'border-gray-200 hover:border-primary/30 shadow-sm hover:shadow-md'
                    }`}
                    onClick={() => setBuildPath('classic')}
                  >
                    <div className="h-14 w-14 rounded-xl bg-gray-100 text-gray-600 flex items-center justify-center mb-6">
                      <LayoutGrid size={28} />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">Classic Knack Frontend</h3>
                    <p className="text-gray-600 font-medium mb-4">Visual no-code builder</p>
                    
                    <p className="text-gray-600 mb-6 flex-1">
                      Build your frontend using Knack's visual drag-and-drop builder. Schema-driven React, no code required. The fastest path if you want full control without writing code.
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                      <span className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">No-Code</span>
                      <span className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">Visual Builder</span>
                      <span className="px-2.5 py-1 bg-green-50 text-green-700 rounded text-xs font-medium">HIPAA Hosted</span>
                    </div>

                    <div className="pt-4 border-t border-gray-100 text-sm text-gray-500 font-medium">
                      Best for: Quick setup, simple workflows, non-technical teams
                    </div>
                  </motion.div>

                </div>

                <div className="mt-12 flex justify-between max-w-5xl mx-auto">
                  <Button variant="outline" size="lg" onClick={prevStep} className="h-12 px-6">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                  </Button>
                  <Button 
                    size="lg" 
                    onClick={nextStep} 
                    disabled={!buildPath}
                    className="bg-primary hover:bg-primary/90 text-white h-12 px-8 text-lg min-w-[140px]"
                  >
                    Continue
                  </Button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Setup Project */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-2xl shadow-lg border p-8 md:p-12 mx-auto max-w-2xl"
              >
                <div className="text-center mb-8">
                  <div className={`inline-flex items-center justify-center p-3 rounded-full mb-4 ${buildPath === 'claude' ? 'bg-purple-100 text-purple-600' : 'bg-primary/10 text-primary'}`}>
                    {buildPath === 'claude' ? <Terminal size={28} /> : <LayoutGrid size={28} />}
                  </div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-3">Set Up Your Project</h1>
                  <p className="text-gray-500 text-lg">Just a few final details to get started.</p>
                </div>

                <div className="space-y-8">
                  <div className="space-y-3">
                    <Label htmlFor="appName" className="text-base font-semibold text-gray-900">App Name</Label>
                    <Input 
                      id="appName" 
                      value={appName} 
                      onChange={(e) => setAppName(e.target.value)}
                      className="h-12 text-lg"
                    />
                  </div>

                  {buildPath === 'claude' && (
                    <div className="border rounded-xl p-6 bg-gray-50/50 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Label className="text-base font-semibold text-gray-900 flex items-center gap-2">
                            Connect GitHub <span className="bg-purple-100 text-purple-700 text-[10px] uppercase px-1.5 py-0.5 rounded font-bold">Recommended</span>
                          </Label>
                          <p className="text-sm text-gray-500">Keep your AI-generated frontend in sync.</p>
                        </div>
                        <Switch 
                          checked={connectGithub} 
                          onCheckedChange={setConnectGithub} 
                        />
                      </div>
                      
                      {connectGithub && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="pt-4 border-t border-gray-200"
                        >
                          <p className="text-sm text-gray-600 mb-4">
                            GitHub keeps your Claude Code frontend in sync with your Knack app. Claude Code commits changes, and Knack deploys from your repo automatically.
                          </p>
                          <Button variant="outline" className="w-full h-11 bg-white hover:bg-gray-50 text-gray-900">
                            <Github className="mr-2 h-5 w-5" />
                            Connect GitHub Account
                          </Button>
                          <p className="text-xs text-gray-500 mt-4 text-center">
                            Don't have GitHub? You can skip this and connect later. Claude Code will still generate your app; you'll just manage deployments manually.
                          </p>
                        </motion.div>
                      )}
                    </div>
                  )}

                  {buildPath === 'classic' && (
                    <div className="space-y-4">
                      <div>
                        <Label className="text-base font-semibold text-gray-900 block mb-1">Start from a template</Label>
                        <p className="text-sm text-gray-500 mb-4">Pick a starting point — you can change everything in the builder.</p>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { id: "blank", label: "Blank App", desc: "Start from scratch", icon: FileText },
                            { id: "scheduling", label: "Staff Scheduling", desc: "Shifts, staff, and leave requests", icon: Users },
                            { id: "intake", label: "Patient Intake", desc: "Forms, records, and appointments", icon: FileText },
                            { id: "reporting", label: "Operations Dashboard", desc: "Charts, tables, and KPIs", icon: BarChart3 },
                          ].map((tpl) => (
                            <button
                              key={tpl.id}
                              onClick={() => setSelectedTemplate(tpl.id)}
                              className={`relative text-left p-4 rounded-xl border-2 transition-all ${
                                selectedTemplate === tpl.id
                                  ? 'border-primary bg-primary/5 shadow-sm'
                                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                              }`}
                            >
                              {selectedTemplate === tpl.id && (
                                <CheckCircle2 className="absolute top-3 right-3 h-4 w-4 text-primary" />
                              )}
                              <tpl.icon className={`h-6 w-6 mb-2 ${selectedTemplate === tpl.id ? 'text-primary' : 'text-gray-400'}`} />
                              <div className="font-semibold text-sm text-gray-900">{tpl.label}</div>
                              <div className="text-xs text-gray-500 mt-0.5">{tpl.desc}</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="pt-6 flex justify-between items-center border-t">
                    <Button variant="ghost" onClick={prevStep}>
                      <ArrowLeft className="mr-2 h-4 w-4" /> Back
                    </Button>
                    <Button 
                      size="lg" 
                      onClick={handleCreate}
                      className="bg-primary hover:bg-primary/90 text-white h-12 px-8 text-lg shadow-md hover:shadow-lg transition-all"
                    >
                      Create App
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
