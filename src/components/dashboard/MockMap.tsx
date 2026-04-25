
"use client";

import { useEffect, useState } from "react";
import { APIProvider, Map, Marker, useMap } from "@vis.gl/react-google-maps";
import { Navigation } from "lucide-react";

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";

// Default center (e.g., New York City)
const DEFAULT_CENTER = { lat: 40.7128, lng: -74.0060 };

export function MockMap() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-full h-full bg-slate-100 animate-pulse" />;
  }

  // If no API key is provided, we show a professional placeholder with instructions
  if (!API_KEY || API_KEY === "YOUR_API_KEY_HERE") {
    return (
      <div className="relative w-full h-full bg-slate-200 flex flex-col items-center justify-center p-8 text-center space-y-4">
        <div className="bg-white/50 backdrop-blur-md p-6 rounded-3xl border border-white/20 shadow-xl max-w-md">
          <Navigation className="h-12 w-12 text-primary mx-auto mb-4 animate-bounce" />
          <h3 className="text-xl font-bold text-primary">Google Maps Ready</h3>
          <p className="text-sm text-muted-foreground mt-2">
            To activate the real map, please add your Google Maps API Key to the <code>.env</code> file:
          </p>
          <div className="bg-primary/10 p-3 rounded-lg mt-4 font-mono text-xs text-primary break-all">
            NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key
          </div>
        </div>
        
        {/* Mock background pattern so it still looks like a map UI */}
        <div className="absolute inset-0 -z-10 opacity-10" style={{ backgroundImage: 'linear-gradient(#2841BD 1px, transparent 1px), linear-gradient(90deg, #2841BD 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
      </div>
    );
  }

  return (
    <APIProvider apiKey={API_KEY}>
      <div className="w-full h-full relative">
        <Map
          defaultCenter={DEFAULT_CENTER}
          defaultZoom={13}
          gestureHandling={'greedy'}
          disableDefaultUI={true}
          mapId={"bf51a910020faedc"} // Optional: your custom map style ID
          className="w-full h-full"
        >
          {/* Mock Driver Markers */}
          <Marker position={{ lat: 40.73, lng: -73.99 }} />
          <Marker position={{ lat: 40.70, lng: -74.01 }} />
          <Marker position={{ lat: 40.72, lng: -74.04 }} />
        </Map>
        
        {/* Floating overlays can still be added here */}
        <div className="absolute bottom-4 left-4 z-10 glass-card px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 shadow-lg">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Live Map Active
        </div>
      </div>
    </APIProvider>
  );
}
