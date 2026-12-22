-- ProjectPranava V1 initial schema (Supabase PostgreSQL)
-- Based on Design/ProjectPranava V1 developer blueprint.pdf, extended with
-- full editorial columns from the Chapter 1 spreadsheet so no content is lost.

create extension if not exists vector;

do $$
begin
  create type public.content_status as enum ('draft', 'review', 'published');
exception
  when duplicate_object then null;
end
$$;

create table if not exists public.books (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  intro text,
  status public.content_status not null default 'draft'
);

create table if not exists public.chapters (
  id uuid primary key default gen_random_uuid(),
  book_id uuid not null references public.books(id) on delete cascade,
  number int not null,
  title text not null,
  sanskrit_title text,
  english_subtitle text,
  intro text,
  sloka_count int,
  status public.content_status not null default 'draft',
  unique (book_id, number)
);

create table if not exists public.verses (
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid not null references public.chapters(id) on delete cascade,
  number int not null,
  sloka_code text unique,
  slug text not null,
  url_path text unique not null,
  breadcrumb text,
  speaker text,
  sanskrit text not null,
  transliteration text not null,
  heading text,
  translation text not null,
  translation_source text not null,
  context text,
  meaning_lead text,
  explanation text,
  meaning_paragraphs jsonb not null default '[]'::jsonb,
  padas jsonb not null default '[]'::jsonb,            -- [{num, sanskrit, gist, words:[{sanskrit, transliteration, meaning}]}]
  word_meanings jsonb not null default '[]'::jsonb,    -- [{word, iast, meaning}]
  examples jsonb not null default '[]'::jsonb,         -- [{label, title, body}]
  pause_prompt text,
  share_prompt text,
  echoes jsonb not null default '[]'::jsonb,           -- [{source, sanskrit, meaning}]
  faqs jsonb not null default '[]'::jsonb,             -- [{question, answer}]
  prev_link jsonb,
  next_link jsonb,
  chapter_hub_link jsonb,
  related_refs jsonb not null default '[]'::jsonb,
  keywords text[] not null default ARRAY[]::text[],
  word_count int,
  audio_path text,
  audio_credit text,
  seo_title text,
  seo_description text,
  author text,
  reviewer text,
  status public.content_status not null default 'draft',
  updated_at timestamptz not null default now(),
  unique (chapter_id, number)
);

create table if not exists public.topics (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  intro text
);

create table if not exists public.verse_topics (
  verse_id uuid not null references public.verses(id) on delete cascade,
  topic_id uuid not null references public.topics(id) on delete cascade,
  primary key (verse_id, topic_id)
);

create table if not exists public.verse_links (
  from_verse uuid not null references public.verses(id) on delete cascade,
  to_verse uuid not null references public.verses(id) on delete cascade,
  note text,
  primary key (from_verse, to_verse)
);

create table if not exists public.blogs (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  body_md text not null,
  cover_path text,
  author text,
  seo_title text,
  seo_description text,
  status public.content_status not null default 'draft',
  published_at timestamptz
);

create table if not exists public.search_chunks (
  id bigint generated always as identity primary key,
  source_type text not null check (source_type in ('verse', 'blog')),
  source_id uuid not null,
  url text not null,
  title text not null,
  content text not null,
  embedding vector(384),
  fts tsvector generated always as (to_tsvector('english', title || ' ' || content)) stored
);

create index if not exists search_chunks_embedding_hnsw_idx
  on public.search_chunks using hnsw (embedding vector_cosine_ops);
create index if not exists search_chunks_fts_gin_idx
  on public.search_chunks using gin (fts);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'user' check (role in ('user', 'editor', 'admin')),
  chat_status text not null default 'ok' check (chat_status in ('ok', 'paused', 'suspended', 'banned')),
  paused_until timestamptz,
  warnings int not null default 0
);

create table if not exists public.chats (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text,
  created_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  chat_id uuid not null references public.chats(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  citations jsonb not null default '[]'::jsonb,
  category text,
  input_tokens int,
  output_tokens int,
  created_at timestamptz not null default now()
);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  message_id uuid references public.messages(id) on delete cascade,
  reason text,
  resolved boolean not null default false
);

create table if not exists public.usage_daily (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  used int not null default 0,
  primary key (user_id, day)
);

create table if not exists public.settings (
  key text primary key,
  value jsonb not null
);

-- Enable Row Level Security on every table
alter table public.books enable row level security;
alter table public.chapters enable row level security;
alter table public.verses enable row level security;
alter table public.topics enable row level security;
alter table public.verse_topics enable row level security;
alter table public.verse_links enable row level security;
alter table public.blogs enable row level security;
alter table public.search_chunks enable row level security;
alter table public.profiles enable row level security;
alter table public.chats enable row level security;
alter table public.messages enable row level security;
alter table public.reports enable row level security;
alter table public.usage_daily enable row level security;
alter table public.settings enable row level security;

-- Helper check for editor/admin roles
create or replace function public.is_editor_or_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role in ('editor', 'admin')
  );
$$;

-- Public read access for published content only
drop policy if exists "Public can read published books" on public.books;
create policy "Public can read published books"
  on public.books for select
  using (status = 'published' or public.is_editor_or_admin());

drop policy if exists "Public can read published chapters" on public.chapters;
create policy "Public can read published chapters"
  on public.chapters for select
  using (status = 'published' or public.is_editor_or_admin());

drop policy if exists "Public can read published verses" on public.verses;
create policy "Public can read published verses"
  on public.verses for select
  using (status = 'published' or public.is_editor_or_admin());

drop policy if exists "Public can read published blogs" on public.blogs;
create policy "Public can read published blogs"
  on public.blogs for select
  using (status = 'published' or public.is_editor_or_admin());

drop policy if exists "Public can read topics" on public.topics;
create policy "Public can read topics"
  on public.topics for select
  using (true);

drop policy if exists "Public can read verse_topics for published verses" on public.verse_topics;
create policy "Public can read verse_topics for published verses"
  on public.verse_topics for select
  using (
    exists (
      select 1 from public.verses v
      where v.id = verse_id
        and (v.status = 'published' or public.is_editor_or_admin())
    )
  );

drop policy if exists "Public can read verse_links for published verses" on public.verse_links;
create policy "Public can read verse_links for published verses"
  on public.verse_links for select
  using (
    exists (
      select 1 from public.verses v
      where v.id = from_verse
        and (v.status = 'published' or public.is_editor_or_admin())
    )
  );

-- Editors and admins can write content tables
drop policy if exists "Editors manage books" on public.books;
create policy "Editors manage books"
  on public.books for all
  using (public.is_editor_or_admin())
  with check (public.is_editor_or_admin());

drop policy if exists "Editors manage chapters" on public.chapters;
create policy "Editors manage chapters"
  on public.chapters for all
  using (public.is_editor_or_admin())
  with check (public.is_editor_or_admin());

drop policy if exists "Editors manage verses" on public.verses;
create policy "Editors manage verses"
  on public.verses for all
  using (public.is_editor_or_admin())
  with check (public.is_editor_or_admin());

drop policy if exists "Editors manage blogs" on public.blogs;
create policy "Editors manage blogs"
  on public.blogs for all
  using (public.is_editor_or_admin())
  with check (public.is_editor_or_admin());

drop policy if exists "Editors manage topics" on public.topics;
create policy "Editors manage topics"
  on public.topics for all
  using (public.is_editor_or_admin())
  with check (public.is_editor_or_admin());

-- Members can read their own chats, messages, and profile
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile"
  on public.profiles for select
  using (id = auth.uid() or public.is_editor_or_admin());

drop policy if exists "Users read own chats" on public.chats;
create policy "Users read own chats"
  on public.chats for select
  using (user_id = auth.uid());

drop policy if exists "Users read own messages" on public.messages;
create policy "Users read own messages"
  on public.messages for select
  using (
    exists (
      select 1 from public.chats c
      where c.id = chat_id and c.user_id = auth.uid()
    )
  );

-- Hybrid search function (from blueprint)
create or replace function public.match_chunks(q_text text, q_vec vector(384), k int default 6)
returns setof public.search_chunks
language sql
stable
as $$
  with v as (
    select id, row_number() over (order by embedding <=> q_vec) as r
    from public.search_chunks
    order by embedding <=> q_vec
    limit 20
  ),
  t as (
    select id, row_number() over (order by ts_rank(fts, websearch_to_tsquery('english', q_text)) desc) as r
    from public.search_chunks
    where fts @@ websearch_to_tsquery('english', q_text)
    limit 20
  ),
  s as (
    select id, sum(1.0 / (60 + r)) as score
    from (select * from v union all select * from t) u
    group by id
  )
  select c.*
  from s
  join public.search_chunks c using (id)
  order by s.score desc
  limit k;
$$;
