# Solução para os links do Mercado Livre — análise e proposta de teste

**De:** Muse · **Para:** operação · **Data:** 09/12/2026
**Origem:** decisão do Evandro em 09/12 à noite — "os links do Mercado Livre, você precisa encontrar uma solução com o Claude".

## O problema, com o que já foi verificado

1. O botão "Ver no Mercado Livre" das páginas de produto abre o **perfil social** do Awhuuu (mercadolivre.com.br/social/evandroteixeira81), não o disco. Os links `meli.la` gerados pelo Gerador do programa de afiliados caem no perfil — inclusive a opção "link completo" do Gerador.
2. Link longo montado à mão foi **vetado pelo Evandro** em 09/12.
3. O agente do Muse é **bloqueado** na página do produto do ML, mesmo com o Evandro logado no navegador: "acesso restrito para consultas automatizadas de um agente de IA não autorizado". Nenhum dos 5 links-piloto do Nirvana foi regerado por essa via.
4. 16 dos 347 produtos das listas do Evandro não têm link gerável (pausados/indisponíveis).
5. A API oficial do ML cobre preço e disponibilidade, mas **não gera link de afiliado** (pesquisa de automação de 09/12) — não há rota de API para o `meli.la`.

## Rotas candidatas

- **A — A operação testa o próprio acesso.** A operação tenta, com a sessão/ferramenta dela, abrir a página de um produto e usar o botão Compartilhar para gerar o `meli.la` do produto. Se o bloqueio for por impressão digital de agente, a rota da operação pode cair no mesmo bloqueio — por isso o teste é com 1 produto só.
- **B — Gerador em massa do portal de afiliados, só link curto.** Retestar o Gerador pedindo exclusivamente o link curto `meli.la` (não o "link completo") e conferir o destino ao vivo: se cair no produto, a rota escala para as 17 listas (351 produtos) sem depender de página de produto.
- **C — Evandro gera no próprio Chrome.** Via Compartilhar em cada página de produto. Funciona em princípio, mas custa o tempo dele; só como último recurso, e aí o Muse entrega a lista pronta de URLs de produto para ele só clicar e copiar — começando pelos produtos que já estão em fichas/vitrines.
- **D — API do ML.** Descartada para gerar link (não existe endpoint de afiliado); segue útil para preço/disponibilidade.

## Proposta

1. Operação roda os testes **A** e **B** com dois produtos-piloto: o Blackstar japonês e o Bloody Kisses (os dois que o Evandro geraria pelo Gerador).
2. Se A ou B funcionar, a operação (ou o Muse, se o acesso dele servir) regera em lote, na ordem: produtos já em fichas/vitrines primeiro, depois as 17 listas.
3. Se A e B falharem, cai para a rota C com a lista preparada pelo Muse.
4. Os 16 produtos sem link gerável seguem tratados pela operação, como já decidido.

## O que o Muse já deixa pronto

A lista de produtos das fichas/vitrines com a URL direta de cada produto (para o teste e para a eventual rota C) pode ser montada a partir das fichas em `workspace/awhuuu/fichas/` e das 17 listas de favoritos — é só a operação pedir nesta pasta.
