# Verificação — links de afiliado e capas no site — 09/12/2026

Verificado em 09/12/2026: leitura de `src/_data/produtos.js`, `lib/precos.js`,
`src/produto.njk`, `src/_data/vitrines.json`, `src/_data/shopee.json`, página
viva do Nirvana e verificação visual no navegador (sem compra, sem login).

## O que está certo

- **Capa na página do produto: SIM.** Em
  `awhuuu.com.br/p/nirvana-mtv-unplugged-in-new-york/` a capa aparece
  (`/img/capas/unplugged.jpg`). O template `produto.njk` mostra a imagem
  sempre que o campo `imagem` existe.
- **Página da banda Nirvana: tudo certo.** Logo, 24 imagens da vitrine
  (Amazon, Mercado Livre e local), seções, linha do tempo e shows.
- **Amazon: certo.** Links com `?tag=awhuuu-20` e preço nunca exibido no site
  (contrato de Associados).
- **Shopee na loja: certo.** Links curtos `s.shopee.com.br/<código>` abrem o
  produto certo na Shopee (testado: jaqueta de couro, R$ 649). Imagens
  carregam ao rolar (alguns quadros brancos no carregamento inicial).

## Problema 1 — o link do Mercado Livre não leva ao produto

- O botão "Ver no Mercado Livre" da página do Unplugged abre o **perfil
  social do Awhuuu** (`mercadolivre.com.br/social/evandroteixeira81`), não a
  página do disco. Lá o disco aparece em destaque, mas por **R$ 240,93**,
  diferente dos **R$ 269,33** informados na página do Awhuuu (conferido em
  07/12). Ao clicar em "Ir para produto", o Mercado Livre pede login.
- Ou seja: o leitor dá dois cliques e bate numa tela de login antes de ver o
  produto. Isso derruba a conversão.
- Causa provável: o link curto `meli.la` foi gerado a partir da página do
  perfil/loja, não da página do produto. **A corrigir:** gerar os `meli.la`
  a partir da página de cada produto, logado como evandroteixeira81, e
  conferir se o destino é o anúncio (ex.:
  `mercadolivre.com.br/nirvana-unplugged-in-ny-vinyl-lp/p/MLB2073461632`).
- O robô de preços lê o Mercado Livre 2x por semana e tira do ar o que
  esgotou — por isso a página do Unplugged hoje só tem 1 oferta (o CD sumiu).

## Problema 2 — as fichas novas usam link Shopee sem afiliado

- As 9 fichas (6 de 08/12 + 3 de 09/12) trazem URLs diretas
  `shopee.com.br/<produto>-i.<loja>.<item>`. O formato que funciona no site
  é o link curto de afiliado `s.shopee.com.br/<código>` (é o que está em
  `shopee.json` e o único `shopee` em `vitrines.json`).
- **Antes de entrar no `vitrines.json`, cada URL Shopee da ficha precisa ser
  convertida no portal de afiliados da Shopee para o link curto.** Se entrar
  a URL direta, o clique funciona, mas não gera comissão.
- O mesmo vale para a imagem: a ficha do Maiden deixou `imagem` como
  PENDENTE — sem URL de capa, a página do produto fica sem imagem.

## Problema 3 — Magalu: nenhum link no `vitrines.json` ainda

- Não há nenhuma URL `magazineluiza` em `vitrines.json`. As ofertas Magalu
  das fichas são inéditas no cadastro.
- A confirmar com a operação: o link direto do produto Magalu já carrega a
  atribuição da loja `magazineawhuuu`, ou precisa de parâmetro/link de
  afiliado próprio. Não assumir.

## Teste dos `meli.la` — 09/12/2026 (4 links do Nirvana)

- **É geral, não só do Unplugged.** Os 4 links testados abrem o perfil social
  (`mercadolivre.com.br/social/evandroteixeira81`), mudando só o `ref`:
  Nevermind vinil R$ 254,39; In Utero CD R$ 61,90; In Utero vinil R$ 240,93;
  Incesticide CD R$ 55. Em todos, o produto certo aparece em destaque com
  preço visível, e o perfil abre sem login.
- **A atribuição existe:** a URL final traz `matt_word=evandroteixeira81` e
  `matt_tool=63745037` — o clique é do afiliado. O problema é só o caminho:
  o leitor cai no perfil e precisa de mais um clique ("Ir para produto") —
  e no teste anterior esse clique pediu login.
- **Preços no perfil vs site:** Nevermind vinil R$ 254,39 (vitrine: R$ 246);
  In Utero vinil R$ 240,93 (vitrine: R$ 233); In Utero CD e Incesticide
  batem com a vitrine. O robô atualiza 2x por semana.
- **O que resolve:** gerar os links a partir da página de cada produto (o
  `meli.la` de produto abre o anúncio direto) ou aceitar o perfil como
  destino e deixar claro no botão. A decidir com a operação.
- **Tentativa de regeneração em 09/12:** o usuário entrou na conta
  evandroteixeira81 (via Google) e abriu a página do Unplugged, mas o
  Mercado Livre exibiu "Acesso bloqueado — restrito para consultas
  automatizadas de um agente de IA não autorizado" e encerrou o trabalho do
  agente. Nenhum link foi regerado. A regeneração só dá para fazer direto no
  navegador do usuário, sem o agente: abrir cada página de produto,
  Compartilhar, copiar o novo `meli.la`.

## Prazo: os preços manuais expiram em 10 dias

- `lib/precos.js`: preço digitado à mão (Shopee e lojas que o robô não lê)
  só vale por 10 dias (`VALIDADE_DIAS`). Depois, o botão mostra "ver preço".
- Fichas de 08/12 expiram ~18/12; de 09/12, ~19/12. Se a operação não aplicar
  as fichas até lá, os preços somem da página (o produto continua, sem número).
- O robô só lê Mercado Livre e Magalu — preço Shopee sempre será manual e
  precisa de reconferência a cada 10 dias.

## Checklist para a operação aplicar as fichas

1. Converter cada URL Shopee em link curto `s.shopee.com.br` no portal de
   afiliados.
2. Regerar os `meli.la` a partir da página de cada produto (não do perfil).
3. Confirmar a atribuição dos links Magalu.
4. Preencher a `imagem` de cada item (capa real do disco, da pasta
   "Awhuuu! · Capas" ou da imagem do produto na loja).
5. Aplicar antes de 18/12 (fichas de 08/12) e 19/12 (fichas de 09/12) para os
   preços não expirarem.

## Atualização 09/12 — decisão sobre os links do Mercado Livre

Em 09/12 o Evandro definiu: links do Mercado Livre são só os gerados pelo
programa. O Claude testou no Gerador (linkbuilder) e o "link completo"
oficial também leva ao perfil social do afiliado, igual ao `meli.la` — é o
desenho do programa. Com isso, o link montado à mão (URL do produto com
`matt_word`/`matt_tool`), que abre o produto direto mas não é gerado pelo
programa e não tem comissão comprovada, fica de fora. O checklist acima vale
com essa correção no item 2: os links oficiais levam ao perfil, e isso passa
a ser aceito como o comportamento do programa.
