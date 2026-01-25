import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { setMockUserIdCookie } from '@/lib/mock-auth';
import { randomBytes } from 'crypto';

// POST /api/auth/register - Create a new user account
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json({ error: 'Email required' }, { status: 400 });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json({ error: 'User already exists' }, { status: 409 });
    }

    // Generate a mock clerkId for development
    const mockClerkId = `mock_${randomBytes(16).toString('hex')}`;

    // Create new user
    const user = await prisma.user.create({
      data: {
        email,
        clerkId: mockClerkId,
      },
    });

    // Set mock auth cookie and return response
    const response = NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        hasProfile: false,
      }
    }, { status: 201 });

    return setMockUserIdCookie(user.id, response);
  } catch (error) {
    console.error('Error in user registration:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    const errorStack = error instanceof Error ? error.stack : String(error);
    console.error('Error details:', { errorMessage, errorStack });
    return NextResponse.json({ 
      error: 'Internal server error',
      details: process.env.NODE_ENV === 'development' ? errorMessage : undefined
    }, { status: 500 });
  }
}
