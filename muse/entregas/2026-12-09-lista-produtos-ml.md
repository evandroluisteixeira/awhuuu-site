# Varredura das 17 listas do Mercado Livre — resumo

**Fonte:** varredura feita em 09/12/2026 no navegador do Evandro (conta evandroteixeira81), nas 17 listas em https://myaccount.mercadolivre.com.br/bookmarks/list?tab=list#hub
**Arquivo com os dados:** `2026-12-09-lista-produtos-ml.csv` (nesta pasta, muse/entregas/) — 347 produtos + cabeçalho (348 linhas, conferido)

## Contagens

| | |
|---|---|
| Produtos únicos | **347** |
| Links `meli.la` gerados | **331** |
| Sem link gerável | **16** |

As 17 listas somavam 356 posições; "Minhas recomendações" tinha duplicatas de fronteira de paginação e a posição #33 era duplicata da #32 — total de produtos únicos: 347. (Obs.: o relatório da varredura diz "242" em um trecho para "Minhas recomendações", mas a lista numerada tem 241 itens nessa lista, nº 107–347, e a soma confere com 347.)

## Achado central

**Todos os 331 links gerados (331/331) redirecionam para o perfil social de afiliado "Awhuuu Rock"** (https://www.mercadolivre.com.br/social/evandroteixeira81) e **não para a página do produto**. A página do perfil exibe no topo o produto compartilhado (nome, preço, botão "Ir para produto") e abaixo a aba "Para você". É um comportamento sistemático do Compartilhar desta conta, não um erro isolado. Quem clicar chega ao perfil e precisa clicar em "Ir para produto".

Método usado na varredura: em cada página de produto, botão Compartilhar → Telegram (a aba aberta mostra o link curto na URL). Cada canal gera um código diferente para o mesmo produto — todos os links registrados são os do canal Telegram.

## Produtos sem link gerável (16)

Todos sem botão Compartilhar e sem caixa de compra.

| Nº | Produto | Lista | Motivo |
|---|---|---|---|
| 27 | Revolver | The Beatles CDs | indisponível |
| 48 | AT-Lp60xbt Prata | Toca discos | pausado |
| 50 | AT-Lp60x Preto | Toca discos | pausado |
| 57 | No More Tears | Ozzy Osbourne CDs | indisponível |
| 76 | Cubo Cheiro De Musica | Awhuuu | pausado |
| 80 | Toca Discos AT-Lp120xusb-bk-c | Awhuuu | pausado |
| 87 | Les Paul Marquês Poseidon Gt-182 | Awhuuu | pausado |
| 88 | Les Paul Marquês Poseidon Gt-183 | Awhuuu | pausado |
| 99 | Pedal Yuimer Mk-20 Branco | Awhuuu | variação fora de oferta (página de catálogo sem Compartilhar) |
| 112 | Dvd Rock Brasilia | Minhas recomendações | pausado |
| 152 | Cd Beatles - Love | Minhas recomendações | pausado |
| 184 | Cd Nirvana Unplugged In New York | Minhas recomendações | pausado |
| 195 | Cd Ozzy No More Tears (mesmo nº 57) | Minhas recomendações | indisponível (mesmo produto do nº 57) |
| 233 | Cd Queen - The Miracle Edição Limitada | Minhas recomendações | página de catálogo indisponível |
| 270 | Lp Raul Seixas - Uah-bap-lu-bap-lah-béin-bum! | Minhas recomendações | pausado |
| 323 | Cd Nirvana - Nevermind | Minhas recomendações | página de catálogo indisponível |

## Por lista

| Lista | Produtos |
|---|---|
| Meus favoritos | 2 |
| Led Zeppelin CDs | 6 |
| Led Zeppelin LPs | 1 |
| Moda masculina | 1 |
| Moda feminina | 1 |
| Iron Maiden CDs | 6 |
| The Beatles CDs | 10 |
| Raul Seixas LPs | 3 |
| Primeira guitarra | 11 |
| Queen CDs | 3 |
| Guitarras | 1 |
| Toca discos | 10 |
| Ozzy Osbourne CDs | 2 |
| Iron Maiden LPs | 3 |
| Raul Seixas CDs | 5 |
| Awhuuu | 41 |
| Minhas recomendações | 241 |
| **Total** | **347** |

## Observações

- Duplicatas entre listas ("mesmo nº X") estão no CSV com o MLB do produto original e o link gerado naquela ocorrência.
- Itens com variação salva trazem o MLB da variação na coluna `mlb`.
- Itens 330–347 trazem a URL exata observada na coluna `nome` (a lista original não trazia MLB direto para eles; o MLB foi extraído do `wid` ou do slug da URL).
- Nada foi comprado, nenhum anúncio foi editado, nenhum preço foi alterado e nenhuma mensagem foi enviada durante a varredura.
