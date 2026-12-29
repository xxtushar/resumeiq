# ResumeIQ

A free resume builder. Fill in your details, watch the page and an ATS score
update as you type, and download a clean PDF. No sign-up needed.

The score comes from 15 fixed rules, not AI: contact details, action verbs,
measurable results, dates, length and so on. A plain-text "robot view" shows
what hiring software reads from the page.

Live: https://resumeiq-seven-dusky.vercel.app

## Stack

- Next.js 16 (App Router, Turbopack) + TypeScript + Tailwind + shadcn/ui
- Supabase: Postgres, Auth (email/password)
- `@react-pdf/renderer` for the PDF, zod for validating saved resumes
- Vitest (unit) + Playwright (e2e)

## Setup

### 1. Supabase project

1. Create a project at [supabase.com](https://supabase.com).
2. Run every file in `supabase/migrations/` in order (SQL editor, or
   `supabase db push` once the project is linked with the CLI). They create
   `profiles`, `resumes` and `resume_versions` with their RLS policies.
   (`0007` drops the tables of AI features that were removed before launch.)
3. Email templates can stay at their defaults: signup and reset emails
   return through `/auth/confirm` (PKCE code exchange), which also accepts
   `token_hash` links if you customize the templates later.
4. For a deployed site, set **Authentication → URL Configuration → Site
   URL** to its address (email links must return to the Site URL's host).
5. Copy the Project URL and the `anon`/publishable key from
   **Project Settings → API**.

### 2. Environment variables

Copy `.env.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — from
  Supabase above.
- `NEXT_PUBLIC_SITE_URL` — `http://localhost:3001` locally.

Every page checks the Supabase session, so the app needs valid (or at least
correctly-formatted) Supabase env vars just to boot, even on the landing
page.

### 3. Install and run

```bash
npm install
npm run dev
```

## Commands

```bash
npm run dev         # start the dev server (Turbopack)
npm run build        # production build
npm run typecheck    # tsc --noEmit
npm run lint         # eslint
npm run test          # unit tests (Vitest)
npm run test:e2e      # e2e tests (Playwright; starts its own dev server)
```

## Project layout

```
app/
  (auth)/            login, signup, forgot/reset password, auth actions
  (app)/             authenticated area: dashboard, settings, builder,
                     resume actions
  api/                route handlers for builder save / PDF and keepalive
  auth/               Supabase confirm + signout route handlers
lib/
  supabase/           browser/server/proxy Supabase clients
  builder/            resume schema, formatting, ATS checks, sample resume
  db/                  Supabase query helpers
  pdf/                 @react-pdf/renderer resume document
supabase/migrations/  hand-authored SQL schema + RLS policies
tests/unit/           Vitest
tests/e2e/             Playwright
```

## What's implemented vs. simplified for this scope

- **Auth**: email/password only (no OAuth yet — `@supabase/ssr` makes
  adding a provider straightforward later).
- **Rate limiting**: the public PDF endpoint is limited per IP
  (`lib/rate-limit.ts`).
- **ATS score**: 15 deterministic checks (`lib/builder/ats-checks.ts`). It
  scores the resume on its own and does not compare it with a job posting.
- **Builder**: structured resume (contact, summary, experience, projects,
  education, skills, certifications, achievements), one ATS template
  rendered three ways from the same rules (`lib/builder/format.ts`): live
  preview, `@react-pdf/renderer` PDF, and a plain-text "robot view". New
  drafts start from a pre-filled sample (`lib/builder/default-resume.ts`)
  that tests hold at an ATS score of 90+ on the deterministic content check
  (`lib/builder/ats-checks.ts`). The public `/resume-builder` page works
  without an account (draft kept in localStorage, PDF via the public
  `/api/builder/pdf`); saving to an account needs a login.
  Drafts from the old four-textarea builder are migrated on load.
- **No payments** — matches the current scope (auth without billing).

## Deployment

- **App**: Vercel (or any Next.js host). Set the env vars above in the
  hosting platform.
- **Database/Auth**: Supabase cloud project — run the migration
  there too, and repeat the email template change in that project's
  dashboard.

### Launch checklist

Code-side items are done (privacy policy, terms, 404, robots/sitemap, icon,
link-preview image). Before opening sign-ups to the public:

1. **Contact email** — replace the `CONTACT_EMAIL` placeholder in
   `lib/constants.ts`; it appears on `/privacy` and `/terms`.
2. **Env vars on the host** — `NEXT_PUBLIC_SITE_URL` set to the production URL.
3. **Supabase → Authentication**
   - URL Configuration: Site URL and Redirect URLs → the production domain.
   - SMTP Settings: connect your own email provider (e.g. Resend). The
     built-in sender is heavily rate-limited and often lands in spam.
   - Password security: turn on leaked-password protection.
   - Optional: Attack Protection → CAPTCHA, to slow scripted sign-ups
     (needs matching app changes).
4. **Legal review** — the privacy policy and terms are a plain-language
   starting point, not legal advice; have them reviewed if you can.
