# Fastbreak Event Dashboard

Fastbreak is a full-stack event management dashboard for sports organizers. It focuses on fast scheduling, clear venue tracking, and a clean split between server-side data work and client-side UI.

## Highlights
- Email/password and Google OAuth via Supabase Auth
- Protected routes that redirect to `/login` when unauthenticated
- Dashboard with server-side search and sport filters (query params trigger a re-fetch)
- Full CRUD for events (name, sport type, date/time, description, multiple venues)
- Shadcn UI + react-hook-form for all forms
- Server Actions only (no API routes, no client-side Supabase calls)

## Tech Stack
- Next.js 16 (App Router) + TypeScript
- Supabase (Postgres + Auth)
- Tailwind CSS v4
- Shadcn UI components

## Architecture Notes
- Server Actions are the only way the UI talks to Supabase. Client components call typed actions that return a consistent `ActionResult`.
- Protected routes are enforced in `src/app/(protected)/layout.tsx`, so all pages under that tree are gated.
- Search and filters are URL-driven (`/dashboard?q=...&sport=...`) to keep server rendering authoritative and re-fetch data on every change.
- Events store `venues` as a Postgres `text[]` to keep the schema simple while still supporting multiple locations.

## Trade-offs
- Using `datetime-local` keeps the UI simple, but it captures local time. The server converts to ISO; time zones are handled by the browser and Supabase defaults. If you need explicit time zones, add a dedicated field.
- No client-side optimistic updates. The dashboard refreshes after actions to keep server state canonical and avoid accidental drift.

## Environment Variables
Create a `.env.local` file:

```bash
SUPABASE_URL=your-supabase-url
SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Supabase Setup
Create a table named `events`:

```sql
create table public.events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  sport_type text not null,
  start_time timestamptz not null,
  description text,
  venues text[] not null,
  created_at timestamptz not null default now()
);
```

Enable Row Level Security and add policies:

```sql
alter table public.events enable row level security;

create policy "Users can view own events"
on public.events for select
using (auth.uid() = user_id);

create policy "Users can insert own events"
on public.events for insert
with check (auth.uid() = user_id);

create policy "Users can update own events"
on public.events for update
using (auth.uid() = user_id);

create policy "Users can delete own events"
on public.events for delete
using (auth.uid() = user_id);
```

Enable Google OAuth in Supabase:
- Auth > Providers > Google
- Add your OAuth client ID/secret
- Set the redirect URL to `${NEXT_PUBLIC_SITE_URL}/auth/callback`

## Running Locally
```bash
npm install
npm run dev
```

Visit `http://localhost:3000` and create your first event.
