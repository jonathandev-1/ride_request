"use client";

import { useEffect, useState } from "react";
import { APIProvider, Map, Marker } from "@vis.gl/react-google-maps";
import { Navigation, MapPin, Compass } from "lucide-react";

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";

// Default center: Kigali, Rwanda (or New York as fallback)
const DEFAULT_CENTER = { lat: -1.9441, lng: 30.0619 };

export function MockMap() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-full h-full bg-slate-900 animate-pulse" />;
  }

  // Fallback UI if no API Key
  if (!API_KEY || API_KEY === "YOUR_API_KEY_HERE") {
    return (
      <div className="relative w-full h-full bg-[#1e293b] flex flex-col items-center justify-center p-8 text-center overflow-hidden">
        {/* Animated Map Grid Background */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none" 
          style={{ 
            backgroundImage: `radial-gradient(circle at 2px 2px, #3b82f6 1px, transparent 0)`,
            backgroundSize: '40px 40px' 
          }} 
        />
        
        <div className="relative z-10 bg-white/10 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.3)] max-w-md transform transition-all hover:scale-105">
          <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-primary/30">
            <Navigation className="h-10 w-10 text-primary animate-pulse" />
          </div>
          <h3 className="text-2xl font-black text-white tracking-tight">Real-Time Navigation</h3>
          <p className="text-slate-400 mt-3 text-sm leading-relaxed">
            Google Maps integration is ready. Add your API Key to the environment variables to activate high-precision routing.
          </p>
          <div className="mt-6 p-4 bg-black/40 rounded-2xl font-mono text-[10px] text-blue-400 border border-blue-500/30 break-all select-all">
            NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key_here
          </div>
        </div>

        {/* Mock Markers for Visual Flair */}
        <div className="absolute top-1/4 left-1/4 animate-bounce">
          <div className="bg-primary p-2 rounded-full shadow-lg">
            <MapPin className="h-4 w-4 text-white" />
          </div>
        </div>
        <div className="absolute bottom-1/3 right-1/4 animate-float">
          <div className="bg-secondary p-2 rounded-full shadow-lg">
            <Compass className="h-4 w-4 text-white" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <APIProvider apiKey={API_KEY}>
      <div className="w-full h-full relative group">
        <Map
          defaultCenter={DEFAULT_CENTER}
          defaultZoom={14}
          gestureHandling={'greedy'}
          disableDefaultUI={true}
          mapId={"dark_mode_style"} // You can set a custom map style in Google Console
          className="w-full h-full"
        >
          {/* Mock Driver Markers */}
          <Marker position={{ lat: -1.945, lng: 30.062 }} />
          <Marker position={{ lat: -1.950, lng: 30.055 }} />
          <Marker position={{ lat: -1.940, lng: 30.070 }} />
        </Map>
        
        {/* Floating Controls Overlay */}
        <div className="absolute top-6 right-6 z-10 flex flex-col gap-2">
           <button className="bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-xl hover:bg-white transition-colors border border-slate-200">
             <Compass className="h-5 w-5 text-primary" />
           </button>
        </div>

        <div className="absolute bottom-6 left-6 z-10 bg-slate-900/90 backdrop-blur-md px-5 py-3 rounded-2xl text-xs font-bold text-white flex items-center gap-3 shadow-2xl border border-white/10">
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]" />
          VOYAGE LIVE RADAR
        </div>
      </div>
    </APIProvider>
  );
}
