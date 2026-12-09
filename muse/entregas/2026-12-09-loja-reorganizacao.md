# Loja — diagnóstico e proposta de reorganização

**Entrega do Muse, 09/12/2026.** Pedido do Evandro (09/12): Bandas e Loja são as partes mais bagunçadas do site e as que interferem na estratégia de vender; a loja precisa ficar bem organizada para facilitar para o cliente. Método: leitura das páginas ao vivo em 09/12/2026 (/loja/, /presentes/, o guia Presente de lobo, umapenca.com/awhuuu, uma página /p/ e uma página de banda) e dos dados do repo (src/_data: produtos.js, vitrines.json, catalogo.json, garimpo.json, achadosDoLobo.json, loja.json, shopee.json, kits.json). Isto é spec para a operação desenhar — nenhum código foi mexido.

## O que já funciona (não mexer)

- **O cadastro único de produtos (produtos.js) está certo.** Ele junta vitrines (168 itens de 7 bandas), catalogo (72), garimpo (127 discos de 81 bandas) e achados (32) em **348 produtos únicos**, cada um com página fixa /p/<id>/; 45 produtos existem em 2 ou mais fontes e são fundidos numa página só.
- **A página /p/<id>/ está boa:** ofertas de todas as lojas ordenadas, checagem de preço/estoque (lib/precos.js), aviso de afiliado completo, aviso de compra internacional e o bloco "Mais de <banda> nas lojas". É a melhor página de compra do site.
- **A página de banda** já mostra vitrine ("Leve o <banda> pra casa") e garimpo ligando para os /p/ — é o modelo que a loja deveria seguir.

## Diagnóstico — os problemas, com evidência

### 1. A /loja/ ignora o /p/ e vende com link direto
Na página ao vivo: 92 cartões de produto e 207 links com texto — **zero link para /p/<id>/**. Todos os botões vão direto à loja parceira (43 Amazon, 39 Mercado Livre, 26 Shopee, 14 Magalu, 8 Uma Penca). Resultado: quem entra pela porta principal da loja **não compara preços entre lojas pelo mesmo produto**, que é justamente a promessa do /p/. A rota de compra definida para o site (vitrine → /p/<id>/ → loja, do mais barato ao mais caro) só vale para quem chega pela matéria ou pela página da banda. Em /presentes/ é quase igual: só 1 link /p/ em mais de 30; os itens dos kits vão direto à loja.

### 2. Uma página só, sem navegação, com o título errado em 85% dela
/loja/ inteira tem só **dois títulos de seção (H2)**: "Coisas do Awhuuu!" e "Achados da Shopee". Tudo o que vem depois — vitrines inteiras de Ozzy e Raul, guias de guitarra e toca-discos, livros — aparece sob o guarda-chuva de "Achados da Shopee", embora a maioria dos links dessas partes seja de Mercado Livre, Amazon e Magalu. Não há busca, filtro nem âncoras de seção. E o dado já prevê organização que a página não usa: loja.json declara 7 categorias (Vinil, CD, Livro, Instrumento e equipamento, Roupa e acessório, Vídeo, Outros) que não viram navegação nenhuma.

### 3. Duplicação visível na mesma página
**11 títulos de produto aparecem 2 vezes na mesma /loja/** (Audio-Technica AT-LP60X, Tagima TG-530, Boss Katana Mini, Mate-me por favor, Eu sou Ozzy, Rock in Rio — a história, Krig-ha Bandolo!, a camiseta da Uma Penca e os acessórios de spikes). Causa: vitrine, catalogo, destaques e guias despejam cartões na mesma página sem passar pelo cadastro único — o /p/ funde as fontes, a loja não. A mesma vitrine ainda existe inteira em dois lugares: na página da banda e despejada na /loja/.

### 4. O catálogo mais fresco é invisível na loja; o mais velho é a vitrine
**105 dos 127 discos do garimpo não aparecem em /loja/** (conferido: Senjutsu, Khaos Legions, Perpetual Chaos, Invincible Shield, Dark Matter — nenhum). O garimpo é o catálogo que se mantém sozinho (robô, gerado em 09/12, preço checado), mas na loja ele não existe. Quem alimenta a /loja/ são as fontes manuais mais antigas: shopee.json (manual, atualizado 03/12), vitrines (precos_em de 28/11 a 02/12) e kits (precos_em 28/11).

### 5. Preço manual vencido exibido como atual
Regra da casa: preço manual vale 10 dias. Em 09/12: vitrines com precos_em de 28/11 a 02/12 (7 a 11 dias), kits de 28/11 (11 dias), Shopee manual de 03/12 com preço fixo no cartão ("R$ 649"). A /loja/ exibe 35 preços. No /p/, a checagem automática tira oferta esgotada e ordena; no cartão inline da loja, o preço velho fica — o cliente clica e encontra outro valor na loja, o que corrói a confiança justamente na página de vender.

### 6. Presente dividido em duas portas que não se falam
Existem duas respostas para "quero dar um presente": o **guia Presente de lobo** (matéria, é a landing da campanha de Meta Ads no ar) e **/presentes/** (kits por faixa de preço). Elas não se ligam: o guia tem 0 links para /presentes/; /loja/ também tem 0 links para /presentes/. E as lógicas são diferentes — o guia organiza por faixa e perfil, /presentes/ só vende 5 kits fechados. Quem chega com um orçamento na mão não tem uma página navegável por faixa de preço: tem um texto para ler ou um kit para aceitar inteiro.

### 7. Produto próprio misturado com afiliado
"Coisas do Awhuuu!" (Uma Penca) abre a página — certo. Mas os itens próprios **reaparecem como cartões no meio das seções de afiliados** ("Camiseta Lobo da Lua Cheia (Uma Penca)", 2 vezes além da seção própria), borrando a diferença entre "loja nossa" e "indicação com comissão". Na Uma Penca o cliente ainda sai para outra vitrine, com outro visual e outro checkout (preços redondos lá, R$ 80; no site, R$ 79,90). Produto próprio é a única venda com margem cheia e a única que o Clube pode abraçar — merece porta própria e rótulo claro, não cartão repetido.

### 8. Aviso de afiliado inconsistente
Em /loja/, o aviso é a frase curta de loja.json, uma vez só, no topo, antes de ~92 cartões e de seções que misturam quatro lojas parceiras; quem cai no meio da página (Google, link compartilhado) não vê aviso nenhum. Em /p/ e em /presentes/ o aviso é completo e correto. O padrão bom já existe — falta aplicar o mesmo em toda página que vende.

### Resumo pelo olhar do cliente
| O cliente procura | O que ele encontra hoje |
|---|---|
| Um presente com orçamento X | Um guia para ler OU 5 kits fechados, em páginas que não se ligam |
| Discos da banda Y | A vitrine mora na página da banda; na loja, cartões soltos e duplicados da mesma banda |
| Um CD ou um vinil | Nenhuma navegação por formato, embora a categoria exista no dado |
| Comparar preço do mesmo disco | Só se chegar pela matéria ou pela banda; pela loja, link direto a uma loja só |
| Novidade barata e conferida | O garimpo (fresco, automático) não aparece na loja |
| Coisa da própria marca | Misturada com afiliado, repetida, e o checkout é em outro site sem aviso claro |

## Proposta — a loja como índice do cadastro único

### Princípios
1. **A loja não vende direto: ela encaminha.** Todo cartão de produto, em qualquer página, leva a /p/<id>/ (1º clique); a loja parceira é o 2º clique. É a rota já definida para matérias e posts — a loja entra na mesma regra. Fim do link direto em /loja/, /presentes/ e cartões de guia.
2. **Uma fonte só.** As prateleiras da loja são geradas do cadastro único (produtos.js), nunca de JSON paralelo despejado inline. Fonte nova de produto entra no cadastro e aparece na loja automaticamente — como o garimpo já faz nas páginas de banda.
3. **Preço exibido é preço vivo ou dentro da validade.** Cartão com preço manual vencido (mais de 10 dias) mostra "ver preço" e leva ao /p/, onde a checagem automática resolve.

### Arquitetura — portas por intenção de compra
**/loja/ vira um hub curto**, com seis portas e prateleiras de destaques (poucos cartões por porta, com "ver tudo"):
- **Presentes** → /presentes/ reformulada (abaixo).
- **Por banda** → índice de bandas com vitrine ou garimpo; a vitrine completa continua morando na página da banda (bloco Comprar do hub v2); a loja mostra 3–4 destaques por banda e linka.
- **Discos** → CD e vinil do cadastro inteiro, com o garimpo como espinha dorsal (é o catálogo vivo) e a vitrine marcada como curadoria quando o disco é dos dois.
- **Livros** → categoria Livro do cadastro.
- **Pra tocar** → instrumentos e equipamento + os guias (primeira guitarra, toca-discos) apresentados como guias, não como cartões soltos.
- **Coisas do Awhuuu!** → porta própria da Uma Penca (abaixo).

As categorias já declaradas em loja.json (Vinil, CD, Livro, Instrumento e equipamento, Roupa e acessório) viram as páginas de prateleira de verdade — o dado já nasceu pronto para isso.

### Vitrine × garimpo, sem duplicar
- **Vitrine = curadoria**: o que o Awhuuu! recomenda da banda, com texto. Mora na página da banda.
- **Garimpo = catálogo**: o que existe para comprar, mantido pelo robô. Alimenta a porta Discos e completa a discografia na página da banda.
- Na loja, os dois **nunca** são despejados inline: a prateleira mostra destaques com selo ("escolha do lobo" para vitrine, "garimpo" para o resto) e linka para /p/ ou para a página da banda. O mesmo disco aparece uma vez só por prateleira, porque a prateleira lê o cadastro fundido.

### Presentes: uma porta só
- /presentes/ vira **navegável por faixa de preço** (até R$ 50, até R$ 100, até R$ 200, acima de R$ 200), gerada do cadastro pelo menor preço vivo de cada /p/.
- Os 5 kits atuais viram **sugestões nomeadas dentro das faixas** (o kit continua existindo como ideia, mas cada item leva ao seu /p/).
- O guia Presente de lobo continua como conteúdo sazonal (e landing da campanha), mas **aponta para /presentes/** nas faixas — e /loja/ linka /presentes/ na porta Presentes. Uma intenção, uma página de compra.

### Uma Penca: loja própria, com rótulo
- Bloco visualmente distinto, só no hub e na porta própria, com o rótulo **"Loja própria do Awhuuu!"** e a explicação curta de que é produção sob demanda da marca, com checkout na Uma Penca.
- Nenhum cartão de produto próprio repetido dentro de prateleira de afiliado; nome do produto sem o sufixo "(Uma Penca)" duplicado.
- É a ponte natural com o Clube da Lua Cheia (produto próprio é o que a assinatura pode premiar) — a porta própria deixa isso pronto.

### Aviso e medição
- Aviso de afiliado padrão (o texto completo que já está no /p/) no topo de /loja/, /presentes/ e das páginas de prateleira, + uma linha curta no fim de cada prateleira.
- A medição já existe (GA4, evento clique_loja por loja/produto/página): com a rota única, dá para medir porta → /p/ → loja e saber qual porta vende.

### Fases sugeridas para a operação
1. **Ganho imediato, sem redesign:** trocar os links diretos de /loja/ e /presentes/ por /p/<id>/, eliminar os 11 duplicados, corrigir o título "Achados da Shopee" para cobrir só a seção da Shopee e linkar /presentes/ a partir de /loja/ e do guia.
2. **Hub e prateleiras:** /loja/ como hub de portas, prateleiras geradas do cadastro único, páginas por categoria/formato e índice por banda.
3. **Presentes navegável:** faixas por preço vivo, kits como sugestões, guia apontando para /presentes/.
4. **Aposentar fontes paralelas de cartão:** shopee.json manual deixa de renderizar cartão próprio (os achados entram no cadastro como produto/achado, com data e sem preço fixo vencido) e loja.json vira só configuração do hub (título, chamada, aviso, portas).

## O que esta spec não muda
- As páginas /p/<id>/ e o produtos.js (são a base certa).
- A vitrine na página da banda (spec v2 do hub cobre o desenho dela).
- A Uma Penca em si (vitrine e checkout continuam lá; muda só como o site apresenta e linka).
