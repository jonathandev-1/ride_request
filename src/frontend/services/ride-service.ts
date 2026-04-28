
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
  /**
   * Saves a new ride or updates an existing one in the history.
   */
  saveRide: async (ride: Ride) => {
    if (typeof window === 'undefined') return;
    const saved = JSON.parse(localStorage.getItem('voyage_rides') || '[]');
    
    // Check if ride already exists to update it, or add as new
    const index = saved.findIndex((r: Ride) => r.id === ride.id);
    let updated;
    if (index >= 0) {
      updated = [...saved];
      updated[index] = ride;
    } else {
      updated = [ride, ...saved];
    }
    
    localStorage.setItem('voyage_rides', JSON.stringify(updated));
    return ride;
  },

  /**
   * Fetches all rides from history.
   */
  getRides: async (): Promise<Ride[]> => {
    if (typeof window === 'undefined') return [];
    return JSON.parse(localStorage.getItem('voyage_rides') || '[]');
  },

  /**
   * Updates specific ride status and persists it.
   */
  updateRideStatus: async (rideId: string, status: Ride['status'], extraData: Partial<Ride> = {}) => {
    if (typeof window === 'undefined') return;
    const saved = JSON.parse(localStorage.getItem('voyage_rides') || '[]');
    const updated = saved.map((r: Ride) => 
      r.id === rideId ? { ...r, ...extraData, status } : r
    );
    localStorage.setItem('voyage_rides', JSON.stringify(updated));
  },

  /**
   * Clears all history logs.
   */
  clearHistory: async () => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('voyage_rides');
  }
};
