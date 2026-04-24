
/**
 * Backend Service Hub
 * This file acts as a central registry for backend services.
 * In Next.js, we don't need a standalone server.js like Express, 
 * but this helps organize logic.
 */

import { RideService } from './services/ride-service';

export const Backend = {
  rides: RideService,
  // Future services like UserService, DriverService can be added here
};
