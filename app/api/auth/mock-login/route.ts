import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { setMockUserIdCookie } from '@/lib/mock-auth';

// POST /api/auth/mock-login - Mock login for development
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json({ error: 'Email required' }, { status: 400 });
    }

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email },
      include: { profile: true },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Set mock auth cookie and return response
    const response = NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        hasProfile: !!user.profile,
      }
    });

    return setMockUserIdCookie(user.id, response);
  } catch (error) {
    console.error('Error in mock login:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
