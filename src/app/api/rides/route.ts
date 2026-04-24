
import { NextResponse } from 'next/server';
import { RideService } from '@/backend/services/ride-service';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, pickup, destination, fare } = body;

    if (!userId || !pickup || !destination) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const newRide = await RideService.createRide({ userId, pickup, destination, fare });
    return NextResponse.json(newRide, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');

  if (!userId) {
    return NextResponse.json({ error: 'userId is required' }, { status: 400 });
  }

  try {
    const rides = await RideService.getRidesByUser(userId);
    return NextResponse.json(rides);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
