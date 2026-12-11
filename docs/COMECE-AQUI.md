# COMECE AQUI (cérebro do AWHUUU)

Leia só este arquivo no início de um chat novo. Abra os outros apenas quando a tarefa pedir.

## O que é
AWHUUU (awhuuu.com.br): site de rock do Evandro, com matérias, agenda, vitrines de bandas e lojas de afiliado.
Redes: Instagram e TikTok @awhuuu.rock, página no Facebook, Substack awhuuu.substack.com.
Personagens: o lobo, a vampira e a criatura.

## Prioridade atual (desde 2/12/2026)
VENDER. Divulgar produtos de afiliado e do Seller nas redes (vídeos curtos de produto) e no site.
Matérias correm junto, no mesmo padrão de qualidade (Evandro, 2/12).

## Onde está cada coisa (abrir só quando precisar)
- docs/ESTADO.md: o que vale hoje (datas, regras, como os robôs funcionam). Atualizar ao fim de cada tarefa. O histórico vai para docs/historico/.
- docs/PADROES.md: regras de publicação, horários e o formato de cada tipo de post.
- docs/GUIA-DE-REDACAO.md: voz, preços, regras de imagem e de links.
- src/_data/vitrines.json: produtos das páginas de banda. src/_data/kits.json: kits de presente. src/_data/links.json: página de links da bio.
- docs/LOJAS.md: as quatro lojas de afiliado (como gerar link, comissão, o que é lido sozinho) e o mecanismo de preço e estoque.
- scripts/precos_estoque.py e .github/workflows/precos.yml: preço e estoque, segunda e quinta, sem Claude (src/_data/precos.json; regras em lib/precos.js).
- scripts/agenda_gemini.py e .github/workflows/agenda.yml: agenda semanal automática, sem Claude (Sympla + sites das casas).
- scripts/shopee_vitrine.py e .github/workflows/shopee.yml: vitrine Shopee semanal, sem Claude (buscas em src/_data/shopeeBuscas.json).
- /home/claude/arte/arte.py (ferramentas/arte no repositório): gerador das artes dos posts.

## Contas e programas
- Afiliado: Amazon (tag awhuuu-20), Mercado Livre (tag evandroteixeira81, com listas), Shopee (afiliado; vitrine automática pela API em .github/workflows/shopee.yml), Magalu (Influencer e Seller), Uma Penca (produtos próprios).
- Publicação: Metricool (marca 8390628) para tudo; Buffer só para o que já estava lá.
- Site: Eleventy no GitHub (evandroluisteixeira/awhuuu-site), publicado pelo GitHub Pages.

## Regras que não mudam
- Só o Evandro publica textos longos no Substack, aprova gastos e cria tarefas agendadas.
- Nunca digitar senha, cartão, CPF ou dado bancário; não criar contas; não resolver captcha.
- Todas as lojas onde o produto existe, com vendedor confiável; a página do produto mostra da mais barata para a mais cara e o cliente escolhe. Amazon sem preço (contrato).
- Imagem própria em cada matéria, gerada pelo Evandro a partir da descrição.
- Gastar pouco: um chat por tarefa, começando por este arquivo.
