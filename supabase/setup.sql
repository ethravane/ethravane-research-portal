-- Run this in Supabase SQL Editor.
create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  author text not null,
  email text not null,
  category text not null,
  abstract text not null,
  file_path text not null,
  original_filename text not null,
  status text not null default 'pending' check (status in ('pending','published','rejected')),
  created_at timestamptz not null default now()
);

alter table public.submissions enable row level security;

-- Public visitors can only read published submissions.
create policy "Public can read published submissions"
on public.submissions for select
using (status = 'published');

-- Anonymous visitors can submit a document; they cannot choose its status.
create policy "Anyone can submit research"
on public.submissions for insert
to anon, authenticated
with check (status = 'pending');

-- Admin allowlist must exist before the policy references it.
create table if not exists public.portal_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.portal_admins enable row level security;

-- Only authenticated administrators can update review status.
create policy "Authenticated admins can review submissions"
on public.submissions for update
to authenticated
using (auth.uid() in (select user_id from public.portal_admins))
with check (auth.uid() in (select user_id from public.portal_admins));

-- Storage bucket: create a PUBLIC bucket named research-documents in Storage.
-- Limit allowed MIME types to PDF, DOC and DOCX and set file size limit to 20 MB.
-- Storage upload policy: allow inserts to anon and authenticated for this bucket.
create policy "Allow research document uploads"
on storage.objects for insert
to anon, authenticated
with check (bucket_id = 'research-documents');

create policy "Public can read research documents"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'research-documents');

-- IMPORTANT: Add only your own Supabase auth user UUID to portal_admins:
-- insert into public.portal_admins (user_id) values ('YOUR_AUTH_USER_UUID');
