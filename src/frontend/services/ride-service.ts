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
  status: 'pending' | 'active' | 'completed' | 'cancelled';
  createdAt: string;
  pickup: string;
}

export const RideService = {
  saveRide: async (ride: Ride) => {
    if (typeof window === 'undefined') return;
    const saved = JSON.parse(localStorage.getItem('voyage_rides') || '[]');
    const updated = [ride, ...saved];
    localStorage.setItem('voyage_rides', JSON.stringify(updated));
  },

  getRides: async (): Promise<Ride[]> => {
    if (typeof window === 'undefined') return [];
    return JSON.parse(localStorage.getItem('voyage_rides') || '[]');
  },

  clearHistory: async () => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('voyage_rides');
  }
};
