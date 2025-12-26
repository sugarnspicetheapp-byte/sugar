# Development Guide

## Development Workflow

### Setting Up Your Environment

1. **Install dependencies**
```bash
npm install
```

2. **Set up environment variables**
Copy `.env.example` to `.env.local` and fill in your credentials

3. **Start Prisma Studio** (optional, for database GUI)
```bash
npm run db:studio
```

4. **Start development server**
```bash
npm run dev
```

## Code Standards

### TypeScript

- Use strict TypeScript mode
- Define types for all props and function parameters
- Use Prisma-generated types where possible
- Avoid `any` type

Example:
```typescript
import { Profile } from "@prisma/client";

interface ProfileCardProps {
  profile: Profile;
  onLike: (profileId: string) => void;
}

export function ProfileCard({ profile, onLike }: ProfileCardProps) {
  // component code
}
```

### React Components

- Use functional components with hooks
- Prefer server components (default in App Router)
- Use "use client" directive only when necessary
- Keep components small and focused

**Server Component** (default):
```typescript
// app/discover/page.tsx
import { prisma } from "@/lib/prisma";

export default async function DiscoverPage() {
  const profiles = await prisma.profile.findMany();
  return <div>{/* render profiles */}</div>;
}
```

**Client Component** (when needed):
```typescript
// components/profile/ProfileCard.tsx
"use client";

import { useState } from "react";

export function ProfileCard() {
  const [liked, setLiked] = useState(false);
  return <div>{/* interactive UI */}</div>;
}
```

### Naming Conventions

- **Files**: PascalCase for components (`ProfileCard.tsx`), kebab-case for utilities (`calculate-distance.ts`)
- **Components**: PascalCase (`ProfileCard`)
- **Functions**: camelCase (`calculateAge`)
- **Constants**: SCREAMING_SNAKE_CASE (`MAX_PHOTOS`)
- **Types/Interfaces**: PascalCase with descriptive names (`ProfileFormData`)

### File Organization

```
components/
├── ui/              # shadcn/ui components (don't modify)
├── profile/         # Profile-related components
│   ├── ProfileCard.tsx
│   ├── ProfileForm.tsx
│   └── PhotoUpload.tsx
├── discover/        # Discovery feature components
└── shared/          # Shared components
```

### API Routes

Structure API routes following RESTful conventions:

```typescript
// app/api/profiles/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const profiles = await prisma.profile.findMany({
    where: { isActive: true },
  });

  return NextResponse.json(profiles);
}

export async function POST(request: NextRequest) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await request.json();

  // Validate with Zod
  const validatedData = profileFormSchema.parse(data);

  const profile = await prisma.profile.create({
    data: {
      ...validatedData,
      userId,
    },
  });

  return NextResponse.json(profile, { status: 201 });
}
```

### Database Queries

- Use Prisma client for all database operations
- Include only needed fields with `select`
- Use indexes for frequently queried fields
- Handle errors appropriately

Good:
```typescript
const profiles = await prisma.profile.findMany({
  where: {
    isActive: true,
    role: UserRole.PROVIDING,
  },
  select: {
    id: true,
    displayName: true,
    primaryPhoto: true,
    city: true,
    state: true,
  },
  take: 10,
});
```

Avoid:
```typescript
// Don't fetch all fields when you only need a few
const profiles = await prisma.profile.findMany({
  where: { isActive: true },
});
```

### Form Validation

Use Zod for all form validation:

```typescript
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
  displayName: z.string().min(2).max(50),
  bio: z.string().max(500).optional(),
});

export function MyForm() {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      displayName: "",
      bio: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    // handle submission
  };

  return <form onSubmit={form.handleSubmit(onSubmit)}>{/* fields */}</form>;
}
```

### Error Handling

- Always handle errors in API routes
- Show user-friendly error messages
- Log errors for debugging

```typescript
try {
  const profile = await prisma.profile.create({ data });
  return NextResponse.json(profile);
} catch (error) {
  console.error("Error creating profile:", error);
  return NextResponse.json(
    { error: "Failed to create profile" },
    { status: 500 }
  );
}
```

### Styling

- Use Tailwind utility classes
- Use `cn()` utility for conditional classes
- Follow mobile-first responsive design

```typescript
import { cn } from "@/lib/utils";

<div className={cn(
  "rounded-lg p-4",
  "bg-white dark:bg-gray-800",
  "hover:shadow-lg transition-shadow",
  isActive && "border-2 border-pink-500"
)}>
  {/* content */}
</div>
```

## Database Migrations

### Development

Use `db:push` for rapid iteration:
```bash
npm run db:push
```

### Production

Use migrations for production:
```bash
# Create migration
npm run db:migrate

# Apply migration
npx prisma migrate deploy
```

### Schema Changes

1. Update `prisma/schema.prisma`
2. Run `npm run db:push` (dev) or `npm run db:migrate` (prod)
3. Generate new Prisma client: `npx prisma generate`
4. Update TypeScript types if needed

## Testing

### Manual Testing Checklist

- [ ] Create account and complete onboarding
- [ ] Upload photos (test multiple photos)
- [ ] Edit profile
- [ ] Browse discovery page
- [ ] Like/pass on profiles
- [ ] Check mutual matches
- [ ] Test filters
- [ ] Test on mobile device
- [ ] Test in different browsers

### Test Users

Use the seed script to create test users:
```bash
npm run db:seed
```

This creates 5 test users with different profiles and some existing matches.

## Common Tasks

### Adding a New Page

1. Create page file in `app/` directory
2. Create necessary components in `components/`
3. Add route to navigation if needed

```typescript
// app/settings/page.tsx
export default function SettingsPage() {
  return <div>Settings</div>;
}
```

### Adding a New API Route

1. Create route file in `app/api/`
2. Add Zod validation schema
3. Implement handler functions (GET, POST, etc.)
4. Test with Postman or similar tool

### Adding a New Database Model

1. Update `prisma/schema.prisma`
2. Run migration: `npm run db:migrate`
3. Update seed script if needed
4. Create TypeScript types if needed

### Adding shadcn/ui Component

```bash
npx shadcn@latest add [component-name]
```

Example:
```bash
npx shadcn@latest add button
npx shadcn@latest add dialog
npx shadcn@latest add select
```

## Debugging

### Database Issues

View data in Prisma Studio:
```bash
npm run db:studio
```

Check database connection:
```bash
npx prisma db pull
```

### Next.js Issues

Clear Next.js cache:
```bash
rm -rf .next
npm run dev
```

### TypeScript Issues

Regenerate Prisma client:
```bash
npx prisma generate
```

## Performance Tips

1. **Use Server Components by default** - Less JavaScript sent to client
2. **Optimize images** - Use `next/image` component
3. **Lazy load components** - Use `next/dynamic` for heavy components
4. **Database queries** - Use `select` to fetch only needed fields
5. **Caching** - Consider Redis for frequently accessed data (future)

## Security Checklist

- [ ] Validate all user input with Zod
- [ ] Check authentication on protected routes
- [ ] Use parameterized queries (Prisma handles this)
- [ ] Sanitize user-generated content before display
- [ ] Never expose sensitive data in API responses
- [ ] Rate limit API routes (future)
- [ ] Implement CSRF protection (future)

## Deployment Checklist

- [ ] All environment variables set
- [ ] Database migrated
- [ ] Build succeeds: `npm run build`
- [ ] No TypeScript errors: `npm run lint`
- [ ] Test on production-like environment
- [ ] Configure domain and SSL
- [ ] Set up error monitoring (future)
- [ ] Set up analytics (future)

## Getting Help

- Check the README.md for setup instructions
- Review the Prisma schema for data models
- Check Next.js documentation: https://nextjs.org/docs
- Check Clerk documentation: https://clerk.com/docs
- Check shadcn/ui documentation: https://ui.shadcn.com

---

Happy coding! 🚀
