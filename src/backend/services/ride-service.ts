/**
 * @fileOverview Ride Service
 * Handles the business logic for rides.
 */

export interface Ride {
  id: string;
  destination: string;
  fare: string;
  customerName: string;
  status: 'pending' | 'active' | 'completed' | 'cancelled';
  createdAt: string;
  pickup: string;
}

export const RideService = {
  /**
   * Saves a new ride to the persistent storage (localStorage for prototype).
   */
  saveRide: (ride: Ride) => {
    try {
      if (typeof window === 'undefined') return;
      const saved = JSON.parse(localStorage.getItem('voyage_rides') || '[]');
      const updated = [ride, ...saved];
      localStorage.setItem('voyage_rides', JSON.stringify(updated));
    } catch (error) {
      console.error("Backend Error: Failed to save ride:", error);
    }
  },

  /**
   * Fetches all rides from storage.
   */
  getRides: (): Ride[] => {
    try {
      if (typeof window === 'undefined') return [];
      return JSON.parse(localStorage.getItem('voyage_rides') || '[]');
    } catch (error) {
      console.error("Backend Error: Failed to fetch rides:", error);
      return [];
    }
  },

  /**
   * Clears ride history (Admin/Debug tool).
   */
  clearHistory: () => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('voyage_rides');
  }
};
