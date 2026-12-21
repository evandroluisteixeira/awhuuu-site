-- Desfaz 0011 (prêmios da peça infra:premios-codigo). Quem já comprou fica com o destrave guardado em destraves_conta.
update public.regras_gasto set ativo = false where item in ('moldura-lua', 'carteirinha');
update public.premios set ativo = false where id = 'dedicatoria-bilhete';
drop function if exists public.dedicatoria_bilhete(date);
drop function if exists public.minha_carteirinha();
drop function if exists public.vitrine_matilha();
create function public.vitrine_matilha()
 returns table(nome text, titulo text, cor text)
 language sql stable security definer set search_path to 'public'
as $f$
  with t as (
    select distinct on (usuario) usuario, left(substr(item, char_length('titulo-perfil:') + 1), 40) as titulo
    from public.destraves_conta where item like 'titulo-perfil:%' order by usuario, comprado_em desc
  ), c as (
    select distinct on (usuario) usuario, substr(item, char_length('cor-nome:') + 1) as cor
    from public.destraves_conta where item like 'cor-nome:%' order by usuario, comprado_em desc
  )
  select p.nome_exibicao, t.titulo, case when c.cor ~ '^([a-z0-9-]{1,30}|#[0-9a-fA-F]{6})$' then c.cor end
  from public.perfis p left join t on t.usuario = p.id left join c on c.usuario = p.id
  where t.usuario is not null or c.usuario is not null
$f$;
grant execute on function public.vitrine_matilha() to anon, authenticated;
