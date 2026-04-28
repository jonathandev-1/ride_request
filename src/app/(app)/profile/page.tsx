"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/frontend/components/ui/card";
import { Button } from "@/frontend/components/ui/button";
import { Label } from "@/frontend/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/frontend/components/ui/avatar";
import { CreditCard, Shield, Bell, LogOut, ChevronRight, User, HelpCircle, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/frontend/lib/utils";
import { UserService, UserProfile } from "@/frontend/services/user-service";

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const userData = UserService.getProfile();
    setProfile(userData);
  }, []);

  const handleLogout = () => {
    UserService.logout();
    router.push("/login");
  };

  if (!profile) return null;

  return (
    <div className="container max-w-2xl mx-auto p-4 sm:p-8 space-y-6">
      <div className="flex items-center gap-6 mb-8">
        <Avatar className="h-24 w-24 border-4 border-white shadow-xl">
          <AvatarImage src={`https://picsum.photos/seed/${profile.id}/200/200`} alt="User" />
          <AvatarFallback>{profile.firstName[0]}{profile.lastName[0]}</AvatarFallback>
        </Avatar>
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-primary italic tracking-tighter">
            {profile.firstName} {profile.lastName}
          </h1>
          <p className="text-slate-500 uppercase text-[10px] font-black tracking-widest flex items-center gap-2">
            {profile.role === 'rider' ? 'Professional Driver' : 'Passenger Account'} 
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Active
          </p>
          {profile.role === 'rider' && (
            <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-black w-fit flex items-center gap-1 mt-2">
              <Star className="h-3 w-3 fill-current" /> {profile.rating} PERFORMANCE RATING
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-4">
        <Card className="border-none shadow-md overflow-hidden bg-white">
          <CardHeader className="bg-slate-50 pb-3 border-b">
            <CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2">
              <User className="h-4 w-4 text-primary" /> Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-1">
                <Label className="text-slate-400 text-[10px] uppercase font-black tracking-widest">Email Address</Label>
                <p className="font-bold text-slate-900">{profile.email}</p>
              </div>
              <div className="space-y-1">
                <Label className="text-slate-400 text-[10px] uppercase font-black tracking-widest">Phone Number</Label>
                <p className="font-bold text-slate-900">{profile.phone || '+250 788 000 000'}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-3">
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 px-1 mt-4">Account Settings</h3>
          <div className="grid gap-2">
            {[
              { label: profile.role === 'rider' ? "Earnings & Payments" : "Payment Methods", icon: CreditCard, color: "text-blue-500", bg: "bg-blue-50" },
              { label: "Safety & Privacy", icon: Shield, color: "text-emerald-500", bg: "bg-emerald-50" },
              { label: "Notifications", icon: Bell, color: "text-purple-500", bg: "bg-purple-50" },
              { label: "Support Center", icon: HelpCircle, color: "text-orange-500", bg: "bg-orange-50" },
            ].map((item, i) => (
              <Button key={i} variant="ghost" className="w-full justify-start h-16 rounded-2xl border-none shadow-sm bg-white hover:bg-slate-50 group px-4">
                <div className={cn("p-2.5 rounded-xl mr-4", item.bg)}>
                  <item.icon className={cn("h-5 w-5", item.color)} />
                </div>
                <span className="font-bold text-slate-700 flex-1 text-left">{item.label}</span>
                <ChevronRight className="h-4 w-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
              </Button>
            ))}
          </div>
        </div>

        <Button 
          variant="destructive" 
          className="w-full h-16 rounded-2xl shadow-xl shadow-destructive/20 mt-8 gap-2 font-black uppercase tracking-widest"
          onClick={handleLogout}
        >
          <LogOut className="h-5 w-5" /> TERMINATE SESSION
        </Button>
      </div>
    </div>
  );
}
