"use client";

import { MapPin, Navigation, User as UserIcon } from "lucide-react";
import { useEffect, useState } from "react";

export function MockMap() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-full bg-muted animate-pulse" />;

  return (
    <div className="relative w-full h-full overflow-hidden bg-slate-100 map-gradient">
      {/* Grid Pattern to look like a map */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#2841BD 1px, transparent 1px), linear-gradient(90deg, #2841BD 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
      
      {/* Mock Routes */}
      <svg className="absolute inset-0 w-full h-full">
        <path 
          d="M 100 200 Q 250 150 400 300 T 700 250" 
          fill="none" 
          stroke="rgba(40, 65, 189, 0.2)" 
          strokeWidth="8" 
          strokeLinecap="round" 
        />
        <path 
          d="M 50 100 Q 200 100 200 250 T 400 400" 
          fill="none" 
          stroke="rgba(71, 181, 235, 0.3)" 
          strokeWidth="6" 
          strokeLinecap="round" 
        />
      </svg>

      {/* Driver Pins */}
      <div className="absolute top-[20%] left-[30%] animate-bounce">
        <div className="bg-primary text-white p-2 rounded-full shadow-lg">
          <Navigation className="h-4 w-4 rotate-45" />
        </div>
      </div>
      <div className="absolute bottom-[30%] right-[25%] animate-pulse">
        <div className="bg-primary text-white p-2 rounded-full shadow-lg">
          <Navigation className="h-4 w-4 -rotate-90" />
        </div>
      </div>

      {/* User Location */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <div className="absolute inset-0 bg-secondary/30 animate-ping rounded-full" />
          <div className="relative bg-white p-3 rounded-full shadow-xl border-2 border-secondary">
            <UserIcon className="h-6 w-6 text-secondary fill-current" />
          </div>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute bottom-4 left-4 glass-card px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2">
        <MapPin className="h-3 w-3 text-primary" />
        Central Station Area
      </div>
    </div>
  );
}