/**
 * @fileOverview User Service
 * Handles user profile, authentication simulation, and role management.
 */

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'passenger' | 'rider';
  phone: string;
  rating: string;
}

const STORAGE_KEY = 'voyage_user_profile';
const AUTH_KEY = 'voyage_logged_in';

export const UserService = {
  /**
   * Get the currently logged-in user from local storage.
   */
  getProfile: (): UserProfile | null => {
    if (typeof window === 'undefined') return null;
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    return JSON.parse(data);
  },

  /**
   * Simulate a signup process.
   */
  signup: (profile: Omit<UserProfile, 'id' | 'rating'>) => {
    const newProfile: UserProfile = {
      ...profile,
      id: Math.random().toString(36).substr(2, 9),
      rating: profile.role === 'rider' ? '5.0' : 'N/A'
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProfile));
    localStorage.setItem(AUTH_KEY, 'true');
    return newProfile;
  },

  /**
   * Simulate login.
   */
  login: (email: string, role: 'passenger' | 'rider') => {
    const existing = UserService.getProfile();
    if (existing && existing.email === email) {
      localStorage.setItem(AUTH_KEY, 'true');
      return existing;
    }
    // Create a default if not exists for demo
    const defaultProfile: UserProfile = {
      id: 'demo-user',
      firstName: role === 'rider' ? 'Driver' : 'Passenger',
      lastName: 'Partner',
      email: email,
      role: role,
      phone: '+250 788 000 000',
      rating: role === 'rider' ? '4.95' : 'N/A'
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProfile));
    localStorage.setItem(AUTH_KEY, 'true');
    return defaultProfile;
  },

  /**
   * Logout the user.
   */
  logout: () => {
    localStorage.removeItem(AUTH_KEY);
    // We keep the profile data but remove auth status for demo purposes
  },

  isAuthenticated: (): boolean => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(AUTH_KEY) === 'true';
  }
};
