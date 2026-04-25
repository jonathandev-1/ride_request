import { NextResponse } from 'next/server';
import { RideService } from '@/backend/services/ride-service';

/**
 * Handle GET - Gusoma amateka y'ingendo
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');

  if (!userId) {
    return NextResponse.json({ error: 'userId is required' }, { status: 400 });
  }

  try {
    // Database Query Simulation
    const rides = await RideService.getRides();
    return NextResponse.json(rides);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
