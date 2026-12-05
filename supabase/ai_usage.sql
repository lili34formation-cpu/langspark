-- ════════════════════════════════════════
--  Conversation avec l'IA : limite de messages par personne et par jour
--  (seule la fonction « conversation », côté serveur, peut écrire ici)
-- ════════════════════════════════════════
create table if not exists public.ai_usage (
  user_id uuid not null references auth.users on delete cascade,
  day date not null default current_date,
  count int not null default 0,
  primary key (user_id, day)
);
alter table public.ai_usage enable row level security;
drop policy if exists "lire sa propre consommation" on public.ai_usage;
create policy "lire sa propre consommation" on public.ai_usage for select using (auth.uid() = user_id);

-- Réserve un message : renvoie le nombre restant aujourd'hui, ou -1 si la limite est atteinte
create or replace function public.ai_take_quota(p_user uuid, p_limit int) returns int
language plpgsql security definer set search_path = public as $$
declare c int;
begin
  insert into ai_usage (user_id, day, count) values (p_user, current_date, 1)
  on conflict (user_id, day) do update set count = ai_usage.count + 1
  returning count into c;
  if c > p_limit then
    update ai_usage set count = count - 1 where user_id = p_user and day = current_date;
    return -1;
  end if;
  return p_limit - c;
end $$;
revoke all on function public.ai_take_quota(uuid, int) from public, anon, authenticated;
grant execute on function public.ai_take_quota(uuid, int) to service_role;
