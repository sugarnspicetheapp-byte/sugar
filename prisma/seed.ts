import { PrismaClient, Gender, UserRole, RelationType, BudgetRange } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // Clean up existing data
  await prisma.match.deleteMany();
  await prisma.like.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();

  console.log("✨ Cleared existing data");

  // Create test users and profiles
  const users = [
    {
      clerkId: "user_test_seeking_1",
      email: "emma.seeking@example.com",
      profile: {
        displayName: "Emma",
        dateOfBirth: new Date("1998-03-15"),
        gender: Gender.FEMALE,
        role: UserRole.SEEKING,
        bio: "Ambitious marketing professional looking for a genuine connection with someone who values growth and adventure. Love traveling, fine dining, and meaningful conversations.",
        occupation: "Marketing Manager",
        education: "MBA",
        height: 168,
        city: "New York",
        state: "NY",
        latitude: 40.7128,
        longitude: -74.006,
        photos: JSON.stringify([
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
          "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
        ]),
        primaryPhoto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
        relationshipType: JSON.stringify([RelationType.LONG_TERM, RelationType.EXCLUSIVE]),
        lifestyle: JSON.stringify(["Travel", "Fine Dining", "Fashion", "Fitness"]),
        interests: JSON.stringify(["Yoga", "Photography", "Wine Tasting"]),
        expectations: "Looking for a mature, successful partner who can provide mentorship and support my ambitions.",
        preferredGender: JSON.stringify([Gender.MALE]),
        preferredAgeMin: 35,
        preferredAgeMax: 55,
        preferredDistance: 50,
        preferredRelationType: JSON.stringify([RelationType.LONG_TERM]),
        isActive: true,
        isVisible: true,
      },
    },
    {
      clerkId: "user_test_providing_1",
      email: "james.providing@example.com",
      profile: {
        displayName: "James",
        dateOfBirth: new Date("1975-07-22"),
        gender: Gender.MALE,
        role: UserRole.PROVIDING,
        bio: "Successful entrepreneur and investor. Enjoy the finer things in life and looking to share experiences with someone special. I value authenticity and intellectual connection.",
        occupation: "CEO",
        education: "Harvard MBA",
        height: 183,
        city: "New York",
        state: "NY",
        latitude: 40.7589,
        longitude: -73.9851,
        photos: JSON.stringify([
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
        ]),
        primaryPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
        relationshipType: JSON.stringify([RelationType.LONG_TERM, RelationType.EXCLUSIVE]),
        lifestyle: JSON.stringify(["Travel", "Fine Dining", "Golf", "Sailing"]),
        interests: JSON.stringify(["Business", "Art Collecting", "Wine"]),
        budgetRange: BudgetRange.LUXURY,
        expectations: "Seeking a genuine connection with someone ambitious and intellectually curious.",
        preferredGender: JSON.stringify([Gender.FEMALE]),
        preferredAgeMin: 25,
        preferredAgeMax: 35,
        preferredDistance: 50,
        preferredRelationType: JSON.stringify([RelationType.LONG_TERM]),
        isActive: true,
        isVisible: true,
      },
    },
    {
      clerkId: "user_test_seeking_2",
      email: "alex.seeking@example.com",
      profile: {
        displayName: "Alex",
        dateOfBirth: new Date("1996-11-08"),
        gender: Gender.NON_BINARY,
        role: UserRole.SEEKING,
        bio: "Creative soul and aspiring artist. Looking for someone who appreciates art, culture, and supports my creative journey. Open-minded and adventurous.",
        occupation: "Artist",
        education: "BFA",
        height: 175,
        city: "Los Angeles",
        state: "CA",
        latitude: 34.0522,
        longitude: -118.2437,
        photos: JSON.stringify([
          "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6",
        ]),
        primaryPhoto: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6",
        relationshipType: JSON.stringify([RelationType.CASUAL, RelationType.OPEN]),
        lifestyle: JSON.stringify(["Art", "Music", "Travel", "Wellness"]),
        interests: JSON.stringify(["Painting", "Poetry", "Meditation"]),
        expectations: "Seeking mentorship and support while building my art career.",
        preferredGender: JSON.stringify([Gender.MALE, Gender.FEMALE, Gender.NON_BINARY]),
        preferredAgeMin: 30,
        preferredAgeMax: 60,
        preferredDistance: 100,
        preferredRelationType: JSON.stringify([RelationType.CASUAL, RelationType.OPEN]),
        isActive: true,
        isVisible: true,
      },
    },
    {
      clerkId: "user_test_providing_2",
      email: "sophia.providing@example.com",
      profile: {
        displayName: "Sophia",
        dateOfBirth: new Date("1978-05-12"),
        gender: Gender.FEMALE,
        role: UserRole.PROVIDING,
        bio: "Tech executive and philanthropist. I've built my success and want to share it with someone who appreciates the journey. Love mentoring and empowering others.",
        occupation: "CTO",
        education: "PhD Computer Science",
        height: 170,
        city: "San Francisco",
        state: "CA",
        latitude: 37.7749,
        longitude: -122.4194,
        photos: JSON.stringify([
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2",
        ]),
        primaryPhoto: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2",
        relationshipType: JSON.stringify([RelationType.LONG_TERM]),
        lifestyle: JSON.stringify(["Technology", "Travel", "Fine Dining", "Wellness"]),
        interests: JSON.stringify(["AI", "Philanthropy", "Hiking"]),
        budgetRange: BudgetRange.GENEROUS,
        expectations: "Looking for an intelligent, driven partner to share experiences with.",
        preferredGender: JSON.stringify([Gender.MALE, Gender.FEMALE, Gender.NON_BINARY]),
        preferredAgeMin: 25,
        preferredAgeMax: 40,
        preferredDistance: 75,
        preferredRelationType: JSON.stringify([RelationType.LONG_TERM]),
        isActive: true,
        isVisible: true,
      },
    },
    {
      clerkId: "user_test_seeking_3",
      email: "marcus.seeking@example.com",
      profile: {
        displayName: "Marcus",
        dateOfBirth: new Date("1995-09-30"),
        gender: Gender.MALE,
        role: UserRole.SEEKING,
        bio: "Graduate student and fitness enthusiast. Balancing academics with personal growth. Looking for someone who can provide guidance and support.",
        occupation: "Graduate Student",
        education: "MS in Progress",
        height: 180,
        city: "Chicago",
        state: "IL",
        latitude: 41.8781,
        longitude: -87.6298,
        photos: JSON.stringify([
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
        ]),
        primaryPhoto: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
        relationshipType: JSON.stringify([RelationType.SHORT_TERM, RelationType.CASUAL]),
        lifestyle: JSON.stringify(["Fitness", "Sports", "Travel"]),
        interests: JSON.stringify(["Basketball", "Cooking", "Reading"]),
        expectations: "Seeking mentorship and experiences to grow personally and professionally.",
        preferredGender: JSON.stringify([Gender.FEMALE]),
        preferredAgeMin: 30,
        preferredAgeMax: 50,
        preferredDistance: 25,
        preferredRelationType: JSON.stringify([RelationType.SHORT_TERM, RelationType.CASUAL]),
        isActive: true,
        isVisible: true,
      },
    },
  ];

  // Create users with profiles
  for (const userData of users) {
    const { profile, ...userInfo } = userData;
    await prisma.user.create({
      data: {
        ...userInfo,
        profile: {
          create: profile,
        },
      },
    });
    console.log(`✅ Created user: ${profile.displayName}`);
  }

  // Create some likes and matches
  const allUsers = await prisma.user.findMany({
    include: { profile: true },
  });

  // Emma likes James (mutual match)
  await prisma.like.create({
    data: {
      fromUserId: allUsers[0].id,
      toUserId: allUsers[1].id,
      isLike: true,
    },
  });

  // James likes Emma back (creates match)
  await prisma.like.create({
    data: {
      fromUserId: allUsers[1].id,
      toUserId: allUsers[0].id,
      isLike: true,
    },
  });

  // Create the match
  await prisma.match.create({
    data: {
      user1Id: allUsers[0].id,
      user2Id: allUsers[1].id,
    },
  });

  console.log("💝 Created mutual match between Emma and James");

  // Sophia likes Alex
  await prisma.like.create({
    data: {
      fromUserId: allUsers[3].id,
      toUserId: allUsers[2].id,
      isLike: true,
    },
  });

  // Alex passes on Marcus
  await prisma.like.create({
    data: {
      fromUserId: allUsers[2].id,
      toUserId: allUsers[4].id,
      isLike: false,
    },
  });

  console.log("👍 Created sample likes");

  const stats = {
    users: await prisma.user.count(),
    profiles: await prisma.profile.count(),
    likes: await prisma.like.count(),
    matches: await prisma.match.count(),
  };

  console.log("\n📊 Seed Summary:");
  console.log(`   Users: ${stats.users}`);
  console.log(`   Profiles: ${stats.profiles}`);
  console.log(`   Likes: ${stats.likes}`);
  console.log(`   Matches: ${stats.matches}`);
  console.log("\n🎉 Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
