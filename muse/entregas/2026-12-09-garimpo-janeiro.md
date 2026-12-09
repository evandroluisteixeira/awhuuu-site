# Garimpo de janeiro/2027 — produtos que faltavam para as matérias

**Entrega do Muse, 09/12/2026**, atendendo a `muse/pedidos/2026-12-09-encaixe-janeiro.md`.
Lista completa no `.csv` irmão (`2026-12-09-garimpo-janeiro.csv`): **20 ofertas aprovadas**.
Preços de 09/12/2026 — preço manual vale 10 dias (rechecar até ~19/12).

Método: catálogo Meta (mesma leitura das fichas de 09/12), páginas de produto da
Magalu lidas em 09/12 e buscas complementares. A Shopee bloqueia a leitura direta
das páginas e o catálogo não expõe nome nem avaliações das lojas Shopee — onde o
vendedor aparece só pelo número da loja, a observação do CSV pede a confirmação
do nome, da nota e do tempo de casa na página antes de publicar. Mercado Livre
segue bloqueado para o agente: os anúncios achados entram com a página registrada
e o aviso de gerar o link pelo Gerador oficial.

## Achado, por produto

- **Pink Floyd — Animals, vinil (2018 Remix):** 2 ofertas Shopee (R$ 369,00 e
  R$ 469,99, a segunda com master de Bernie Grundman). O `p:pink-floyd-animals`
  ganha o vinil que faltava.
- **Pink Floyd — Wish You Were Here, CD:** 4 ofertas (Shopee R$ 62,90 e
  R$ 65,00; Magalu R$ 72,36 digipack Sony e R$ 78,90 acrílica Columbia).
- **Pink Floyd — The Dark Side of the Moon, vinil:** 2 ofertas Shopee da edição
  de 50 anos (R$ 399,90 na THE ORIGINALS e R$ 555,00 em 180g). Dá para criar o
  `p:pink-floyd-dark-side` que não existia.
- **Legião Urbana (1985), CD:** 5 ofertas (Shopee R$ 36,00 / R$ 58,00 /
  R$ 69,99; Magalu R$ 43,91 no Pix pela Casa & Cultura e R$ 78,90 digipack
  Universal). É o produto principal da matéria de 2/1 — está coberto.
- **Legião Urbana — Dois, CD:** 1 oferta aprovada (Shopee R$ 88,00 digipack).
- **Legião Urbana — As Quatro Estações, CD:** 1 oferta (Shopee, Camaleão Music,
  R$ 33,90 — o menor CD da entrega).
- **David Bowie — Blackstar, CD:** 3 ofertas (Magalu R$ 78,90 Sony; Shopee
  R$ 120,00 europeu digipak; Mercado Livre R$ 629,98 na edição japonesa
  Blu-spec CD2, item de colecionador).
- **David Bowie — "Heroes", CD:** 1 oferta (Shopee, digisleeve importado EU,
  R$ 179,90).
- **Type O Negative — Bloody Kisses, CD:** 1 oferta (Mercado Livre, edição
  expandida 2 CDs, R$ 296,01) — a única do disco nas lojas associadas.

## Buracos — não achado em nenhuma loja associada (09/12)

- **Legião Urbana (1985), vinil:** nenhum LP novo nas lojas verificadas (só o
  compacto 12" de "Ainda É Cedo", que é single). Os outros três discos da banda
  seguem na mesma situação da ficha.
- **David Bowie — Blackstar, vinil:** nenhum LP novo nas lojas associadas.
- **David Bowie — Hunky Dory, CD:** não achado. Existe o **vinil** da edição
  2015 (Rhino/Parlophone) no Mercado Livre por R$ 293,43 (anúncio
  MLB5088285141) — se a operação quiser, o disco entra pelo vinil.
- **Type O Negative — Bloody Kisses, vinil:** nada nas lojas associadas. O LP
  duplo de 30 anos (*Suspended in Dusk*, 2024, importado lacrado) existe em
  lojas independentes (Altea Records, R$ 539,99; Dropi Digital, R$ 615,00),
  sem link de afiliado — não entra na vitrine, fica o registro.
- **Type O Negative — October Rust, vinil:** não achado em lugar nenhum
  (só merchandising: patches e camisetas).
- **Livro *Soul on Fire* (Jeff Wagner):** nenhuma oferta verificada nas lojas
  associadas. É importado (FYI Press, 2014; ISBN-13 9781934859452, também
  catalogado como 9781401917487). A Touché Livros (Brasil) remete a compra para
  a Amazon — caminho: a operação confirma a página na Amazon e cria o link com
  `tag=awhuuu-20`, **sem registrar preço** (regra da casa).

## Vetos aplicados nesta rodada

- **Total Cd's (Shopee, vetado):** as ofertas dele para Wish You Were Here CD
  (R$ 34,90) e Dois CD (R$ 49,90) **não entraram** no CSV, mesmo sendo as mais
  baratas — veto por relatos de réplica/sem IFPI (ver
  `2026-12-09-vetos-fichas.csv`).
- **CD Músicas (Shopee, vetado):** nenhum item novo nesta rodada (os CDs
  "Remasterizado/fanmade" da Legião já tinham sido removidos na ficha).
- **Armazém do Livro (Magalu, vetado):** nenhum item nesta rodada.
- Fora por outros motivos: CDs da Magalu **sem estoque** (Dois, A Musical,
  R$ 33,90; As Quatro Estações, R$ 50,90 — rechecar, virariam os menores
  preços), usados, kits, singles, DVDs e camisetas (o "Bloody Kisses" da
  Magalu é um cropped, não o disco), e o CD *Heroes — Low Symphonies*
  (Philip Glass), que não é o álbum do Bowie.

## Avisos de link (para a operação aplicar)

- **Magalu:** os links diretos de produto **não** pagam comissão — gerar todos
  de dentro de `magazinevoce.com.br/magazineawhuuu`. Dois links da Legião
  foram achados em lojas de **outros divulgadores** (magazinealc e
  magazineprecodeouro): servem só como prova de que o produto existe.
- **Shopee:** todos os links são URL de produto — converter para
  `s.shopee.com.br` no portal de afiliados (ou esperar a API de 11/12).
- **Mercado Livre:** link oficial só pelo Gerador (Evandro/operação); os dois
  anúncios do CSV (Blackstar japonês e Bloody Kisses 2CD) precisam de
  confirmação do vendedor na página antes de entrar.
- **Amazon:** nenhum preço registrado, como manda a regra.
