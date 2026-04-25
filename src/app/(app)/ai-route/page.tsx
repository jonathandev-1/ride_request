"use client";

import { useState } from "react";
import { driverRouteOptimization, DriverRouteOptimizationOutput } from "@/ai/flows/driver-route-optimization-flow";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/frontend/components/ui/card";
import { Button } from "@/frontend/components/ui/button";
import { Input } from "@/frontend/components/ui/input";
import { Label } from "@/frontend/components/ui/label";
import { Textarea } from "@/frontend/components/ui/textarea";
import { Sparkles, MapPin, Navigation, Clock, AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
import { Badge } from "@/frontend/components/ui/badge";

export default function AIRoutePage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DriverRouteOptimizationOutput | null>(null);
  
  const [formData, setFormData] = useState({
    currentLocation: "",
    destination: "",
    currentTrafficConditions: "",
    roadClosures: "",
    estimatedArrivalTime: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.currentLocation || !formData.destination) return;

    setLoading(true);
    try {
      const optimization = await driverRouteOptimization(formData);
      setResult(optimization);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container max-w-4xl mx-auto p-4 sm:p-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary flex items-center gap-3">
            <Sparkles className="h-8 w-8 fill-current text-secondary" /> AI Route Pro
          </h1>
          <p className="text-muted-foreground">Optimize your driving efficiency with real-time AI analysis.</p>
        </div>
        <Badge className="w-fit bg-secondary/20 text-secondary border-secondary hover:bg-secondary/30 px-3 py-1" variant="outline">
          Driver Tool
        </Badge>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card className="border-none shadow-xl">
            <CardHeader>
              <CardTitle>Optimization Inputs</CardTitle>
              <CardDescription>Provide details about your current trip to get the best route.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Start Point</Label>
                  <Input 
                    placeholder="e.g., Downtown Metro Station" 
                    value={formData.currentLocation}
                    onChange={(e) => setFormData({...formData, currentLocation: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2"><Navigation className="h-4 w-4 text-primary" /> Destination</Label>
                  <Input 
                    placeholder="e.g., International Airport Terminal 1" 
                    value={formData.destination}
                    onChange={(e) => setFormData({...formData, destination: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Traffic Conditions (Optional)</Label>
                  <Input 
                    placeholder="e.g., Heavy rain, accident on I-95" 
                    value={formData.currentTrafficConditions}
                    onChange={(e) => setFormData({...formData, currentTrafficConditions: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Road Closures/Notes (Optional)</Label>
                  <Textarea 
                    placeholder="e.g., Main St bridge is closed for construction" 
                    value={formData.roadClosures}
                    onChange={(e) => setFormData({...formData, roadClosures: e.target.value})}
                    className="resize-none"
                  />
                </div>
                <Button className="w-full h-12 gap-2 text-lg shadow-lg shadow-primary/20" disabled={loading}>
                  {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
                  Generate Optimal Route
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {result ? (
            <Card className="border-none shadow-2xl bg-primary text-primary-foreground overflow-hidden animate-in fade-in slide-in-from-bottom-4">
              <CardHeader className="border-b border-white/10">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-secondary" /> Optimized Result
                  </CardTitle>
                  <Badge variant="outline" className="border-white/40 text-white flex gap-1 items-center">
                    <Clock className="h-3 w-3" /> {result.estimatedTravelTime}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-secondary mb-2">Step-by-Step Instructions</h4>
                  <div className="bg-white/10 rounded-xl p-4 whitespace-pre-line text-sm leading-relaxed">
                    {result.optimizedRoute}
                  </div>
                </div>

                {result.notes && (
                  <div className="bg-white/5 rounded-xl p-4 flex gap-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-400 shrink-0" />
                    <div className="text-sm">
                      <span className="font-bold text-yellow-400 block mb-1">Driver Warnings:</span>
                      <p className="opacity-90">{result.notes}</p>
                    </div>
                  </div>
                )}
                
                <Button variant="secondary" className="w-full shadow-lg" onClick={() => window.print()}>
                  Download Map Route
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="h-full border-dashed border-2 flex items-center justify-center text-center p-8">
              <div className="space-y-4 max-w-xs">
                <div className="bg-muted rounded-full w-16 h-16 flex items-center justify-center mx-auto">
                  <Navigation className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="font-bold text-lg">Awaiting Instructions</h3>
                <p className="text-sm text-muted-foreground">Fill in the journey details to see AI-optimized route suggestions here.</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}