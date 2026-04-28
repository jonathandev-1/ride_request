
"use client";

import { useEffect, useState } from "react";
import { Navigation, MapPin, Compass, MousePointer2, Circle, Activity } from "lucide-react";
import { cn } from "@/frontend/lib/utils";
import Image from "next/image";

interface MockMapProps {
  pickup?: string;
  destination?: string;
  progress?: number;
  onLocationSelect?: (type: 'pickup' | 'destination', label: string) => void;
}

export function MockMap({ pickup, destination, progress = 0, onLocationSelect }: MockMapProps) {
  const [mounted, setMounted] = useState(false);
  const [activeSelectType, setActiveSelectType] = useState<'pickup' | 'destination' | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleMapClick = () => {
    if (!activeSelectType || !onLocationSelect) return;
    const mockLocations = [
      "Kigali Heights", "Kacyiru Sector", "Downtown Hub", 
      "Gikondo Expo", "Nyabugogo Station", "Remera Corner"
    ];
    onLocationSelect(activeSelectType, mockLocations[Math.floor(Math.random() * mockLocations.length)]);
    setActiveSelectType(null);
  };

  if (!mounted) return <div className="w-full h-full bg-[#020617] animate-pulse" />;

  const isTripActive = progress > 0 && progress < 100;

  return (
    <div className="relative w-full h-full bg-[#070b14] flex items-center justify-center overflow-hidden">
      {/* Background Satellite Simulation */}
      <div className="absolute inset-0 z-0 cursor-crosshair" onClick={handleMapClick}>
        <Image 
          src="https://picsum.photos/seed/kigali8/1600/1000" 
          alt="Satellite Map" 
          fill 
          className={cn(
            "object-cover transition-all duration-1000 grayscale brightness-[0.2] contrast-125 scale-110",
            isTripActive && "brightness-[0.4] grayscale-0"
          )}
          data-ai-hint="satellite city"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,40,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(18,24,40,0.4)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* Spatially Rendered Markers */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Your Location */}
        <div className="absolute top-[45%] left-[35%] -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/40 blur-xl rounded-full animate-ping" />
            <div className="w-5 h-5 bg-primary rounded-full border-4 border-white shadow-[0_0_20px_rgba(59,130,246,0.8)] relative z-10" />
          </div>
        </div>

        {/* Pickup */}
        {pickup && (
          <div className="absolute top-[65%] left-[25%] -translate-x-1/2 -translate-y-1/2 animate-in zoom-in duration-500">
            <div className="relative">
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 glass px-4 py-2 rounded-2xl text-[10px] font-black text-white whitespace-nowrap border-primary/40">
                ALPHA: {pickup}
              </div>
              <div className="w-12 h-12 bg-primary rounded-[1.25rem] flex items-center justify-center border-4 border-white shadow-2xl rotate-45">
                <div className="w-2.5 h-2.5 bg-white rounded-full -rotate-45" />
              </div>
            </div>
          </div>
        )}

        {/* Destination */}
        {destination && (
          <div className="absolute top-[35%] left-[75%] -translate-x-1/2 -translate-y-1/2 animate-in zoom-in duration-700">
            <div className="relative">
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 glass px-4 py-2 rounded-2xl text-[10px] font-black text-secondary whitespace-nowrap border-secondary/40">
                OMEGA: {destination}
              </div>
              <div className="w-12 h-12 bg-secondary rounded-[1.25rem] flex items-center justify-center border-4 border-white shadow-2xl rotate-45">
                <MapPin className="h-5 w-5 text-white -rotate-45" />
              </div>
            </div>
          </div>
        )}

        {/* Route Visualization */}
        {pickup && destination && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
            <path 
              d="M 25% 65% Q 50% 50% 75% 35%" 
              stroke="url(#grad)" 
              strokeWidth="6" 
              fill="transparent" 
              strokeDasharray="12 12" 
              className={isTripActive ? "animate-[dash_30s_linear_infinite]" : ""}
            />
            <defs>
              <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--primary))" />
                <stop offset="100%" stopColor="hsl(var(--secondary))" />
              </linearGradient>
            </defs>
          </svg>
        )}
      </div>

      {/* Map Interactions HUD */}
      {!isTripActive && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-30 flex gap-4">
          <button 
            onClick={() => setActiveSelectType('pickup')}
            className={cn(
              "glass px-8 py-4 rounded-3xl font-black text-[10px] uppercase tracking-widest transition-all shadow-2xl",
              activeSelectType === 'pickup' ? "bg-primary border-primary text-white scale-105" : "text-white/60 hover:text-white"
            )}
          >
            <div className="flex items-center gap-3">
              <MousePointer2 className="h-4 w-4" /> Set Pickup
            </div>
          </button>
          <button 
            onClick={() => setActiveSelectType('destination')}
            className={cn(
              "glass px-8 py-4 rounded-3xl font-black text-[10px] uppercase tracking-widest transition-all shadow-2xl",
              activeSelectType === 'destination' ? "bg-secondary border-secondary text-white scale-105" : "text-white/60 hover:text-white"
            )}
          >
            <div className="flex items-center gap-3">
              <MousePointer2 className="h-4 w-4" /> Set Dest
            </div>
          </button>
        </div>
      )}

      {/* Live Signal Indicator */}
      <div className="absolute bottom-10 right-10 z-20">
        <div className="glass px-6 py-4 rounded-[2rem] flex items-center gap-4">
          <div className="relative">
            <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping absolute" />
            <div className="w-3 h-3 bg-emerald-500 rounded-full relative" />
          </div>
          <div className="text-right">
            <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Signal Locked</p>
            <p className="text-[10px] font-black text-white italic">GPS // 0.04ms</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes dash { to { stroke-dashoffset: -200; } }
      `}</style>
    </div>
  );
}
