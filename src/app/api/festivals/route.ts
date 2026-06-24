import { NextResponse } from 'next/server';
import { fetchFestivals } from '@/lib/api';

export async function GET() {
  try {
    const data = await fetchFestivals();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error in festivals API route:', error);
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
