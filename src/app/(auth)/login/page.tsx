"use client";

import Link from "next/link";
import { Car, Mail, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-100 map-gradient">
      <div className="w-full max-w-[450px] space-y-6">
        <div className="flex flex-col items-center text-center space-y-2">
          <Link href="/" className="bg-primary p-3 rounded-2xl shadow-lg">
            <Car className="h-8 w-8 text-white" />
          </Link>
          <h1 className="text-3xl font-bold tracking-tight text-primary">VoyageConnect</h1>
          <p className="text-muted-foreground">Sign in to your account</p>
        </div>

        <Tabs defaultValue="passenger" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6 h-12">
            <TabsTrigger value="passenger" className="text-base">Passenger</TabsTrigger>
            <TabsTrigger value="rider" className="text-base">Rider</TabsTrigger>
          </TabsList>
          
          <Card className="border-none shadow-2xl overflow-hidden glass-card">
            <CardHeader className="bg-primary text-primary-foreground">
              <CardTitle>Welcome Back</CardTitle>
              <CardDescription className="text-primary-foreground/70">
                Enter your credentials to access your dashboard.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="email" type="email" placeholder="name@example.com" className="pl-10" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="password" type="password" placeholder="••••••••" className="pl-10" />
                </div>
              </div>
              <Link href="/dashboard" className="block w-full">
                <Button className="w-full h-12 text-lg shadow-lg">Login</Button>
              </Link>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4 pb-8">
              <div className="relative w-full">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-muted-foreground font-semibold">Or continue with</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 w-full">
                <Button variant="outline" className="w-full">Google</Button>
                <Button variant="outline" className="w-full">Apple</Button>
              </div>
            </CardFooter>
          </Card>
        </Tabs>

        <p className="text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="text-primary font-bold hover:underline">
            Sign up now
          </Link>
        </p>
      </div>
    </div>
  );
}
