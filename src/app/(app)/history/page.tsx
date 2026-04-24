import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Clock, ChevronRight, Star } from "lucide-react";
import Link from "next/link";

const history = [
  {
    id: "trip_001",
    date: "May 24, 2024",
    time: "10:30 AM",
    pickup: "Central Park West, NY",
    dropoff: "Times Square, NY",
    fare: "$14.50",
    status: "Completed",
    rating: 5,
    driver: "John S.",
    car: "Tesla Model 3"
  },
  {
    id: "trip_002",
    date: "May 22, 2024",
    time: "08:15 PM",
    pickup: "Brookly Heights, NY",
    dropoff: "LGA Airport",
    fare: "$45.00",
    status: "Completed",
    rating: 4,
    driver: "Sarah K.",
    car: "Toyota Camry"
  },
  {
    id: "trip_003",
    date: "May 20, 2024",
    time: "11:45 AM",
    pickup: "123 Broadway",
    dropoff: "Grand Central",
    fare: "$18.20",
    status: "Completed",
    rating: 5,
    driver: "Mike R.",
    car: "Honda Accord"
  }
];

export default function HistoryPage() {
  return (
    <div className="container max-w-2xl mx-auto p-4 sm:p-8 space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold text-primary">Ride History</h1>
        <p className="text-muted-foreground">Review your past trips and spending.</p>
      </div>

      <div className="space-y-4">
        {history.map((trip) => (
          <Card key={trip.id} className="border-none shadow-md hover:shadow-lg transition-shadow overflow-hidden">
            <CardHeader className="bg-muted/30 pb-3 flex flex-row items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" /> {trip.date} • <Clock className="h-3.5 w-3.5" /> {trip.time}
              </div>
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">{trip.status}</Badge>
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
                      <p className="font-semibold">{trip.dropoff}</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between border-t sm:border-t-0 sm:border-l pt-4 sm:pt-0 sm:pl-6">
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">{trip.fare}</p>
                    <div className="flex items-center gap-1 justify-end mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={cn("h-3 w-3 fill-current", i < trip.rating ? "text-yellow-400" : "text-muted")} />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-4">
                    <span>{trip.driver}</span>
                    <span>•</span>
                    <span>{trip.car}</span>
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

import { cn } from "@/lib/utils";