import { NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';
import { DICTIONARY_QUERY } from '@/sanity/lib/queries';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const entries = await client.fetch(DICTIONARY_QUERY);
    return NextResponse.json({ data: entries, error: null });
  } catch (error) {
    console.error('Error fetching dictionary entries:', error);
    return NextResponse.json(
      { 
        data: null, 
        error: error instanceof Error ? error.message : 'Failed to fetch entries' 
      },
      { status: 500 }
    );
  }
}