/**
 * @fileOverview Backend Server Entry Point
 * Handles the communication between Frontend and Backend Services.
 * This simulates an API layer for the prototype.
 */

import { RideService } from './services/ride-service';
import { UserService } from './services/user-service';

/**
 * Simulates an API call with a realistic network delay.
 * @param {Function} callback - The service function to call.
 * @param {any} params - The parameters for the service function.
 * @param {number} delay - Simulated network latency in ms.
 */
const apiCall = async (callback, params = null, delay = 800) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const result = params ? callback(params) : callback();
      resolve(result);
    }, delay);
  });
};

export const Backend = {
  rides: {
    /**
     * API to fetch all completed rides.
     */
    async getHistory() {
      return apiCall(RideService.getRides);
    },

    /**
     * API to save a new ride mission.
     */
    async saveRide(rideData) {
      return apiCall(RideService.saveRide, rideData, 1200);
    },

    /**
     * API to clear all session history.
     */
    async clearAll() {
      return apiCall(RideService.clearHistory, null, 500);
    }
  },

  users: {
    /**
     * API to fetch driver profile.
     */
    async getProfile() {
      return apiCall(UserService.getProfile, null, 600);
    },

    /**
     * API to update profile information.
     */
    async updateProfile(data) {
      return apiCall(UserService.updateProfile, data, 1000);
    }
  }
};
