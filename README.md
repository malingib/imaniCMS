## Quick Start

See **[QUICKSTART.md](./QUICKSTART.md)** for the fastest way to get started (5 minutes).

## Full Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Get running in 5 minutes
- **[IMPLEMENTATION.md](./IMPLEMENTATION.md)** - Complete setup, configuration, and usage guide
- **[ACCESSIBILITY.md](./ACCESSIBILITY.md)** - WCAG 2.1 AA compliance documentation
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Project overview and features

## Run Locally

**Prerequisites:** Node.js 18+, npm, and Supabase account

1. Clone and install:
   ```bash
   git clone https://github.com/malingib/imaniCMS.git
   cd imaniCMS
   npm install
   ```

2. Set up environment:
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your Supabase credentials
   ```

3. Create Supabase database:
   - Follow migration steps in IMPLEMENTATION.md

4. Run the app:
   ```bash
   npm run dev
   ```

Visit `http://localhost:5173`
