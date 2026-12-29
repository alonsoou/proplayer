-- Base de datos de las cuentas (Supabase, proyecto be-a-pro). Ya está aplicado; se guarda aquí como referencia.
create table public.partidas(
  usuario uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  datos jsonb not null,
  t bigint not null,
  actualizado timestamptz not null default now(),
  constraint partidas_forma check (jsonb_typeof(datos)='object' and datos ? 'me' and t>0),
  constraint partidas_peso check (length(datos::text)<400000)
);
comment on table public.partidas is 'Una partida de Be a Pro por cuenta. t es la hora en que el dispositivo la guardó.';
alter table public.partidas enable row level security;
revoke all on public.partidas from anon, authenticated;
grant select, insert, update, delete on public.partidas to authenticated;
create policy "ver la mia" on public.partidas for select to authenticated using ((select auth.uid())=usuario);
create policy "crear la mia" on public.partidas for insert to authenticated with check ((select auth.uid())=usuario);
create policy "cambiar la mia" on public.partidas for update to authenticated using ((select auth.uid())=usuario) with check ((select auth.uid())=usuario);
create policy "borrar la mia" on public.partidas for delete to authenticated using ((select auth.uid())=usuario);

-- Guarda solo si nadie guardó desde otro dispositivo después de p_base. Si sí, no pisa nada y avisa.
create function public.guarda_partida(p_datos jsonb, p_t bigint, p_base bigint, p_forzar boolean default false)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare v bigint; yo uuid := (select auth.uid());
begin
  if yo is null then raise exception 'sin sesion' using errcode='42501'; end if;
  insert into public.partidas(usuario,datos,t) values(yo,p_datos,p_t) on conflict (usuario) do nothing;
  if found then return jsonb_build_object('ok',true,'t',p_t); end if;
  select p.t into v from public.partidas p where p.usuario=yo for update;
  if v is distinct from p_base and not p_forzar then return jsonb_build_object('ok',false,'t',v); end if;
  update public.partidas set datos=p_datos,t=p_t,actualizado=now() where usuario=yo;
  return jsonb_build_object('ok',true,'t',p_t);
end $$;
revoke all on function public.guarda_partida(jsonb,bigint,bigint,boolean) from public, anon;
grant execute on function public.guarda_partida(jsonb,bigint,bigint,boolean) to authenticated;

-- Cada quien puede borrar su propia cuenta; la partida se borra con ella.
create function public.borra_cuenta() returns void language sql security definer set search_path='' as
$$ delete from auth.users where id=(select auth.uid()) $$;
revoke all on function public.borra_cuenta() from public, anon;
grant execute on function public.borra_cuenta() to authenticated;
