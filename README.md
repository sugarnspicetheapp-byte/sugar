# Sugar - Modern Dating App

A modern, robust dating platform connecting people seeking mutually beneficial relationships. Built with Next.js, TypeScript, and PostgreSQL.

## Features

### MVP Features (Current)
- User authentication via Clerk
- Role-based profiles (Seeking / Providing)
- Advanced profile creation with photos, preferences, and lifestyle
- Browse and discover compatible matches
- Like/Pass swipe mechanism
- Mutual matching system
- Advanced filtering (age, location, preferences)

### Planned Features (Phase 2+)
- Real-time chat between matched users
- Financial verification
- Premium subscriptions
- Photo verification
- Push notifications
- Mobile apps (React Native)

## Tech Stack

### Core
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Pre-built accessible components

### Backend & Database
- **PostgreSQL** - Relational database
- **Prisma** - Type-safe ORM
- **Next.js API Routes** - Serverless backend

### Authentication & Storage
- **Clerk** - User authentication and management
- **Uploadthing** - Photo uploads and storage

### Utilities
- **Zod** - Runtime validation
- **React Hook Form** - Form handling
- **Zustand** - State management
- **Framer Motion** - Animations
- **date-fns** - Date utilities
- **Lucide React** - Icon library

## Project Structure

```
sugar-app/
├── app/                      # Next.js App Router
│   ├── (auth)/              # Authentication pages
│   │   ├── sign-in/
│   │   ├── sign-up/
│   │   └── onboarding/
│   ├── (app)/               # Protected app pages
│   │   ├── discover/        # Browse profiles
│   │   ├── matches/         # View mutual matches
│   │   └── profile/         # User profiles
│   ├── api/                 # API routes
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Landing page
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── ui/                  # shadcn/ui components
│   ├── profile/             # Profile-related components
│   ├── discover/            # Discovery/matching components
│   └── shared/              # Shared components
├── lib/                     # Utilities and helpers
│   ├── prisma.ts            # Prisma client
│   ├── utils.ts             # Utility functions
│   ├── constants.ts         # App constants
│   └── validations/         # Zod schemas
├── prisma/                  # Database schema and migrations
│   ├── schema.prisma        # Database models
│   └── seed.ts              # Seed data
├── public/                  # Static assets
└── types/                   # TypeScript type definitions
```

## Database Schema

### Core Models

**User** - Authentication and basic info (synced with Clerk)
- id, clerkId, email, timestamps

**Profile** - Detailed user profile
- Basic info: displayName, dateOfBirth, gender, role
- Content: bio, occupation, education, height
- Location: city, state, country, coordinates
- Photos: array of URLs, primaryPhoto
- Preferences: relationshipType, lifestyle, interests
- Sugar-specific: budgetRange, expectations
- Search preferences: age range, distance, gender preferences
- Privacy: isActive, isVisible, lastActive

**Like** - Like/Pass tracking
- fromUserId, toUserId, isLike (true = like, false = pass)

**Match** - Mutual matches
- user1Id, user2Id, createdAt

### Enums
- **Gender**: MALE, FEMALE, NON_BINARY, OTHER
- **UserRole**: SEEKING, PROVIDING
- **RelationType**: SHORT_TERM, LONG_TERM, CASUAL, EXCLUSIVE, OPEN
- **BudgetRange**: MINIMAL, MODERATE, GENEROUS, LUXURY, ULTRA_LUXURY

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
```bash
cd sugar-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/sugar_app"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL="/onboarding"
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL="/onboarding"

# Uploadthing
UPLOADTHING_SECRET="sk_live_..."
UPLOADTHING_APP_ID="..."

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

4. **Set up Clerk**
   - Create a Clerk account at https://clerk.com
   - Create a new application
   - Copy the API keys to `.env.local`
   - Configure authentication settings

5. **Set up Uploadthing**
   - Create an account at https://uploadthing.com
   - Create a new app
   - Copy the keys to `.env.local`

6. **Initialize database**
```bash
# Push schema to database
npm run db:push

# Run migrations (production)
npm run db:migrate

# Seed test data
npm run db:seed
```

7. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database commands
npm run db:push      # Push schema changes
npm run db:migrate   # Create and run migrations
npm run db:studio    # Open Prisma Studio (database GUI)
npm run db:seed      # Seed test data
```

## Key Features Explained

### User Roles

**Seeking** - Users looking for a sugar daddy/mama
- Focus on finding generous, successful partners
- Can specify expectations and preferences
- View profiles of "Providing" users

**Providing** - Users willing to be a sugar daddy/mama
- Can specify budget range for relationships
- View profiles of "Seeking" users
- Showcase success and lifestyle

### Matching Algorithm

The matching system works in two phases:

1. **Discovery** - Users browse profiles filtered by:
   - Compatible roles (Seeking ↔ Providing)
   - Age preferences
   - Location distance
   - Relationship type preferences
   - Activity status

2. **Mutual Matching** - When both users like each other:
   - A `Match` record is created
   - Users can see each other in their matches list
   - Future: Chat functionality unlocked

### Privacy & Safety

- Profile visibility toggle
- Age verification (18+ required)
- Location shown as city/state only (not exact coordinates)
- Email addresses never displayed publicly
- Account deactivation option
- Future: Photo verification, reporting, blocking

## Configuration

### shadcn/ui Components

To add new shadcn/ui components:

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add dialog
# etc.
```

### Tailwind Configuration

The project uses a custom color scheme optimized for dating apps:
- Primary: Pink/Rose gradient (`--primary`)
- Customizable via `tailwind.config.ts`

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository in Vercel
3. Configure environment variables
4. Deploy

### Database Hosting

Recommended options:
- **Neon** - Serverless PostgreSQL (generous free tier)
- **Supabase** - PostgreSQL with additional features
- **Railway** - Simple database hosting

## API Routes

### Profile Management
- `GET /api/profiles/[id]` - Get profile by ID
- `POST /api/profiles` - Create profile
- `PATCH /api/profiles/[id]` - Update profile
- `DELETE /api/profiles/[id]` - Delete profile

### Matching
- `GET /api/discover` - Get filtered profiles for discovery
- `POST /api/likes` - Create like/pass
- `GET /api/matches` - Get user's mutual matches

### Uploads
- `POST /api/upload` - Upload profile photos

## Security

### Implemented
- Clerk authentication with session management
- Input validation with Zod
- SQL injection protection via Prisma
- HTTPS enforcement in production
- Environment variable security

### Planned
- Rate limiting on API routes
- CSRF protection
- Content Security Policy headers
- Photo moderation
- User reporting system

## Performance

- Server components for minimal client JS
- Image optimization via next/image
- Database indexes on frequently queried fields
- Lazy loading for images
- Code splitting via Next.js

## Contributing

This is a private project. For questions or issues, contact the development team.

## License

Proprietary - All rights reserved

---

**Built with ❤️ for meaningful connections**
