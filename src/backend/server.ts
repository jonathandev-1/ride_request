/**
 * @fileOverview Backend Entry Point
 * Exports all backend services to be used by the frontend.
 */

import { RideService } from './services/ride-service';
import { UserService } from './services/user-service';

export const Backend = {
  rides: RideService,
  users: UserService,
};
