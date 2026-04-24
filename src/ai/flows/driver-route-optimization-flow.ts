'use server';
/**
 * @fileOverview A Genkit flow for driver route optimization that suggests the most optimal route for a ride.
 *
 * - driverRouteOptimization - A function that handles the driver route optimization process.
 * - DriverRouteOptimizationInput - The input type for the driverRouteOptimization function.
 * - DriverRouteOptimizationOutput - The return type for the driverRouteOptimization function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DriverRouteOptimizationInputSchema = z.object({
  currentLocation: z.string().describe('The driver\'s current location (e.g., address or coordinates).'),
  destination: z.string().describe('The passenger\'s destination (e.g., address or coordinates).'),
  currentTrafficConditions: z
    .string()
    .optional()
    .describe('Current real-time traffic conditions (e.g., "heavy congestion on I-5 South").'),
  roadClosures: z
    .string()
    .optional()
    .describe('Any known road closures or diversions (e.g., "road closure on State St").'),
  estimatedArrivalTime: z
    .string()
    .optional()
    .describe('The desired or expected arrival time, if any, for optimization purposes.'),
});
export type DriverRouteOptimizationInput = z.infer<typeof DriverRouteOptimizationInputSchema>;

const DriverRouteOptimizationOutputSchema = z.object({
  optimizedRoute: z.string().describe('A step-by-step description of the most optimal route.'),
  estimatedTravelTime: z.string().describe('The estimated time of arrival for the optimized route.'),
  notes: z
    .string()
    .optional()
    .describe('Any additional notes or warnings regarding the route, such as traffic hotspots or alternative suggestions.'),
});
export type DriverRouteOptimizationOutput = z.infer<typeof DriverRouteOptimizationOutputSchema>;

export async function driverRouteOptimization(
  input: DriverRouteOptimizationInput
): Promise<DriverRouteOptimizationOutput> {
  return driverRouteOptimizationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'driverRouteOptimizationPrompt',
  input: {schema: DriverRouteOptimizationInputSchema},
  output: {schema: DriverRouteOptimizationOutputSchema},
  prompt: `You are an intelligent route optimization assistant for ride-sharing drivers. Your goal is to provide the most efficient and optimal route for a given ride, considering various real-time factors.

Based on the following information, suggest a detailed, step-by-step route, estimate the travel time, and include any relevant notes or warnings.

Current Location: {{{currentLocation}}}
Destination: {{{destination}}}

{{#if currentTrafficConditions}}
Real-time Traffic Conditions: {{{currentTrafficConditions}}}
{{/if}}

{{#if roadClosures}}
Known Road Closures/Diversions: {{{roadClosures}}}
{{/if}}

{{#if estimatedArrivalTime}}
Desired Estimated Arrival Time: {{{estimatedArrivalTime}}}
{{/if}}

Suggest the optimal route and provide the estimated travel time. Include any important notes or warnings that might affect the drive.`,
});

const driverRouteOptimizationFlow = ai.defineFlow(
  {
    name: 'driverRouteOptimizationFlow',
    inputSchema: DriverRouteOptimizationInputSchema,
    outputSchema: DriverRouteOptimizationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
