import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getMockUserId } from '@/lib/mock-auth';
import { transformProfileFromDb } from '@/lib/db-utils';
import { calculateDistance } from '@/lib/utils';

// GET /api/discover - Get filtered profiles for discovery
export async function GET(request: NextRequest) {
  try {
    const userId = await getMockUserId();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get current user's profile
    const currentUser = await prisma.user.findUnique({
      where: { id: userId },
      include: { profile: true },
    });

    if (!currentUser || !currentUser.profile) {
      // User exists but doesn't have a profile yet
      return NextResponse.json({ profiles: [], message: 'Please create your profile first' });
    }

    const myProfile = transformProfileFromDb(currentUser.profile);

    // Get profiles user has already liked/passed
    const myLikes = await prisma.like.findMany({
      where: { fromUserId: userId },
      select: { toUserId: true },
    });
    const likedUserIds = myLikes.map(like => like.toUserId);

    // Find compatible profiles
    // SEEKING users see PROVIDING users and vice versa
    const oppositeRole = myProfile.role === 'SEEKING' ? 'PROVIDING' : 'SEEKING';

    const allProfiles = await prisma.profile.findMany({
      where: {
        role: oppositeRole,
        isActive: true,
        isVisible: true,
        userId: {
          notIn: [...likedUserIds, userId], // Exclude already liked/passed and self
        },
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
          },
        },
      },
    });

    // Transform and filter by preferences
    const profiles = allProfiles
      .map(profile => ({
        ...transformProfileFromDb(profile),
        userId: profile.userId,
      }))
      .filter(profile => {
        // Age filter
        if (myProfile.preferredAgeMin || myProfile.preferredAgeMax) {
          const age = new Date().getFullYear() - new Date(profile.dateOfBirth).getFullYear();
          if (myProfile.preferredAgeMin && age < myProfile.preferredAgeMin) return false;
          if (myProfile.preferredAgeMax && age > myProfile.preferredAgeMax) return false;
        }

        // Distance filter
        if (myProfile.preferredDistance && myProfile.latitude && myProfile.longitude && profile.latitude && profile.longitude) {
          const distance = calculateDistance(
            myProfile.latitude,
            myProfile.longitude,
            profile.latitude,
            profile.longitude
          );
          if (distance > myProfile.preferredDistance) return false;
        }

        return true;
      });

    return NextResponse.json({ profiles });
  } catch (error) {
    console.error('Error fetching discovery profiles:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
