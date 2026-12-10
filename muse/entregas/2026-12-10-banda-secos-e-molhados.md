# Secos & Molhados — cadastro completo proposto

Entrega do Muse, 10/12/2026. Ficha de banda no formato hub v2 (modelo: `muse/entregas/2026-12-09-modelo-pagina-banda-v2.md`; referências de formato: as fichas do Ozzy Osbourne, da Rita Lee, do Raul Seixas, do Gilberto Gil e do Tom Zé, entregues em 09 e 10/12). O cadastro atual tem **texto vazio**, **Instagram vazio** e uma discografia de **9 itens com dois intrusos de 1978** — *"A Volta dos Secos & Molhados"*, que é a **reedição do LP de estreia** (não um disco novo), e *"Que fim levaram todas as flores ?"*, que é **uma faixa do álbum de 1978** (não um álbum) —, **um ano errado** (*Barulho de Rock e Gesta* registrado como 2020) e **um disco de estúdio faltando** (*Chato-Boy*, 2011). Além disso, o cadastro marca a banda como **ativa (`ativa: true`) sem shows desde 2012**. Pesquisa em fontes públicas confiáveis (Wikipedia PT e EN, Discogs, Slipcue, setlist.fm, Spotify, site oficial citado nas fontes, imprensa e a página de João Ricardo). **Divergências reais entre fontes estão marcadas, não escondidas — inclusive o ano de *Barulho de Rock & Gesta* (2019 × 2020), as vendas do disco de estreia (700 mil × 1 milhão) e o estatuto de *Ouvido Nu* (2003) e *Puto* (2007), que as Wikipedias EN/FR/ES listam como discos da banda e a discografia oficial classifica como solo de João Ricardo.** Banda **inativa desde 2012**: o último show conhecido no setlist.fm é o do Cine Joia, em São Paulo, em 29/03/2012, e os períodos de atividade registrados terminam em 2011–2012.

**Conferida a lista de matérias publicadas e agendadas em src/materias/ (28 arquivos, título e date de cada um): nenhuma matéria dedicada a Secos & Molhados e nenhuma menção ao grupo nos textos. Nenhum risco de duplicação de pauta — com uma ressalva:** o documento `docs/PAUTAS-DIVERSIDADE.md` já prevê uma **Pedrada do Dia em 28/6/2027 sobre o primeiro disco (1973)** e o corpo de Ney Matogrosso no palco em plena ditadura. Não é matéria publicada nem agendada na fila, mas a operação **não deve duplicar essa pauta**. Esta entrega atende ainda ao pedido da operação em `muse/pedidos/2026-12-09-padronizacao-bandas.md`, que lista `secos-molhados` como pendente de texto, logo, foto, instagram e v2 (setlist.fm, turnês, bancada, curiosidades).

**Nota sobre o slug:** o briefing desta entrega escreveu o slug como `secos-e-molhados`, mas o cadastro atual — e o pedido da operação — usam **`secos-molhados`**. Proposta: **manter `secos-molhados`**, o slug já registrado.

## Cadastro: atual × proposto

| Campo | Atual | Proposto |
|---|---|---|
| nome | Secos & Molhados | manter |
| slug | secos-molhados | manter — ver nota sobre o slug acima |
| tipo | banda | manter |
| cena | clássica | manter |
| pais / pais_iso | Brasil / BR | manter |
| cidade | São Paulo | manter — origem da banda (Wikipedia PT) |
| inicio / fim | 1971 / *(vazio)* | inicio manter **1971** (o nome foi criado por João Ricardo em 1970; a primeira formação é de 1971). fim → **2012** (último período de atividade registrado) |
| ativa | **true** | **false** — sem shows desde 29/03/2012 (setlist.fm); períodos de atividade terminam em 2011–2012. Lançamentos digitais avulsos sob o nome até 2021 não são atividade de palco (ver "Fora da lista" e Pendências) |
| estilos | art pop, folk pop, glam rock, mpb | manter os 4 e **acrescentar rock progressivo e folk rock** — gêneros do infobox da Wikipedia PT (glam rock, rock progressivo, folk, folk rock, MPB) |
| escala | nacional | manter **nacional, SEM o selo "carreira internacional"** — o selo está vazio no cadastro e a análise abaixo **confirma que ele não se aplica** (decisão a registrar; ver "Escala e o selo") |
| selo | *(vazio)* | manter vazio — **sem selo** |
| site | https://www.secosemolhados.com/ | manter — listado como página oficial nas Wikipedias PT e EN, mas **não verificado ao vivo nesta sessão**: a tentativa de abertura do site falhou por erro de rede/DNS (ver canais) |
| instagram | *(vazio)* | **continua vazio — nenhum perfil oficial localizado** (ver canais). **Não exibir** |
| youtube | *(vazio)* | **continua vazio** — a Wikipedia EN cita um "Official Channel", mas o ID/handle **não foi localizado** nesta sessão (ver canais). **Não exibir** até confirmar |
| youtube_canal | *(vazio)* | **continua vazio** — mesmo motivo acima |
| spotify | cadastrado (4EKJxXaAZapG14Q5FTZoxm) | manter — **confirmado** nesta sessão via página do artista no Spotify (ver canais) |
| musicbrainz / wikidata | cadastrados (6840dcbe-3aca-4057-8d16-4799c3730e3a / Q7443916) | manter — **com ressalva:** o MusicBrainz lista os dois itens de 1978 como álbuns, e o erro do cadastro atual **espelha o MusicBrainz** (ver discografia) |
| foto / logo | vazios | pendentes — foto real só da pasta "Awhuuu! · Capas" do Drive ou fornecida pelo Evandro (regra da casa) |
| integrantes | João Ricardo e Ney Matogrosso (sem funções nem datas) | propor o **trio clássico com funções e datas** (abaixo) e documentar todas as fases na seção Formação |

## Texto de apresentação (proposto)

> Em 1973, três rapazes de rostos pintados, roupas extravagantes e vozes que ninguém sabia se eram de homem ou de mulher subiram num palco de São Paulo e viraram o maior fenômeno da música brasileira: os Secos & Molhados — João Ricardo (vocais, violão de doze cordas e harmônica), Gérson Conrad (vocais e violão) e Ney Matogrosso (vocais) — misturavam glam rock inglês, folk português, poesia brasileira e rock pesado num país em plena ditadura, e o Brasil comprou: o disco de estreia, homônimo, vendeu centenas de milhares de cópias em meses (as fontes divergem entre 700 mil e mais de 1 milhão) e emplacou "Sangue Latino", "O Vira", "Fala" e "Rosa de Hiroshima", o poema de Vinicius de Moraes musicado por Gérson Conrad.
>
> A formação clássica durou um verão: em 1974, depois do segundo disco e de um show histórico no Maracanãzinho — 30 mil pessoas dentro, 90 mil do lado de fora — e de uma turnê internacional que passou pelo México, o trio se desfez por brigas internas e financeiras. Ney Matogrosso seguiu para a carreira solo que o consagraria; João Ricardo, dono da marca após disputa judicial, manteve o nome vivo com novas formações: o terceiro disco, em 1978, trouxe o último sucesso nacional do grupo fora da formação original, "Que Fim Levaram Todas as Flores?", e vieram ainda o quarto disco (1980), *A Volta do Gato Preto* (1988), os discos-solo-sob-o-rótulo *Teatro?* (1999) e *Memória Velha* (2000), o autobiográfico *Chato-Boy* (2011, com Daniel Iasbeck) e o derradeiro *Barulho de Rock & Gesta* (2019).
>
> O legado ficou maior que a banda: em 2007, a Rolling Stone Brasil colocou o disco de estreia em 5.º lugar entre os 100 maiores discos da música brasileira, e a capa — quatro cabeças servidas em bandejas, fotografadas por Antônio Carlos Rodrigues — foi eleita pela Folha de S.Paulo a melhor capa de disco brasileiro de todos os tempos. Para quem chega agora: comece pelo disco de 1973, ouça "O Vira", "Sangue Latino", "Assim Assado" e "Rosa de Hiroshima" — e depois deixe o lobo guiar: tem glam, folk, poesia e um Brasil que dançava de rosto pintado enquanto a ditadura assistia, sem entender nada.

## Formação, músicos e parcerias por fase

João Ricardo é o único membro constante: criou o nome e o conceito, é dono da marca e liderou todas as sete formações documentadas. Ney Matogrosso e Gérson Conrad só estiveram na formação clássica (1973–74) — **a carreira solo de Ney (desde *Água do Céu – Pássaro*, 1975) não é Secos & Molhados** e não entra nesta ficha.

**Primeira formação (1971)** — **João Ricardo** (vocais, violão e harmônica), **Fred** (bongô) e **Antônio Carlos, "Pitoco"** (violão). Tocavam no Kurtisso Negro, no Bixiga, em São Paulo. Fred e Pitoco saíram em julho de 1971 para seguir carreira solo (Wikipedia PT).

**Formação clássica (1973–74)** — **João Ricardo** (vocais, violão e harmônica), **Gérson Conrad** (vocais e violão) e **Ney Matogrosso** (vocais). Ney chegou por indicação de **Luhli (Heloísa Orosco Borges da Fonseca)**, com quem João Ricardo compôs "O Vira" e "Fala"; Gérson Conrad era vizinho de João Ricardo. Músicos de apoio no palco e no estúdio: **Tato Fischer** (piano), **Marcelo Frias** (bateria e percussão), **Zé Rodrix** (piano e ocarina, participação especial — não era membro oficial), **Sérgio Rosadas** (flauta transversal e flauta de bambu), **John Flavin** (guitarra) e **Willy Verdaguer** (baixo) (Wikipedia PT; Wikipedia EN). O baterista Marcelo Frias aparece na capa do disco de estreia — a quarta cabeça na bandeja — mas não aceitou integrar o grupo (site de Ney Matogrosso).

**1977–78 (terceiro disco)** — **João Ricardo** (vocais, violão e harmônica), **Lili Rodrigues** (vocais), **Wander Taffo** (guitarra, violão), **João Ascensão** (baixo) e **Gel Fernandes** (bateria) (Wikipedia PT).

**1980 (quarto disco)** — **João Ricardo** (vocais, violão e harmônica), **Cesar Lampé** e **Roberto Lampé** (vocais), **Carlos Amantor** (vocais), **Mozarte Melo** (guitarra, violão), **Roberto Lazzarini** (teclados), **Jamil Joanes**, **Alexandre** e **Dadi** (baixo) e **Mamão** (bateria) (Wikipedia PT). **Divergência de grafia:** a Wikipedia PT grafa os irmãos "Lempé" no texto corrido e "Lampé" na tabela de membros — mantida aqui a grafia da tabela.

**1987–88 (quinta formação; *A Volta do Gato Preto*)** — **João Ricardo** (vocais, violão e harmônica), **Tôto Braxil** (vocais), **Edio França** (guitarra), **Fermando** (baixo) e **Ninho** (bateria); em 1988–90, só João Ricardo e Tôto Braxil (Wikipedia PT). **Divergência de grafia:** "Tôto Braxil" × "Totô Braxil" (o texto corrido da Wikipedia PT usa as duas formas). A grafia "Fermando" é a da tabela da Wikipedia PT — a confirmar.

**1999–2000** — João Ricardo **sozinho** como banda de um homem só: *Teatro?* (1999) e *Memória Velha* (2000) são discos solo sob o rótulo Secos & Molhados (Wikipedia PT; Revista Bula).

**2011–12 (última formação)** — **João Ricardo** (vocais, violão e harmônica) e **Daniel Iasbeck** (guitarra, baixo, bateria e vocal). A dupla lançou *Chato-Boy* em novembro de 2011 e iniciou nova turnê em 2012 (site oficial, via Wikipedia PT). **Divergência de grafia:** "Daniel Iasbeck" (Wikipedias PT/EN/FR, página de João Ricardo, site oficial) × "Daniel Lesbeck" (Revista Bula) — mantido **Iasbeck**.

**Proposta para o campo `integrantes` (trio clássico):** João Ricardo (vocais, violão e harmônica; 1971–2012), Ney Matogrosso (vocais; 1971–1974) e Gérson Conrad (vocais e violão; 1971–1974). As demais fases ficam documentadas nesta seção — o campo não comporta sete formações.

## Discografia de estúdio conferida

Conferida um a um contra as discografias da **Wikipedia PT e EN**, o **Discogs** (master 300422, do LP de 1973, com as reedições), o guia **Slipcue**, a página de **João Ricardo** na Wikipedia PT ("conforme discografia oficial do grupo"), a **Revista Bula**, o **Spotify** e o **MusicBrainz** (via GetMusic). A lista proposta tem **9 álbuns de estúdio** — o mesmo número do cadastro atual, mas com outra composição. Selos conforme as fontes citadas; onde o selo não foi localizado nesta sessão, está marcado e listado nas Pendências.

| # | Álbum | Ano | Selo | Natureza / nota |
|---|---|---|---|---|
| 1 | *Secos & Molhados* | 1973 | Continental (SLP 10.112) | Estreia. Gravado em 23/05/1973 no Estúdio Prova (SP), em 15 dias, sessões de 6 h/dia, 4 canais; lançado em 06/08/1973. Produção: João Ricardo e Moracy do Val. 13 faixas. Capa de Antônio Carlos Rodrigues |
| 2 | *Secos & Molhados II* | 1974 | Continental | Sem título na capa (capa preta). Lançado em agosto de 1974, no Fantástico. Único sucesso: "Flores Astrais" |
| 3 | *Secos & Molhados III* | 1978 | Philips | **Entra no lugar dos dois itens de 1978 do cadastro atual** — é o terceiro disco, o da formação com Lili Rodrigues, Wander Taffo, Gel Fernandes e João Ascensão. Hit: "Que Fim Levaram Todas as Flores?" |
| 4 | *Secos e Molhados IV* | 1980 | Philips | Com os irmãos César e Roberto Lampé. Sem sucesso comercial |
| 5 | *A Volta do Gato Preto* | 1988 | PolyGram | **Divergência de selo:** o infobox da Wikipedia PT diz PolyGram (1988); o Slipcue registra "Disco Ban, 1988" — mantido PolyGram, com a ressalva |
| 6 | *Teatro?* | 1999 | JR Records | Disco solo de João Ricardo sob o rótulo da banda (Slipcue; Revista Bula) |
| 7 | *Memória Velha* | 2000 | Eldorado | Disco solo de João Ricardo sob o rótulo da banda; último trabalho antes do hiato de 11 anos |
| 8 | *Chato-Boy* | 2011 | — (ver Pendências) | **Faltava no cadastro atual.** Álbum autobiográfico da dupla João Ricardo + Daniel Iasbeck, lançado em novembro de 2011 (site oficial, via Wikipedia PT) |
| 9 | *Barulho de Rock & Gesta* | 2019 | — (ver Pendências) | Nono e, até o momento, derradeiro trabalho da banda (Revista Bula). **Ano corrigido** (o cadastro dizia 2020). **Divergência de ano:** Wikipedia PT, página de João Ricardo e Revista Bula dizem **2019**; Spotify, MusicBrainz e Shazam datam de **2020** (a faixa "É Que Me Deu na Lata" saiu em 19/11/2020 pela distribuidora Tratore). Mantido 2019, como na discografia oficial. **Divergência de grafia do título:** "&" (Wikipedia PT, Revista Bula) × "e" (Spotify, cadastro atual) — mantida a grafia do cadastro, "Barulho de Rock e Gesta" |

**Correções ao cadastro atual (2 saem, 2 entram, 1 ano corrigido, 6 mantidos):**
- **Entram, porque faltavam:** *Secos & Molhados III* (1978), com o título correto, e *Chato-Boy* (2011).
- **Saem da lista de estúdio (2):** ***A Volta dos Secos & Molhados* (1978)** — **reedição do LP de estreia**, não disco novo (ver "Fora da lista"; o Discogs registra a edição Continental 101-404-173, de 1978, como *reissue* do álbum de 1973, com reedições posteriores em 1981, 1996 e 1997); ***Que fim levaram todas as flores ?* (1978)** — **é uma faixa do álbum III**, não um álbum (ver "Fora da lista"). Os dois erros espelham o MusicBrainz, que lista ambos como álbuns de 1978 — o cadastro atual provavelmente herdou a lista de lá.
- **Correção de ano (1):** *Barulho de Rock e Gesta* 2020 → **2019** (com a divergência registrada acima).
- **Mantidos (6):** *Secos & Molhados* (1973), *Secos & Molhados* (1974), *Secos e Molhados* (1980), *A Volta do Gato Preto* (1988), *Teatro?* (1999) e *Memória Velha* (2000).
- Resultado: 9 itens atuais − 2 intrusos + 2 que faltavam = **9 álbuns de estúdio**.

## Correções ao cadastro atual

Além da discografia, acima:
- **Texto vazio → texto de apresentação proposto** nesta entrega.
- **Estilos → acrescentar rock progressivo e folk rock** (infobox da Wikipedia PT).
- **Ativa: true → false; fim vazio → 2012.** A banda não faz shows desde 29/03/2012 (setlist.fm) e os períodos de atividade registrados são 1971–1974, 1977–1980, 1988, 1999–2000 e 2011–2012 (Wikipedia PT). Os lançamentos digitais avulsos de 2019–2021 sob o nome não são atividade de palco.
- **Integrantes: João Ricardo e Ney Matogrosso sem funções nem datas → trio clássico com funções e datas** (ver Formação).
- **Escala/selo:** nacional sem selo **já está cadastrado e é confirmado** pela análise abaixo — não é correção, é validação.
- **Garimpo:** o slot `"secos-molhados"` existe em `src/_data/garimpo.json`, mas está **vazio** — a vitrine nasce com esta ficha (ver Produtos).
- **Slug:** manter `secos-molhados` (o briefing escreveu `secos-e-molhados`; o cadastro e o pedido da operação usam `secos-molhados`).

## Fora da lista de estúdio

Registrar à parte, não excluir do cadastro — são discos reais, só não são álbuns de estúdio da banda:
- **Ao vivo:** *Ao Vivo no Maracanãzinho* (1980, Continental) — gravação do show de fevereiro de 1974 no Maracanãzinho, lançada seis anos depois; reeditado em LP pela Polysom (coleção Clássicos em Vinil, 2026); *Secos & Molhados Ao Vivo 2: Matar O Pai* (2019) — álbum ao vivo registrado no MusicBrainz.
- **Reedição com título próprio (o intruso do cadastro):** ***A Volta de Secos & Molhados* (1978, Continental 101-404-173)** — reedição do LP de estreia de 1973, com reedições posteriores pela Alvorada (1981), em CD pela Continental/EastWest (1996) e remasterizada (1997) (Discogs, master 300422). É o item que hoje está no cadastro como se fosse álbum de estúdio de 1978.
- **Faixa tratada como álbum (o segundo intruso):** ***Que fim levaram todas as flores ?* (1978)** — canção do álbum III, o maior sucesso do retorno de 1978 e uma das mais executadas no Brasil naquele ano; versão em português de "Where Have All the Flowers Gone?", de Pete Seeger (1955). Não existe álbum com esse título.
- **Solo de João Ricardo (não são da banda):** *João Ricardo* (1975, o "Disco Rosa"), *Da Boca pra Fora* (1976), *Musicar* (1979), *Ouvido Nu* (2003) e *Puto* (2007). **Divergência registrada:** as Wikipedias EN, FR e ES listam *Ouvido Nu* e *Puto* na discografia da banda — o que elevaria a conta para 11 álbuns —, mas a página de João Ricardo na Wikipedia PT, citando a discografia oficial do grupo, e a Wikipedia PT os classificam como **solo**; o Slipcue registra *Ouvido Nu* como "Joao Ricardo & Secos E Molhados" (JR Records, 2003), crédito conjunto. Sigo a discografia oficial (9 álbuns) e deixo a ressalva.
- **Compilações:** *Dois Momentos* (1999), *Os Gigantes* (2002), *Warner 30 Anos* (2006), *Sempre* (2009), *Juntos* e *O melhor* (MusicBrainz).
- **Avulsos recentes (só no MusicBrainz, não confirmados em outra fonte):** EP *& Etc. & Etc* (2021) e singles "Chato Boy" (2019) e "Zanzibar" (2021) — não cadastrar sem confirmação (ver Pendências).
- **Tributo (outros artistas):** *Assim Assado – Tributo ao Secos e Molhados* (2003), com Nando Reis, Arnaldo Antunes, Pitty, Toni Garrido, Ritchie e outros (Wikipedia PT).
- **Solo de Ney Matogrosso (não é a banda):** *Água do Céu – Pássaro* (1975), *Bandido* (1976) e toda a discografia solo posterior — Ney é o ex-vocalista, não a banda.

## Canais oficiais e status dos perfis

Banda inativa desde 2012: os canais abaixo são de **legado**, não de uma banda em atividade — e o Instagram oficial **não existe** nas fontes consultadas.

| Canal | Valor | Status | Fonte |
|---|---|---|---|
| site | secosemolhados.com | **não verificado ao vivo nesta sessão** | Listado como página oficial nas Wikipedias PT e EN e na página de João Ricardo; a tentativa de abertura de https://www.secosemolhados.com/ nesta sessão falhou (erro de rede/DNS). Manter o valor cadastrado e revalidar quando a operação montar a página |
| instagram | *(vazio)* | **nenhum perfil oficial localizado — não exibir** | Nenhuma fonte consultada (Wikipedias PT/EN, buscas) cita Instagram da banda; a EN Wikipedia lista site, canal no YouTube e Facebook — Instagram não aparece |
| youtube | *(vazio)* | **não localizado — não exibir** | A Wikipedia EN cita um "Secos & Molhados Official Channel" nas ligações externas, mas o ID/handle **não foi localizado** nesta sessão (a busca devolveu só canais sem relação). Registrar o ID quando localizado |
| spotify | artista `4EKJxXaAZapG14Q5FTZoxm` | **confirmado** | Página do artista aberta em 10/12/2026: **2.070.950 ouvintes mensais**. A vitrine de álbuns do Spotify confirma os títulos e traz as datas de (re)lançamento digital — *Teatro?* como 2016 e *Memória Velha* como 2021, que são reedições, não os anos originais |
| facebook | facebook.com/secosemolhados | **não confirmado — não exibir** | Citado na descrição de um vídeo no YouTube ("Facebook: www.facebook.com/secosemolhados") e como "Facebook Official" na Wikipedia EN; **sem verificação direta** nesta sessão |
| bandcamp | — | **não localizado** | Cadastro atual vazio; nada a alterar |
| musicbrainz / wikidata | 6840dcbe-3aca-4057-8d16-4799c3730e3a / Q7443916 | manter — **com ressalva** | O MBID é o do artista no MusicBrainz, cuja lista de álbuns inclui os dois itens de 1978 que esta ficha corrige |

## Palco

**setlist.fm:** artista **`73d62eed`** — https://www.setlist.fm/setlists/secos-and-molhados-73d62eed.html. Cobertura **muito esparsa: só 5 setlists**, de **1973 a 2012** (o mapa de shows da plataforma registra anos de turnê em 1973 (2), 1974 (1) e 2012 (1)). Não há turnês nomeadas na plataforma. Atenção: a entrada "Estúdios Prova, São Paulo" **não é um show** — é a sessão de gravação do disco de estreia, com as 13 faixas do álbum.

**Setlist de referência:** Ginásio do Maracanãzinho, Rio de Janeiro, **fevereiro de 1974** (show histórico da formação clássica): As Andorinhas · Rosa de Hiroshima · Mulher Barriguda · Primavera nos Dentes · El Rey · Fala · Assim Assado · O Vira. Link: https://www.setlist.fm/setlists/secos-and-molhados-73d62eed.html

**Último show conhecido:** Cine Joia, São Paulo, **29/03/2012** — show registrado **sem repertório** na plataforma (0 usuários marcaram presença). É o único registro da turnê de 2012, a última da banda. Link: https://www.setlist.fm/setlist/secos-and-molhados/2012/cine-joia-sao-paulo-brazil-3de21d3.html

**Shows no Brasil (documentados):**

| Data | Local | Nota |
|---|---|---|
| dez/1972 | Casa de Badalação e Tédio (Teatro Ruth Escobar), São Paulo (SP) | Estreia nos palcos, noites de dezembro de 1972 (site de Ney Matogrosso) |
| set/1973 | Teatro Itália, São Paulo (SP) | Shows de lançamento do primeiro disco (site de Ney Matogrosso) |
| nov/1973 | Teatro Tereza Rachel, Rio de Janeiro (RJ) | Temporada com filas e assédio de fãs (site de Ney Matogrosso) |
| fev/1974 | Ginásio do Maracanãzinho, Rio de Janeiro (RJ) | Show histórico: 30 mil dentro, 90 mil fora (Wikipedia PT). **Divergência:** a descrição do vídeo do show no YouTube fala em 20 mil pessoas |
| 1974 | Gigantinho, Porto Alegre (RS) | Registrado no setlist.fm; dia não capturado (ver Pendências) |
| 1973 (?) | Teatro Aquarius, São Paulo (SP) | Registrado no setlist.fm; data não capturada (ver Pendências) |
| 29/03/2012 | Cine Joia, São Paulo (SP) | **Último show conhecido** — sem repertório registrado |

Também documentado: o grupo tocou no programa *Fantástico* (estreia nacional, 1973) e em temporadas e ginásios por todo o Brasil em 1973–74 (site de Ney Matogrosso). Não há registro de shows da banda após 2012.

**Shows no exterior (documentados):**

| Quando | Local | Nota |
|---|---|---|
| 1974 | **México** | **Única passagem documentada da banda pelo exterior.** Turnê internacional de 1974, com participação na TV mexicana (Qobuz: "the group was featured on Mexican TV"; igormiranda.com.br: "embarcou numa turnê internacional, tocando no México"). A Wikipedia PT registra que, segundo Ney Matogrosso, a turnê "gerou oportunidades de criar uma carreira internacional sólida" — oportunidade, não trajetória: a banda se desfez meses depois |

Não há nenhum outro show estrangeiro da banda documentado — nem nas formações de 1978, 1980, 1988, 1999–2000 ou 2011–12. A carreira internacional posterior é de **Ney Matogrosso solo** (Montreux, Argentina, Uruguai, Portugal, Israel, EUA — AllMusic), não da banda.

## Bancada (setups)

Os Secos & Molhados não são um caso de "setup de guitarras": a bancada deles é **vocal + violão de 12 cordas + instrumentos de sopro e teclas de apoio** — é isso que a página deve documentar, sem inventar equipamento de palco.

| Item | Período | Fonte | Status |
|---|---|---|---|
| **Violão de 12 cordas** (João Ricardo) | 1971–2012 | Wikipedia PT (formação inicial e todas as tabelas de membros) | Documentado — o instrumento-símbolo de João Ricardo em todas as formações |
| **Harmônica** (João Ricardo) | 1971–2012 | Wikipedia PT | Documentado |
| **Violão** (Gérson Conrad) | 1973–74 | Wikipedia PT | Documentado |
| **Voz** (Ney Matogrosso, Gérson Conrad, João Ricardo) | 1973–74 | Wikipedia PT | Documentado — o trio cantava junto; Ney era o frontman de voz aguda |
| **Flauta transversal e flauta de bambu** (Sérgio Rosadas) | 1973–74 | Wikipedia PT | Documentado |
| **Piano e ocarina** (Zé Rodrix, participação especial) | 1973–74 | Wikipedia PT; Wikipedia EN | Documentado — Zé Rodrix não era membro oficial |
| **Piano** (Tato Fischer) | 1973–74 | Wikipedia PT | Documentado |
| **Guitarra** (John Flavin) | 1973–74 | Wikipedia PT; Wikipedia EN | Documentado |
| **Baixo elétrico** (Willy Verdaguer) | 1973–74 | Wikipedia PT; Wikipedia EN | Documentado |
| **Bateria e percussão** (Marcelo Frias) | 1973–74 | Wikipedia PT | Documentado |
| **Guitarra** (Wander Taffo) | 1977–78 | Wikipedia PT | Documentado — Taffo voltaria a ser nome de peso no rock brasileiro |
| **Baixo** (João Ascensão) e **bateria** (Gel Fernandes) | 1977–78 | Wikipedia PT | Documentado |
| **Guitarra** (Mozarte Melo), **teclados** (Roberto Lazzarini), **baixo** (Jamil Joanes, Alexandre, Dadi) e **bateria** (Mamão) | 1980 | Wikipedia PT | Documentado |
| **Guitarra** (Edio França), **baixo** (Fermando) e **bateria** (Ninho) | 1987–88 | Wikipedia PT | Documentado, com a ressalva da grafia "Fermando" (ver Pendências) |
| **Guitarra, baixo, bateria e vocal** (Daniel Iasbeck) | 2011–12 | Wikipedia PT | Documentado — Iasbeck tocava praticamente tudo na dupla com João Ricardo |
| Setup de palco atual | — | — | **Não existe** — banda inativa desde 2012. Não cadastrar |

## Curiosidades (com fonte)

1. **O nome veio de uma placa de armazém em Ubatuba:** João Ricardo viu escrito "Secos e Molhados" numa placa balançando num dia chuvoso, antes mesmo de existir a banda, e guardou a ideia — o nome é o termo genérico dos antigos armazéns de secos e molhados (Wikipedia PT).
2. **A capa do disco de estreia foi eleita a melhor de todos os tempos:** quatro cabeças servidas em bandejas num banquete — as de Ney, João Ricardo, Gérson Conrad e do baterista Marcelo Frias —, fotografadas e produzidas por Antônio Carlos Rodrigues; a Folha de S.Paulo a elegeu a melhor capa de disco brasileiro de todos os tempos (Wikipedia PT; site de Ney Matogrosso).
3. **A gravadora só prensou 1.500 cópias do primeiro disco — e depois derreteu discos de outros artistas para fabricar mais:** a aparição no *Fantástico* esgotou a tiragem em cerca de uma semana, e a Continental, sem matéria-prima para prensar vinil, derreteu LPs de artistas que não vendiam para atender à demanda (site de Ney Matogrosso).
4. **O disco de estreia vendeu 300 mil cópias em dois meses** (Wikipedia PT; igormiranda.com.br) — **divergência de total:** a Wikipedia PT e o igormiranda.com.br falam em **mais de 1 milhão** no primeiro ano; Qobuz, a Wikipedia FR e a Soundohm falam em **700 mil**. O texto público deve dizer "centenas de milhares de cópias" ou citar a faixa com a ressalva.
5. **Maracanãzinho, fevereiro de 1974: 30 mil pessoas dentro, 90 mil do lado de fora** (Wikipedia PT) — **divergência:** a descrição do vídeo do show no YouTube fala em 20 mil pessoas.
6. **O disco de estreia é o 5.º maior disco brasileiro de todos os tempos** para a Rolling Stone Brasil (lista dos 100 maiores, 2007) e o 97.º na lista *Los 250: Essential Albums of All Time Latin Alternative – Rock Iberoamericano* (2008) (Wikipedia PT).
7. **"Rosa de Hiroshima" é um poema de Vinicius de Moraes musicado por Gérson Conrad** — a nona faixa do disco de estreia (Revista Bula; Mundo Vinyl).
8. **"O Vira" e "Fala" são parcerias de João Ricardo com Luhli**, a cantora e compositora que indicou Ney Matogrosso para o grupo (Wikipedia PT).
9. **"Que Fim Levaram Todas as Flores?" é a versão em português de "Where Have All the Flowers Gone?", de Pete Seeger (1955)** — e foi o maior sucesso do retorno de 1978, a canção mais executada no Brasil naquele ano (Wikipedia PT; Letras).
10. **A banda só tocou fora do Brasil uma vez:** a turnê internacional de 1974, no México, com TV mexicana — e a "carreira internacional sólida" de que Ney falou ficou só na oportunidade, porque o trio se desfez meses depois (Wikipedia PT; Qobuz; igormiranda.com.br).
11. **O tributo *Assim Assado* (2003) refez o disco de 1973 com Nando Reis, Arnaldo Antunes, Pitty, Toni Garrido, Ritchie e outros** (Wikipedia PT).
12. **João Ricardo nasceu em Portugal** (Arcozelo, 21/11/1949) e é o dono da marca Secos & Molhados, garantida após brigas na justiça com os ex-companheiros (página de João Ricardo na Wikipedia PT; Wikipedia PT).
13. ***Chato-Boy* (2011) é um "álbum autobiográfico"** da dupla João Ricardo + Daniel Iasbeck, lançado em novembro de 2011, onze anos depois de *Memória Velha* (site oficial, via Wikipedia PT).
14. **Não confundir com a carreira solo de Ney Matogrosso:** o solo começou em 1975 com *Água do Céu – Pássaro*; a cinebiografia *Homem com H* (2025) e a turnê de estádios de 85 anos (2027) são dele, não da banda (Edgepedia; AllMusic).
15. **O livro *Secos & Molhados*, de Antônio Carlos Morari (1974), contou a história da banda no auge** — fonte contemporânea citada pelo igormiranda.com.br.

## Produtos (vitrine)

A vitrine dos Secos & Molhados **ainda não existe** — o slot `"secos-molhados"` em `src/_data/garimpo.json` está vazio. Prioridades para o garimpo (CD e vinil, sem nenhum preço manual — o preço vive dentro do `/p/<id>/`, nunca na página da banda):
- **Essenciais de estúdio:** *Secos & Molhados* (1973), *Secos & Molhados II* (1974), *Secos & Molhados III* (1978), *Secos e Molhados IV* (1980).
- **Reedições quentes:** a Polysom relançou em LP, na coleção Clássicos em Vinil, o disco de estreia, o II e o *Ao Vivo no Maracanãzinho* (Mundo Vinyl, ago–dez/2026) — item de colecionador, bom "achado do lobo" com procedência. E vale a regra da casa: vendedores com denúncia de falsificação ficam fora da vitrine.
- **De nicho que o fã procura:** *A Volta do Gato Preto* (1988), *Teatro?* (1999), *Memória Velha* (2000), *Chato-Boy* (2011), *Barulho de Rock e Gesta* (2019) e o ao vivo *Ao Vivo no Maracanãzinho* (1980).
- **Porta de entrada:** as compilações *Dois Momentos* (1999) e *Warner 30 Anos* (2006).
- **Livro:** *Secos & Molhados*, de Antônio Carlos Morari (1974) — história contemporânea da banda.
- **Atenção do garimpo:** *"A Volta de Secos & Molhados"* é **reedição do disco de 1973**, não disco novo — não listar como álbum à parte; e *Ouvido Nu* (2003) e *Puto* (2007) são **solo de João Ricardo**, não da banda. Também circulam prensagens estrangeiras antigas do debut (Uruguai, 1973; Moçambique, 1975, Warner Bros. — Discogs), item de garimpo para colecionador se aparecer com procedência.

## Escala e o selo "carreira internacional" — análise

**Pedido expresso: registrar a classificação decidida pelo Evandro. Conclusão: NACIONAL, SEM o selo "carreira internacional" — o selo já está vazio no cadastro e esta análise o confirma.** É o caso-limite que a regra do Evandro prevê ("episódios estrangeiros ocasionais, sozinhos, não dão o selo"):

1. **Uma única turnê internacional, num único país, num único ano.** A banda tocou no México em 1974, com participação na TV mexicana (Qobuz; igormiranda.com.br; Wikipedia PT). Não há nenhum outro show estrangeiro documentado em nenhuma das sete formações.
2. **A "carreira internacional sólida" foi oportunidade, não trajetória.** A Wikipedia PT registra que, segundo Ney Matogrosso, a turnê de 1974 "gerou oportunidades de criar uma carreira internacional sólida" — mas o trio se desfez meses depois, em 1974, e nenhuma formação posterior tocou fora do Brasil. Oportunidade interrompida não é carreira.
3. **Não há discografia internacional estruturada.** Os discos posteriores saíram só por selos brasileiros (Philips, PolyGram, Eldorado, JR Records). As prensagens estrangeiras do debut (Uruguai 1973, Moçambique 1975 — Discogs) são circulação local do disco, não projeto internacional da banda.
4. **A carreira internacional que veio depois é de Ney Matogrosso solo** — Montreux, Argentina, Uruguai, Portugal, Israel e EUA (AllMusic) — e ele próprio recusou desenvolvê-la como carreira internacional. Não é da banda e não pode ser creditada a ela.
5. **Consistência com o quadro geral:** a classificação de 09/12 (`muse/entregas/2026-12-09-classificacao-bandas.csv`) já registra os Secos & Molhados como "nacional; Brasil (SP); marco dos anos 70 com carreira nacional", sem selo — o mesmo critério aplicado a Nação Zumbi (episódios estrangeiros ocasionais, nacional sem selo).

**Manter: nacional, sem selo "carreira internacional".**

## Pendências

- **Foto oficial e logo:** regra da casa — foto real só da pasta "Awhuuu! · Capas" do Drive ou fornecida pelo Evandro; a capa do disco de estreia (Antônio Carlos Rodrigues) é a candidata natural para a foto de destaque.
- **Selos de dois discos de estúdio não localizados nesta sessão:** *Chato-Boy* (2011) e *Barulho de Rock e Gesta* (2019) — confirmar antes de publicar a tabela com selo completo.
- **Site oficial:** a abertura de https://www.secosemolhados.com/ falhou nesta sessão (erro de rede/DNS) — revalidar quando a operação montar a página; a discografia oficial citada pela página de João Ricardo fica em secosemolhados.com/obra.
- **YouTube:** a Wikipedia EN cita um "Official Channel", mas o ID/handle não foi localizado — **não exibir** até confirmar.
- **Facebook:** facebook.com/secosemolhados é citado numa descrição de vídeo e na Wikipedia EN, mas **não foi verificado diretamente** — **não exibir** até confirmação.
- **Instagram:** nenhum perfil oficial localizado — **não exibir**; se surgir um @, só entra com verificação (site oficial ou conta verificada).
- **Divergências de grafia a confirmar:** Daniel Iasbeck × Lesbeck; Tôto Braxil × Totô Braxil; "Fermando" (baixo, 1987–88); irmãos Lempé × Lampé.
- ***Ouvido Nu* (2003) / *Puto* (2007):** mantidos fora da lista de estúdio (solo de João Ricardo, pela discografia oficial), mas a divergência com as Wikipedias EN/FR/ES deve ficar registrada na ficha — a operação não deve "corrigir" a lista com base nelas sem voltar aqui.
- **Avulsos 2019–2021:** EP *& Etc. & Etc* (2021) e singles "Chato Boy" (2019) e "Zanzibar" (2021) constam só do MusicBrainz — confirmar antes de qualquer registro; se confirmados como lançamentos de João Ricardo sob o nome, entram em "Fora da lista", não reativam a banda.
- **Datas exatas a confirmar no setlist.fm:** Gigantinho (Porto Alegre, 1974), Teatro Aquarius (São Paulo) e eventuais shows da turnê de 2012 além do Cine Joia (29/03/2012) — os locais estão registrados nesta ficha, os dias não foram capturados.
- **Vendas do disco de estreia:** 700 mil × mais de 1 milhão — o texto público usa a faixa ("centenas de milhares") com a ressalva registrada nas Curiosidades.
- **Pauta já prevista:** `docs/PAUTAS-DIVERSIDADE.md` prevê Pedrada do Dia em 28/6/2027 sobre o disco de estreia — a operação não deve duplicá-la.
- **`playlist_spotify`:** não localizada nesta pesquisa — pendente.
