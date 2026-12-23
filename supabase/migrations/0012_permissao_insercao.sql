-- 0012 — Devolve a permissão de INSERT ao site (Claude, 23/12/2026). APLICADA em 23/12/2026 ~03h00 (Brasília) com o sim do Evandro.
--
-- O que estava quebrado: as tabelas têm a política de RLS que deixa o site inserir
-- ("partida entra", "site vota", "site insere"), mas falta o GRANT INSERT para os papéis anon e authenticated.
-- Sem o GRANT, o Postgres recusa antes de olhar a política: "permission denied for table ranking_jogos" (42501),
-- conferido em 23/12 simulando o papel anon numa transação desfeita.
-- Efeito no site: nenhuma partida entra no ranking de nenhum jogo (ranking_jogos com 0 linhas),
-- a Copa do Rock não grava voto desde 14/12, e o formulário "mande sua banda" não grava envio.
-- A leitura continua só pelas funções (ranking_top, placar_copa etc.); aqui volta só o INSERT.
--
-- Desfazer: revoke insert on public.ranking_jogos, public.votos_copa, public.bandas_enviadas from anon, authenticated;

grant insert on public.ranking_jogos to anon, authenticated;
grant insert on public.votos_copa to anon, authenticated;
grant insert on public.bandas_enviadas to anon, authenticated;
