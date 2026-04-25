"use client";

import { useState } from "react";
import Link from "next/link";
import { Car, Mail, Lock, Phone, Loader2, UserPlus, Zap } from "lucide-react";
import { Button } from "@/frontend/components/ui/button";
import { Input } from "@/frontend/components/ui/input";
import { Label } from "@/frontend/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/frontend/components/ui/card";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate signup process for drivers
    setTimeout(() => {
      localStorage.setItem('voyage_logged_in', 'true');
      router.push("/dashboard");
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-950 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-secondary rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-[500px] space-y-8 relative z-10">
        <div className="flex flex-col items-center text-center space-y-4">
          <Link href="/" className="bg-primary p-4 rounded-[2rem] shadow-2xl shadow-primary/40 rotate-6 hover:rotate-0 transition-transform duration-500">
            <Car className="h-10 w-10 text-white" />
          </Link>
          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tighter text-white italic">VOYAGE<span className="text-primary">.DRIVE</span></h1>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">New Partner Application</p>
          </div>
        </div>

        <Card className="border-white/10 bg-slate-900/50 backdrop-blur-3xl shadow-[0_40px_80px_rgba(0,0,0,0.5)] overflow-hidden rounded-[2.5rem]">
          <CardHeader className="bg-primary/10 border-b border-white/5 pb-8 pt-8 px-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-primary/20 rounded-lg">
                <UserPlus className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-xl font-black text-white">Join the Fleet</CardTitle>
            </div>
            <CardDescription className="text-slate-400 font-medium">
              Complete your profile to start receiving ride requests.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-8 px-8 pb-4">
            <form onSubmit={handleSignup} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="first-name" className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">First Name</Label>
                  <Input 
                    id="first-name" 
                    placeholder="John" 
                    className="h-14 bg-white/5 border-white/10 rounded-2xl text-white font-bold placeholder:text-slate-700 focus:bg-white/10 transition-all"
                    required
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last-name" className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Last Name</Label>
                  <Input 
                    id="last-name" 
                    placeholder="Doe" 
                    className="h-14 bg-white/5 border-white/10 rounded-2xl text-white font-bold placeholder:text-slate-700 focus:bg-white/10 transition-all"
                    required
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="name@example.com" 
                    className="h-14 bg-white/5 border-white/10 rounded-2xl pl-12 text-white font-bold placeholder:text-slate-700 focus:bg-white/10" 
                    required
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                  <Input 
                    id="phone" 
                    type="tel" 
                    placeholder="+250 788 000 000" 
                    className="h-14 bg-white/5 border-white/10 rounded-2xl pl-12 text-white font-bold placeholder:text-slate-700 focus:bg-white/10" 
                    required
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Secure Password</Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••" 
                    className="h-14 bg-white/5 border-white/10 rounded-2xl pl-12 text-white font-bold placeholder:text-slate-700 focus:bg-white/10" 
                    required
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                </div>
              </div>
              <Button type="submit" className="w-full h-16 text-lg font-black rounded-2xl bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/20 mt-4 group" disabled={loading}>
                {loading ? <Loader2 className="h-6 w-6 animate-spin mr-2" /> : <Zap className="h-5 w-5 mr-2" />}
                APPLY FOR ACTIVATION
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-6 pb-10 px-8">
            <div className="relative w-full">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase font-black">
                <span className="bg-[#0f172a] px-4 text-slate-500 tracking-[0.3em]">Existing Partner?</span>
              </div>
            </div>
            <Link href="/login" className="w-full">
              <Button variant="outline" className="w-full h-14 border-white/10 text-white rounded-2xl font-bold hover:bg-white/5">Access Terminal</Button>
            </Link>
          </CardFooter>
        </Card>
        
        <div className="text-center">
          <p className="text-[10px] text-slate-600 font-black uppercase tracking-[0.4em]">Voyage Security Protocol v2.0</p>
        </div>
      </div>
    </div>
  );
}
