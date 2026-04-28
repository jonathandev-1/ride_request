
"use client";

import { useState } from "react";
import Link from "next/link";
import { Car, Mail, Lock, Loader2, ShieldCheck, Zap, User, ArrowRight } from "lucide-react";
import { Button } from "@/frontend/components/ui/button";
import { Input } from "@/frontend/components/ui/input";
import { Label } from "@/frontend/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/frontend/components/ui/tabs";
import { useRouter } from "next/navigation";
import { UserService } from "@/frontend/services/user-service";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (role: 'passenger' | 'rider') => {
    setLoading(true);
    setTimeout(() => {
      UserService.login(email || 'demo@voyage.com', role);
      router.push("/dashboard");
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#020617] relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-[140px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-secondary/20 rounded-full blur-[140px]" />
      </div>

      <div className="w-full max-w-[480px] space-y-12 relative z-10">
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="bg-primary p-5 rounded-[2.5rem] shadow-[0_0_50px_rgba(59,130,246,0.3)] rotate-12 animate-float">
            <Car className="h-12 w-12 text-white" />
          </div>
          <div className="space-y-2">
            <h1 className="text-5xl font-black italic tracking-tighter text-white">VOYAGE<span className="text-primary">.DRIVE</span></h1>
            <p className="text-slate-500 text-xs font-black uppercase tracking-[0.4em]">Strategic Access Point</p>
          </div>
        </div>

        <Tabs defaultValue="rider" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-10 h-16 glass rounded-[1.5rem] p-1.5 border-white/5">
            <TabsTrigger value="rider" className="text-xs font-black uppercase tracking-widest data-[state=active]:bg-primary data-[state=active]:text-white rounded-xl">Driver Portal</TabsTrigger>
            <TabsTrigger value="passenger" className="text-xs font-black uppercase tracking-widest data-[state=active]:bg-secondary data-[state=active]:text-white rounded-xl">Passenger</TabsTrigger>
          </TabsList>
          
          <TabsContent value="rider">
            <LoginForm role="rider" loading={loading} email={email} setEmail={setEmail} onLogin={() => handleLogin('rider')} />
          </TabsContent>
          <TabsContent value="passenger">
            <LoginForm role="passenger" loading={loading} email={email} setEmail={setEmail} onLogin={() => handleLogin('passenger')} />
          </TabsContent>
        </Tabs>

        <p className="text-center text-[10px] text-slate-600 font-black uppercase tracking-[0.5em]">Voyage Security Protocol // Session Encrypted</p>
      </div>
    </div>
  );
}

function LoginForm({ role, loading, email, setEmail, onLogin }: any) {
  return (
    <div className="glass-dark p-10 rounded-[3rem] border-white/5 space-y-8 animate-in slide-in-from-bottom-6 duration-500">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
          {role === 'rider' ? <ShieldCheck className="h-6 w-6 text-primary" /> : <User className="h-6 w-6 text-secondary" />}
        </div>
        <h2 className="text-2xl font-black italic tracking-tight text-white">{role === 'rider' ? 'Driver Login' : 'Passenger Login'}</h2>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); onLogin(); }} className="space-y-6">
        <div className="space-y-3">
          <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Terminal Email</Label>
          <div className="relative group">
            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-600 transition-colors group-focus-within:text-primary" />
            <Input 
              type="email" 
              placeholder="user@voyage.com" 
              className="h-16 bg-white/5 border-white/10 rounded-2xl pl-14 text-white font-bold placeholder:text-slate-800 focus:bg-white/10" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>
        <div className="space-y-3">
          <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Secure Password</Label>
          <div className="relative group">
            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-600 transition-colors group-focus-within:text-primary" />
            <Input 
              type="password" 
              placeholder="••••••••" 
              className="h-16 bg-white/5 border-white/10 rounded-2xl pl-14 text-white font-bold focus:bg-white/10" 
              required
            />
          </div>
        </div>
        <Button type="submit" className="w-full h-18 text-xl font-black rounded-2xl bg-primary hover:scale-[1.02] active:scale-[0.98] transition-all shadow-2xl shadow-primary/20 group" disabled={loading}>
          {loading ? <Loader2 className="h-6 w-6 animate-spin mr-3" /> : <Zap className="h-6 w-6 mr-3" />}
          INITIATE ACCESS <ArrowRight className="ml-2 h-5 w-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
        </Button>
      </form>

      <div className="pt-6 border-t border-white/5">
        <Link href="/signup">
          <Button variant="ghost" className="w-full h-14 text-slate-400 font-bold hover:text-white hover:bg-white/5 rounded-xl">Create New Profile</Button>
        </Link>
      </div>
    </div>
  );
}
