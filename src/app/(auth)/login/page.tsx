"use client";

import { useState } from "react";
import Link from "next/link";
import { Car, Mail, Lock, Loader2, ShieldCheck, Zap, User } from "lucide-react";
import { Button } from "@/frontend/components/ui/button";
import { Input } from "@/frontend/components/ui/input";
import { Label } from "@/frontend/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/frontend/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/frontend/components/ui/tabs";
import { useRouter } from "next/navigation";
import { UserService } from "@/frontend/services/user-service";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (role: 'passenger' | 'rider') => {
    setLoading(true);
    setTimeout(() => {
      UserService.login(email || 'demo@voyage.com', role);
      router.push("/dashboard");
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-[450px] space-y-8 relative z-10">
        <div className="flex flex-col items-center text-center space-y-4">
          <Link href="/" className="bg-primary p-4 rounded-[2rem] shadow-2xl shadow-primary/40 rotate-6 hover:rotate-0 transition-transform duration-500">
            <Car className="h-10 w-10 text-white" />
          </Link>
          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tighter text-white italic">VOYAGE<span className="text-primary">.DRIVE</span></h1>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">Access Terminal</p>
          </div>
        </div>

        <Tabs defaultValue="rider" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 h-14 bg-white/5 border border-white/10 rounded-2xl p-1">
            <TabsTrigger value="rider" className="text-sm font-bold data-[state=active]:bg-primary data-[state=active]:text-white rounded-xl">Driver Portal</TabsTrigger>
            <TabsTrigger value="passenger" className="text-sm font-bold data-[state=active]:bg-secondary data-[state=active]:text-white rounded-xl">Passenger</TabsTrigger>
          </TabsList>
          
          <TabsContent value="rider">
            <LoginForm role="rider" loading={loading} email={email} setEmail={setEmail} onLogin={() => handleLogin('rider')} />
          </TabsContent>

          <TabsContent value="passenger">
            <LoginForm role="passenger" loading={loading} email={email} setEmail={setEmail} onLogin={() => handleLogin('passenger')} />
          </TabsContent>
        </Tabs>

        <div className="text-center">
          <p className="text-[10px] text-slate-600 font-black uppercase tracking-[0.4em]">Voyage Security Protocol v2.5</p>
        </div>
      </div>
    </div>
  );
}

function LoginForm({ role, loading, email, setEmail, onLogin }: any) {
  return (
    <Card className="border-white/10 bg-slate-900/50 backdrop-blur-3xl shadow-[0_40px_80px_rgba(0,0,0,0.5)] overflow-hidden rounded-[2.5rem]">
      <CardHeader className="bg-primary/10 border-b border-white/5 pb-8 pt-8 px-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-primary/20 rounded-lg">
            {role === 'rider' ? <ShieldCheck className="h-5 w-5 text-primary" /> : <User className="h-5 w-5 text-secondary" />}
          </div>
          <CardTitle className="text-xl font-black text-white">{role === 'rider' ? 'Driver Login' : 'Passenger Login'}</CardTitle>
        </div>
        <CardDescription className="text-slate-400 font-medium">
          Enter your {role} credentials to continue.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-8 px-8 pb-4">
        <form onSubmit={(e) => { e.preventDefault(); onLogin(); }} className="space-y-6">
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Account Email</Label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
              <Input 
                type="email" 
                placeholder="email@voyage.com" 
                className="h-14 bg-white/5 border-white/10 rounded-2xl pl-12 text-white font-bold placeholder:text-slate-700 focus:bg-white/10 transition-all" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Password</Label>
              <Link href="#" className="text-[10px] font-black text-primary hover:underline uppercase tracking-widest">Forgot?</Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
              <Input 
                type="password" 
                placeholder="••••••••" 
                className="h-14 bg-white/5 border-white/10 rounded-2xl pl-12 text-white font-bold placeholder:text-slate-700 focus:bg-white/10" 
                required
              />
            </div>
          </div>
          <Button type="submit" className="w-full h-16 text-lg font-black rounded-2xl bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/20 mt-4 group" disabled={loading}>
            {loading ? <Loader2 className="h-6 w-6 animate-spin mr-2" /> : <Zap className="h-5 w-5 mr-2" />}
            LOGIN
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col space-y-6 pb-10 px-8">
        <div className="relative w-full">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-white/10" />
          </div>
          <div className="relative flex justify-center text-[10px] uppercase font-black">
            <span className="bg-[#0f172a] px-4 text-slate-500 tracking-[0.3em]">No account?</span>
          </div>
        </div>
        <Link href="/signup" className="w-full">
          <Button variant="outline" className="w-full h-14 border-white/10 text-white rounded-2xl font-bold hover:bg-white/5">Create Account</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
