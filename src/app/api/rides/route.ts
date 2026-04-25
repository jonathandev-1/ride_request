import { NextResponse } from 'next/server';
import { RideService } from '@/frontend/services/ride-service';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, destination, fare, pickup } = body;

    if (!userId || !destination || !fare) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const newRide = {
      id: Math.random().toString(36).substr(2, 9),
      userId,
      destination,
      fare,
      pickup: pickup || "Kigali Terminal",
      status: 'completed' as const,
      customerName: "Alice Keza",
      createdAt: new Date().toISOString()
    };

    await RideService.saveRide(newRide);

    return NextResponse.json(newRide, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
