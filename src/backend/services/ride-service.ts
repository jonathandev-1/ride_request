/**
 * @fileOverview Ride Database Service
 * Iyi serivisi ikora nka "Database Layer" icunga amakuru y'ingendo.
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
  /**
   * Kubika urugendo muri Database (LocalStorage simulation)
   */
  saveRide: async (ride: Ride) => {
    if (typeof window === 'undefined') {
      // Mu gihe uri kuri Server, aha wakoresha Database nyayo (Prisma/Firestore)
      return;
    }
    const saved = JSON.parse(localStorage.getItem('voyage_rides') || '[]');
    const updated = [ride, ...saved];
    localStorage.setItem('voyage_rides', JSON.stringify(updated));
  },

  /**
   * Gusoma ingendo zose muri Database
   */
  getRides: async (): Promise<Ride[]> => {
    if (typeof window === 'undefined') {
      return [];
    }
    return JSON.parse(localStorage.getItem('voyage_rides') || '[]');
  },

  /**
   * Gusiba amakuru yose
   */
  clearHistory: async () => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('voyage_rides');
  }
};
