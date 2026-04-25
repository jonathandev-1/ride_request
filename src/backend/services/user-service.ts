/**
 * @fileOverview User Service
 * Handles user profile and authentication simulation logic.
 */

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  phone: string;
  rating: string;
}

export const UserService = {
  /**
   * Fetches the current driver's profile.
   */
  getProfile: (): UserProfile => {
    // In a real app, this would fetch from a database.
    // For this prototype, we return simulated data.
    return {
      firstName: "Driver",
      lastName: "Partner",
      email: "driver@voyage.com",
      role: "Professional Driver",
      phone: "+250 788 000 000",
      rating: "4.95"
    };
  },

  /**
   * Updates user session info (simulation).
   */
  updateProfile: (data: Partial<UserProfile>) => {
    console.log("Backend: Updating user profile with:", data);
    // Logic to save to storage could go here
  }
};
