# Elvis Presley — cadastro completo proposto (artista solo)

Entrega do Muse, 10/12/2026. Ficha de artista solo no formato hub v2 (modelo: `muse/entregas/2026-12-09-modelo-pagina-banda-v2.md`; referências de formato: as fichas do Ozzy Osbourne, da Rita Lee e do Raul Seixas, entregues em 09–10/12). O cadastro atual tem **texto e cidade vazios**, está marcado como **ativo** (ele morreu em 16/08/1977), traz a discografia de estúdio com dois intrusos — uma coletânea britânica de 1977 e um box ao vivo de arquivo de 2025 — e um ano errado (*Back in Memphis* como 1969, quando o lançamento separado é de 1970). Pesquisa em fontes públicas confiáveis (Wikipedia PT/EN — artigo e discografia —, AllMusic, setlist.fm, site oficial elvis.com, Graceland/EPE, imprensa). **Divergências reais entre fontes estão marcadas, não escondidas.** Artista falecido em 1977: os perfis abaixo são de **legado**, administrados pelo espólio (Elvis Presley Enterprises/Graceland) e pela gravadora.

**Conferida a lista de matérias publicadas e agendadas em src/materias/: nenhuma matéria dedicada a Elvis Presley; apenas menções em hound-dog.md e sister-rosetta-tharpe.md — nenhum risco de duplicação.**

## Cadastro: atual × proposto

| Campo | Atual | Proposto |
|---|---|---|
| nome | Elvis Presley | manter. Nome completo: **Elvis Aaron Presley** |
| slug | elvis-presley | manter |
| tipo | artista | manter |
| cena | clássica | manter |
| pais / pais_iso | Estados Unidos / US | manter |
| cidade | *(vazio)* | **Tupelo, Mississippi** — nasceu em 08/01/1935; base da carreira: **Memphis, Tennessee** (Graceland) |
| inicio / fim | 1935-01-08 / 1977-08-16 | manter (nascimento e morte). **Atividade: 1954–1977** (primeira gravação na Sun em 1954; último show em 26/06/1977) |
| ativa | **true** | **corrigir para false** — morreu em 16/08/1977; a própria página viva já diz "A banda encerrou as atividades em 1977" |
| estilos | rock and roll, rockabilly, rock, country | **rock and roll, rockabilly, rock, country, gospel, blues, pop** — os estilos do infobox da Wikipedia; gospel é central (os 3 Grammys dele são gospel) |
| escala | internacional | manter **internacional, COM selo "carreira internacional"** — análise completa na seção Escala, abaixo |
| selo | *(vazio)* | **carreira internacional** — 5 shows documentados no Canadá em 1957, fora dos EUA |
| site | https://www.elvis.com/ | manter — confirmado como site oficial (Wikipedia; hoje o domínio abre a loja oficial ShopElvis, da EPE) |
| instagram | https://www.instagram.com/elvis/ | manter — **confirmado: @elvis**, perfil verificado de legado (ver canais) |
| youtube | canal UCSEmH1YyFWltSBYkfLMtkcg cadastrado | manter o ID e registrar o handle do canal do artista: **@elvispresley** — com a ressalva de validação na seção de canais |
| spotify | cadastrado (43ZHCT0cAZBISjO8DG9PnE) | manter — confirmado como o artista |
| facebook | *(não cadastrado)* | **cadastrar facebook.com/elvis** — confirmado, com a divergência registrada na seção de canais |
| x (twitter) | *(não cadastrado)* | **cadastrar @ElvisPresley** — confirmado, verificado |
| musicbrainz / wikidata | cadastrados (01809552-4f87-45b0-afff-2c6f0730a3be / Q303) | manter |
| integrantes | *(vazio)* | preencher com os músicos por fase (ver Formação) — Scotty Moore, Bill Black, D.J. Fontana, The Jordanaires, James Burton, Ronnie Tutt, Jerry Scheff e a TCB Band |
| foto / logo | vazios | pendentes — foto real só da pasta "Awhuuu! · Capas" do Drive ou fornecida pelo Evandro (regra da casa); wordmark via press kit do espólio/Sony |

**Morte (com fonte):** Elvis foi encontrado morto na tarde de **16/08/1977**, no banheiro de Graceland, em Memphis: **arritmia cardíaca** (a causa oficial à época), aos 42 anos. Foi velado em Graceland e sepultado no Meditation Garden, ao lado da mãe Gladys — o mesmo jardim onde depois foram sepultados o pai Vernon, a avó Minnie Mae e, em 2023, a filha Lisa Marie (Wikipedia PT/EN; EPE/Graceland). *Moody Blue*, lançado em julho de 1977, foi seu último álbum em vida; *Elvis in Concert*, de outubro de 1977, já saiu póstumo.

## Texto de apresentação (proposto)

> Elvis Aaron Presley (1935–1977), o Rei do Rock, nasceu em Tupelo, no Mississippi, filho único de uma família pobre — seu irmão gêmeo, Jesse Garon, nasceu morto. Aos 11 anos ganhou a primeira guitarra, de US$ 7,75, na Tupelo Hardware; aos 19, numa sessão na Sun Records de Memphis, Sam Phillips o ouviu brincar com "That's All Right" no intervalo da gravação e entendeu que tinha nascido alguma coisa nova: a voz negra do blues e do gospel cantada por um rapaz branco do Sul, com a guitarra de Scotty Moore e o contrabaixo de Bill Black atrás. Em 1956, com "Heartbreak Hotel", "Hound Dog" e "Don't Be Cruel", Elvis virou o maior fenômeno da música americana — e o mais atacado: a televisão só o filmava da cintura para cima, tamanha a histeria que o quadril dele provocava.
>
> Depois de dois anos de exército na Alemanha (1958–1960) e uma década de filmes em Hollywood, Elvis voltou ao palco em 1968 com o especial da NBC — o *'68 Comeback Special*, de terno de couro preto — e em 1969 retomou Las Vegas, onde faria 636 shows esgotados. Em 1973, o *Aloha from Hawaii* foi o primeiro show transmitido ao vivo por satélite para o mundo inteiro. Foram 24 álbuns de estúdio, 17 trilhas de cinema, mais de 1.600 shows e até 500 milhões de discos vendidos — e um detalhe que parece mentira: o artista mais famoso do planeta fez apenas 5 shows fora dos Estados Unidos em toda a vida, todos no Canadá, em 1957. Ele nunca veio ao Brasil. Morreu em Graceland em 16/08/1977, aos 42 anos, e virou o que nenhum outro virou: não um ídolo de uma época, mas a medida de todas as épocas do rock.
>
> Para quem chega agora: comece por *Elvis Presley* (1956), *From Elvis in Memphis* (1969) e o ao vivo *Aloha from Hawaii* (1973) — e pela coletânea *Elvis 30 #1 Hits*, que é o mapa de uma carreira que não cabe num disco só.

## Formação, músicos e parcerias por fase

Elvis não teve "banda fixa" no sentido de um grupo com nome próprio — teve formações por fase, e os músicos de estúdio variavam por sessão. O que está documentado, por fase:

**Blue Moon Boys (1954–1958)** — a banda do começo, na Sun e na RCA: **Elvis** (vocal e guitarra rítmica), **Scotty Moore** (guitarra solo), **Bill Black** (contrabaixo) e, a partir de 1955, **D.J. Fontana** (bateria). Vocais de apoio: **The Jordanaires**, a partir de 1956 (Wikipedia PT/EN).

**Sessões de Nashville e Hollywood (1956–1968)** — o time de estúdio da RCA: **Floyd Cramer** (piano), **Chet Atkins** e **Hank Garland** (guitarras), **Bob Moore** (baixo), **Buddy Harman** (bateria), **The Jordanaires** e **Millie Kirkham** (vocais). Na fase dos filmes, as trilhas eram gravadas com músicos de estúdio de Hollywood e Nashville (Wikipedia PT/EN; AllMusic).

**'68 Comeback Special (1968)** — o retorno ao palco reuniu a velha guarda: **Scotty Moore** e **D.J. Fontana** no segmento sentado (o famoso "jam" em roda), com **Charlie Hodge** (guitarra rítmica e vocal de apoio) e a orquestra de **Billy Goldenberg** no segmento de pé (Wikipedia PT/EN).

**TCB Band (1969–1977)** — a banda da volta a Las Vegas e das turnês dos anos 1970, com o lema "Taking Care of Business" (TCB, com o raio): **James Burton** (guitarra solo), **Jerry Scheff** (baixo; depois Emory Gordy Jr., a partir de 1973), **Ronnie Tutt** (bateria), **Glen D. Hardin** (piano), **John Wilkinson** (guitarra rítmica) e **Charlie Hodge** (guitarra rítmica e vocal). Vocais de apoio: **The Sweet Inspirations**, **The Imperials** e **J.D. Sumner & the Stamps**, com **Kathy Westmoreland** (soprano); direção musical/orquestra de **Joe Guercio** (Wikipedia PT/EN).

**Coronel Tom Parker (1955–1977)** — não era músico, mas é figura central da ficha: empresário de Elvis de 1955 até a morte, com comissão que chegou a 50% dos ganhos. Nascido Andreas Cornelis van Kuijk em Breda, na Holanda, era imigrante sem documentos nos EUA — o que explica, segundo os biógrafos, por que Elvis nunca excursionou fora da América do Norte (ver Curiosidades e Escala).

## Discografia de estúdio conferida

Conferida um a um contra a **discografia da Wikipedia EN** (cujo quadro-resumo conta **24 álbuns de estúdio**, todos em vida, 1956–1977, todos pela RCA Victor) e cruzada com o verbete principal e o AllMusic. **Não existe álbum de estúdio póstumo de Elvis**: tudo o que saiu depois de 16/08/1977 é ao vivo, coletânea ou material de arquivo (FTD). A contagem de 24 inclui um caso de fronteira, marcado abaixo:

| # | Álbum | Ano | Selo | Natureza / nota |
|---|---|---|---|---|
| 1 | *Elvis Presley* | 1956 | RCA Victor | Estreia. A capa (Elvis com a Martin D-28) virou uma das imagens mais copiadas do rock |
| 2 | *Elvis* | 1956 | RCA Victor | O segundo disco do mesmo ano da estreia |
| 3 | *Elvis' Christmas Album* | 1957 | RCA Victor | **Natalino.** O maior álbum natalino da história em vendas (20 milhões+, segundo a discografia) |
| 4 | *Elvis Is Back!* | 1960 | RCA Victor | A volta do exército: gravado em Nashville semanas depois da baixa |
| 5 | *His Hand in Mine* | 1960 | RCA Victor | **Gospel** |
| 6 | *Something for Everybody* | 1961 | RCA Victor | |
| 7 | *Pot Luck* | 1962 | RCA Victor | |
| 8 | *Elvis for Everyone!* | 1965 | RCA Victor | **Natureza com ressalva:** montagem de sobras de estúdio (1954–1964) feita pela RCA enquanto Elvis filmava; a Wikipedia o conta como estúdio, mas na prática é um disco de arquivo |
| 9 | *How Great Thou Art* | 1967 | RCA Victor | **Gospel.** Grammy de Melhor Performance Sacra (1967) |
| 10 | *From Elvis in Memphis* | 1969 | RCA Victor | O disco do retorno criativo: "In the Ghetto" e "Suspicious Minds" |
| 11 | *Elvis Back in Memphis* | **1970** | RCA Victor | **Atenção ao ano:** é a metade de estúdio do álbum duplo *From Memphis to Vegas / From Vegas to Memphis* (1969), lançada separadamente em **novembro de 1970**. O cadastro atual traz 1969 — corrigir |
| 12 | *Elvis – That's the Way It Is* | 1970 | RCA Victor | Álbum de estúdio ligado ao documentário; **não é a trilha do filme** (a trilha é outro lançamento) |
| 13 | *Elvis Country (I'm 10,000 Years Old)* | 1971 | RCA Victor | Disco conceitual country, com interlúdios de "I Was Born About Ten Thousand Years Ago" |
| 14 | *Love Letters from Elvis* | 1971 | RCA Victor | |
| 15 | *Elvis Sings The Wonderful World of Christmas* | 1971 | RCA Victor | **Natalino** |
| 16 | *Elvis Now* | 1972 | RCA Victor | |
| 17 | *He Touched Me* | 1972 | RCA Victor | **Gospel.** Grammy de Melhor Performance Inspiradora (1972) |
| 18 | *Elvis* (The "Fool" Album) | 1973 | RCA Victor | Conhecido como o álbum "Fool", pela foto da capa |
| 19 | *Raised on Rock / For Ol' Times Sake* | 1973 | RCA Victor | |
| 20 | *Good Times* | 1974 | RCA Victor | |
| 21 | *Promised Land* | 1975 | RCA Victor | |
| 22 | *Today* | 1975 | RCA Victor | |
| 23 | *From Elvis Presley Boulevard, Memphis, Tennessee* | 1976 | RCA Victor | Gravado em Graceland, nas sessões do "Jungle Room" |
| 24 | *Moody Blue* | 1977 | RCA Victor | **Último álbum em vida** (19/07/1977, quatro semanas antes da morte; o site oficial elvisthemusic.com registra 19/06/1977 — divergência de data entre fontes, ano certo). O disco de "Way Down" e "Moody Blue" |

**Correções ao cadastro atual (4 itens):**
- **Sai da lista de estúdio: "Elvis in Demand" (1977)** — não é álbum de estúdio: é uma **compilação britânica** (RCA UK, 1977), com 16 faixas escolhidas por fãs do fã-clube oficial (Elvis Information Network; rocksite.info). O cadastro o lista entre os discos de estúdio — erro.
- **Sai da lista de estúdio: "The Last Tours Volume 3" (2025)** — não é álbum de estúdio: é um **box ao vivo de arquivo do selo de colecionadores Follow That Dream (FTD)**, 3 CDs com trechos de seis shows da turnê de abril de 1977 (Toledo, Ann Arbor, Kalamazoo, Milwaukee, Duluth, St. Paul), gravações de mesa de som em mono (EIN; elvispresleyftd.com).
- **Corrige o ano: *Back in Memphis* é 1970, não 1969** — 1969 é o ano do álbum duplo original; o disco de estúdio separado saiu em novembro de 1970 (Wikipedia EN, discografia).
- Resultado: 26 itens atuais − 2 intrusos = **24**, batendo com a contagem da fonte.

**Divergência registrada:** algumas discografias contam **23** álbuns de estúdio, tratando o duplo *From Memphis to Vegas / From Vegas to Memphis* (1969) como um só lançamento e não contando o *Elvis Back in Memphis* separado. A Wikipedia EN conta **24**. Adoto 24, com esta ressalva declarada.

**Fora da lista de estúdio (registrar à parte, não excluir do cadastro):**
- **Ao vivo (8 na Wikipedia):** *Elvis* (NBC TV Special, 1968), *From Memphis to Vegas / From Vegas to Memphis* (1969, duplo ao vivo + estúdio), *On Stage* (1970), *Elvis in Person at the International Hotel* (1970), *Elvis: As Recorded at Madison Square Garden* (1972), *Aloha from Hawaii via Satellite* (1973), *Elvis Recorded Live on Stage in Memphis* (1974) e *Elvis in Concert* (1977, **póstumo** — compilação dos shows de Omaha, 19/06, e Rapid City, 21/06/1977).
- **Trilhas sonoras (17 na Wikipedia):** *Loving You* (1957), *King Creole* (1958), *G.I. Blues* (1960), *Blue Hawaii* (1961), *Girls! Girls! Girls!* (1962), *It Happened at the World's Fair* (1963), *Fun in Acapulco* (1963), *Kissin' Cousins* (1964), *Roustabout* (1964), *Girl Happy* (1965), *Harum Scarum* (1965), *Frankie and Johnny* (1966), *Paradise, Hawaiian Style* (1966), *Spinout* (1966), *Double Trouble* (1967), *Clambake* (1967) e *Speedway* (1968). Ressalva: o navbox da Wikipedia inclui ainda *NBC-TV Special* (1968) e *That's the Way It Is* (1970) entre as trilhas — a tabela da discografia os trata como ao vivo e estúdio, respectivamente.
- **Coletâneas (21 na contagem da Wikipedia, mais 342 póstumas):** *Elvis' Golden Records* (1958), *50,000,000 Elvis Fans Can't Be Wrong* (1959), *Elvis' Golden Records Volume 3* (1963), *Elvis' Gold Records Volume 4* (1968), *Elvis: A Legendary Performer Volume 1* (1973), *The Sun Sessions* (1976) e a campeã de vendas *Elvis 30 #1 Hits* (2002).
- **Spoken word:** *Having Fun with Elvis on Stage* (1974).
- **Arquivo/colecionadores:** o selo oficial **Follow That Dream (FTD, Sony)** soma 277 lançamentos de arquivo (sessões, shows de mesa de som, livros com CD) — é de onde sai material como *The Last Tours Vol. 3*; não pertence à discografia de estúdio.

## Canais oficiais (legado) e status dos perfis

Artista morto em 1977: todos os perfis são de **legado**, mantidos pelo espólio (Elvis Presley Enterprises/Graceland) e pela gravadora (Sony/RCA). Formato `perfis.json` (conferido em 10/12/2026):

| Canal | Valor | Status | Fonte |
|---|---|---|---|
| site | elvis.com | **confirmado** | Infobox da Wikipedia (site oficial); leitura direta: hoje o domínio abre a loja oficial ShopElvis (EPE), com os lançamentos FTD. Ressalva: o site da música (Sony) é elvisthemusic.com — manter elvis.com como site oficial do artista |
| instagram | **@elvis** | **confirmado** | Conta verificada, bio "Official page for the King of Rock 'n' Roll"; ~2 milhões de seguidores (Handledex, checagem 27/11/2026); as descrições oficiais da Sony no YouTube apontam instagram.com/elvis |
| youtube | **@elvispresley** (handle) | **confirmado como canal oficial do artista** | Descrições dos vídeos oficiais (Sony): "Subscribe to the official Elvis Presley YouTube Channel"; ~20 milhões de inscritos (Handledex, 26/11/2026); vídeos assinados ElvisPresleyVEVO. **Ressalva:** validar se o ID cadastrado (UCSEmH1YyFWltSBYkfLMtkcg) é o canal deste handle |
| spotify | artista `43ZHCT0cAZBISjO8DG9PnE` | **confirmado** | O ID é o do artista nos exemplos da API do Spotify (Postman docs) e nas bases kworb/streamclout — bate com o ID já cadastrado; ~32,8 milhões de ouvintes mensais (dez/2026) |
| facebook | facebook.com/elvis | **confirmado com divergência** | Descrições oficiais da Sony citam facebook.com/elvis; **outras descrições citam /elvisthemusic** — provavelmente o mesmo perfil com nomes distintos em épocas diferentes. Validar com um clique antes de cravar o endereço final |
| x (twitter) | **@ElvisPresley** | **confirmado** | Conta verificada; 337 mil seguidores (Handledex, checagem 27/11/2026); x.com/ElvisPresley nas descrições oficiais da Sony |
| tiktok | @elvispresley | **a validar — divergência** | As descrições oficiais da Sony citam TikTok @elvispresley, mas o Handledex (27/11/2026) **não encontrou conta oficial de TikTok**. Não cadastrar até validar |
| graceland | graceland.com / @ElvisPresleysGraceland | **registrado, a validar** | Canal da casa-museu (EPE), não do artista — entra como comunidade/relacionado, não como perfil do artista |

## Palco

**setlist.fm:** artista **`73d6a2b1`** — a plataforma concentra a cobertura nos anos 1970 (as páginas do artista começam pela última turnê, de junho de 1977; 454 presenças registradas por 359 usuários). Músicas mais tocadas na estatística da plataforma: **"Can't Help Falling in Love" (768 execuções)**, "Hound Dog" (743) e "I've Got a Woman" (707). **Limite da fonte:** não há setlists dos anos 1950–1960 nem dos shows do Canadá de 1957 na plataforma — é uma amostra parcial de uma carreira de mais de 1.600 shows; os shows antigos abaixo vêm da bibliografia e da imprensa, não do setlist.fm.

**Setlist de referência:** Market Square Arena, Indianapolis, **26/06/1977** — o último show da carreira (turnê "On Tour number 32", no setlist.fm): Also sprach Zarathustra (intro) · See See Rider · I've Got a Woman · Amen · Love Me · Fairytale · You Gave Me a Mountain · Jailhouse Rock · It's Now or Never · Little Sister · (Let Me Be Your) Teddy Bear · Don't Be Cruel · … · Can't Help Falling in Love (encerramento — a última música que Elvis cantou ao vivo, segundo o registro do show).

**Shows e turnês marcantes (`turnes_marcantes`):**

| Nome | Quando | Nota | Fonte |
|---|---|---|---|
| Sun Records e Louisiana Hayride | 1954–1955 | A estreia: "That's All Right" (05/07/1954) na Sun; a banda de estrada com Scotty Moore e Bill Black; o Hayride de Shreveport foi o primeiro palco regular | Wikipedia PT/EN; elvis-history-blog |
| Estreia na TV nacional / Ed Sullivan | 1956 | Três aparições no *Ed Sullivan Show* (set–out/1956); a câmera que só o filmava da cintura para cima virou lenda | Wikipedia PT/EN |
| **Canadá 1957 — os únicos shows fora dos EUA** | 02–03/04 e 31/08/1957 | Toronto (Maple Leaf Gardens, 2 shows em 02/04), Ottawa (Ottawa Auditorium, 2 shows em 03/04) e Vancouver (Empire Stadium, 31/08). O show de Montreal foi **cancelado** — a prefeitura retirou a autorização de uso da arena. Foram os 5 únicos shows de Elvis fora dos Estados Unidos em toda a carreira | Exclaim!; The Elvis Files; PNE; Alan Hanson (Elvis '57) |
| Serviço militar | 1958–1960 | Convocado em março de 1958, serviu na Alemanha (Friedberg) até março de 1960, como soldado comum. **Sem shows públicos no período** — não há concerto documentado na Alemanha | Wikipedia PT/EN; Far Out |
| **'68 Comeback Special** | 03/12/1968, NBC | O especial *ELVIS*, de terno de couro preto, com o segmento sentado ao lado de Scotty Moore e D.J. Fontana. A volta ao palco depois de 7 anos longe dos shows | Wikipedia PT/EN; PBS |
| Retorno a Las Vegas | 31/07/1969, International Hotel | A reestreia ao vivo; **636 shows esgotados em Las Vegas entre 1969 e 1976** | Wikipedia PT/EN; Interesting Facts |
| Madison Square Garden | 09–11/06/1972, Nova York | 4 shows esgotados; o ao vivo *As Recorded at Madison Square Garden* saiu no mesmo mês | Wikipedia PT/EN |
| **Aloha from Hawaii** | 14/01/1973, Honolulu International Center | O primeiro show transmitido **ao vivo por satélite** para o mundo. Foi no Havaí — território dos EUA, não conta como show no exterior (ver Escala) | Wikipedia PT/EN; imprensa |
| Última turnê | 17–26/06/1977 | 10 shows; **último show da carreira: Market Square Arena, Indianapolis, 26/06/1977**, encerrando com "Can't Help Falling in Love". Os shows de Omaha (19/06) e Rapid City (21/06) viraram o álbum e o especial póstumo *Elvis in Concert* | Wikipedia PT/EN; setlist.fm; The Mystery Train |

**Shows no Brasil: não houve.** Elvis nunca se apresentou no Brasil e nunca veio ao país — as fontes são unânimes: ele só tocou ao vivo nos Estados Unidos e no Canadá (Far Out; khaborwala; Interesting Facts). Promotores sul-americanos chegaram a oferecer milhões por shows em 1975, e o Coronel Parker recusou (ver Curiosidades).

**Divergências registradas:** (1) público de Vancouver, 31/08/1957: **26.000 fãs** segundo o release do PNE (o estádio "lotado") × **16.500** segundo Alan Hanson, autor de *Elvis '57: The Final Fifties Tours* — não cravar número na página. (2) O público do *Aloha from Hawaii* ("mais de 1 bilhão de espectadores") é a conta do Coronel Parker, contestada por pesquisadores — registrar com a ressalva, nunca como fato fechado. (3) O setlist.fm não cobre os anos 1950–1960 nem o Canadá: a estatística de países da plataforma mostra só os Estados Unidos, o que **não** significa que Elvis só tocou nos EUA — os 5 shows do Canadá estão documentados fora da plataforma.

## Bancada (setups)

Elvis era vocalista e **guitarrista rítmico** — a guitarra solo era de Scotty Moore (1954–1958) e depois de James Burton (1969–1977). A lista abaixo é a de guitarras de performance do próprio Elvis (Wikipedia EN, verbete *Elvis Presley's guitars*, cruzado com elvis.com.au):

| Item | Período | Fonte | Status |
|---|---|---|---|
| **Kay** (Tupelo Hardware) | 1946–1954 | Wikipedia (Elvis Presley's guitars) | **Confirmado.** A primeira guitarra, comprada no aniversário de 11 anos por US$ 7,75; usada até as primeiras sessões da Sun |
| **Martin 000-18** (1936) | ago–nov/1954 | Idem | **Confirmado.** Comprada na O.K. Houck Piano Co., Memphis, por US$ 79,50 |
| **Martin D-18** (1942) | nov/1954–jun/1955 | Idem | **Confirmado.** Serial 80221; vendida em leilão em 2020 por US$ 1.320.000 |
| **Martin D-28** (1955) | abr/1955–out/1956 | Idem | **Confirmado.** Com capa de couro com o nome dele; é a guitarra da capa do álbum de estreia (1956) |
| **Gibson J-200** (1956) | out/1956–nov/1970 | Idem | **Confirmado.** Serial A-22937; estreou em 11/10/1956 no Cotton Bowl, Dallas; capa de couro feita por Charles Underwood; usada no *Ed Sullivan* (jan/1957) e nos filmes *Loving You*, *King Creole* e *G.I. Blues* |
| **Gibson J-200** (1960) | mar/1960–jun/1968 | Idem | **Confirmado.** Comprada para as sessões de Nashville de 1960, enquanto a J-200 original estava em reparo; **usada no '68 Comeback Special** |
| **Gibson J-200 Ebony** (1963) | meados dos anos 1960–1976 | Idem | **Confirmado.** A J-200 preta da fase de Las Vegas e das turnês dos anos 1970 |
| **Gibson Super 400** (de Scotty Moore) | 1968 | elvis.com.au | **Confirmado com ressalva:** não era guitarra dele — ele pegou a Super 400 de Moore no segmento sentado do '68 Comeback Special |
| Amplificadores, pedais, setup de palco | — | — | **Pendente** — sem fonte; não cadastrar |

Nota: os setups de **Scotty Moore** e **James Burton** (os guitarristas-solo) pertencem às fichas deles, não a esta.

## Curiosidades (com fonte)

1. **O irmão gêmeo de Elvis nasceu morto.** Jesse Garon Presley morreu no parto, em 08/01/1935, em Tupelo — Elvis cresceu filho único, e a perda marcou a família para sempre (Wikipedia PT/EN).
2. **A primeira guitarra custou US$ 7,75.** Elvis queria uma bicicleta de aniversário, aos 11 anos; a mãe, Gladys, o convenceu a aceitar o violão da Tupelo Hardware — "não preferes uma guitarra para cantar?" (Wikipedia, *Elvis Presley's guitars*; elvis-history-blog).
3. **"That's All Right" nasceu de uma brincadeira no intervalo.** Em 05/07/1954, na Sun Records, Elvis começou a tocar e cantar o blues de Arthur "Big Boy" Crudup por diversão, no meio da sessão — Sam Phillips mandou gravar na hora. É considerada a primeira gravação do rock'n'roll (Wikipedia PT/EN; elvis-history-blog).
4. **O Coronel Parker era um imigrante sem documentos.** Nascido Andreas Cornelis van Kuijk em Breda, na Holanda (1909), entrou nos EUA em 1929 com identidade falsa, nunca se naturalizou e não tinha passaporte — por isso, segundo os biógrafos, temia sair do país e bloqueou todas as ofertas de turnês internacionais de Elvis, inclusive propostas milionárias de promotores sul-americanos e do governo da Arábia Saudita em 1975 (Far Out; khaborwala).
5. **Elvis serviu no exército como soldado comum — e recusou tratamento especial.** Convocado em 1958, serviu na Alemanha (Friedberg) até 1960, dirigindo jipe e morando fora da base com a família; não fez nenhum show público no período (Wikipedia PT/EN; Far Out).
6. **Os três Grammys dele foram todos gospel.** *How Great Thou Art* (1967), *He Touched Me* (1972) e a versão ao vivo de "How Great Thou Art" (1974) — nenhum prêmio por rock (Wikipedia PT/EN).
7. **O *Aloha from Hawaii* foi o primeiro show transmitido ao vivo por satélite — e o número de espectadores é uma briga até hoje.** O especial de 14/01/1973 chegou ao mundo inteiro; o "mais de 1 bilhão de pessoas" é a conta do Coronel Parker, contestada por pesquisadores (Wikipedia PT/EN; imprensa).

## Produtos (vitrine)

A **vitrine do Elvis já existe** na página viva da banda (conferida em 10/12/2026) e está **quase vazia**: há um único produto, o CD *Elvis Presley — 30 #1 Hits* no Mercado Livre (o preço vive dentro do `/p/<id>/`, nunca na página da banda). Todo o resto está em "Ainda não achados nas lojas parceiras" — incluindo, por erro, os dois intrusos da discografia (*Elvis in Demand* e *The Last Tours Volume 3*) e *Back in Memphis* com o ano errado (1969).

**O que a vitrine precisa ter** (CD/vinil, sem nenhum preço manual — preços expiram em 10 dias e nunca vão na página):
- Os essenciais de estúdio: *Elvis Presley* (1956), *Elvis* (1956), *Elvis' Christmas Album* (1957), *Elvis Is Back!* (1960), *His Hand in Mine* (1960), *From Elvis in Memphis* (1969), *Elvis – That's the Way It Is* (1970), *Elvis Country* (1971), *Moody Blue* (1977).
- Os ao vivo que vendem a lenda: *Aloha from Hawaii via Satellite* (1973), *Elvis: As Recorded at Madison Square Garden* (1972), *Elvis in Concert* (1977).
- As portas de entrada: *Elvis 30 #1 Hits* (2002 — **já na vitrine**), *The Sun Sessions* (1976), *Elvis' Golden Records* (1958) e a trilha *Blue Hawaii* (1961).
- Para o leitor: a biografia *Last Train to Memphis* (Peter Guralnick) e o filme *Elvis* (2022, Baz Luhrmann) em DVD/Blu-ray.

**Buracos para o garimpo** (sem oferta nas parceiras na data da conferência, segundo a própria página): praticamente toda a discografia de estúdio — 25 dos 26 itens listados estavam em "ainda não achados", e dois deles nem deveriam estar na lista. Depois da correção da discografia, o garimpo precisa buscar os 24 de estúdio.

## Escala e o selo "carreira internacional" — análise

**Pedido expresso: conferir se cabe o selo. Conclusão: CABE. Escala internacional, COM o selo "carreira internacional".** A análise, fato a fato:

1. **Elvis fez 5 shows documentados fora dos Estados Unidos.** Toronto (2 shows, 02/04/1957), Ottawa (2 shows, 03/04/1957) e Vancouver (1 show, 31/08/1957) — o Canadá foi o único país estrangeiro onde ele se apresentou, e os 5 shows estão documentados em imprensa da época, no PNE e na bibliografia (Alan Hanson, *Elvis '57*). O critério da casa exige show no exterior documentado — está cumprido.
2. **O *Aloha from Hawaii* (1973) não conta como exterior** — foi em Honolulu, no Havaí, território dos EUA. Não é preciso dele para o selo: o Canadá de 1957 já basta. O Aloha entra como prova de alcance global, não de show no exterior.
3. **O serviço militar na Alemanha (1958–1960) não conta** — ele estava lá como soldado, sem shows públicos documentados. Não é temporada internacional.
4. **O contraste com o caso Raul é exato e inverso:** Raul não tem nenhum show documentado fora do Brasil — por isso ficou nacional, sem selo. Elvis tem 5 shows documentados no Canadá — por isso o selo cabe. O critério é o mesmo nos dois casos; o fato é que muda.
5. **Nunca ter vindo ao Brasil não tira o selo.** As ofertas sul-americanas milionárias recusadas por Parker em 1975 são contexto, não requisito: o selo se sustenta pelo Canadá.

Se um dia aparecer documento de show dele em outro país, a lista de países se amplia. Até lá: **internacional, com selo "carreira internacional"** — e o detalhe curioso fica registrado na página: o maior artista do século XX só pisou num palco estrangeiro 5 vezes, num único país, num único ano.

## Pendências

- **Foto oficial e logo:** regra da casa — foto real só da pasta "Awhuuu! · Capas" do Drive ou fornecida pelo Evandro; wordmark via press kit do espólio/Sony.
- **YouTube:** validar se o ID cadastrado (UCSEmH1YyFWltSBYkfLMtkcg) corresponde ao handle confirmado @elvispresley.
- **Facebook:** validar facebook.com/elvis × /elvisthemusic (as descrições oficiais citam os dois).
- **TikTok:** @elvispresley citado nas descrições oficiais da Sony, mas não encontrado pelo Handledex (27/11/2026) — validar antes de cadastrar.
- **`playlist_spotify`:** não localizada nesta pesquisa — pendente.
- **Setups:** amplificadores, pedais e setup de palco seguem **sem fonte** — pendente.
- **`integrantes`:** preencher o campo com os músicos por fase (Scotty Moore, Bill Black, D.J. Fontana, The Jordanaires, James Burton, Ronnie Tutt, Jerry Scheff, TCB Band) — a operação decide o formato do campo.
- **Discografia na página viva:** corrigir o ano de *Back in Memphis* (1969 → 1970) e remover *Elvis in Demand* e *The Last Tours Volume 3* da lista de estúdio (vão para "fora da lista" — coletânea e ao vivo de arquivo, respectivamente).
- **`ativa`:** corrigir para `false` em `src/_data/bandas.json` (a página já renderiza "encerrou as atividades em 1977", mas o dado está `true`).
- **Cidade:** preencher Tupelo, Mississippi.
- **Vitrine:** só 1 produto (*30 #1 Hits*); o garimpo precisa buscar os 24 álbuns de estúdio conferidos.
- **Público de Vancouver (31/08/1957):** divergência aberta nas fontes (26.000 × 16.500) — não cravar número na página.
