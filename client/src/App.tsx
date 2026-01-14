import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider, useQuery, useMutation } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";
import { api } from "@shared/routes";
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
    refetchInterval: 5000,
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
      toast({ title: "Request Sent", description: "Generating your 8-digit code..." });
    },
    onError: () => {
      toast({ variant: "destructive", title: "Error", description: "Failed to connect to bot" });
    },
  });

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-8 flex flex-col items-center justify-center font-sans">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-4 bg-primary/20 rounded-2xl mb-4 border border-primary/30 shadow-[0_0_20px_rgba(var(--primary),0.2)]">
            <Shield className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-5xl font-black tracking-tighter uppercase italic italic-shadow text-primary">Boss Bot</h1>
          <p className="text-neutral-500 font-medium tracking-widest text-xs uppercase">Premium WhatsApp Automation</p>
        </div>

        <Card className="bg-neutral-900/50 border-neutral-800 backdrop-blur-xl shadow-2xl">
          <CardHeader className="border-b border-neutral-800/50 pb-6">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold">Bot Control</CardTitle>
                <CardDescription className="text-neutral-500">Live connection management</CardDescription>
              </div>
              {status?.connected ? (
                <div className="flex items-center gap-2 px-4 py-1.5 bg-green-500/10 text-green-500 rounded-full text-[10px] font-black uppercase tracking-tighter border border-green-500/20">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Connected
                </div>
              ) : (
                <div className="flex items-center gap-2 px-4 py-1.5 bg-red-500/10 text-red-500 rounded-full text-[10px] font-black uppercase tracking-tighter border border-red-500/20">
                  <XCircle className="w-3.5 h-3.5" /> Disconnected
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="pt-8 space-y-8">
            {!status?.connected && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-neutral-500 tracking-widest ml-1">Account Number</label>
                  <div className="relative group">
                    <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-600 group-focus-within:text-primary transition-colors" />
                    <Input 
                      placeholder="e.g. 2349164898577" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="bg-black/40 border-neutral-800 pl-12 h-14 text-lg focus:ring-primary focus:border-primary transition-all rounded-xl"
                    />
                  </div>
                </div>
                
                <Button 
                  className="w-full h-14 text-md font-black uppercase tracking-widest hover-elevate active-elevate-2 shadow-lg shadow-primary/20"
                  onClick={() => generateMutation.mutate(phone)}
                  disabled={generateMutation.isPending || !phone}
                >
                  {generateMutation.isPending ? <Loader2 className="w-6 h-6 animate-spin" /> : "Link Account"}
                </Button>

                {pairingCode && (
                  <div className="mt-8 p-8 bg-black/60 border border-primary/20 rounded-2xl text-center space-y-4 animate-in zoom-in-95 duration-500">
                    <p className="text-[10px] font-black uppercase text-primary tracking-[0.3em]">Verification Code</p>
                    <div className="text-4xl font-mono font-black text-white tracking-[0.4em] drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                      {pairingCode}
                    </div>
                    <div className="pt-2">
                      <p className="text-[10px] text-neutral-500 leading-relaxed font-medium bg-neutral-800/50 py-2 px-4 rounded-full inline-block">
                        WhatsApp &gt; Linked Devices &gt; Link with phone number
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {status?.connected && (
              <div className="py-12 text-center space-y-6">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-green-500/20 blur-2xl rounded-full" />
                  <div className="relative w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center border border-green-500/30">
                    <CheckCircle2 className="w-10 h-10 text-green-500" />
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="font-black text-2xl text-white uppercase tracking-tighter">Boss Bot Active</p>
                  <p className="text-neutral-500 font-medium">Your account is secured with anti-ban protocols.</p>
                </div>
                <Button variant="outline" className="border-neutral-800 text-neutral-500 hover:text-white hover:bg-neutral-800 px-8 rounded-full h-10 text-xs font-bold uppercase tracking-widest" onClick={() => refetchStatus()}>
                  Refresh Instance
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-5 bg-neutral-900/40 border border-neutral-800 rounded-2xl backdrop-blur-sm">
            <p className="text-[9px] font-black uppercase text-primary tracking-widest mb-2">Security</p>
            <p className="text-sm font-bold text-neutral-200">Anti-Ban 2.0</p>
          </div>
          <div className="p-5 bg-neutral-900/40 border border-neutral-800 rounded-2xl backdrop-blur-sm">
            <p className="text-[9px] font-black uppercase text-primary tracking-widest mb-2">Uptime</p>
            <p className="text-sm font-bold text-neutral-200">24/7 Active</p>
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
