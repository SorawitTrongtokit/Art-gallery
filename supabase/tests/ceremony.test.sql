begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select plan(7);
select ok(not has_table_privilege('anon','public.ceremony_pass','SELECT'), 'credentials are private');
select ok(not has_function_privilege('anon','public.issue_ceremony_code()','EXECUTE'), 'only authenticated users can request a code');
update public.exhibition_access set is_open=false, revision=gen_random_uuid();
insert into public.ceremony_pass(lock_revision,digest,expires_at)
select revision,sha256(convert_to(repeat('a',24),'UTF8')),now()+interval '30 minutes' from public.exhibition_access
on conflict(singleton) do update set lock_revision=excluded.lock_revision,digest=excluded.digest,expires_at=excluded.expires_at,redeemed=false;
set local role anon;
select is(public.ceremony_action('open',repeat('a',24)),null::text,'code alone cannot open the exhibition');
select set_config('test.token', public.ceremony_action('redeem',repeat('a',24)), true);
select is(public.ceremony_action('redeem',repeat('a',24)),null::text,'code cannot be reused');
select is(public.ceremony_action('check',current_setting('test.token')),'ready','session authorized');
select is(public.ceremony_action('open',current_setting('test.token')),'opened','session opens the current lock');
select is(public.ceremony_action('open',current_setting('test.token')),null::text,'session consumed');
select * from finish();
rollback;
