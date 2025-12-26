import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getMockUserId } from '@/lib/mock-auth';
import { transformProfileFromDb } from '@/lib/db-utils';

// GET /api/matches - Get current user's matches
export async function GET() {
  try {
    const userId = await getMockUserId();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Find all matches for this user
    const matches = await prisma.match.findMany({
      where: {
        OR: [
          { user1Id: userId },
          { user2Id: userId },
        ],
      },
      include: {
        user1: {
          include: { profile: true },
        },
        user2: {
          include: { profile: true },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    // Transform matches to include the matched user's profile
    const transformedMatches = matches.map(match => {
      const matchedUser = match.user1Id === userId ? match.user2 : match.user1;
      
      return {
        id: match.id,
        createdAt: match.createdAt,
        matchedUser: {
          id: matchedUser.id,
          email: matchedUser.email,
          profile: matchedUser.profile ? transformProfileFromDb(matchedUser.profile) : null,
        },
      };
    });

    return NextResponse.json({ matches: transformedMatches });
  } catch (error) {
    console.error('Error fetching matches:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
