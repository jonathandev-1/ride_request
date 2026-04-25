"use client";

import Link from "next/link";
import { Car, User, Mail, Lock, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-100 map-gradient">
      <div className="w-full max-w-[500px] space-y-6">
        <div className="flex flex-col items-center text-center space-y-2">
          <Link href="/" className="bg-primary p-3 rounded-2xl shadow-lg">
            <Car className="h-8 w-8 text-white" />
          </Link>
          <h1 className="text-3xl font-bold tracking-tight text-primary">VoyageConnect</h1>
          <p className="text-muted-foreground">Create your account</p>
        </div>

        <Card className="border-none shadow-2xl overflow-hidden glass-card">
          <CardHeader className="bg-primary text-primary-foreground">
            <CardTitle>Join VoyageConnect</CardTitle>
            <CardDescription className="text-primary-foreground/70">
              Reliable rides are just a few taps away.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="first-name">First Name</Label>
                <Input id="first-name" placeholder="John" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="last-name">Last Name</Label>
                <Input id="last-name" placeholder="Doe" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input id="email" type="email" placeholder="name@example.com" className="pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" className="pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input id="password" type="password" placeholder="••••••••" className="pl-10" />
              </div>
            </div>
            <div className="flex items-start space-x-2 pt-2">
              <Checkbox id="terms" className="mt-1" />
              <Label htmlFor="terms" className="text-xs text-muted-foreground leading-normal">
                I agree to the <Link href="#" className="text-primary hover:underline">Terms of Service</Link> and <Link href="#" className="text-primary hover:underline">Privacy Policy</Link>.
              </Label>
            </div>
            <Link href="/dashboard" className="block w-full pt-2">
              <Button className="w-full h-12 text-lg shadow-lg">Create Account</Button>
            </Link>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4 pb-8 border-t pt-6 bg-muted/30">
            <p className="text-center text-sm text-muted-foreground w-full">
              Already have an account?{" "}
              <Link href="/login" className="text-primary font-bold hover:underline">
                Sign in
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
