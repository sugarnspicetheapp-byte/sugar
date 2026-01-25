// Mock authentication for development without Clerk
// In production, replace with actual Clerk authentication

import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function getMockUserId(): Promise<string | null> {
  const cookieStore = await cookies();
  const mockUserId = cookieStore.get('mock_user_id')?.value;
  return mockUserId || null;
}

// For use in API routes - returns a NextResponse with the cookie set
export function setMockUserIdCookie(userId: string, response?: NextResponse): NextResponse {
  const res = response || NextResponse.json({});
  res.cookies.set('mock_user_id', userId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 1 week
  });
  return res;
}

// For use in Server Components (deprecated, use setMockUserIdCookie in API routes)
export async function setMockUserId(userId: string) {
  const cookieStore = await cookies();
  cookieStore.set('mock_user_id', userId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 1 week
  });
}

// For use in API routes - returns a NextResponse with the cookie deleted
export function clearMockAuthCookie(response?: NextResponse): NextResponse {
  const res = response || NextResponse.json({});
  res.cookies.delete('mock_user_id');
  return res;
}

// For use in Server Components (deprecated, use clearMockAuthCookie in API routes)
export async function clearMockAuth() {
  const cookieStore = await cookies();
  cookieStore.delete('mock_user_id');
}
