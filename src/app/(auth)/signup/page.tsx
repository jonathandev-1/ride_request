"use client";

import { useState } from "react";
import Link from "next/link";
import { Car, Mail, Lock, Phone, Loader2, UserPlus, Zap, User, UserCheck } from "lucide-react";
import { Button } from "@/frontend/components/ui/button";
import { Input } from "@/frontend/components/ui/input";
import { Label } from "@/frontend/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/frontend/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useRouter } from "next/navigation";
import { UserService } from "@/frontend/services/user-service";
import { cn } from "@/frontend/lib/utils";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    role: "passenger" as "passenger" | "rider"
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      UserService.signup({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        role: formData.role
      });
      router.push("/dashboard");
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-950 relative overflow-hidden">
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
            <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">Create New Profile</p>
          </div>
        </div>

        <Card className="border-white/10 bg-slate-900/50 backdrop-blur-3xl shadow-[0_40px_80px_rgba(0,0,0,0.5)] overflow-hidden rounded-[2.5rem]">
          <CardHeader className="bg-primary/10 border-b border-white/5 pb-8 pt-8 px-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-primary/20 rounded-lg">
                <UserPlus className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-xl font-black text-white">Join the Community</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-8 px-8 pb-4">
            <form onSubmit={handleSignup} className="space-y-5">
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">I want to join as</Label>
                <RadioGroup 
                  defaultValue="passenger" 
                  className="grid grid-cols-2 gap-4"
                  onValueChange={(val) => setFormData({...formData, role: val as any})}
                >
                  <div className={cn(
                    "relative flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all cursor-pointer",
                    formData.role === 'passenger' ? "bg-primary/10 border-primary" : "bg-white/5 border-white/5 hover:bg-white/10"
                  )} onClick={() => setFormData({...formData, role: 'passenger'})}>
                    <User className={cn("h-6 w-6 mb-2", formData.role === 'passenger' ? "text-primary" : "text-slate-500")} />
                    <span className={cn("text-xs font-black uppercase tracking-tighter", formData.role === 'passenger' ? "text-white" : "text-slate-500")}>Passenger</span>
                    <RadioGroupItem value="passenger" className="sr-only" />
                  </div>
                  <div className={cn(
                    "relative flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all cursor-pointer",
                    formData.role === 'rider' ? "bg-primary/10 border-primary" : "bg-white/5 border-white/5 hover:bg-white/10"
                  )} onClick={() => setFormData({...formData, role: 'rider'})}>
                    <Car className={cn("h-6 w-6 mb-2", formData.role === 'rider' ? "text-primary" : "text-slate-500")} />
                    <span className={cn("text-xs font-black uppercase tracking-tighter", formData.role === 'rider' ? "text-white" : "text-slate-500")}>Driver</span>
                    <RadioGroupItem value="rider" className="sr-only" />
                  </div>
                </RadioGroup>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">First Name</Label>
                  <Input 
                    placeholder="John" 
                    className="h-14 bg-white/5 border-white/10 rounded-2xl text-white font-bold"
                    required
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Last Name</Label>
                  <Input 
                    placeholder="Doe" 
                    className="h-14 bg-white/5 border-white/10 rounded-2xl text-white font-bold"
                    required
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                  <Input 
                    type="email" 
                    placeholder="name@example.com" 
                    className="h-14 bg-white/5 border-white/10 rounded-2xl pl-12 text-white font-bold" 
                    required
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              <Button type="submit" className="w-full h-16 text-lg font-black rounded-2xl bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/20 mt-4" disabled={loading}>
                {loading ? <Loader2 className="h-6 w-6 animate-spin mr-2" /> : <Zap className="h-5 w-5 mr-2" />}
                SIGN UP
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-6 pb-10 px-8">
            <Link href="/login" className="w-full">
              <Button variant="outline" className="w-full h-14 border-white/10 text-white rounded-2xl font-bold hover:bg-white/5">Back to Login</Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
