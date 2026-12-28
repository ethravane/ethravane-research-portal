# ETHRAVANE Research Portal

A separate, editorial-style research portal for submitting and publishing research documents.

## Included
- Public-facing research portal and published research library
- Research submission form (PDF, DOC, DOCX; 20 MB application-level limit)
- Supabase-backed file storage and submission records
- Admin sign-in, review, publish and reject workflow
- Responsive layout and the supplied ETHRAVANE brain mark

## Important
This is a deployable starter project, not a live configured service. To activate uploads and admin review, you must connect a Supabase project and apply the setup instructions below. Do not publish the admin dashboard as an unrestricted public upload system.

## Setup
1. Create a Supabase project at https://supabase.com.
2. In Supabase SQL Editor, run `supabase/setup.sql`.
3. In Supabase Storage, create a **public** bucket named `research-documents`. Set allowed MIME types to PDF, DOC and DOCX and maximum file size to 20 MB.
4. Create your admin user in Supabase Authentication.
5. Copy that user's UUID and run:
   `insert into public.portal_admins (user_id) values ('YOUR_AUTH_USER_UUID');`
6. Copy `.env.example` to `.env.local` and fill in the Supabase project URL and anon key.
7. Install and run:
   `npm install`
   `npm run dev`
8. Deploy the repository to Vercel and add the same two environment variables in Project Settings → Environment Variables.

## Security notes before public launch
- The sample SQL allows anonymous file uploads to the public storage bucket. Use this only with strict storage size/type limits and add CAPTCHA/rate limiting or a server-side upload endpoint before opening submissions widely.
- Admin review is restricted through the `portal_admins` table. Never expose a Supabase service-role key in browser code.
- For confidential submissions, use a private bucket and signed download URLs instead of a public bucket.
- The example admin page is a first version. Add email verification, abuse prevention, audit logs, and stronger server-side validation before production use.
- Only mark a document published after checking authorship, permissions, quality and whether the author intended public release.
