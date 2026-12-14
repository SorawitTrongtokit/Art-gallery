-- A single invitation, then a single browser session, bound to one lock revision.
create table public.ceremony_pass (
  singleton boolean primary key default true check (singleton),
  lock_revision uuid not null,
  digest bytea not null,
  redeemed boolean not null default false,
  expires_at timestamptz not null
);
alter table public.ceremony_pass enable row level security;
revoke all on public.ceremony_pass from public, anon, authenticated;

create function public.issue_ceremony_code() returns text
language plpgsql security definer set search_path = '' as $$
declare
  code text := left(replace(gen_random_uuid()::text,'-',''),24);
  rev uuid;
begin
  if public.is_catalog_admin() is not true then raise insufficient_privilege; end if;
  select revision into rev from public.exhibition_access where not is_open for update;
  if not found then return null; end if;
  insert into public.ceremony_pass(lock_revision,digest,expires_at)
    values (rev,sha256(convert_to(code,'UTF8')),now()+interval '30 minutes')
    on conflict(singleton) do update set lock_revision=excluded.lock_revision,
      digest=excluded.digest, redeemed=false, expires_at=excluded.expires_at;
  return code;
end $$;
revoke all on function public.issue_ceremony_code() from public, anon, authenticated;
grant execute on function public.issue_ceremony_code() to authenticated;

create function public.ceremony_action(operation text, secret text) returns text
language plpgsql security definer set search_path = '' as $$
declare
  token text;
  rev uuid;
begin
  if secret is null or length(secret) not in (24,36) then return null; end if;
  select lock_revision into rev from public.ceremony_pass
    where digest=sha256(convert_to(secret,'UTF8')) and expires_at>now()
      and redeemed=(operation <> 'redeem');
  if not found then return null; end if;
  -- Serialize with reissuing a code or changing the lock, then recheck the credential.
  perform 1 from public.exhibition_access where revision=rev and not is_open for update;
  if not found then return null; end if;
  perform 1 from public.ceremony_pass where lock_revision=rev and expires_at>clock_timestamp()
    and digest=sha256(convert_to(secret,'UTF8')) and redeemed=(operation <> 'redeem') for update;
  if not found then return null; end if;
  if operation='redeem' then
    token := gen_random_uuid()::text;
    update public.ceremony_pass set digest=sha256(convert_to(token,'UTF8')),
      redeemed=true, expires_at=now()+interval '2 hours' where singleton;
    return token;
  elsif operation='check' then
    return 'ready';
  elsif operation='open' then
    update public.exhibition_access set is_open=true, revision=gen_random_uuid() where revision=rev and not is_open;
    if not found then return null; end if;
    delete from public.ceremony_pass where singleton;
    return 'opened';
  end if;
  return null;
end $$;
revoke all on function public.ceremony_action(text,text) from public, anon, authenticated;
grant execute on function public.ceremony_action(text,text) to anon;
