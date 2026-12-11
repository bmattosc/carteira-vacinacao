-- Carteira de Vacinação Digital: tabela e regras de acesso.
-- Rode uma vez no Supabase em SQL Editor > New query > Run.
-- Cada conta tem uma linha com a carteira inteira (registros e lembretes) em JSON.

create table if not exists public.carteiras (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  dados jsonb not null default '{"records": [], "reminders": []}'::jsonb,
  atualizado_em timestamptz not null default now()
);

-- Liga as regras de acesso (RLS). Sem isso, qualquer pessoa com a chave pública leria tudo.
alter table public.carteiras enable row level security;

-- Só quem está logado pode usar a tabela (projetos novos do Supabase não liberam sozinhos). Visitantes não têm acesso.
grant select, insert, update, delete on public.carteiras to authenticated;
revoke all on public.carteiras from anon;

-- Cada pessoa só vê, cria, altera e apaga a própria carteira.
drop policy if exists "ver a propria carteira" on public.carteiras;
create policy "ver a propria carteira" on public.carteiras
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "criar a propria carteira" on public.carteiras;
create policy "criar a propria carteira" on public.carteiras
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "alterar a propria carteira" on public.carteiras;
create policy "alterar a propria carteira" on public.carteiras
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "apagar a propria carteira" on public.carteiras;
create policy "apagar a propria carteira" on public.carteiras
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Excluir a própria conta (login, e-mail e senha). Apagar o usuário apaga a carteira junto (on delete cascade).
-- "security definer" deixa a função apagar em auth.users, mas ela só apaga a conta de quem está logado (auth.uid()).
-- Assim o site não precisa da chave secreta (service_role) para isso.
create or replace function public.excluir_minha_conta()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'É preciso estar logado para excluir a conta.';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.excluir_minha_conta() from public, anon;
grant execute on function public.excluir_minha_conta() to authenticated;
