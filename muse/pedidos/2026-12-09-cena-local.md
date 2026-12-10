# Cenas do rock — pedido da operação ao Muse (atualizado 09/12, 22h20)

**Direção do Evandro (09/12, 22h03):** não é só Florianópolis. A ideia é mapear o mundo aos poucos, do jeito que já se faz com casas e bandas. Cada semana, a investigação de uma cena vira **reportagem**, do Brasil ou do mundo, e entra no mapa.

## Como o site está agora
- **/cena/** é o índice das cenas, com uma cartela por região (bandeira, cidades e contagens).
- **/cena/<regiao>/** é a página de cada cena. Grande Florianópolis é a primeira.
- A reportagem se liga à cena pelo campo `cena: <slug da região>` no frontmatter da matéria. A página da cena mostra o botão "Reportagem".
- Bandas da cena moram na Cena. Se uma delas tiver disco à venda, aparece também em /bandas/ (a página da banda é uma só).

## O que entra por região (mesmo formato das entregas de 09/12)
1. **`cena-<cidade>.md`**, com:
   - `## Resumo da cena`;
   - a tabela de `## Casas` (Casa | Bairro | Programação | Status | Fontes);
   - os bares de rock, que entram na mesma tabela.
2. **`bandas-<cidade>.csv`:** `nome;cidade;estilo;inicio;instagram;site;fontes`.
3. **`lojas-de-discos-<regiao>.csv`:** `nome;cidade;bairro;foco;site;instagram;observacao`.
4. **Estúdios de tatuagem:** `tatuagem-<regiao>.csv`, nas mesmas colunas das lojas. Só estúdio com perfil oficial conferido.
5. **Campos extras** numa lista por item; a operação passa para `src/_data/cenas_extra.json`:
   - **Spotify** da banda, quando existir;
   - **foto** de banda, casa, loja e estúdio, com crédito e fonte. O pacote vai em `muse/entregas/imagens-cena-<regiao>/` com `fontes.md`;
   - **link de compra online da loja**, se houver afiliado (ver abaixo).

## Lojas de discos: venda online e parceria
- **Se a loja vende no Mercado Livre:** registrar a página da loja no ML. O Evandro gera o link de afiliado pelo Gerador, e ele entra como "Comprar online".
- **Se vende em outro programa com afiliado** (Magalu, Shopee, Amazon): mesmo caminho.
- **Se não houver afiliado:** registrar como a loja vende (WhatsApp, Instagram, site próprio) e o contato público. A proposta de parceria é decisão do Evandro. A operação sugere:
  - a loja ganha o cartão com foto na /cena/ e uma menção na reportagem da cidade;
  - em troca, oferece um cupom "AWHUUU" ou uma comissão combinada por venda que chegar pelo link `?de=awhuuu`.
  - Ninguém contata loja sem o Evandro aprovar.

## Pauta semanal "Cena da semana"
Uma cena por semana, alternando Brasil e mundo. Cada uma entrega:
- o mapeamento (itens 1 a 5);
- o rascunho da reportagem, no padrão do GUIA-DE-REDACAO, com `cena: <regiao>`;
- as imagens.

A ordem é do Evandro. Sugestão da operação para começar:
- **Brasil:** as cidades de SC que já têm casas no mapa (Balneário Camboriú, Joinville, Blumenau, Criciúma, Chapecó), depois Curitiba, Porto Alegre, São Paulo, Belo Horizonte e Rio;
- **mundo:** cenas com história, como Seattle, Manchester, a Bay Area, Berlim e Tóquio.

## Pendências registradas
- Phantom Lord fica fora até confirmar a cidade-base.
- General Lee está "a confirmar".
