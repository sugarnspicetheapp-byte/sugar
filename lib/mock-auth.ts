// Mock authentication for development without Clerk
// In production, replace with actual Clerk authentication

import { cookies } from 'next/headers';

export async function getMockUserId(): Promise<string | null> {
  const cookieStore = await cookies();
  const mockUserId = cookieStore.get('mock_user_id')?.value;
  return mockUserId || null;
}

export async function setMockUserId(userId: string) {
  const cookieStore = await cookies();
  cookieStore.set('mock_user_id', userId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 1 week
  });
}

export async function clearMockAuth() {
  const cookieStore = await cookies();
  cookieStore.delete('mock_user_id');
}
