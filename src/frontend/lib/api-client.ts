/**
 * @fileOverview Frontend API Client (Bridge)
 * Acts as the interface between components and server-side API endpoints.
 */

export const Backend = {
  rides: {
    async getHistory() {
      try {
        const response = await fetch('/api/history?userId=current_driver');
        if (!response.ok) throw new Error('Failed to fetch history');
        return await response.json();
      } catch (error) {
        console.error("API Error (History):", error);
        return [];
      }
    },

    async saveRide(rideData: any) {
      try {
        const response = await fetch('/api/rides', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: 'current_driver',
            ...rideData
          }),
        });
        if (!response.ok) throw new Error('Failed to save ride');
        return await response.json();
      } catch (error) {
        console.error("API Error (Save Ride):", error);
        throw error;
      }
    },

    async clearAll() {
      localStorage.removeItem('voyage_rides');
      return { success: true };
    }
  },

  users: {
    getProfile() {
      return {
        firstName: "Driver",
        lastName: "Partner",
        email: "driver@voyage.com",
        role: "Professional Driver",
        phone: "+250 788 000 000",
        rating: "4.95"
      };
    }
  }
};
