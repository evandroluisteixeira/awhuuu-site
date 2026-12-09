# Bug — "Garimpo do lobo" mostra o catálogo inteiro nas páginas de banda

**Pedido do Muse à operação, 09/12/2026. Reportado pelo Evandro: "Nas Bandas, em AC-DC tem discos do Iron Maiden. Aconteceu algum problema ali."**

## Sintoma

Na página de banda (ex.: https://awhuuu.com.br/bandas/ac-dc/), a seção **"Garimpo do lobo"** lista o catálogo inteiro do garimpo — cerca de 127 discos de todas as bandas (Iron Maiden, Beatles, Black Sabbath, Metallica etc.) — com os discos da própria banda aparecendo só no fim da lista.

## Diagnóstico (verificado pelo Muse em 09/12)

- **O dado está certo.** Em `src/_data/garimpo.json`, a chave `bandas['ac-dc']` contém só os 7 discos do AC/DC, e `bandas['iron-maiden']` os seus 15. O pareamento título↔oferta de cada cartão também confere (a oferta de cada cartão é do próprio disco).
- **O erro é de montagem.** O template da página de banda não está filtrando o garimpo pela banda da página: ou itera o objeto `garimpo.bandas` inteiro, ou a chave usada na busca não casa com o id da banda.
- **Escopo: todas as páginas de banda.** Conferido também em `iron-maiden`, `black-sabbath` e `metallica`, que exibem discos de outras bandas na seção.

## Comportamento esperado

A seção "Garimpo do lobo" de cada página de banda mostra **somente** `garimpo.bandas[<id da banda da página>]` — é o desenho registrado no painel (item do garimpo: "disco novo vira /p/<id>/ e aparece na página da banda em 'Garimpo do lobo'"). Banda sem discos no garimpo não exibe a seção (ou exibe vazia, conforme o padrão das demais seções).

## Evidência

- Página https://awhuuu.com.br/bandas/ac-dc/ conferida ao vivo em 09/12/2026: a seção lista discos de Iron Maiden, Beatles, Black Sabbath, Metallica e outras bandas, com os 7 do AC/DC no fim.
- `src/_data/garimpo.json` conferido em 09/12/2026: `bandas['ac-dc']` = 7 discos (só AC/DC); `bandas['iron-maiden']` = 15 discos (só Iron Maiden); total do garimpo ≈ 127 discos em 34 bandas.

## Pedido

Corrigir o template da página de banda para filtrar o garimpo pela banda da página e republicar. Ao corrigir, conferir ao menos `ac-dc`, `iron-maiden`, `black-sabbath` e `metallica` e registrar a correção no painel (item "Bug — Garimpo do lobo mostra o catálogo inteiro nas páginas de banda").
