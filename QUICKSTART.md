# ImaniCMS Quick Start Guide

Get ImaniCMS up and running in 5 minutes.

## Prerequisites

- Node.js 18+ and npm
- Supabase account (free tier available at https://supabase.com)
- Git

## Step 1: Clone & Install

```bash
# Clone the repository
git clone https://github.com/malingib/imaniCMS.git
cd imaniCMS

# Install dependencies
npm install
```

## Step 2: Set Up Supabase

1. **Create Supabase Project**
   - Go to https://supabase.com
   - Click "New Project"
   - Choose a name and password
   - Select your region (close to your users)

2. **Get Your Credentials**
   - Go to Project Settings → API
   - Copy `Project URL` and `Anon Key`

3. **Create Database Tables**
   - Go to SQL Editor in Supabase dashboard
   - Copy and paste the entire SQL migration from [IMPLEMENTATION.md](./IMPLEMENTATION.md)
   - Click "Run"

4. **Enable RLS**
   - For each table, go to Policies
   - Enable Row Level Security
   - Create policies as outlined in IMPLEMENTATION.md

5. **Create Storage Bucket**
   - Go to Storage → Buckets
   - Create new bucket named `member-photos`
   - Set to Public
   - Allow only image/* MIME types

## Step 3: Configure Environment

1. **Create `.env.local`**
```bash
cp .env.example .env.local
```

2. **Edit `.env.local` with your Supabase credentials**
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
VITE_GOOGLE_GENAI_API_KEY=optional-gemini-key
```

## Step 4: Start Development

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

## Test Accounts

**Admin**
- Email: `admin@imani.org`
- Password: `admin`

**Pastor**
- Email: `pastor@imani.org`
- Password: `pastor`

**Member**
- Email: `member@imani.org`
- Password: `member`

> Note: These are demo accounts. In production, create real Supabase Auth users.

## Quick Reference

### Adding a Member
1. Click "Membership" in sidebar
2. Click "Add Member" button
3. Fill form with validation feedback
4. Click "Add Member" to save

### Recording a Transaction
1. Click "Finance" in sidebar
2. Click "Add Transaction"
3. Select member and enter details
4. Click "Add Transaction"

### Creating an Event
1. Click "Events" in sidebar
2. Click "Create Event"
3. Fill in event details
4. Click "Create Event"

### Common Issues

**"Cannot find Supabase credentials"**
- Check `.env.local` file exists
- Ensure `VITE_` prefix on variables
- Restart dev server after editing .env

**"Table does not exist"**
- Run SQL migrations in Supabase SQL Editor
- Check table names match exactly

**"RLS policy denied this operation"**
- Verify RLS policies are configured correctly
- Check user has correct role in `users` table

## Project Structure

```
imaniCMS/
├── components/          # UI components (buttons, forms, etc.)
├── services/            # API and Supabase services
├── hooks/               # Custom React hooks
├── lib/                 # Utilities and helpers
├── utils/               # Validation functions
├── types.ts             # TypeScript types
├── App.tsx              # Main app component
├── index.tsx            # Entry point
└── index.html           # HTML template
```

## Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install new package
npm install package-name

# Update dependencies
npm update
```

## Documentation

- **[IMPLEMENTATION.md](./IMPLEMENTATION.md)** - Complete setup guide
- **[ACCESSIBILITY.md](./ACCESSIBILITY.md)** - WCAG 2.1 AA compliance
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Project overview

## Key Features

- ✅ Member management with validation
- ✅ Financial transaction tracking
- ✅ Event scheduling and RSVP
- ✅ Activity logging and audit trails
- ✅ WCAG 2.1 AA accessibility compliant
- ✅ Mobile responsive design
- ✅ Form validation and error handling
- ✅ Real-time data synchronization

## Next Steps

1. **Import Existing Data** - Migrate from CSV/Excel to Supabase
2. **Configure M-Pesa** - Optional payment integration
3. **Customize Branding** - Update colors and logos
4. **Deploy** - Push to production on Vercel or similar

## Need Help?

- Check documentation files in this project
- Review IMPLEMENTATION.md for detailed guides
- Check browser console for error messages
- Verify Supabase connection in Project Settings

---

**Happy building!** Let's manage churches efficiently with ImaniCMS.
