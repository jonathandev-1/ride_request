
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Car, Shield, Clock, MapPin, ArrowRight, Star, CheckCircle } from "lucide-react";
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'landing-hero');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <Link className="flex items-center justify-center group" href="/">
          <div className="bg-primary p-1.5 rounded-lg group-hover:scale-110 transition-transform">
            <Car className="h-5 w-5 text-white" />
          </div>
          <span className="ml-2 text-xl font-extrabold tracking-tight text-primary">VoyageConnect</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-semibold hover:text-primary transition-colors" href="/auth/login">
            Login
          </Link>
          <Link href="/auth/signup">
            <Button size="sm" className="rounded-full px-6">Sign Up</Button>
          </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-20 md:py-32 lg:py-48 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 opacity-15">
            {heroImage && (
              <Image 
                src={heroImage.imageUrl} 
                alt="Hero Background" 
                fill 
                className="object-cover"
                data-ai-hint="city traffic"
              />
            )}
          </div>
          <div className="container px-4 md:px-6 relative z-10 mx-auto text-center">
            <div className="space-y-6 max-w-4xl mx-auto">
              <div className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium border border-white/20 mb-4 animate-bounce">
                🚀 Now with AI Route Optimization
              </div>
              <h1 className="text-4xl font-black tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                The Smartest Way to <span className="text-secondary">Get There.</span>
              </h1>
              <p className="mx-auto max-w-[700px] text-lg text-primary-foreground/90 md:text-xl leading-relaxed">
                Connect with professional drivers in real-time. VoyageConnect uses AI to find the fastest routes, saving you time and money.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/auth/signup">
                  <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 h-14 px-8 text-lg font-bold rounded-full w-full sm:w-auto">
                    Book a Ride Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/auth/login">
                  <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white hover:text-primary h-14 px-8 text-lg font-bold rounded-full w-full sm:w-auto">
                    Driver Login
                  </Button>
                </Link>
              </div>
            </div>
          </div>
          
          {/* Stats Bar */}
          <div className="container mx-auto px-4 mt-20 relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              <div className="text-center">
                <div className="text-3xl font-bold">10k+</div>
                <div className="text-xs uppercase tracking-widest opacity-70">Happy Riders</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">500+</div>
                <div className="text-xs uppercase tracking-widest opacity-70">Top Drivers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">4.9/5</div>
                <div className="text-xs uppercase tracking-widest opacity-70">Avg Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">15min</div>
                <div className="text-xs uppercase tracking-widest opacity-70">Avg Wait Time</div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-24 bg-slate-50">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-primary">Why Choose VoyageConnect?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">We provide the most reliable ride-sharing experience with a focus on safety, speed, and affordability.</p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { 
                  icon: Clock, 
                  title: "Instant Booking", 
                  desc: "One tap and your ride is on its way. No waiting, no hassle." 
                },
                { 
                  icon: Shield, 
                  title: "Vetted Drivers", 
                  desc: "Safety first. Every driver undergoes a rigorous background check." 
                },
                { 
                  icon: MapPin, 
                  title: "Smart Routing", 
                  desc: "Our AI avoids traffic jams and construction in real-time." 
                }
              ].map((feature, i) => (
                <Card key={i} className="border-none shadow-xl hover:scale-105 transition-transform duration-300">
                  <CardContent className="pt-8 pb-8 flex flex-col items-center text-center">
                    <div className="rounded-2xl bg-primary/10 p-4 mb-6">
                      <feature.icon className="text-primary h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t bg-white py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Car className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">VoyageConnect</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2024 VoyageConnect Inc. Built with ❤️ for travelers.</p>
          <div className="flex gap-6">
            <Link className="text-xs font-semibold hover:text-primary" href="#">Terms</Link>
            <Link className="text-xs font-semibold hover:text-primary" href="#">Privacy</Link>
            <Link className="text-xs font-semibold hover:text-primary" href="#">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
