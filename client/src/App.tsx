import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider, useQuery, useMutation } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";
import { api, buildUrl } from "@shared/routes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield, Smartphone, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

function Dashboard() {
  const [phone, setPhone] = useState("");
  const [pairingCode, setPairingCode] = useState<string | null>(null);
  const { toast } = useToast();

  const { data: status, refetch: refetchStatus } = useQuery({
    queryKey: [api.pairing.status.path],
  });

  const generateMutation = useMutation({
    mutationFn: async (phoneNumber: string) => {
      const res = await fetch(api.pairing.generate.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber }),
      });
      if (!res.ok) throw new Error("Failed to generate code");
      return res.json();
    },
    onSuccess: (data) => {
      setPairingCode(data.code);
      toast({ title: "Code Generated", description: "Enter this code in your WhatsApp" });
    },
    onError: () => {
      toast({ variant: "destructive", title: "Error", description: "Could not generate code" });
    },
  });

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 p-6 flex flex-col items-center justify-center font-sans">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-xl mb-4">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-black tracking-tight uppercase italic">Boss Bot</h1>
          <p className="text-neutral-400">Professional WhatsApp Automation Dashboard</p>
        </div>

        <Card className="bg-neutral-900 border-neutral-800 shadow-2xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl">Connection Status</CardTitle>
                <CardDescription>Monitor your bot's link state</CardDescription>
              </div>
              {status?.connected ? (
                <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-xs font-bold uppercase tracking-wider">
                  <CheckCircle2 className="w-3 h-3" /> Online
                </div>
              ) : (
                <div className="flex items-center gap-2 px-3 py-1 bg-red-500/10 text-red-500 rounded-full text-xs font-bold uppercase tracking-wider">
                  <XCircle className="w-3 h-3" /> Offline
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {!status?.connected && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-neutral-500 ml-1">Phone Number</label>
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                    <Input 
                      placeholder="e.g. 2349164898577" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="bg-neutral-950 border-neutral-800 pl-10 h-12 focus:ring-primary"
                    />
                  </div>
                </div>
                
                <Button 
                  className="w-full h-12 text-md font-bold uppercase tracking-widest hover-elevate active-elevate-2"
                  onClick={() => generateMutation.mutate(phone)}
                  disabled={generateMutation.isPending || !phone}
                >
                  {generateMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Generate Pairing Code"}
                </Button>

                {pairingCode && (
                  <div className="mt-6 p-6 bg-neutral-950 border border-neutral-800 rounded-xl text-center space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <p className="text-xs font-bold uppercase text-neutral-500">Your Pairing Code</p>
                    <div className="text-3xl font-mono font-black text-primary tracking-[0.2em]">
                      {pairingCode}
                    </div>
                    <p className="text-[10px] text-neutral-600 leading-relaxed italic">
                      Open WhatsApp &gt; Linked Devices &gt; Link with phone number
                    </p>
                  </div>
                )}
              </div>
            )}

            {status?.connected && (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-green-500" />
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-lg text-neutral-100 uppercase tracking-tight">System Fully Operational</p>
                  <p className="text-sm text-neutral-500">Boss Bot is linked and protecting your account.</p>
                </div>
                <Button variant="outline" className="border-neutral-800 text-neutral-400 hover:text-neutral-100" onClick={() => refetchStatus()}>
                  Refresh Status
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-xl">
            <p className="text-[10px] font-bold uppercase text-neutral-500 mb-1">Protection</p>
            <p className="text-sm font-medium">Anti-Ban Active</p>
          </div>
          <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-xl">
            <p className="text-[10px] font-bold uppercase text-neutral-500 mb-1">Mode</p>
            <p className="text-sm font-medium">Public Control</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Dashboard />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
