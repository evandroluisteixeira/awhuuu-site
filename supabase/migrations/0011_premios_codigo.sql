-- 0011 · Os 3 prêmios baratos que faltavam (Diretor, 21/12/2026; peça infra:premios-codigo).
-- Moldura e carteirinha viram destraves (como a cor e o título): compra e já é seu, sem ninguém aprovar.
-- A dedicatória continua resgate; quem entrega é o robô do Bilhete (dedicatoria_bilhete).
-- Desfazer: 0011_desfazer.sql.

insert into public.regras_gasto (item, rotulo, preco, tipo, ativo) values
  ('moldura-lua', 'Moldura de lua cheia no nome (30 dias)', 80, 'permanente', true),
  ('carteirinha', 'Carteirinha da Matilha', 100, 'permanente', true)
on conflict (item) do update set rotulo = excluded.rotulo, preco = excluded.preco, tipo = excluded.tipo, ativo = true;

-- deixam de ser prêmio de resgate (nunca foram ligados; nenhum resgate)
delete from public.premios where id in ('moldura-ranking', 'carteirinha')
  and not exists (select 1 from public.resgates r where r.premio in ('moldura-ranking', 'carteirinha'));

update public.premios set ativo = true, estoque = 1,
  descricao = 'O Bilhete do Lobo de uma sexta vai dedicado ao seu nome da conta. Um por semana, na ordem dos pedidos.'
  where id = 'dedicatoria-bilhete';

-- vitrine: título, cor e a moldura (vale 30 dias a partir da compra mais recente)
drop function if exists public.vitrine_matilha();
create function public.vitrine_matilha()
 returns table(nome text, titulo text, cor text, moldura_ate date)
 language sql stable security definer set search_path to 'public'
as $f$
  with t as (
    select distinct on (usuario) usuario, left(substr(item, char_length('titulo-perfil:') + 1), 40) as titulo
    from public.destraves_conta where item like 'titulo-perfil:%'
    order by usuario, comprado_em desc
  ), c as (
    select distinct on (usuario) usuario, substr(item, char_length('cor-nome:') + 1) as cor
    from public.destraves_conta where item like 'cor-nome:%'
    order by usuario, comprado_em desc
  ), m as (
    select usuario, ((max(comprado_em) + interval '30 days') at time zone 'America/Sao_Paulo')::date as ate
    from public.destraves_conta where item like 'moldura-lua:%'
    group by usuario having max(comprado_em) > now() - interval '30 days'
  )
  select p.nome_exibicao, t.titulo,
         case when c.cor ~ '^([a-z0-9-]{1,30}|#[0-9a-fA-F]{6})$' then c.cor end,
         m.ate
  from public.perfis p
  left join t on t.usuario = p.id
  left join c on c.usuario = p.id
  left join m on m.usuario = p.id
  where t.usuario is not null or c.usuario is not null or m.usuario is not null
$f$;
revoke all on function public.vitrine_matilha() from public;
grant execute on function public.vitrine_matilha() to anon, authenticated;

-- carteirinha: nome, número de entrada e data, só para quem destravou
create or replace function public.minha_carteirinha()
 returns jsonb language plpgsql stable security definer set search_path to 'public'
as $f$
declare v_uid uuid := auth.uid(); p public.perfis; v_n bigint;
begin
  if v_uid is null then return jsonb_build_object('ok', false, 'motivo', 'sem-sessao'); end if;
  if not exists (select 1 from public.destraves_conta where usuario = v_uid and item = 'carteirinha:matilha') then
    return jsonb_build_object('ok', false, 'motivo', 'nao-destravada');
  end if;
  select * into p from public.perfis where id = v_uid;
  select count(*) into v_n from public.perfis where criado_em <= p.criado_em;
  return jsonb_build_object('ok', true, 'nome', p.nome_exibicao, 'numero', v_n,
                            'desde', (p.criado_em at time zone 'America/Sao_Paulo')::date);
end $f$;
revoke all on function public.minha_carteirinha() from public;
grant execute on function public.minha_carteirinha() to authenticated;

-- dedicatória do Bilhete: o robô pede o nome da sexta; o resgate mais antigo é entregue e o estoque volta a 1.
-- Repetir a chamada para a mesma sexta devolve o mesmo nome. Só aceita uma sexta de hoje até 9 dias à frente.
create or replace function public.dedicatoria_bilhete(p_sexta date)
 returns text language plpgsql security definer set search_path to 'public'
as $f$
declare v_nota text := 'bilhete ' || p_sexta::text; v_id bigint; v_uid uuid; v_nome text;
begin
  if p_sexta is null or extract(isodow from p_sexta) <> 5
     or p_sexta < (now() at time zone 'America/Sao_Paulo')::date
     or p_sexta > (now() at time zone 'America/Sao_Paulo')::date + 9 then
    return null;
  end if;
  select pf.nome_exibicao into v_nome from public.resgates r join public.perfis pf on pf.id = r.usuario
    where r.premio = 'dedicatoria-bilhete' and r.nota = v_nota limit 1;
  if v_nome is not null then return v_nome; end if;
  select id, usuario into v_id, v_uid from public.resgates
    where premio = 'dedicatoria-bilhete' and estado in ('pendente', 'aprovado')
    order by pedido_em limit 1 for update skip locked;
  if v_id is null then return null; end if;
  update public.resgates set estado = 'entregue', nota = v_nota, decidido_em = now() where id = v_id;
  update public.premios set estoque = 1 where id = 'dedicatoria-bilhete';
  select nome_exibicao into v_nome from public.perfis where id = v_uid;
  return v_nome;
end $f$;
revoke all on function public.dedicatoria_bilhete(date) from public;
grant execute on function public.dedicatoria_bilhete(date) to anon, authenticated;
