
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Car, Shield, Clock, MapPin, ArrowRight, Zap, Trophy, Users } from "lucide-react";
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'landing-hero');

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <header className="px-6 h-20 flex items-center border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <Link className="flex items-center justify-center group" href="/">
          <div className="bg-primary p-2 rounded-xl group-hover:scale-110 transition-transform shadow-lg shadow-primary/20">
            <Car className="h-6 w-6 text-white" />
          </div>
          <span className="ml-3 text-2xl font-black tracking-tighter text-slate-900 italic">VOYAGE<span className="text-primary">.DRIVE</span></span>
        </Link>
        <nav className="ml-auto flex items-center gap-8">
          <Link className="text-sm font-bold text-slate-600 hover:text-primary transition-colors" href="/login">
            Driver Portal
          </Link>
          <Link href="/signup">
            <Button className="rounded-full px-8 h-12 font-bold shadow-xl shadow-primary/20">Join Fleet</Button>
          </Link>
        </nav>
      </header>
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-24 md:py-32 lg:py-40 bg-slate-950 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            {heroImage && (
              <Image 
                src={heroImage.imageUrl} 
                alt="Hero Background" 
                fill 
                className="object-cover"
                data-ai-hint="city night traffic"
              />
            )}
          </div>
          <div className="container px-6 relative z-10 mx-auto">
            <div className="flex flex-col items-center text-center space-y-10 max-w-5xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/20 border border-primary/30 px-6 py-2 text-xs font-black uppercase tracking-widest text-primary animate-pulse">
                <Zap className="h-4 w-4 fill-current" /> Empowering Drivers Worldwide
              </div>
              <h1 className="text-5xl font-black tracking-tighter sm:text-7xl md:text-8xl leading-[0.9]">
                DRIVE YOUR <span className="text-primary italic">FUTURE.</span>
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-slate-400 font-medium md:text-xl leading-relaxed">
                The ultimate terminal for professional drivers. Manage rides, optimize routes with AI, and track earnings in real-time.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center pt-6 w-full max-w-md">
                <Link href="/login" className="flex-1">
                  <Button size="lg" className="w-full bg-primary hover:bg-primary/90 h-16 text-xl font-black rounded-2xl shadow-2xl shadow-primary/30 group">
                    DRIVER LOGIN <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-2 transition-transform" />
                  </Button>
                </Link>
                <Link href="/signup" className="flex-1">
                  <Button size="lg" variant="outline" className="w-full border-white/20 text-white hover:bg-white hover:text-black h-16 text-xl font-black rounded-2xl transition-all">
                    JOIN THE FLEET
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="w-full py-12 bg-primary">
          <div className="container px-6 mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center text-white">
              <div className="space-y-1">
                <p className="text-4xl font-black italic">50K+</p>
                <p className="text-[10px] uppercase font-black tracking-widest opacity-60">Active Drivers</p>
              </div>
              <div className="space-y-1">
                <p className="text-4xl font-black italic">1M+</p>
                <p className="text-[10px] uppercase font-black tracking-widest opacity-60">Monthly Rides</p>
              </div>
              <div className="space-y-1">
                <p className="text-4xl font-black italic">4.9/5</p>
                <p className="text-[10px] uppercase font-black tracking-widest opacity-60">Driver Satisfaction</p>
              </div>
              <div className="space-y-1">
                <p className="text-4xl font-black italic">$24M</p>
                <p className="text-[10px] uppercase font-black tracking-widest opacity-60">Earnings Paid</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="w-full py-32">
          <div className="container px-6 mx-auto">
            <div className="flex flex-col md:flex-row gap-20 items-center">
              <div className="flex-1 space-y-10">
                <div className="space-y-4">
                  <h2 className="text-5xl font-black tracking-tighter italic leading-none">BUILT FOR <span className="text-primary">THE ROAD.</span></h2>
                  <p className="text-slate-500 font-medium text-lg leading-relaxed">
                    Voyage isn't just a ride-sharing app. It's a high-performance terminal designed specifically for drivers who demand the best tools.
                  </p>
                </div>
                
                <div className="space-y-8">
                  {[
                    { 
                      icon: Zap, 
                      title: "AI Route Pro", 
                      desc: "Skip traffic and construction automatically with our real-time neural engine." 
                    },
                    { 
                      icon: Trophy, 
                      title: "Max Earnings", 
                      desc: "Keep more of what you earn with our industry-leading low commission model." 
                    },
                    { 
                      icon: Shield, 
                      title: "Shield Protection", 
                      desc: "24/7 incident monitoring and instant emergency response for every trip." 
                    }
                  ].map((feature, i) => (
                    <div key={i} className="flex gap-6 items-start group">
                      <div className="bg-primary/10 p-4 rounded-2xl group-hover:bg-primary group-hover:text-white transition-all">
                        <feature.icon className="h-6 w-6" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-xl font-black italic">{feature.title}</h4>
                        <p className="text-slate-500 font-medium">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex-1 relative w-full aspect-square">
                <div className="absolute inset-0 bg-primary/5 rounded-[4rem] -rotate-6" />
                <div className="absolute inset-0 bg-slate-900 rounded-[4rem] shadow-2xl overflow-hidden border-8 border-white group">
                  <Image 
                    src="https://picsum.photos/seed/interface/800/800" 
                    alt="Driver Interface" 
                    fill 
                    className="object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
                    data-ai-hint="car dashboard"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                  <div className="absolute bottom-10 left-10 right-10 p-8 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center">
                        <Zap className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Live Optimization</p>
                        <p className="text-white font-bold">Fastest path selected</p>
                      </div>
                    </div>
                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-3/4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 text-white py-20 border-t border-white/5">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-xl">
                <Car className="h-6 w-6" />
              </div>
              <span className="text-2xl font-black italic tracking-tighter">VOYAGE<span className="text-primary">.DRIVE</span></span>
            </div>
            <p className="text-slate-500 text-sm font-medium">The most advanced platform for professional drivers to manage their business on the road.</p>
          </div>
          
          <div className="space-y-6">
            <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Resources</h5>
            <ul className="space-y-4 text-slate-400 font-bold text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">Driver Guide</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Safety Manual</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Earnings Report</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Company</h5>
            <ul className="space-y-4 text-slate-400 font-bold text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Newsletter</h5>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary flex-1" />
              <Button size="icon" className="rounded-xl"><ArrowRight className="h-4 w-4" /></Button>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest">© 2024 VOYAGE CONNECT INC. • ALL RIGHTS RESERVED</p>
          <div className="flex gap-8 text-slate-600 text-[10px] font-black uppercase tracking-widest">
            <Link href="#" className="hover:text-white">Terms</Link>
            <Link href="#" className="hover:text-white">Privacy</Link>
            <Link href="#" className="hover:text-white">Security</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
