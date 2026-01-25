import { NextRequest, NextResponse } from 'next/server';
import { clearMockAuthCookie } from '@/lib/mock-auth';

// POST /api/auth/logout - Log out the current user
export async function POST(request: NextRequest) {
  try {
    const response = NextResponse.json({ success: true });
    return clearMockAuthCookie(response);
  } catch (error) {
    console.error('Error logging out:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
