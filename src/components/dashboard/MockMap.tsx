"use client";

import { useEffect, useState } from "react";
import { APIProvider, Map, Marker } from "@vis.gl/react-google-maps";
import { Navigation, MapPin, Compass, AlertCircle } from "lucide-react";

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";
const DEFAULT_CENTER = { lat: -1.9441, lng: 30.0619 }; // Kigali

interface MockMapProps {
  destination?: string;
  isSystemActive?: boolean;
}

export function MockMap({ destination, isSystemActive = true }: MockMapProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-full h-full bg-slate-900 animate-pulse" />;
  }

  if (!isSystemActive) {
    return (
      <div className="relative w-full h-full bg-slate-950 flex flex-col items-center justify-center p-8 text-center overflow-hidden">
        <div className="relative z-10 space-y-4">
          <div className="w-20 h-20 bg-destructive/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-destructive/30">
            <AlertCircle className="h-10 w-10 text-destructive" />
          </div>
          <h3 className="text-3xl font-black text-white tracking-tight italic uppercase">System Offline</h3>
          <p className="text-slate-500 max-w-xs mx-auto text-sm font-bold">
            THE TRACKING SYSTEM HAS BEEN DEACTIVATED BY THE ADMINISTRATOR.
          </p>
        </div>
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ff0000_1px,transparent_1px)] [background-size:20px_20px]" />
      </div>
    );
  }

  if (!API_KEY || API_KEY === "YOUR_API_KEY_HERE") {
    return (
      <div className="relative w-full h-full bg-[#0f172a] flex flex-col items-center justify-center p-8 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-20" 
          style={{ 
            backgroundImage: `radial-gradient(circle at 2px 2px, #3b82f6 1px, transparent 0)`,
            backgroundSize: '40px 40px' 
          }} 
        />
        
        <div className="relative z-10 bg-white/5 backdrop-blur-3xl p-10 rounded-[3rem] border border-white/10 shadow-2xl max-w-md">
          <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 rotate-12">
            <Navigation className="h-8 w-8 text-primary animate-pulse" />
          </div>
          <h3 className="text-2xl font-black text-white tracking-tight">
            {destination ? `Tracking to: ${destination}` : 'Ready for Dispatch'}
          </h3>
          <p className="text-slate-400 mt-4 text-sm leading-relaxed font-medium">
            Google Maps is initializing. Enter your API Key in .env to enable real-time satellite tracking and street view.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <div className="flex flex-col items-center">
               <div className="w-3 h-3 rounded-full bg-primary mb-2 shadow-[0_0_10px_#2841BD]" />
               <span className="text-[10px] text-slate-500 font-bold">START</span>
            </div>
            <div className="w-20 h-[2px] bg-slate-800 mt-1.5" />
            <div className="flex flex-col items-center">
               <div className={destination ? "w-3 h-3 rounded-full bg-secondary mb-2 shadow-[0_0_10px_#47B5EB]" : "w-3 h-3 rounded-full bg-slate-800 mb-2"} />
               <span className="text-[10px] text-slate-500 font-bold">DEST</span>
            </div>
          </div>
        </div>

        {/* Floating Icons */}
        <div className="absolute top-1/4 right-1/4 animate-float opacity-30">
          <MapPin className="h-12 w-12 text-primary" />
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
          mapId={"dark_mode_style"}
          className="w-full h-full"
        >
          <Marker position={DEFAULT_CENTER} label="You" />
          {destination && <Marker position={{ lat: -1.950, lng: 30.065 }} label="Dest" />}
        </Map>
        
        <div className="absolute bottom-6 left-6 z-10 bg-slate-900/90 backdrop-blur-md px-5 py-3 rounded-2xl text-[10px] font-black text-white flex items-center gap-3 shadow-2xl border border-white/10 tracking-widest uppercase">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          Voyage Live Signal
        </div>
      </div>
    </APIProvider>
  );
}
