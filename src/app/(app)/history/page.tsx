
"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Clock, Star, Loader2 } from "lucide-react";
import { useUser, useFirestore, useCollection } from "@/firebase";
import { collection, query, where, orderBy } from "firebase/firestore";
import { cn } from "@/lib/utils";

export default function HistoryPage() {
  const { user } = useUser();
  const db = useFirestore();

  const historyQuery = user ? query(
    collection(db, "rides"),
    where("userId", "==", user.uid),
    orderBy("createdAt", "desc")
  ) : null;

  const { data: rides, loading } = useCollection(historyQuery);

  if (loading) {
    return (
      <div className="h-[80vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container max-w-2xl mx-auto p-4 sm:p-8 space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold text-primary">Ride History</h1>
        <p className="text-muted-foreground">Review your past trips and spending.</p>
      </div>

      <div className="space-y-4">
        {rides?.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No rides found yet. Start your journey today!
          </div>
        )}
        {rides?.map((trip: any) => (
          <Card key={trip.id} className="border-none shadow-md hover:shadow-lg transition-shadow overflow-hidden">
            <CardHeader className="bg-muted/30 pb-3 flex flex-row items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" /> 
                {trip.createdAt?.toDate().toLocaleDateString()}
              </div>
              <Badge className={cn(
                "border-none uppercase text-[10px]",
                trip.status === 'completed' ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
              )}>
                {trip.status}
              </Badge>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-[1fr,auto] gap-4">
                <div className="space-y-4 relative">
                  <div className="absolute left-2.5 top-2.5 bottom-2.5 w-0.5 bg-muted-foreground/10" />
                  <div className="flex items-start gap-4">
                    <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center shrink-0 z-10 mt-0.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>
                    <div className="text-sm">
                      <p className="font-medium text-muted-foreground text-[10px] uppercase tracking-wider">Pickup</p>
                      <p className="font-semibold">{trip.pickup}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center shrink-0 z-10 mt-0.5">
                      <MapPin className="h-3 w-3 text-white" />
                    </div>
                    <div className="text-sm">
                      <p className="font-medium text-muted-foreground text-[10px] uppercase tracking-wider">Dropoff</p>
                      <p className="font-semibold">{trip.destination}</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between border-t sm:border-t-0 sm:border-l pt-4 sm:pt-0 sm:pl-6">
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">{trip.fare}</p>
                    <div className="flex items-center gap-1 justify-end mt-1 text-yellow-400">
                      <Star className="h-3 w-3 fill-current" />
                      <Star className="h-3 w-3 fill-current" />
                      <Star className="h-3 w-3 fill-current" />
                      <Star className="h-3 w-3 fill-current" />
                      <Star className="h-3 w-3 fill-current" />
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground mt-4">
                    {trip.driverName} • {trip.carModel}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
