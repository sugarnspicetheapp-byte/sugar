# Quick Start Guide

Get the Sugar dating app running in minutes!

## Prerequisites

- Node.js 18+ installed
- PostgreSQL database (local or cloud)
- Clerk account (free tier available)
- Uploadthing account (free tier available)

## 5-Minute Setup

### 1. Install Dependencies (1 min)

```bash
npm install
```

### 2. Set Up External Services (2 min)

**Clerk (Authentication)**
1. Go to https://clerk.com and sign up
2. Create a new application
3. Copy your API keys

**Uploadthing (Photo Storage)**
1. Go to https://uploadthing.com and sign up
2. Create a new app
3. Copy your keys

**Database (PostgreSQL)**
Choose one:
- Local: Install PostgreSQL locally
- Cloud: Use Neon (https://neon.tech) or Supabase (https://supabase.com)

### 3. Configure Environment (1 min)

Create `.env.local` file:

```env
# Database (update with your credentials)
DATABASE_URL="postgresql://username:password@localhost:5432/sugar_app"

# Clerk (paste your keys)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL="/onboarding"
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL="/onboarding"

# Uploadthing (paste your keys)
UPLOADTHING_SECRET="sk_live_..."
UPLOADTHING_APP_ID="..."

# App URL
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4. Initialize Database (1 min)

```bash
# Push schema to database
npm run db:push

# Seed with test data
npm run db:seed
```

### 5. Start Development Server

```bash
npm run dev
```

Open http://localhost:3000

## Test Data

The seed script creates 5 test users:

1. **emma.seeking@example.com** - Female seeking (has match with James)
2. **james.providing@example.com** - Male providing (has match with Emma)
3. **alex.seeking@example.com** - Non-binary seeking
4. **sophia.providing@example.com** - Female providing
5. **marcus.seeking@example.com** - Male seeking

All test users have the password configured in Clerk (you'll need to use Clerk's authentication).

## Next Steps

### Immediate
- [ ] Complete Clerk setup (email templates, branding)
- [ ] Configure Uploadthing file size limits
- [ ] Test the onboarding flow
- [ ] Browse the discovery page with test data

### Phase 1 Implementation (Next)
- [ ] Build onboarding UI components
- [ ] Create discovery page with swipe interface
- [ ] Implement like/pass functionality
- [ ] Build matches page
- [ ] Add profile editing

### Phase 2 Features (Later)
- [ ] Real-time chat
- [ ] Push notifications
- [ ] Financial verification
- [ ] Photo verification
- [ ] Premium subscriptions

## Common Issues

### Database Connection Error
- Check DATABASE_URL in `.env.local`
- Ensure PostgreSQL is running
- Test connection: `npx prisma db pull`

### Clerk Authentication Not Working
- Verify API keys in `.env.local`
- Check Clerk dashboard for application status
- Ensure redirect URLs are configured

### Images Not Uploading
- Verify Uploadthing keys
- Check file size limits
- Ensure CORS is configured in Uploadthing dashboard

### Build Errors
```bash
# Clear Next.js cache
rm -rf .next

# Regenerate Prisma client
npx prisma generate

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## Useful Commands

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run db:studio    # Open database GUI
npm run db:seed      # Reset and seed database
npm run lint         # Check code quality
```

## Development Workflow

1. **Make changes** to code
2. **Hot reload** updates automatically
3. **View database** with Prisma Studio (`npm run db:studio`)
4. **Test features** manually
5. **Commit changes** when ready

## Resources

- 📖 Full documentation: `README.md`
- 🛠️ Development guide: `DEVELOPMENT.md`
- 🗄️ Database schema: `prisma/schema.prisma`
- 🎨 Design system: shadcn/ui components

## Getting Help

1. Check `README.md` for detailed setup
2. Review `DEVELOPMENT.md` for coding standards
3. Inspect `prisma/schema.prisma` for data models
4. Check Next.js docs: https://nextjs.org/docs
5. Check Clerk docs: https://clerk.com/docs

---

**Ready to build! 🚀**
