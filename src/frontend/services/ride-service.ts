
/**
 * @fileOverview Ride Database Service
 * Handles ride data management within the frontend structure.
 */

export interface Ride {
  id: string;
  userId: string;
  destination: string;
  fare: string;
  customerName: string;
  status: 'pending' | 'accepted' | 'arriving' | 'active' | 'completed' | 'cancelled';
  createdAt: string;
  pickup: string;
  driverId?: string;
  driverName?: string;
}

export const RideService = {
  saveRide: async (ride: Ride) => {
    if (typeof window === 'undefined') return;
    const saved = JSON.parse(localStorage.getItem('voyage_rides') || '[]');
    const updated = [ride, ...saved];
    localStorage.setItem('voyage_rides', JSON.stringify(updated));
    return ride;
  },

  getRides: async (): Promise<Ride[]> => {
    if (typeof window === 'undefined') return [];
    return JSON.parse(localStorage.getItem('voyage_rides') || '[]');
  },

  updateRideStatus: async (rideId: string, status: Ride['status'], driverId?: string) => {
    if (typeof window === 'undefined') return;
    const saved = JSON.parse(localStorage.getItem('voyage_rides') || '[]');
    const updated = saved.map((r: Ride) => 
      r.id === rideId ? { ...r, status, driverId: driverId || r.driverId } : r
    );
    localStorage.setItem('voyage_rides', JSON.stringify(updated));
  },

  clearHistory: async () => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('voyage_rides');
  }
};
