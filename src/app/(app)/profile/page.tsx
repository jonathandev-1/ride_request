
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CreditCard, Shield, Bell, LogOut, ChevronRight, User, HelpCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const router = useRouter();

  const handleLogout = () => {
    router.push("/login");
  };

  const profile = {
    firstName: "Guest",
    lastName: "User",
    email: "guest@example.com",
    role: "Passenger",
    phone: "+1 (555) 123-4567",
    rating: "4.9"
  };

  return (
    <div className="container max-w-2xl mx-auto p-4 sm:p-8 space-y-6">
      <div className="flex items-center gap-6 mb-8">
        <Avatar className="h-24 w-24 border-4 border-white shadow-xl">
          <AvatarImage src={`https://picsum.photos/seed/guest/200/200`} alt="User" />
          <AvatarFallback>GU</AvatarFallback>
        </Avatar>
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-primary">
            {profile.firstName} {profile.lastName}
          </h1>
          <p className="text-muted-foreground uppercase text-xs font-black tracking-widest">
            {profile.role}
          </p>
          <div className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold w-fit flex items-center gap-1">
            ★ {profile.rating} Rating
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        <Card className="border-none shadow-md overflow-hidden">
          <CardHeader className="bg-primary/5 pb-3">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
              <User className="h-4 w-4" /> Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-muted-foreground text-[10px] uppercase font-bold">Email</Label>
                <p className="font-semibold">{profile.email}</p>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground text-[10px] uppercase font-bold">Phone</Label>
                <p className="font-semibold">{profile.phone}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-3">
          <h3 className="text-lg font-bold px-1">Settings</h3>
          <div className="grid gap-2">
            {[
              { label: "Payment Methods", icon: CreditCard, color: "text-blue-500", bg: "bg-blue-50" },
              { label: "Security & Privacy", icon: Shield, color: "text-green-500", bg: "bg-green-50" },
              { label: "Notification Settings", icon: Bell, color: "text-purple-500", bg: "bg-purple-50" },
              { label: "Help & Support", icon: HelpCircle, color: "text-orange-500", bg: "bg-orange-50" },
            ].map((item, i) => (
              <Button key={i} variant="ghost" className="w-full justify-start h-14 rounded-xl border-none shadow-sm bg-white hover:bg-muted group">
                <div className={cn("p-2 rounded-lg mr-3", item.bg)}>
                  <item.icon className={cn("h-5 w-5", item.color)} />
                </div>
                <span className="font-semibold text-foreground flex-1 text-left">{item.label}</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground opacity-50 group-hover:translate-x-1 transition-transform" />
              </Button>
            ))}
          </div>
        </div>

        <Button 
          variant="destructive" 
          className="w-full h-14 rounded-xl shadow-lg mt-6 gap-2"
          onClick={handleLogout}
        >
          <LogOut className="h-5 w-5" /> Logout
        </Button>
      </div>
    </div>
  );
}
