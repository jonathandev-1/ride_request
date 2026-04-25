/**
 * @fileOverview Backend Server Bridge
 * Iyi file ikora nka API Client ihuza Frontend na Server-side API Endpoints.
 */

export const Backend = {
  rides: {
    /**
     * API yo gusoma amateka y'ingendo (History)
     */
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

    /**
     * API yo kubika urugendo nshya
     */
    async saveRide(rideData) {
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

    /**
     * API yo gusiba amakuru yose (Clear History)
     */
    async clearAll() {
      // Iyi ishobora gukora nka DELETE request mu gihe kiri imbere
      localStorage.removeItem('voyage_rides');
      return { success: true };
    }
  },

  users: {
    /**
     * API yo gusoma profile y'umushoferi
     */
    async getProfile() {
      // Aha hashobora guhamagara /api/user/profile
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
