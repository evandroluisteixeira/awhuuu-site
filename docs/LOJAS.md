# Lojas do AWHUUU: as quatro de afiliado e a própria

Versão de 4/12/2026. Prioridade nº 1 do AWHUUU é vender; este arquivo diz como cada loja funciona e o que roda sozinho.
Nenhuma venda registrada até 4/12 em nenhuma das quatro.

## Quadro rápido

| Loja | Conta | Link de afiliado | Preço e estoque no site | Quem confere |
|---|---|---|---|---|
| Mercado Livre | afiliado `evandroteixeira81` | meli.la, pelo botão Compartilhar do app ou do navegador do app | lido sozinho, segunda e quinta | robô (`precos.yml`) |
| Amazon | Associados, tag `awhuuu-20` | `amazon.com.br/dp/<ASIN>?tag=awhuuu-20` | **sem preço** ("ver preço") | ninguém precisa: o preço fica na Amazon |
| Shopee | afiliado, ID 18311181383 (e-mail pessoal); vitrine collshp.com/awhuuu | s.shopee.com.br, pelo "Obter link" no painel | preço manual, some depois de 10 dias | Evandro/chat até sair a Open API (pedida em 4/12) |
| Magalu | Influencer, loja `magazineawhuuu` (magazinevoce.com.br); Seller à parte | qualquer produto aberto dentro da loja | lido sozinho, segunda e quinta (do GitHub abre; daqui do chat dá captcha) | robô (`precos.yml`) |
| Uma Penca | loja própria (camiseta, caneca, ecobag) | link da loja | preço fixo, digitado em `loja.json` | Evandro quando mudar |

Senhas: o Evandro trocou a senha da Shopee em 4/12. Se uma sessão pedir login de novo, avisar o Evandro; nunca digitar senha.

## Como o preço e o estoque se mantêm sozinhos (desde 4/12)

1. `scripts/precos_estoque.py` roda no GitHub Actions (`.github/workflows/precos.yml`) **segunda e quinta, ~6h53**, sem crédito do Claude.
2. Ele visita todo link do Mercado Livre e do Magalu que aparece no site (dados e matérias), lê preço e se o anúncio está no ar, e grava `src/_data/precos.json`.
3. O site (regras em `lib/precos.js`) usa esse arquivo em toda página de produto, vitrine de banda, kit, achado e `/ir/`:
   - **esgotado ou fora do ar:** a oferta some; o produto cai para a próxima loja; o achado e o `/ir/<id>/` passam a levar a `/p/<id>/`; sem nenhuma loja, a página diz "esgotado nas lojas que o lobo acompanha";
   - **preço lido:** é o que aparece, com a data da leitura;
   - **preço manual** (Shopee): aparece por 10 dias a partir da data registrada; depois, "ver preço";
   - **Amazon:** nunca mostra número.
4. O relatório sai em Actions > Preços e estoque. Se houver **REPOSIÇÃO URGENTE** (achado das próximas duas semanas com a loja esgotada, ou produto sem nenhuma loja), a execução fica vermelha e o GitHub manda e-mail.
5. **Reposição:** abrir o relatório, achar outro anúncio (de preferência página de catálogo `/p/MLB...`, com vários vendedores), trocar o `url` no JSON. Os endereços `/p/<id>/` e `/ir/<id>/` dos posts continuam valendo. Dá para fazer sem Claude, pelo editor do GitHub.

Primeira leitura (4/12): 174 links do ML no ar, nenhum esgotado; 11 mudaram mais de 15% (ex.: CD Innuendo do Queen de R$ 71 para R$ 120; vinil Novo Aeon do Raul de R$ 380 para R$ 299). A Yamaha Pacifica 012 ficou só com a oferta do Magalu.

## Regra de exposição (Evandro, 4/12)

- O cliente escolhe: toda loja onde o produto existe entra no cadastro, e a página `/p/<id>/` mostra todas, da mais barata para a mais cara, cada uma com a data.
- "Menor preço" só entre o mesmo formato (CD com CD) e só quando não há Amazon na lista (o contrato da Amazon proíbe comparar sem mostrar o preço dela).
- O preço não vai gravado em vídeo, imagem nem texto de matéria novo: quem mostra é o cartão do produto, que se atualiza.

## Por que a Amazon não mostra preço

O contrato de Associados (Participation Requirements e IP License) só permite exibir preço e disponibilidade obtidos pela API oficial (Creators API ou PA API), com data e hora ao lado e atualização em até 24 horas. Também proíbe robô de coleta e função de acompanhamento de preço. A API só libera depois das primeiras vendas qualificadas. Quando liberar: gravar as chaves nos Secrets do GitHub e ligar a leitura da Amazon no mesmo `precos_estoque.py`.

Até lá, os vídeos de achado que já mostram preço da Amazon (semanas 3 e 4 de dezembro, virada do ano) ficam como estão; os próximos saem sem preço.

## Por loja

### Mercado Livre
- Link: botão Compartilhar na página do produto, logado na conta de afiliado. Comissão de música em 28/11: 12%.
- Todo meli.la abre o perfil social com o produto no topo: isso é normal. Sem produto = anúncio fora do ar.
- Listas de afiliado: o chat sugere o tema, o Evandro monta a lista.
- Vendedor: preferir catálogo com vários vendedores; fugir de CD barato importado "novo sem caixa" (cara de cópia).

### Amazon
- Link curto por ASIN com `?tag=awhuuu-20`. A página `/ir/` não redireciona sozinho para a Amazon (contrato); mostra o botão.
- O navegador na nuvem é bloqueado pela Amazon; conferir pelo navegador do app.

### Shopee
- Painel affiliate.shopee.com.br (abre só no navegador do Evandro). Comissão base 3%; alguns vendedores pagam extra (12% a 18%): priorizar esses.
- Vitrine pública: collshp.com/awhuuu, 16 produtos em `src/_data/shopee.json`, mostrados na /loja/.
- Vitrine automática pronta (`shopee_vitrine.py`, `shopee.yml`), esperando a Open API. Quando a Shopee aprovar: gravar SHOPEE_APP_ID e SHOPEE_SECRET nos Secrets do GitHub e rodar a ação "Vitrine Shopee" à mão. Depois, ligar a leitura de preço da Shopee no `precos_estoque.py`.

### Magalu
- Influencer: link = produto aberto dentro da loja `magazineawhuuu`; busca em /magazineawhuuu/busca/<termo>/. Comissão de eletrônicos baixa (~2%).
- Lido pelo robô do GitHub (em 4/12: 9 de 11 com preço, 2 saíram da loja). Do chat o Magalu responde com captcha: não se contorna.
- Seller (Marketplace): conta de vendedor, só vale com fornecedor ou dropshipping. No radar.

## Rotina de organização (sem pressa, até as vendas começarem)
- Cada produto novo entra no cadastro com **todas** as lojas onde existe (ML, Amazon, Shopee, Magalu), não só a mais barata.
- Segunda: olhar o relatório de Preços e estoque; repor o que ficou vermelho.
- Fim do mês: conferir nos painéis das quatro se houve venda ou clique e anotar no ESTADO.
