# Padrões de publicação do Awhuuu!

Este é o documento-mestre: diz **qual é o modelo** de cada tipo de publicação. Os detalhes de escrita ficam no `GUIA-DE-REDACAO.md`, o esqueleto da reportagem no `MODELO-MATERIA.md` e a rotina no `OPERACAO.md`; aqui eles se juntam numa ficha por formato. Versão 1, de 30/11/2026, feita a partir das decisões já tomadas. Cresce aos poucos: cada decisão nova do Evandro entra na ficha certa, com a data.

## Regras que valem para tudo

1. **Ter conteúdo quando as pessoas chegarem.** Publicar mais e mais perto: o calendário não deve empurrar matéria pronta para semanas depois. O que fica pronto sai na primeira vaga. (Evandro, 30/11)
2. **Mesmo horário em redes diferentes não é problema.** Só se evita o que a plataforma proíbe. (Evandro, 30/11)
3. **Qualidade do texto antes de tudo.** Toda matéria e todo texto de assinante passam por três camadas antes de sair: a voz (skill `evandro` nos trechos de ensaio; voz da casa no resto), a limpeza de marcas de IA (skill `humanizer`) e, nos textos longos e nas pesquisas, a revisão em seis frentes (skill `conselho`). (Evandro, 30/11)
4. **Produto em toda peça que puder levar link**, sempre com capa ou foto, preço e botão, e sempre no **menor preço entre as lojas associadas** (Amazon, Mercado Livre, Shopee, Magalu). Disco: CD e vinil. Banda citada: link para a página da banda, que tem a vitrine. (28/11 e 30/11)
5. **Personagens** (lobo, vampira, criatura) em toda peça de divulgação. (28/11)
6. **Vídeo no meio do texto**, imagem onde ajuda, e **link só para o que já saiu**. (28/11)
7. **Toda afirmação tem fonte**; o que não se confirma não entra, ou entra marcado como dúvida.
8. **Imagem própria para cada matéria.** Nada de reaproveitar a ilustração genérica da editoria: antes de agendar, pedir ao Evandro uma imagem específica, com uma descrição pronta do que gerar (lugar, época, personagem, objetos que contam a história). A capa da matéria e a capa do carrossel são a mesma imagem. (Evandro, 30/11, depois do CBGB)
9. **Publicação do site:** duas tarefas agendadas disparam o site às 20h01 e às 23h59, porque o agendamento do GitHub atrasa horas. (30/11)

## Linhas: as tribos do rock (provisório, Evandro, 4/12)

O rock é múltiplo, e o AWHUUU dá espaço também para o som obscuro que a mídia de rock tradicional não cobre. As linhas não são editorias novas: são **etiquetas** que atravessam todas as editorias (Rota, Hora, Mondo, Pedrada, Fita, Garagem, Trapos, Imortais, Remendo). Elas vão se desenhar pelo material reunido e, principalmente, pela resposta do público.

| Linha | O que cabe | Quem apresenta |
|---|---|---|
| Clássica | os gigantes dos anos 50 a 80, rock brasileiro histórico | lobo |
| Pesada | metal em todas as vertentes, hardcore, extremo | lobo (até surgir personagem próprio) |
| Sombra | gótico, post-punk, darkwave, deathrock, industrial | vampira |
| Porão | underground, autoral, cena local, bandas obscuras e esquecidas | a definir |
| Alternativa e pop | indie, grunge, emo, pop punk, nu metal | a definir |

- **Cada matéria leva o campo `linha`** no topo (uma ou duas), e a legenda dos posts leva a hashtag da linha (#rockclassico, #metal, #goth / #postpunk, #underground, #alternativo).
- **Medida:** no balanço do mês, comparar por linha o alcance, os salvamentos e os comentários (Metricool) e os cliques em produto (Umami, evento "oferta"). A linha que responder ganha mais pauta.
- **Personagem novo só depois que a linha provar resposta** (dois meses acima da média), desenhado para o estilo.
- **Ofertas:** som obscuro quase não tem disco em Amazon e Mercado Livre. Ali, a venda passa por roupa e acessório (Trapos e Bugigangas, Shopee), vinil importado, livros e o Clube ("assine um estilo").
- **Agenda:** desde 4/12 a busca da Sympla traz também as noites de DJ góticas e post-punk (são boa parte dessa cena).
- **Contatos:** o Evandro está fazendo amizade nas redes com perfis góticos e obscuros, bandas, movimentos e casas. Eles também são fonte de pauta.

## Horários

| O quê | Quando |
|---|---|
| Matéria do dia (site + carrossel + Facebook + TikTok) | 20h |
| **Hora do Lobo** (crônica de madrugada) | **23h58**, com os posts no mesmo minuto (Evandro, 30/11: "cara de coisa noturna") |
| Peças de produto (kits, achados, estante) | 12h ou 17h |
| Reels | 18h |
| Último Bonde (agenda do fim de semana) | sexta, 12h |
| Substack | ver ficha |

O site libera a matéria no minuto da data, pelo fluxo `.github/workflows/espera.yml`. Hora diferente de 20h: mudar a data da matéria **e** a dos posts.

## Fichas

### Reportagem (Rota 666, Hora do Lobo, Mondo Bizarro, As Imortais, Remendo)
- **Quem assina:** lobo (Rota, Hora, Mondo), vampira (Imortais), criatura (Remendo).
- **Tamanho:** 1.800 a 2.800 palavras. Esqueleto: `MODELO-MATERIA.md`.
- **Leva:** ficha no topo; 3 a 5 vídeos no ponto em que a música aparece; citações de quem viveu; boxe; fontes no fim.
- **Produtos:** 1 ou 2 no corpo (`{% produto %}`), todos nos Achados, com capa (o site acha a foto pelo link; se não achar, pôr `imagem`). Bandas citadas viram link para `/bandas/<slug>/`.
- **Divulgação:** carrossel de 7 a 9 cards (ver Guia, "Redes"), Facebook com link direto, TikTok com a versão vertical.

### Pedrada do Dia (um disco)
- **Tamanho:** 1.000 a 1.600 palavras. Nota em fases da lua.
- **Produtos:** o disco em CD e vinil, no menor preço; capa sempre.

### Fita Gasta (playlist)
- **Tamanho:** 800 a 1.200 palavras, um comentário por faixa; playlist no Spotify.
- **Produtos:** os discos de onde saem as faixas mais fortes.

### Guia de compra (Garagem, Trapos e Bugigangas)
- **Tamanho:** 1.500 a 2.500 palavras. Degraus de preço e "a escolha do lobo".
- **Produtos:** cada item com foto e o mesmo produto em todas as lojas onde existe; a mais barata primeiro.
- **Divulgação:** carrossel + Reel com o quadro "A escolha do lobo".

### Vitrine de banda (`/bandas/<slug>/`)
- **Seções:** discos de estúdio; ao vivo e coletâneas; achados raros; pra ler; o equipamento; o visual.
- **Regra:** discografia completa disponível, CD e vinil, menor preço com vendedor confiável (ver Guia, "Preço"). Nota de uma frase com fato verificável por item. Preço conferido toda segunda.
- **Ordem:** a banda ganha vitrine quando aparece numa matéria. Feitas: Nirvana, Kiss, Raul Seixas, Ozzy, Queen, Beatles.

### Peça de produto (kits, achados da semana, estante)
- **Formato:** carrossel com capa de personagem, um card por produto ou kit, card final "link na bio".
- **Imagem:** sem foto de artista em capa de disco ou livro, a não ser arquivo enviado pelo Evandro.
- **Destino:** página do site com todos os links (`/presentes/`, `/loja/`, vitrine da banda).

### Carta do Lobo (Substack, aberta a todos)
- **Ritmo:** um texto a cada quinze dias, mesmo dia da semana. 2.500 a 4.000 palavras.
- **Assina:** Evandro, em primeira pessoa (sem a cena das aulas de canto).
- **Leva:** 4 a 6 vídeos, até duas ilustrações, "Para levar pra casa" antes de "Para ouvir", com capa, preço e botão; fontes no fim; 2 ou 3 links para o site.
- **No dia:** story no Instagram e post no Facebook com link direto e texto curto.

### Texto para assinantes (Substack pago)
- **Decidido em 30/11/2026.** Um texto pago por mês, na Sexta de Lua Cheia. Quem publica é o Evandro; eu deixo o rascunho pronto.
- **Quatro formatos, em rodízio:**
  1. **Ensaio longo e pessoal:** reportagem com tese, como "Papai Noel, velho batuta". Vídeos no meio, produtos no fim.
  2. **Discografia comentada:** uma banda disco a disco, ligada à vitrine dela no site.
  3. **Playlist faixa a faixa:** a fita da Sexta de Lua Cheia com um comentário para cada faixa.
  4. **Bastidores:** como uma matéria foi apurada, o que ficou de fora, o que vem por aí.
- **Antecipação, todo mês:** o assinante pago lê a matéria da semana antes de ela sair no site.
- **Produtos no fim:** capa, texto curto com preço e botão do Substack ("Comprar o vinil · R$ 255"), com o menor preço entre as lojas. Aviso de afiliado logo abaixo.
- **Dezembro:** "Papai Noel, velho batuta" (rascunho 226709390), já com os botões.

### Note do Substack
- **Ritmo:** três por semana. Uma frase forte, um link (matéria, vitrine ou texto do Substack). Story e Facebook no dia.

### Último Bonde (agenda)
- **Roda sozinho** toda segunda de manhã (agenda, casas, bandas) e vira carrossel na sexta.

## Antes de publicar (checagem única)

- [ ] Voz certa e texto passado pelo `humanizer`; texto longo passado pelo `conselho`.
- [ ] Fontes listadas; datas e números conferidos.
- [ ] Vídeos no meio, imagem de personagem na abertura.
- [ ] Produtos com capa, preço da semana e loja mais barata; CD e vinil quando for disco.
- [ ] Bandas citadas com link para a página delas.
- [ ] Links só para o que já saiu.
- [ ] Data e hora da matéria iguais às dos posts.
