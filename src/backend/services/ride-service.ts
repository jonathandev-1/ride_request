/**
 * @fileOverview Ride Service
 * Manages ride data logic. Currently uses localStorage for prototype persistence.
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
  saveRide: (ride: Ride) => {
    try {
      const saved = JSON.parse(localStorage.getItem('voyage_rides') || '[]');
      localStorage.setItem('voyage_rides', JSON.stringify([ride, ...saved]));
    } catch (error) {
      console.error("Failed to save ride locally:", error);
    }
  },

  getRides: (): Ride[] => {
    try {
      return JSON.parse(localStorage.getItem('voyage_rides') || '[]');
    } catch (error) {
      console.error("Failed to fetch rides locally:", error);
      return [];
    }
  }
};
