
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Clock, Star, Inbox, Car } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HistoryPage() {
  const [rides, setRides] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load rides from local storage
    const savedRides = JSON.parse(localStorage.getItem('voyage_rides') || '[]');
    setRides(savedRides);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="container max-w-2xl mx-auto p-8 flex items-center justify-center min-h-[50vh]">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 bg-muted rounded-full" />
          <div className="h-4 w-32 bg-muted rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-2xl mx-auto p-4 sm:p-8 space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold text-primary">Ride History</h1>
        <p className="text-muted-foreground">Review your past trips and spending.</p>
      </div>

      {rides.length === 0 ? (
        <Card className="border-dashed border-2 py-20 flex flex-col items-center justify-center text-center space-y-6 bg-slate-50/50">
          <div className="bg-white p-6 rounded-[2rem] shadow-xl text-slate-300">
            <Inbox className="h-16 w-16" />
          </div>
          <div className="space-y-2 max-w-xs px-4">
            <h3 className="text-xl font-bold text-slate-900">No Trips Yet</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Your completed journeys will appear here once you take your first ride.
            </p>
          </div>
          <Link href="/dashboard">
            <Button className="rounded-full h-12 px-8 font-bold gap-2 shadow-xl shadow-primary/20">
              <Car className="h-5 w-5" /> Book Your First Ride
            </Button>
          </Link>
        </Card>
      ) : (
        <div className="grid gap-6">
          {rides.map((trip: any) => (
            <Card key={trip.id} className="border-none shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group">
              <CardHeader className="bg-muted/30 pb-3 flex flex-row items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                  <Calendar className="h-3.5 w-3.5" /> 
                  {new Date(trip.createdAt).toLocaleDateString()}
                </div>
                <Badge className={cn(
                  "border-none uppercase text-[10px] font-black tracking-widest",
                  trip.status === 'completed' || trip.status === 'arrived' ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700"
                )}>
                  {trip.status}
                </Badge>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 sm:grid-cols-[1fr,auto] gap-6">
                  <div className="space-y-6 relative">
                    <div className="absolute left-[11px] top-3 bottom-3 w-[2px] bg-slate-100 group-hover:bg-primary/20 transition-colors" />
                    <div className="flex items-start gap-4 relative z-10">
                      <div className="w-[24px] h-[24px] rounded-full bg-secondary flex items-center justify-center shrink-0 border-4 border-white shadow-sm">
                        <div className="w-2 h-2 rounded-full bg-white" />
                      </div>
                      <div className="text-sm">
                        <p className="font-bold text-slate-400 text-[10px] uppercase tracking-widest mb-1">Pickup</p>
                        <p className="font-bold text-slate-900 leading-tight">{trip.pickup}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 relative z-10">
                      <div className="w-[24px] h-[24px] rounded-full bg-primary flex items-center justify-center shrink-0 border-4 border-white shadow-sm">
                        <MapPin className="h-3 w-3 text-white" />
                      </div>
                      <div className="text-sm">
                        <p className="font-bold text-slate-400 text-[10px] uppercase tracking-widest mb-1">Destination</p>
                        <p className="font-bold text-slate-900 leading-tight">{trip.destination}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between border-t sm:border-t-0 sm:border-l pt-6 sm:pt-0 sm:pl-8">
                    <div className="text-right">
                      <p className="text-3xl font-black text-primary tracking-tighter leading-none">{trip.fare}</p>
                      <div className="flex items-center gap-1 justify-end mt-2 text-yellow-400">
                        <Star className="h-3 w-3 fill-current" />
                        <Star className="h-3 w-3 fill-current" />
                        <Star className="h-3 w-3 fill-current" />
                        <Star className="h-3 w-3 fill-current" />
                        <Star className="h-3 w-3 fill-current" />
                      </div>
                    </div>
                    <div className="text-xs font-bold text-slate-400 mt-4 flex items-center gap-2">
                      <span className="text-slate-900">{trip.driverName}</span>
                      <span className="opacity-40">•</span>
                      <span>{trip.carModel}</span>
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
