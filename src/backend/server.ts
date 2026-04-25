/**
 * @fileOverview Backend Entry Point
 * Exports all backend services to be used by the frontend.
 */

import { RideService } from './services/ride-service';

export const Backend = {
  rides: RideService,
  // Add more services here (e.g., users: UserService)
};
