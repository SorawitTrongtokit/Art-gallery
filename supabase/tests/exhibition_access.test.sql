begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select plan(3);
select ok(has_column_privilege('authenticated', 'public.exhibition_access', 'singleton', 'SELECT'),
  'PostgREST can return the primary key on a status update');
select ok(not has_column_privilege('anon', 'public.exhibition_access', 'is_open', 'UPDATE'),
  'anonymous visitors cannot change the status');
set local role authenticated;
select is_empty($$update public.exhibition_access set is_open = false where singleton returning is_open, singleton$$,
  'a signed-in non-admin cannot change the status');
select * from finish();
rollback;
