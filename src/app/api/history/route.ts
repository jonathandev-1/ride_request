
import { NextResponse } from 'next/server';
import { RideService } from '@/backend/services/ride-service';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');

  if (!userId) {
    return NextResponse.json({ error: 'userId is required' }, { status: 400 });
  }

  try {
    const rides = await RideService.getRidesByUser(userId);
    // Filter for completed rides only for history
    const history = rides.filter(ride => ride.status === 'completed');
    return NextResponse.json(history);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
