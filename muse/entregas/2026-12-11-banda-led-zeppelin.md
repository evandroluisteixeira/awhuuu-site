# Led Zeppelin — cadastro completo proposto

Entrega do Muse, 11/12/2026. Ficha de banda no formato hub v2 (modelo: `muse/entregas/2026-12-09-modelo-pagina-banda-v2.md`; referência de formato: as fichas do Queen, entregue em 11/12, e dos Beatles e do Kiss, entregues em 10/12). O cadastro atual tem **texto vazio**, `ativa: true` para uma banda encerrada em 1980 e a discografia **mais suja do site**: são 15 itens, dos quais **6 são bootlegs** — a série pirata *The Lost Sessions* e um *Multi Track Mixdowns* — listados como se fossem álbuns de estúdio. Pesquisa em fontes públicas confiáveis (Wikipedia EN — artigo, discografia e turnês —, site oficial ledzeppelin.com, setlist.fm, Wikidata Q2331, imprensa e arquivos de turnê). **Divergências reais entre fontes estão marcadas, não escondidas.** O Led Zeppelin é, ao lado do Queen e dos Beatles, um dos maiores vendedores do site — e, como no Queen, é o `discografia` do cadastro que está sujo, não a página viva: a vitrine vende exatamente os 9 discos de estúdio, em CD e vinil.

**Conferência de matérias (declarada, conforme a regra da casa):** li os nomes dos 28 arquivos de `src/materias/` (27 matérias + `materias.11tydata.json`). Há **uma matéria do Led Zeppelin publicada**: **"Led Zeppelin na O2: a noite que Robert Plant não deixou virar turnê"** (editoria hora-do-lobo, nº 2, assinada pelo Evandro, `date` 2026-12-09T23:58:00-03:00 — a reunião de 10/12/2007 na O2 Arena, com Jason Bonham na bateria). Nenhuma outra matéria do índice é sobre o Led Zeppelin ou sobre Plant, Page, Jones ou Bonham solo. Esta ficha não duplica a matéria: alimenta a página da banda e conversa direto com ela (o bloco de turnês traz o último show da formação original e as reuniões, e a matéria cobre a O2 em detalhe).

## Cadastro: atual × proposto

| Campo | Atual | Proposto |
|---|---|---|
| nome | Led Zeppelin | manter |
| slug | led-zeppelin | manter |
| tipo | banda | manter |
| cena | clássica | manter |
| pais / cidade | Inglaterra / Londres | manter |
| inicio | 1968 | **manter, registrando a origem** — 1968 é o ano da formação, ainda como **The New Yardbirds**: o primeiro show do quarteto foi em **07/09/1968**, no Gladsaxe Teen Club, na Dinamarca, como New Yardbirds (turnê escandinava herdada dos Yardbirds); o primeiro show já com o nome **Led Zeppelin** foi em **25/10/1968**, na University of Surrey, em Guildford (Wikipedia EN) |
| fim | 1980-09-25 | **manter, com a nota** — 25/09/1980 é a morte de John Bonham, o evento que encerrou a banda; o anúncio formal do fim saiu em **04/12/1980** (ver `ativa`) |
| ativa | true | **TROCAR para false** — a banda se encerrou em 1980 com a morte de Bonham e nunca voltou como banda ativa: os sobreviventes só se reuniram em ocasiões pontuais (Live Aid 1985, Atlantic 40th 1988, O2 2007). Manter `true` sugere uma banda em atividade, o que não é o caso — é o inverso do Queen, que segue em turnê como Queen + Adam Lambert |
| estilos | hard rock, rock, blues rock, classic rock | **corrigir** — "classic rock" não é estilo, é rótulo de rádio/época. Proposta, seguindo a Wikipedia EN: **hard rock, blues rock, folk rock, heavy metal** (o folk rock cobre o lado acústico de *Led Zeppelin III* e *Physical Graffiti*, que os estilos atuais não alcançam) |
| escala | internacional | manter (ver Escala) |
| site | https://www.ledzeppelin.com/ | manter — confirmado (ver canais) |
| instagram | URL cadastrada (@ledzeppelin) | manter — **confirmado** (ver canais) |
| youtube / youtube_canal | vazios | **preencher** — canal oficial **UCaKZA66vM_TUpetUNohmR0A**, handle **@ledzeppelin** (ver canais) |
| spotify | cadastrado (36QJpDe2go2KgaRleHCDTp) | manter — é o ID oficial do artista (confirmado no Wikidata Q2331, P1902) |
| musicbrainz / wikidata | cadastrados (678d88b2-87b0-403b-b63d-5da7465aecc3 / Q2331) | manter — conferem com os registros oficiais |
| foto | vazio | pendente — foto real só da pasta "Awhuuu! · Capas" do Drive ou fornecida pelo Evandro (regra da casa) |
| logo | /img/bandas/logos/led-zeppelin.webp (Commons, domínio público) | manter — a página viva já o exibe |
| integrantes | os 4, 1968–1980 | manter — correto e completo; Jason Bonham entra só como músico das reuniões, não como integrante (ver Formação) |

## Texto de apresentação (proposto)

> O Led Zeppelin nasceu em Londres em 1968, das cinzas dos Yardbirds: o guitarrista Jimmy Page herdou os compromissos de turnê da banda antiga e montou um quarteto novo — Robert Plant na voz, John Paul Jones no baixo e nos teclados, John Bonham na bateria — que estreou em setembro daquele ano ainda como The New Yardbirds e, em outubro, já com o nome que Keith Moon teria sugerido como piada: um zepelim de chumbo, que não voaria. Voou. Foram **9 álbuns de estúdio entre 1969 e 1982, sem nenhuma troca de formação**: do blues eletrificado da estreia ao folk acústico de *Led Zeppelin III*, do disco sem nome na capa — o *IV*, com "Stairway to Heaven" — ao álbum duplo *Physical Graffiti*, com "Kashmir". Em doze anos, a banda vendeu algo entre **200 e 300 milhões de discos** e virou o padrão do hard rock de estádio, com turnês que quebravam recordes de público nos Estados Unidos. O Brasil nunca viu isso ao vivo: **o Led Zeppelin jamais tocou na América do Sul** — o mais perto que chegou foram Jimmy Page e Robert Plant juntos, sem John Paul Jones, no Hollywood Rock de janeiro de 1996. O fim veio em **25 de setembro de 1980**, com a morte de Bonham, aos 32 anos; em dezembro a banda anunciou que não continuaria sem ele. Os três sobreviventes só voltaram a tocar juntos três vezes — e a última, na **O2 Arena em 10 de dezembro de 2007**, com Jason Bonham, filho de Bonzo, na bateria, virou o filme *Celebration Day* e a matéria da casa. O catálogo não esfriou: o *IV* é um dos álbuns mais vendidos da história, e "Stairway to Heaven" segue sendo a canção que todo guitarrista tenta tocar — e que nenhuma rádio conseguiu gastar.

## Formação e integrantes

**A raiz — The New Yardbirds (1968), contexto, não é "integrante" da ficha:** Page era o último guitarrista dos Yardbirds; com a banda desfeita em julho de 1968, assumiu os shows já marcados na Escandinávia e recrutou Plant (indicado por Terry Reid, que recusou o posto), Jones (músico de estúdio que Page conhecia das sessões) e Bonham (indicado por Plant, colega de banda em Birmingham). O primeiro show do quarteto: **07/09/1968, Gladsaxe, Dinamarca**, como New Yardbirds. O nome Led Zeppelin estreia em **25/10/1968**, em Guildford. O empresário **Peter Grant** — figura central da história da banda, dono da Swan Song, o selo próprio criado em 1974 — fecha o quadro, mas não entra como integrante.

**A formação — uma só, de 1968 a 1980, sem nenhuma troca:**

| Integrante | Função | Período | Nota |
|---|---|---|---|
| Robert Plant | voz, gaita | 1968–1980 | o vocalista; depois do fim, carreira solo e os projetos Page & Plant (1994–1998) e Plant + Alison Krauss |
| Jimmy Page | guitarra, produção | 1968–1980 | fundador; produtor de todos os discos; guardião do arquivo (remasters e caixas de 2014–2015) |
| John Paul Jones | baixo, teclados, arranjos | 1968–1980 | o multi-instrumentista e arranjador; depois do fim, carreira solo e o supergrupo Them Crooked Vultures (2009) |
| John Bonham | bateria | 1968–1980 | morreu em **25/09/1980**, aos 32 anos, após um dia de bebedeira pesada durante ensaios na casa de Page; a causa foi asfixia por vômito, considerada morte acidental |

**Reuniões — os três sobreviventes, nunca como banda ativa (registrar na ficha, sem mudar `integrantes`):**

- **Live Aid, Wembley, 13/07/1985:** Page, Plant e Jones com **Phil Collins e Tony Thompson** na bateria — apresentação considerada fraca pelos próprios, nunca lançada oficialmente.
- **Atlantic Records 40th Anniversary, Madison Square Garden, 14/10/1988:** com **Jason Bonham**, filho de Bonzo, na bateria.
- **Ahmet Ertegun Tribute Concert, O2 Arena, Londres, 10/12/2007:** com **Jason Bonham** — o único show completo da reunião, 16 músicas em pouco mais de duas horas, lançado como *Celebration Day* (2012). É a matéria da casa (`src/materias/led-zeppelin-o2.md`). Plant recusou todas as ofertas de turnê que vieram depois.

## Discografia conferida

**Critério (explícito):** os **9 álbuns de estúdio** da discografia oficial (Wikipedia EN, discografia: "9 studio albums"), entre 1969 e 1982 — incluindo ***Coda* (1982)**, coletânea póstuma de sobras de estúdio montada por Page, que a discografia oficial conta como o nono álbum de estúdio. Ressalva registrada: parte das listas conta **8 álbuns de estúdio + *Coda* como compilação**; esta ficha segue o critério oficial (9), como faz a vitrine do site, que vende os 9. Ficam fora, por natureza: ao vivo, coletâneas e — o ponto desta ficha — **bootlegs**.

**Álbuns de estúdio — 9** (datas americanas, as da primeira edição; divergências registradas):

| Ano | Álbum | Observação |
|---|---|---|
| 1969 | Led Zeppelin | 12/01/1969 (EUA); gravado em cerca de 36 horas no Olympic Studios, em outubro de 1968; "Good Times Bad Times", "Dazed and Confused" — **divergência de data registrada:** a tabela da discografia na Wikipedia marca 20/01/1969 e o artigo da banda, 13/01/1969; 12/01 é a data mais citada |
| 1969 | Led Zeppelin II | 22/10/1969; gravado nos intervalos da turnê norte-americana; "Whole Lotta Love" — o primeiro nº 1 da banda nos EUA e no Reino Unido |
| 1970 | Led Zeppelin III | 05/10/1970; o disco acústico e folk, escrito em parte no chalé de Bron-Yr-Aur, no País de Gales; "Immigrant Song", "Since I've Been Loving You" |
| 1971 | Led Zeppelin IV | 08/11/1971; o disco **sem título e sem o nome da banda na capa** — só os quatro símbolos desenhados por cada integrante; "Black Dog", "Rock and Roll", "Stairway to Heaven" — **o cadastro atual o grava como "[Led Zeppelin IV]", com colchetes; o título certo é nenhum — "Led Zeppelin IV" é só o nome convencional** |
| 1973 | Houses of the Holy | 28/03/1973; o primeiro disco com título — e a faixa-título ficou de fora dele, só saiu em *Physical Graffiti*; "The Song Remains the Same", "Over the Hills and Far Away" |
| 1975 | Physical Graffiti | 24/02/1975; álbum duplo, o primeiro pelo selo próprio Swan Song; "Kashmir", "Trampled Under Foot" |
| 1976 | Presence | 31/03/1976; gravado em 18 dias em Munique, com Plant de cadeira de rodas após um acidente de carro; "Achilles Last Stand" |
| 1979 | In Through the Out Door | 15/08/1979; o último lançado com Bonham vivo; "All My Love", "Fool in the Rain" — **divergência registrada:** algumas discografias marcam 22/08/1979 (data britânica) e a AllMusic, setembro de 1979 |
| 1982 | Coda | 19/11/1982; sobras de estúdio de 1970–1978 reunidas por Page depois do fim; "We're Gonna Groove", "Poor Tom", "Bonzo's Montreux" — **divergência registrada:** a tabela da Wikipedia marca 26/11/1982 |

**Fora da lista de estúdio — o que polui o cadastro atual:**

- **Os 6 "Lost Sessions" e o "Multi Track Mixdowns" SÃO BOOTLEGS e SAEM da `discografia`:** a série *The Lost Sessions* é uma coleção pirata de outtakes e ensaios (selo Empress Valley e outros), listada pela revista Uncut entre os 50 melhores bootlegs da história — não é discografia oficial, nunca foi lançada pela banda ou pela Atlantic/Swan Song. São eles, com os anos que o cadastro inventa como "ano de lançamento": *The Lost Sessions, Vol. 4* (2004), *Vol. 5* (2005), *Vol. 8* (2005), *Vol. 10: All Roads Lead to Headley Grange II* (2007), *Vol. 12: All Roads Lead to Headley Grange III* (2008) e *Led Zeppelin II Multi Track Mixdowns* (2012). Nenhum deles existe no catálogo oficial; o Vol. 4, por exemplo, é só faixas de bateria e mixes alternativos das sessões de *In Through the Out Door*.
- **Ao vivo oficiais principais (fora da lista, mas na vitrine):** *The Song Remains the Same* (1976, shows de 1973 no Madison Square Garden), *BBC Sessions* (1997), *How the West Was Won* (2003, shows de 1972 na Califórnia) e *Celebration Day* (2012, a O2 de 2007).
- **Coletâneas canônicas (fora da lista):** *Mothership* (2007, 24 faixas, lançada no mesmo dia em que o catálogo inteiro chegou às lojas digitais) e a caixa *The Complete Studio Recordings* (1993, os 9 de estúdio + *Coda*).
- **Reedições de arquivo (não são álbuns novos):** as remasterizações expandidas supervisionadas por Page em 2014–2015, disco a disco, com faixas-bônus de estúdio — é delas que saem as edições deluxe que a vitrine e o garimpo encontram.

### Correções ao cadastro atual (item a item)

- **A discografia tem 15 itens; o certo são 9:**
  - **SAEM os 6 bootlegs** — *The Lost Sessions* Vols. 4, 5, 8, 10 e 12 e o *Led Zeppelin II Multi Track Mixdowns*. É a sujeira mais grave do cadastro: uma lista de "álbuns de estúdio" que inclui pirataria. É também a única discografia do site com esse problema — no Queen o erro era uma falta, aqui é uma contaminação.
  - **O título do quarto disco:** "[Led Zeppelin IV]" vira "Led Zeppelin IV" (nome convencional do disco sem título). Os colchetes não são só feios: **quebram o slug** — o garimpo gera o produto com id `led-zeppelin-` (vazio) para o IV, e a vitrine o lista com o nome esquisito.
  - Sobram exatamente os **9 de estúdio** da tabela acima — os mesmos 9 que a vitrine vende, em CD e vinil.
- **`ativa: true` → `false`, com a ressalva das reuniões registrada.** A banda acabou em 1980; o `fim` (1980-09-25, morte de Bonham) já está certo, e o anúncio formal foi 04/12/1980. Trocar o campo não apaga a O2 de 2007 — ela vive na seção de turnês e na matéria da casa.
- **`inicio` 1968: manter, com a nota.** A data precisa é 07/09/1968 (primeiro show, como New Yardbirds) ou 25/10/1968 (primeiro show como Led Zeppelin) — o ano sozinho está certo, e a ficha registra as duas.
- **`texto` vazio → preencher** com o texto proposto.
- **Estilos: trocar "classic rock" por "folk rock" e "heavy metal"** (ver tabela de cadastro).
- **YouTube vazio → preencher** com o canal oficial UCaKZA66vM_TUpetUNohmR0A (@ledzeppelin).
- **Efeito colateral no garimpo:** com os bootlegs na `discografia`, o robô os trata como catálogo legítimo — o relatório do garimpo (11/12) registra **60 anúncios vistos** e **19 descartes como "disco fora da discografia"**, e a lista de "ainda não achados" pode passar a cobrar títulos piratas. Limpando o cadastro, a cobrança some — e os 19 descartes passam a ser o que são: anúncios de títulos que não existem no catálogo oficial.

## Canais oficiais — status dos perfis

Formato do `perfis.json` v2 (status, conferido_em, fonte), conferido em 11/12/2026. Banda encerrada: os perfis são mantidos pela organização Led Zeppelin / Warner Music.

| Canal | Endereço | Status | Fonte da confirmação |
|---|---|---|---|
| Site | https://www.ledzeppelin.com/ | **confirmado** | site oficial ativo, com o arquivo completo de shows e notícias |
| Instagram | @ledzeppelin — https://www.instagram.com/ledzeppelin/ | **confirmado** | conta verificada, 1,8M de seguidores; checagem independente Handledex de 27/11/2026 (conta oficial, selo verificado) e registro no Wikidata (Q2331) |
| YouTube | canal UCaKZA66vM_TUpetUNohmR0A, handle @ledzeppelin — https://www.youtube.com/@ledzeppelin | **confirmado** | 4,31M de inscritos (dez/2026); a descrição do canal diz "The Led Zeppelin channel is the band's official YouTube home"; ID confirmado no Wikidata Q2331 (P2397); a página de contato do site oficial linka o canal |
| Spotify | artista 36QJpDe2go2KgaRleHCDTp | **confirmado** | ID já cadastrado no site; confirmado no Wikidata Q2331 (P1902) |
| Facebook | facebook.com/Led-Zeppelin | **confirmado** | registrado no Wikidata Q2331 (P2013, "Led-zeppelin") |
| X (Twitter) | @ledzeppelin | **confirmado** | registrado no Wikidata Q2331 (P2002); a conta posta anúncios oficiais da banda (ex.: 50 anos, 2018–2019) |

## Setlists e turnês (campo novo do hub)

- **setlist.fm:** artista **13d6e37f** — https://www.setlist.fm/setlists/led-zeppelin-13d6b509.html (o ID aparece na URL do mapa de shows). As músicas mais tocadas segundo as estatísticas do site: **"Dazed and Confused" (384 execuções registradas)**, "Since I've Been Loving You" (296), "Whole Lotta Love" (296), "Moby Dick" (281), "Stairway to Heaven" (269), "Heartbreaker" (260), "Black Dog" (228), "Communication Breakdown" (227), "Rock and Roll" (218) e "White Summer / Black Mountain Side" (176). Nota: as estatísticas do setlist.fm incluem o show da O2 de 2007 no mesmo artista. E um detalhe que a ficha deve registrar: **"Stairway to Heaven", a canção-símbolo da banda, é só a 5ª mais tocada** — "Dazed and Confused", com seus 20+ minutos de arco de violino ao vivo, liderava o setlist.
- **As turnês (1968–1980):** centenas de shows, quase todos nos EUA, Reino Unido e Europa — e também Japão (1971, 1972), Austrália/Nova Zelândia (1972) e Islândia (1970). Recordes da era: **Tampa Stadium, 1973 — 56.800 pessoas**, então o maior público de um show de uma única banda; **Pontiac Silverdome, 1977 — 76.229 pessoas**; **Earls Court, Londres, maio de 1975 — 5 noites**; **Knebworth, agosto de 1979 — duas noites, cerca de 104 mil pessoas na primeira**. A última turnê, **Tour Over Europe 1980**, teve 14 datas.
- **O último show da formação original — Eissporthalle, Berlim Ocidental, 07/07/1980 (site oficial ledzeppelin.com / Wikipedia):** o encerramento da Tour Over Europe 1980, com 14 músicas — abre com "Train Kept a Rollin'", passa por "Black Dog", "In the Evening", "The Rain Song", "All My Love", "Kashmir" e "Stairway to Heaven", e fecha com "Rock and Roll" e um "Whole Lotta Love" de cerca de 17 minutos. O site oficial marca a página do show com a nota seca: **"The final Led Zeppelin performance."** Um segundo show em Berlim, em 08/07, estava no cartaz e nunca aconteceu. Bonham desmaiara três músicas depois do início do show de Nuremberg, em 27/06 — o show foi cancelado na hora —, mas em Berlim ele tocou o set inteiro. Onze semanas depois, ele morria; em dezembro, a banda anunciava o fim. Não existe vídeo profissional do show — existe o áudio da mesa de som, que circula entre colecionadores.
- **Brasil — o show que nunca aconteceu (e o mais perto que chegou):**
  - **O Led Zeppelin nunca tocou no Brasil — nem na América do Sul.** A cronologia completa de turnês (Wikipedia EN, "List of Led Zeppelin concert tours") cobre EUA, Reino Unido, Europa, Japão, Austrália e Islândia; nenhum show abaixo do Equador. É a maior ausência da história do rock no Brasil: a maior banda dos anos 70 nunca pisou aqui — e a ficha do hub deve dizer isso com todas as letras, porque é a primeira pergunta de qualquer brasileiro na página.
  - **O mais perto — Page & Plant no Hollywood Rock, janeiro de 1996:** Jimmy Page e Robert Plant, sem John Paul Jones, com a turnê *No Quarter*, tocaram **20/01/1996 no Estádio do Pacaembu, São Paulo** e **27/01/1996 na Praça da Apoteose, Rio de Janeiro** — o show de São Paulo era o **centésimo da dupla** (pt.wikipedia, Hollywood Rock). Setlist de clássicos do Zeppelin com arranjos orientais: "Immigrant Song", "The Wanton Song", "Heartbreaker", "Ramble On", "No Quarter", "Gallows Pole", "Since I've Been Loving You", "The Song Remains the Same", "Going to California", "Babe, I'm Gonna Leave You", "Whole Lotta Love", "Four Sticks" (setlist.fm). Robert Plant já tinha tocado no Brasil sem Page no Hollywood Rock de 1994 (Morumbi e Sambódromo).
  - **Robert Plant solo no Brasil, outubro de 2012:** com os Sensational Space Shifters, seis shows — **18/10 Rio (HSBC Arena), 20/10 Belo Horizonte (ExpoMinas), 22/10 São Paulo (Espaço das Américas), 25/10 Brasília (Ginásio Nilson Nelson), 27/10 Curitiba (Teatro Guaíra) e 29/10 Porto Alegre (Gigantinho)** — a primeira visita de Plant desde 1996, com "Ramble On", "Going to California" e "Rock 'n' Roll" no set (Tight But Loose). É o capítulo brasileiro mais recente de qualquer integrante.
  - **O que NÃO houve:** nenhum show do Led Zeppelin no Brasil em nenhuma época, e nenhuma visita de Page & Plant além de 1996. O Brasil só conheceu o Zeppelin ao vivo pelas metades — e nunca os quatro juntos.
- **A reunião — O2 Arena, Londres, 10/12/2007:** o último show completo com o nome Led Zeppelin, com Jason Bonham na bateria — 16 músicas, mais de duas horas, lançado como *Celebration Day* (2012). A história completa está na matéria da casa (`src/materias/led-zeppelin-o2.md`); esta ficha só a referencia.

## Setups e regulagens (campo novo do hub)

- **Jimmy Page (guitarra):**
  - **A Gibson Les Paul Standard 1959 "Number One"** — a guitarra-símbolo: comprada em **abril de 1969 de Joe Walsh** (então no James Gang), com o braço lixado para um perfil mais fino e uma chave push-pull de fase fora de fase. É a guitarra da maioria dos riffs e solos da banda a partir do segundo disco — e a que aparece em praticamente todas as fotos de palco.
  - **A Fender Telecaster 1959 "Dragon"** — presente de Jeff Beck em 1966, com o dragão pintado à mão por Page; é a guitarra da **estreia** (gravada quase toda com ela, ligada num pequeno Supro Thunderbolt) e do solo de "Stairway to Heaven".
  - **A Gibson EDS-1275 double-neck (6 + 12 cordas)** — a guitarra de "Stairway to Heaven" e "The Song Remains the Same" ao vivo: o braço de 12 cordas para a introdução, o de 6 para o resto, sem trocar de instrumento no palco.
  - **A Danelectro** (afinação aberta, usada em "Kashmir" e "White Summer / Black Mountain Side") e, no estúdio, o **Theremin** e o **arco de violino** — a assinatura de "Dazed and Confused" ao vivo.
  - **A cadeia de sinal:** Les Paul → **Marshall Super Lead Plexi** no talo (o som de *Led Zeppelin II* em diante), com **Sola Sound Tone Bender** e **Maestro Echoplex** para os solos; no primeiro disco, Telecaster → Supro Thunderbolt. Page era o produtor da banda e gravava em camadas — o som de *IV* foi montado em Headley Grange com o estúdio móvel dos Rolling Stones, e a bateria de "When the Levee Breaks" foi gravada na escadaria da mansão.
- **John Bonham (bateria):**
  - **Ludwig** é a marca de toda a carreira — inspirado por Carmine Appice (Vanilla Fudge), Bonham encomendou o kit com **dois bumbos de 26 polegadas** (um deles usado como surdo), pratos Zildjian pesados e **praticamente nenhum abafamento**: o som enorme vinha das mãos e da afinação, não de truques. É o som de bateria mais sampleado da história do rock — "When the Levee Breaks" virou matéria-prima de hip-hop e eletrônica.
  - **Baquetas grossas e o solo "Moby Dick"**: o solo de bateria era peça fixa do show, com Bonham tocando com as mãos nuas no final.
- **John Paul Jones (baixo e teclados):**
  - **Fender Jazz Bass 1961** — comprado em 1964, foi seu instrumento principal em estúdio e turnê até 1975 (há divergência entre fontes sobre 1961 vs 1962; o próprio Jones confirmou 1961). Nos discos finais, passou a usar também o **Alembic**.
  - **Mellotron M400, Fender Rhodes e sintetizador Moog** — Jones era o arranjador da banda: os teclados de "No Quarter", "Trampled Under Foot" e "All My Love" são dele, assim como os arranjos de cordas.
- **Robert Plant (voz e gaita):**
  - **A voz** — o instrumento principal: do grito de "Immigrant Song" ao sussurro de "Going to California", Plant cantava um tom acima do que a banda tocava ao vivo nos últimos anos (na O2 de 2007, as músicas foram cantadas um tom abaixo — detalhe da matéria da casa). **Gaita** em "When the Levee Breaks" e "You Shook Me", herança direta do blues de Chicago que a banda devorava.

## Curiosidades (com fonte)

1. **Entre 200 e 300 milhões de discos vendidos no mundo** (Wikipedia EN) — o Led Zeppelin está entre os artistas que mais venderam na história, com apenas 9 álbuns de estúdio e nenhuma troca de formação.
2. **O *IV* é um dos álbuns mais vendidos da história:** 24× Platina nos EUA (2× Diamante, RIAA), e "Stairway to Heaven" é uma das músicas mais tocadas nas rádios americanas de todos os tempos — **sem nunca ter sido lançada como single**. A banda se recusava a lançar singles no Reino Unido, e "Stairway" nunca saiu em compacto em nenhum lugar.
3. **O disco sem nome:** o *IV* não tem título nem o nome da banda na capa — só quatro símbolos, um por integrante, desenhados por cada um. A Atlantic resistiu; Page venceu. É o disco mais vendido da banda e o menos "rotulado" do rock.
4. **O Brasil ficou de fora — e não foi por falta de convite:** o Zeppelin tocou em Tóquio, Sydney, Reykjavík e até na Islândia em 1970, mas nunca desceu para a América do Sul. A explicação mais citada é a agenda: a banda alternava anos de turnê (1973, 1975, 1977, 1979) e, quando parou, parou de vez. O público brasileiro só ouviu os clássicos ao vivo pelas metades — Page & Plant em 1996.
5. **A estreia foi gravada em 36 horas** e custou cerca de £1.782 — Page pagou do próprio bolso e a Atlantic reembolsou. O disco saiu em janeiro de 1969 e a *Rolling Stone* o massacrou na resenha; a *Melody Maker* o elogiou. O tempo decidiu.
6. **"Kashmir" nasceu de uma viagem de carro no Marrocos** (Page e Plant, 1973) e foi gravada com orquestra e uma afinação aberta (DADGAD) na Danelectro — é a música que Page considera a definitiva da banda.
7. **O último ato de Bonham em disco é "Bonzo's Montreux"** (em *Coda*): um solo de bateria gravado em Montreux em 1976, com ecos e efeitos de Page — um epitáfio sem palavras.
8. **A reunião da O2 quase não aconteceu:** o show foi adiado de 26/11 para 10/12/2007 porque Page quebrou o dedo; **20 milhões de pedidos** de ingresso disputaram 18 mil lugares (o número varia conforme a fonte — entre 1 e 20 milhões; a matéria da casa registra a divergência). Plant disse não a todas as ofertas de turnê que vieram depois, inclusive as milionárias.

## Produtos nas lojas associadas

Conferido na vitrine curada da página viva da banda (dados de `src/_data/vitrines.json`, preços conferidos pela operação em 02/12/2026 — sem preços nesta ficha, os valores são do dia, na página de cada produto):

- **O Led Zeppelin é um dos maiores vendedores do site:** são **16 produtos** na vitrine — **não 17**, como diz a tarefa desta ficha; o estudo de vendas da casa (`quem-vende-mais.md`) já contava 16, e a contagem direta em `vitrines.json` confirma: 9 + 4 + 3. O estudo coloca o Zeppelin no **Nível 1** (vendas constantes há décadas), com o *IV* em vinil 180g entre os guias de vinil mais vendidos de 2026.
- **Discos de estúdio com oferta: os 9, completos, em CD e vinil** — a vitrine cobre a discografia inteira, sem buraco: cada um dos 9 tem CD e vinil. É a vitrine mais completa do site nesse quesito (o Queen tem 4 discos sem vinil).
- **Ao vivo e coletâneas com oferta (4):** *The Song Remains the Same* (CD duplo), *How the West Was Won* (CD triplo), *Celebration Day* (2 CDs + DVD) e *Mothership* (CD duplo importado) — o *Celebration Day* conversa direto com a matéria da O2.
- **Livros (3):** *Led Zeppelin: a biografia*, de Bob Spitz (Belas Letras, capa dura); *Bonzo: John Bonham e a ascensão do Led Zeppelin*, de C.M. Kushins; e *Led Zeppelin IV*, de Erik Davis (série 33⅓) — os três sobre a banda ou o baterista, nenhum só sobre um integrante solo.
- **Achados do Lobo já publicados:** *Led Zeppelin IV* em CD foi achado do dia **09/12/2026** (`achadosDoLobo.json`, id `led-zeppelin-iv`, "COMENTA ZEPPELIN"); a estreia, *Led Zeppelin*, está agendada como achado de **03/01/2027** (id `led-zeppelin-i`).
- **Observações para a operação (vitrine):** (1) a vitrine está completa nos 9 de estúdio — o garimpo do dia 11/12 já achou ofertas novas na Magalu para *III*, *IV*, *Physical Graffiti* e *Coda* (ainda fora da vitrine curada); conferir se entram; (2) o *BBC Sessions* (1997) não aparece na vitrine — conferir se é falta de oferta ou de cadastro; (3) com a `discografia` limpa dos bootlegs, cadastro e vitrine finalmente contam a mesma história — e o robô para de caçar títulos piratas.

## Escala

**Internacional** (já no cadastro): ingleses de Londres, com a carreira de palco cobrindo EUA, Europa, Japão e Austrália entre 1968 e 1980 e o catálogo vendendo 200–300 milhões de discos no mundo. Sem selo adicional — o selo "carreira internacional" é para bandas nacionais; aqui a escala já é a máxima. E o dado brasileiro da ficha é o inverso do Queen: **o Zeppelin tem memória brasileira por ausência** — é a maior banda que nunca veio, e a página deve dizer isso, com o capítulo Page & Plant 1996 e o Plant solo 2012 como o mais perto que o Brasil chegou.

## Fontes

- Wikipedia EN — Led Zeppelin (banda): https://en.wikipedia.org/wiki/Led_Zeppelin
- Wikipedia EN — Led Zeppelin discography (os 9 de estúdio, datas, certificações): https://en.wikipedia.org/wiki/Led_Zeppelin_discography
- Wikipedia EN — List of Led Zeppelin concert tours (cronologia completa, sem América do Sul): https://en.wikipedia.org/wiki/Led_Zeppelin_concerts
- Wikipedia EN — Tour Over Europe 1980 (última turnê, 07/07/1980): https://en.wikipedia.org/wiki/Tour_Over_Europe_1980
- Wikipedia EN — Page and Plant (1994–1998, Hollywood Rock 1996): https://en.wikipedia.org/wiki/Page_and_Plant
- Wikipedia PT — Hollywood Rock (programação 1996: Page & Plant 20/1 SP e 27/1 RJ): https://pt.wikipedia.org/wiki/Hollywood_Rock
- ledzeppelin.com — site oficial (arquivo de shows): https://www.ledzeppelin.com/
- ledzeppelin.com — Eissporthalle, 07/07/1980 ("The final Led Zeppelin performance"): https://www.ledzeppelin.com/show/eissporthalle-july-7-1980
- ledzeppelin.com — contato (link do canal oficial de YouTube): https://www.ledzeppelin.com/contact-us
- setlist.fm — Led Zeppelin (artista 13d6b509): https://www.setlist.fm/setlists/led-zeppelin-13d6b509.html
- setlist.fm — estatísticas (músicas mais tocadas): https://www.setlist.fm/stats/led-zeppelin-13d6b509.html
- setlist.fm — Jimmy Page & Robert Plant, Hollywood Rock São Paulo 1996: https://www.setlist.fm/search?artist=bd6e58a&page=2&query=tour:(No%2BQuarter)
- Wikidata — Led Zeppelin (Q2331; Spotify 36QJpDe2go2KgaRleHCDTp, YouTube UCaKZA66vM_TUpetUNohmR0A, X ledzeppelin, Facebook Led-zeppelin): https://www.wikidata.org/wiki/Q2331
- Handledex — contas oficiais do Led Zeppelin (Instagram @ledzeppelin verificado, checado 27/11/2026): https://handledex.com/en/person/led-zeppelin/
- vidIQ — canal @ledzeppelin (4,31M de inscritos, dez/2026): https://vidiq.com/youtube-stats/channel/@ledzeppelin/
- Uncut — 50 best bootlegs (The Lost Sessions, 11 volumes, bootleg): https://www.uncut.co.uk/features/uncuts-50-best-bootlegs-68155/16/
- BootLedZ — Songs From the Studio Vaults (os títulos Lost Sessions e Multi Track Mixdowns como bootlegs): https://bootledz.com/studiovaults.htm
- Guitar World — o último show com John Bonham (Berlim, 07/07/1980): https://www.guitarworld.com/artists/bands/led-zeppelin-final-show-with-john-bonham-recording
- Tight But Loose — Robert Plant no Brasil, outubro de 2012 (6 shows): http://www.tightbutloose.co.uk/tour-watch/robert-plant-presents-sensational-space-shifters-rio-de-janeiro-brasil-hsbc-arena/
- GearNews — How to Sound Like Led Zeppelin (Les Paul 1959, Telecaster, Ludwig 26", Jazz Bass 1961): https://www.gearnews.com/rock-legends-how-to-sound-like-led-zeppelin/
- GroundGuitar — Jimmy Page's gear (Number One comprada de Joe Walsh, 1969): https://www.groundguitar.com/jimmy-page-gear/
- Awhuuu! — matéria da casa sobre a O2 2007: `src/materias/led-zeppelin-o2.md` (09/12/2026)
- Awhuuu! — página viva da banda e vitrine (`src/_data/vitrines.json`, preços de 02/12/2026): https://awhuuu.com.br/bandas/led-zeppelin/
- Awhuuu! — garimpo do dia (`src/_data/garimpo.json`, gerado em 11/12/2026): 60 anúncios vistos, 4 produtos, 19 descartes "disco fora da discografia"
- Awhuuu! — Achados do Lobo (`src/_data/achadosDoLobo.json`): IV em 09/12/2026, estreia agendada para 03/01/2027

## Observações para a operação

- Ao aplicar: **trocar `ativa` para `false`**; **remover os 6 bootlegs da `discografia`** (*The Lost Sessions* Vols. 4, 5, 8, 10, 12 e *Led Zeppelin II Multi Track Mixdowns*), totalizando os **9 de estúdio**; **tirar os colchetes de "[Led Zeppelin IV]"** (isso arruma o id quebrado `led-zeppelin-` no garimpo); preencher `texto` com o proposto; **trocar "classic rock" por "folk rock" e "heavy metal"** nos estilos, se a operação concordar; **preencher `youtube` e `youtube_canal`** com o canal oficial UCaKZA66vM_TUpetUNohmR0A (@ledzeppelin); **cadastrar os perfis no `perfis.json`** — o Led Zeppelin não aparece lá hoje — com os status confirmados desta ficha.
- A limpeza da discografia **arruma sozinha** a caça do garimpo (hoje ele trata títulos piratas como catálogo) e o id quebrado do IV.
- Pendências: foto oficial da banda (regra Drive/Evandro); conferir *BBC Sessions* na vitrine (oferta × cadastro); conferir as ofertas Magalu do garimpo de 11/12 (*III*, *IV*, *Physical Graffiti*, *Coda*) para a vitrine curada.
- A ficha conversa com a matéria **"Led Zeppelin na O2" (09/12/2026, hora-do-lobo nº 2)** — vale cruzar os links página da banda ↔ matéria, e o bloco de turnês desta ficha resume a O2 sem repetir o texto dela. Uma pauta futura óbvia, sem duplicar nada: **"a banda que nunca veio ao Brasil"** — o Zeppelin é o maior nome do rock que jamais tocou aqui, e o capítulo Page & Plant 1996 dá o gancho.
