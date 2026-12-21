-- =============================================================================
-- NianSpace Supabase Schema & Row Level Security (RLS) Policies
-- 在 Supabase Dashboard -> SQL Editor 中粘贴并执行此脚本即可完成全部建表与权限隔离
-- =============================================================================

-- 1. 管理员白名单表（不依赖可被篡改的 user_metadata，纯数据库级权限校验）
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

drop policy if exists "Admins can view own admin record" on public.admin_users;
create policy "Admins can view own admin record"
  on public.admin_users
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- 2. 自动维护 updated_at 的触发器函数（使用 SECURITY INVOKER + 固定 search_path）
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 3. 文章表（同时承载「算法总结」与「廿泊 never give up」两大内容板块）
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  section text not null check (section in ('algorithms', 'never-give-up')),
  title text not null,
  summary text not null default '',
  content text not null,
  tags text[] not null default '{}',
  difficulty text check (difficulty is null or difficulty in ('Easy', 'Medium', 'Hard')),
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_posts_section_published_created
  on public.posts (section, published, created_at desc);

drop trigger if exists set_posts_updated_at on public.posts;
create trigger set_posts_updated_at
  before update on public.posts
  for each row
  execute function public.handle_updated_at();

alter table public.posts enable row level security;

drop policy if exists "Public can read published posts, admins can read all" on public.posts;
create policy "Public can read published posts, admins can read all"
  on public.posts
  for select
  to anon, authenticated
  using (
    published = true
    or exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

drop policy if exists "Only admins can insert posts" on public.posts;
create policy "Only admins can insert posts"
  on public.posts
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

drop policy if exists "Only admins can update posts" on public.posts;
create policy "Only admins can update posts"
  on public.posts
  for update
  to authenticated
  using (
    exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

drop policy if exists "Only admins can delete posts" on public.posts;
create policy "Only admins can delete posts"
  on public.posts
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

-- 4. 项目展示表（「项目展示」板块）
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  tagline text not null default '',
  description text not null,
  tech_stack text[] not null default '{}',
  demo_url text,
  repo_url text,
  status text not null default 'Live' check (status in ('Live', 'In Progress', 'Archived')),
  featured boolean not null default false,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_projects_published_featured_created
  on public.projects (published, featured desc, created_at desc);

drop trigger if exists set_projects_updated_at on public.projects;
create trigger set_projects_updated_at
  before update on public.projects
  for each row
  execute function public.handle_updated_at();

alter table public.projects enable row level security;

drop policy if exists "Public can read published projects, admins can read all" on public.projects;
create policy "Public can read published projects, admins can read all"
  on public.projects
  for select
  to anon, authenticated
  using (
    published = true
    or exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

drop policy if exists "Only admins can insert projects" on public.projects;
create policy "Only admins can insert projects"
  on public.projects
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

drop policy if exists "Only admins can update projects" on public.projects;
create policy "Only admins can update projects"
  on public.projects
  for update
  to authenticated
  using (
    exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

drop policy if exists "Only admins can delete projects" on public.projects;
create policy "Only admins can delete projects"
  on public.projects
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

-- 5. 互动评论表（允许游客发表评论，禁止伪造博主身份，仅作者本人或博主可删改）
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  target_type text not null check (target_type in ('post', 'project', 'wall')),
  target_slug text not null,
  author_name text not null check (char_length(btrim(author_name)) between 1 and 40),
  content text not null check (char_length(btrim(content)) between 1 and 2000),
  is_admin_reply boolean not null default false,
  user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_comments_target_created
  on public.comments (target_type, target_slug, created_at desc);

create index if not exists idx_comments_user_id
  on public.comments (user_id);

alter table public.comments enable row level security;

drop policy if exists "Anyone can read comments" on public.comments;
create policy "Anyone can read comments"
  on public.comments
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Visitors can post non-admin comments, admins can post any" on public.comments;
create policy "Visitors can post non-admin comments, admins can post any"
  on public.comments
  for insert
  to anon, authenticated
  with check (
    (
      is_admin_reply = false
      and (user_id is null or user_id = (select auth.uid()))
    )
    or exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

drop policy if exists "Authors or admins can update comments" on public.comments;
create policy "Authors or admins can update comments"
  on public.comments
  for update
  to authenticated
  using (
    user_id = (select auth.uid())
    or exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  )
  with check (
    (user_id = (select auth.uid()) and is_admin_reply = false)
    or exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

drop policy if exists "Authors or admins can delete comments" on public.comments;
create policy "Authors or admins can delete comments"
  on public.comments
  for delete
  to authenticated
  using (
    user_id = (select auth.uid())
    or exists (
      select 1 from public.admin_users where user_id = (select auth.uid())
    )
  );

-- 6. 显式授予 Data API 访问权限（具体行级读写仍受上面 RLS 严格限制）
grant usage on schema public to anon, authenticated;
grant select on public.admin_users to authenticated;
grant select on public.posts, public.projects to anon;
grant select, insert, update, delete on public.posts, public.projects to authenticated;
grant select, insert on public.comments to anon;
grant select, insert, update, delete on public.comments to authenticated;

-- =============================================================================
-- 7. 绑定你的博主管理员账号（请先在 Supabase Auth -> Users 创建你的账号，再执行下面 3 行）
-- =============================================================================
-- insert into public.admin_users (user_id)
-- select id from auth.users where email = '你的博主邮箱@example.com'
-- on conflict do nothing;
