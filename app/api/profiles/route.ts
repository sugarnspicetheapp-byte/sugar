import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getMockUserId } from '@/lib/mock-auth';
import { transformProfileFromDb, transformProfileToDb } from '@/lib/db-utils';

// GET /api/profiles - Get current user's profile
export async function GET() {
  try {
    const userId = await getMockUserId();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { profile: true },
    });

    if (!user || !user.profile) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
    }

    const profile = transformProfileFromDb(user.profile);
    
    return NextResponse.json({ profile, user: { id: user.id, email: user.email } });
  } catch (error) {
    console.error('Error fetching profile:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/profiles - Create profile for current user
export async function POST(request: NextRequest) {
  try {
    const userId = await getMockUserId();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    
    // Check if profile already exists
    const existingProfile = await prisma.profile.findUnique({
      where: { userId },
    });

    if (existingProfile) {
      return NextResponse.json({ error: 'Profile already exists' }, { status: 400 });
    }

    // Transform data for DB
    const profileData = transformProfileToDb(body);

    // Create profile
    const profile = await prisma.profile.create({
      data: {
        ...profileData,
        userId,
      },
    });

    return NextResponse.json({ profile: transformProfileFromDb(profile) }, { status: 201 });
  } catch (error) {
    console.error('Error creating profile:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PATCH /api/profiles - Update current user's profile
export async function PATCH(request: NextRequest) {
  try {
    const userId = await getMockUserId();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    
    // Transform data for DB
    const profileData = transformProfileToDb(body);

    // Update profile
    const profile = await prisma.profile.update({
      where: { userId },
      data: profileData,
    });

    return NextResponse.json({ profile: transformProfileFromDb(profile) });
  } catch (error) {
    console.error('Error updating profile:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
