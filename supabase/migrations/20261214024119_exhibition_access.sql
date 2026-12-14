create table public.exhibition_access (
  singleton boolean primary key default true check (singleton),
  is_open boolean not null default true,
  revision uuid not null default gen_random_uuid()
);
alter table public.exhibition_access enable row level security;
revoke all on public.exhibition_access from public, anon, authenticated;
insert into public.exhibition_access default values;
grant select (is_open) on public.exhibition_access to anon;
grant select (is_open, revision), update (is_open, revision) on public.exhibition_access to authenticated;
create policy read_open_status on public.exhibition_access for select to anon using (true);
create policy read_admin_status on public.exhibition_access for select to authenticated
  using ((select public.is_catalog_admin()));
create policy manage_exhibition_access on public.exhibition_access for update to authenticated
  using ((select public.is_catalog_admin())) with check ((select public.is_catalog_admin()));
