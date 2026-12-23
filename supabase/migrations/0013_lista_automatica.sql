-- 0013 — O banco lê sozinho a lista de conteúdos, trilhas e votações do site (Claude, 23/12/2026, pedido do Evandro).
-- NÃO APLICADA: em 23/12/2026 o modo automático pediu o sim explícito do Evandro. Até lá, a Rodada do Yuri grava os dados novos (peça rotina:palhetas-semente).
-- A cada 15 minutos: https://awhuuu.com.br/dados/palhetas.json -> pautas, conteudos, votacoes. Sem senha e sem crédito.
-- Só acrescenta e atualiza, nunca apaga. Votação que já abriu não muda mais. Perguntas (com resposta) ficam fora.
-- Ver as rodadas: select * from public.sincronias order by id desc limit 10;
-- Desfazer: select cron.unschedule('palhetas-lista'); drop function public.sincronizar_conteudo(); drop function public._aplicar_lista(jsonb); drop table public.sincronias;
create extension if not exists http with schema extensions;
create extension if not exists pg_cron;

create table if not exists public.sincronias (
  id bigint generated always as identity primary key,
  quando timestamptz not null default now(),
  ok boolean not null,
  detalhe text
);
alter table public.sincronias enable row level security;
revoke all on public.sincronias from anon, authenticated;

create or replace function public._aplicar_lista(p jsonb)
returns text language plpgsql security definer set search_path = public as $$
declare a int; b int; c int;
begin
  if jsonb_typeof(p->'conteudos') is distinct from 'array' or jsonb_array_length(p->'conteudos') not between 1 and 2000 then
    raise exception 'lista vazia ou estranha';
  end if;
  insert into public.pautas (id, titulo, semana, selo_rotulo)
    select x.id, x.titulo, x.semana, x.selo_rotulo from jsonb_to_recordset(p->'pautas') x(id text, titulo text, semana date, selo_rotulo text)
    on conflict (id) do update set titulo = excluded.titulo, semana = excluded.semana, selo_rotulo = excluded.selo_rotulo
    where (pautas.titulo, pautas.semana, pautas.selo_rotulo) is distinct from (excluded.titulo, excluded.semana, excluded.selo_rotulo);
  get diagnostics a = row_count;
  insert into public.conteudos (ref, tipo, titulo, pauta, min_s, publicado_em)
    select x.ref, x.tipo, x.titulo, x.pauta, x.min_s, x.publicado_em
    from jsonb_to_recordset(p->'conteudos') x(ref text, tipo text, titulo text, pauta text, min_s int, publicado_em timestamptz)
    on conflict (ref) do update set titulo = excluded.titulo, pauta = coalesce(excluded.pauta, conteudos.pauta), min_s = excluded.min_s, publicado_em = excluded.publicado_em
    where (conteudos.titulo, conteudos.pauta, conteudos.min_s, conteudos.publicado_em)
      is distinct from (excluded.titulo, coalesce(excluded.pauta, conteudos.pauta), excluded.min_s, excluded.publicado_em);
  get diagnostics b = row_count;
  insert into public.votacoes (id, titulo, opcoes, abre_em, fecha_em, max_votos)
    select x.id, x.titulo, x.opcoes, x.abre_em, x.fecha_em, coalesce(x.max_votos, 3)
    from jsonb_to_recordset(coalesce(p->'votacoes', '[]')) x(id text, titulo text, opcoes jsonb, abre_em timestamptz, fecha_em timestamptz, max_votos int)
    on conflict (id) do update set titulo = excluded.titulo, opcoes = excluded.opcoes, abre_em = excluded.abre_em, fecha_em = excluded.fecha_em, max_votos = excluded.max_votos
    where votacoes.abre_em > now()
      and (votacoes.titulo, votacoes.opcoes, votacoes.abre_em, votacoes.fecha_em, votacoes.max_votos)
        is distinct from (excluded.titulo, excluded.opcoes, excluded.abre_em, excluded.fecha_em, excluded.max_votos);
  get diagnostics c = row_count;
  return format('pautas %s, conteudos %s, votacoes %s', a, b, c);
end $$;

create or replace function public.sincronizar_conteudo()
returns text language plpgsql security definer set search_path = public, extensions as $$
declare r extensions.http_response; v text;
begin
  begin
    perform extensions.http_set_curlopt('CURLOPT_TIMEOUT', '15');
    select * into r from extensions.http_get('https://awhuuu.com.br/dados/palhetas.json');
    if r.status <> 200 then raise exception 'site respondeu %', r.status; end if;
    v := public._aplicar_lista(r.content::jsonb);
    if v <> 'pautas 0, conteudos 0, votacoes 0' then insert into public.sincronias (ok, detalhe) values (true, v); end if;
  exception when others then
    v := 'ERRO: ' || left(sqlerrm, 300);
    insert into public.sincronias (ok, detalhe) values (false, v);
  end;
  delete from public.sincronias where quando < now() - interval '60 days';
  return v;
end $$;
revoke all on function public._aplicar_lista(jsonb), public.sincronizar_conteudo() from public, anon, authenticated;

select cron.schedule('palhetas-lista', '*/15 * * * *', 'select public.sincronizar_conteudo()');
