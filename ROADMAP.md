# ResumeIQ Roadmap

## Phase 0 — Foundation
- [ ] Repository setup
- [x] Next.js setup
- [x] TypeScript
- [x] Tailwind
- [x] UI system
- [x] Environment configuration

## Phase 1 — Authentication
- [x] Supabase
- [x] Sign up
- [x] Login
- [x] Logout
- [x] Protected routes

## Phase 2 — Resume builder
- [x] Structured sections with a live preview
- [x] ATS score from 15 fixed rules
- [x] Plain-text robot view
- [x] PDF export (A4 and Letter)
- [x] Public builder, no account needed

## Phase 3 — Dashboard
- [x] Saved resumes
- [x] Rename and delete
- [x] Account settings and deletion

## Phase 4 — Production
- [x] Testing
- [x] Security
- [ ] Performance
- [x] Error handling
- [ ] Analytics
- [x] Deployment

## Launch board (minor project showcase)

Goal: finished and presentable, not a running product.

Must do:
- [ ] Supabase → Auth → Email: turn off "Confirm email" (you)
- [ ] Supabase → Auth → URL Configuration: Site URL + redirect URL (you)
- [ ] Send the real contact email for Privacy/Terms (you → Claude swaps it)
- [x] Remove the AI analysis code, which never ran live
- [ ] Sign up once on the live site and click through every page (you + Claude)

Nice to have (skip if short on time):
- [ ] Demo login with a sample resume for graders
- [ ] Rename the Vercel project for a nicer URL
- [ ] Screenshots + live link in README for the submission

Skipped on purpose: custom email (SMTP), analytics, performance work.
