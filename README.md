# TUTIL Education Platform

A state-of-the-art tuition management platform built for speed, security, and mobile-first responsivity. 

## Technical Foundation
- **Core Strategy**: Edge-compute route protection mapping exactly over five target roles: Superadmins, Admins, Tutors, Students, and Parents.
- **Academics**: Dedicated Course management, dynamic attendance tracking algorithms, and an interactive client-side MCQ Quiz engine that evaluates performance natively.
- **Financials**: Fully integrated Razorpay webhook architecture mapping directly to database fields with explicit `HMAC-sha256` signature verification, concluding with downloadable browser-native PDF Receipts.
- **Content**: Advanced File optimizations. Automatically generates temporary Edge-time expiring Signed URLs via Supabase Storage buckets protecting file harvesting, utilizing deep caching layers for mobile data preservation.

## Component Integrations
- Next.js 15 App Router (Server Actions / Server Components)
- `shadcn/ui` with highly customized tailwind themes
- Supabase SSR Client, PostgREST queries, Realtime, and Storage policies
- Lucide React typography and iconography systems
- Developer UI Bypass Mocking

## Setup Instructions
1. Run `npm install`
2. Create `supabase/` project and generate `.env.local` based off `.env.example`:
```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
RAZORPAY_KEY_ID=...
RAZORPAY_KEY_SECRET=...
RAZORPAY_WEBHOOK_SECRET=...
```
3. Sequentially execute SQL scripts on your database instance:
    1. `supabase/migrations/0000_schema.sql`
    2. `supabase/seed.sql`
    3. `supabase/storage_policies.sql`
4. Run `npm run dev` to start locally.

## Developer Sandbox
During development, if `NODE_ENV === 'development'`, the `/login` page displays a bottom **Role Switcher**. Clicking any localized role bypasses the authentication verification completely, mapping mock token assignments routing directly to active dashboards. This enables extremely instantaneous UI and flow testing without waiting on database mocking or internet dependencies.

### Verification Matrix
- **⌘K Global Search**: Tested cross-browser compatibilities for command dialogs. 
- **RBAC Intrusion**: Successfully handles route-jumping restrictions redirecting rogue agents dynamically natively at Edge middlewares without performance hits. 
- **Responsive Navigation**: Leverages context to render a Bottom fixed navigator specifically beneath 768px, scaling cleanly back to a left-oriented sidebar above standard breakpoints.
