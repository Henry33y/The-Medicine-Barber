# The Medicine Barber — MVP (local scaffold)

This README describes the scaffold that was added to the repository to implement an MVP booking app using Expo + Supabase.

What was added
- `src/lib/supabaseClient.ts` — Supabase client (uses ENV vars)
- `src/context/SupabaseContext.tsx` — React context with auth and data helpers
- `src/navigation/AppNavigator.tsx` — example bottom-tab navigator (optional)
- `src/screens/*` — Splash, Auth, Home, Services, Booking, MyAppointments, Admin
- `src/components/ServiceCard.tsx` — small presentational component
- `src/utils/formatDate.ts` — date helper

Quick setup
1. Install new dependencies required for Supabase and (optional) navigation/UI

   npm install @supabase/supabase-js
   # if you want the navigation example
   npm install @react-navigation/native @react-navigation/bottom-tabs

2. Provide Supabase credentials (recommended through environment variables):

   - EXPO_PUBLIC_SUPABASE_URL
   - EXPO_PUBLIC_SUPABASE_ANON_KEY

   Example (on Windows PowerShell):

   $env:EXPO_PUBLIC_SUPABASE_URL = 'https://your-project.supabase.co'; $env:EXPO_PUBLIC_SUPABASE_ANON_KEY = 'your-anon-key'

3. Start the app

   npm start

Supabase schema (recommended)
Run these SQL snippets in Supabase SQL editor to create the tables used by the scaffold:

profiles table (optional):

```
create table if not exists profiles (
  id uuid references auth.users on delete cascade,
  full_name text,
  phone text,
  role text default 'user'
)
```

services:

```
create table if not exists services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price numeric not null,
  duration integer not null
)
```

bookings:

```
create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  service_id uuid references services(id),
  date date not null,
  time_slot text not null,
  status text default 'confirmed'
)
```

Notes & next steps
- The scaffold is intentionally minimal and avoids adding extra dependencies like React Native Paper.
- You may want to replace basic inputs with nice UI (Paper, Tailwind) and add forms validation.
- For full integration with `expo-router` (this project uses it), you can wire the screens by moving them under the `app/` folder or update routes to use the `AppNavigator`.

If you want, I can now:
- Wire the screens into `app/` using expo-router routes
- Add a small login persistence and redirect logic
- Replace the sample image reference or add a placeholder
