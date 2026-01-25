import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getMockUserId } from '@/lib/mock-auth';

// POST /api/likes - Create a like or pass
export async function POST(request: NextRequest) {
  try {
    const userId = await getMockUserId();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { toUserId, isLike } = body;

    if (!toUserId || typeof isLike !== 'boolean') {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    if (userId === toUserId) {
      return NextResponse.json({ error: 'Cannot like yourself' }, { status: 400 });
    }

    // Check if like already exists
    const existingLike = await prisma.like.findUnique({
      where: {
        fromUserId_toUserId: {
          fromUserId: userId,
          toUserId: toUserId,
        },
      },
    });

    if (existingLike) {
      // Update existing like
      await prisma.like.update({
        where: {
          fromUserId_toUserId: {
            fromUserId: userId,
            toUserId: toUserId,
          },
        },
        data: { isLike },
      });
    } else {
      // Create new like
      await prisma.like.create({
        data: {
          fromUserId: userId,
          toUserId: toUserId,
          isLike,
        },
      });
    }

    // Check if this creates a mutual match
    let isMatch = false;
    if (isLike) {
      // Check if the other user has liked this user
      const mutualLike = await prisma.like.findUnique({
        where: {
          fromUserId_toUserId: {
            fromUserId: toUserId,
            toUserId: userId,
          },
        },
      });

      if (mutualLike && mutualLike.isLike) {
        // Create match (ensure user1Id < user2Id for consistency)
        const user1Id = userId < toUserId ? userId : toUserId;
        const user2Id = userId < toUserId ? toUserId : userId;

        // Check if match already exists
        const existingMatch = await prisma.match.findUnique({
          where: {
            user1Id_user2Id: {
              user1Id,
              user2Id,
            },
          },
        });

        if (!existingMatch) {
          await prisma.match.create({
            data: {
              user1Id,
              user2Id,
            },
          });
        }

        isMatch = true;
      }
    }

    return NextResponse.json({ isMatch });
  } catch (error) {
    console.error('Error creating like:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
