
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader } from "@/frontend/components/ui/card";
import { Badge } from "@/frontend/components/ui/badge";
import { MapPin, Calendar, Star, Inbox, Car, Trash2, Loader2, Clock, Navigation } from "lucide-react";
import { cn } from "@/frontend/lib/utils";
import Link from "next/link";
import { Button } from "@/frontend/components/ui/button";
import { RideService, Ride } from "@/frontend/services/ride-service";

export default function HistoryPage() {
  const [rides, setRides] = useState<Ride[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const data = await RideService.getRides();
        // Filter to only show completed or relevant trips
        setRides(data || []);
      } catch (error) {
        console.error("Failed to fetch history:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchHistory();
  }, []);

  const clearHistory = async () => {
    await RideService.clearHistory();
    setRides([]);
  };

  if (loading) {
    return (
      <div className="container max-w-2xl mx-auto p-8 flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <Loader2 className="h-12 w-12 text-primary animate-spin" />
        <p className="text-sm font-bold uppercase tracking-widest text-slate-400">Loading Terminal Logs...</p>
      </div>
    );
  }

  return (
    <div className="container max-w-2xl mx-auto p-4 sm:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-primary italic tracking-tighter">Mission Logs</h1>
          <p className="text-muted-foreground text-sm font-medium">Review your past performance and earnings.</p>
        </div>
        {rides.length > 0 && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={clearHistory} 
            className="text-destructive hover:text-destructive hover:bg-destructive/10 rounded-xl font-bold uppercase text-[10px] tracking-widest"
          >
            <Trash2 className="h-4 w-4 mr-2" /> Wipe Terminal
          </Button>
        )}
      </div>

      {rides.length === 0 ? (
        <Card className="border-dashed border-2 py-20 flex flex-col items-center justify-center text-center space-y-6 bg-slate-50/50 rounded-[3rem]">
          <div className="bg-white p-6 rounded-[2rem] shadow-xl text-slate-300">
            <Inbox className="h-16 w-16" />
          </div>
          <div className="space-y-2 max-w-xs px-4">
            <h3 className="text-xl font-bold text-slate-900">No Missions Logged</h3>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              Your completed journeys will appear here once you initiate your first trip.
            </p>
          </div>
          <Link href="/dashboard">
            <Button className="rounded-full h-14 px-10 font-black uppercase tracking-widest gap-2 shadow-2xl shadow-primary/30">
              <Car className="h-5 w-5" /> Start New Mission
            </Button>
          </Link>
        </Card>
      ) : (
        <div className="grid gap-6 pb-20 sm:pb-8">
          {rides.map((trip) => (
            <Card key={trip.id} className="border-none shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group rounded-[2rem] bg-white">
              <CardHeader className="bg-slate-50 pb-3 flex flex-row items-center justify-between px-8 border-b border-slate-100">
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  <Calendar className="h-3.5 w-3.5" /> 
                  {new Date(trip.createdAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}
                  <Clock className="h-3.5 w-3.5 ml-2" />
                  {new Date(trip.createdAt).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                </div>
                <Badge className={cn(
                  "border-none uppercase text-[10px] font-black tracking-[0.1em] px-3 py-1",
                  trip.status === 'completed' ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700"
                )}>
                  {trip.status}
                </Badge>
              </CardHeader>
              <CardContent className="pt-8 px-8 pb-8">
                <div className="grid grid-cols-1 sm:grid-cols-[1fr,auto] gap-8">
                  <div className="space-y-6 relative">
                    {/* Visual Route Line */}
                    <div className="absolute left-[11px] top-3 bottom-3 w-[2px] bg-slate-100 group-hover:bg-primary/20 transition-colors" />
                    
                    <div className="flex items-start gap-5 relative z-10">
                      <div className="w-[24px] h-[24px] rounded-full bg-secondary flex items-center justify-center shrink-0 border-4 border-white shadow-sm">
                        <div className="w-2 h-2 rounded-full bg-white" />
                      </div>
                      <div className="text-sm">
                        <p className="font-black text-slate-400 text-[10px] uppercase tracking-widest mb-1">Pickup Point</p>
                        <p className="font-bold text-slate-900 leading-tight">{trip.pickup}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-5 relative z-10">
                      <div className="w-[24px] h-[24px] rounded-full bg-primary flex items-center justify-center shrink-0 border-4 border-white shadow-sm">
                        <MapPin className="h-3 w-3 text-white" />
                      </div>
                      <div className="text-sm">
                        <p className="font-black text-slate-400 text-[10px] uppercase tracking-widest mb-1">Target Destination</p>
                        <p className="font-bold text-slate-900 leading-tight">{trip.destination}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end justify-between border-t sm:border-t-0 sm:border-l pt-6 sm:pt-0 sm:pl-8 border-slate-100">
                    <div className="text-right">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Fare</p>
                      <p className="text-3xl font-black text-primary tracking-tighter leading-none italic">{trip.fare}</p>
                      <div className="flex items-center gap-1 justify-end mt-4 text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
