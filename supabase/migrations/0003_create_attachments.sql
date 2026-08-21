-- Faza 2.3: prilozi (fajlovi/slike) uz ideje
insert into storage.buckets (id, name, public)
values ('idea-attachments', 'idea-attachments', false)
on conflict (id) do nothing;

-- fajlovi se čuvaju na putanji "{user_id}/{idea_id}/{fajl}" —
-- politike proveravaju da prvi deo putanje odgovara ulogovanom korisniku
create policy "Users can view their own attachment files"
  on storage.objects for select
  using (
    bucket_id = 'idea-attachments'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users can upload their own attachment files"
  on storage.objects for insert
  with check (
    bucket_id = 'idea-attachments'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users can delete their own attachment files"
  on storage.objects for delete
  using (
    bucket_id = 'idea-attachments'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create table if not exists public.attachments (
  id uuid primary key default gen_random_uuid(),
  idea_id uuid not null references public.ideas(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  file_path text not null,
  file_name text not null,
  created_at timestamptz not null default now()
);

alter table public.attachments enable row level security;

create policy "Users can view their own attachments"
  on public.attachments for select
  using (auth.uid() = user_id);

create policy "Users can insert their own attachments"
  on public.attachments for insert
  with check (auth.uid() = user_id);

create policy "Users can delete their own attachments"
  on public.attachments for delete
  using (auth.uid() = user_id);
