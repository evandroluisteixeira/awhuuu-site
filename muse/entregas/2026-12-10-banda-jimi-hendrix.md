# Jimi Hendrix — cadastro completo proposto

Entrega do Muse, 10/12/2026. Cadastro da prioridade 1 do inventário de bandas com pouca informação: faltavam texto, integrantes e logo — e a conferência mostrou um problema maior, a **discografia atual está errada** (ver seção Discografia). Pesquisa em fontes públicas confiáveis (Wikipedia EN e discografias dedicadas, Britannica, site oficial jimihendrix.com, setlist.fm, Equipboard, Guitar World, MET/MoPOP via Wikimedia Commons). Já inclui os **campos novos do hub v2**: setlist.fm, shows/turnês marcantes, setups com fonte, perfis oficiais com status e curiosidades com fonte. Divergências entre fontes estão marcadas.

**O enquadramento (importante para a operação):** Jimi Hendrix é **artista solo** no cadastro, como o site já trata. As formações dele entram como **parceiros por fase**: The Jimi Hendrix Experience (a banda clássica, 1966–1969), Gypsy Sun and Rainbows (o sexteto de Woodstock, 1969), Band of Gypsys (1969–1970) e o trio da turnê Cry of Love (1970). Nenhuma delas vira cadastro separado nesta ficha.

## Cadastro: atual × proposto

| Campo | Atual | Proposto |
|---|---|---|
| nome | Jimi Hendrix | manter |
| slug | jimi-hendrix | manter |
| tipo | artista | manter — artista solo com bandas de apoio por fase (ver nota acima) |
| cena | clássica | manter (linha editorial já cadastrada) |
| cidade | *(vazio)* | **Seattle** — nascido em Seattle, Washington, em 27/11/1942. A carreira solo nasce em **Londres** (o Experience foi montado lá em setembro/outubro de 1966) e a base se dividiu entre Londres e Nova York; o campo `cidade` segue a regra da casa (origem) = Seattle, com Londres/Nova York citadas no texto (Wikipedia EN; Britannica) |
| pais | Estados Unidos | manter |
| pais_iso | US (já exibido com bandeira 🇺🇸) | manter **US** |
| inicio | 1942-11-27 (nascimento) | manter (nascimento). **Nota de carreira:** atividade **1962–1970** (Wikipedia EN, discografia) — guitarrista de apoio no circuito de R&B desde 1962; a carreira solo começa com o Experience, em **1966** |
| fim | 1970-09-18 (morte cadastrada) | manter — morreu em **18/09/1970, em Londres (Kensington)**, aos 27 anos, de **asfixia relacionada a barbitúricos** (Wikipedia EN; a Britannica detalha: asfixia por inalação de vômito após grande quantidade de barbitúricos) |
| ativa | **true** | **false — correção** (artista morto em 1970; o cadastro atual o marca como ativo) |
| estilos | blues rock, psychedelic rock, rock, acid rock | **rock, psychedelic rock, hard rock, blues, R&B** (os cinco do infobox da Wikipedia EN) — "acid rock" e "blues rock" seguem como descritores correntes no texto, mas a etiqueta segue o infobox |
| site | cadastrado | **https://www.jimihendrix.com/** — confirmado (ver seção de canais) |
| instagram | cadastrado | **@jimihendrix** — confirmado (ver seção de canais) |
| youtube | cadastrado | manter — canal oficial, ID UCEqrtYLjy1o4hvaUI0J530w (ver seção de canais) |
| spotify | cadastrado | manter — artista 776Uo845nYHJpNaStv1Ds4 (ver seção de canais) |
| integrantes | *(vazio)* | preencher — ver seção Parceiros por fase |
| discografia | 10 itens, **todos problemáticos** | substituir por **3 álbuns de estúdio em vida** + *Band of Gypsys* como ao vivo em vida + **13 póstumos de estúdio em seção separada**; saem 3 títulos sem lastro oficial — ver seção Discografia |
| texto | *(vazio)* | preencher — ver abaixo |
| logo | *(falta)* | pendente — caminho: press kit do espólio (Experience Hendrix/Sony Legacy) |
| foto_oficial | *(vazio)* | a conseguir com o Evandro / pasta "Awhuuu! · Capas" do Drive (regra da casa — ver Observações) |

## Texto de apresentação (proposto)

> Jimi Hendrix nasceu Johnny Allen Hendrix em Seattle, aprendeu guitarra num violão usado de cinco dólares e passou a primeira metade dos anos 60 como músico de apoio no circuito do R&B americano — Isley Brothers, Little Richard, Curtis Knight — até que Chas Chandler, baixista dos Animals, o viu tocando num café de Nova York e o levou para Londres, em setembro de 1966. Lá, com Noel Redding no baixo e Mitch Mitchell na bateria, nasceu o Jimi Hendrix Experience: em poucos meses, "Hey Joe", "Purple Haze" e "The Wind Cries Mary" estavam no top 10 britânico, e Hendrix — canhoto tocando uma Stratocaster de destro virada de cabeça para baixo — virava a guitarra elétrica do avesso, com feedback, fuzz e wah-wah usados como linguagem.
>
> Foram só três álbuns de estúdio em vida: *Are You Experienced* (1967), *Axis: Bold as Love* (1967) e o duplo *Electric Ladyland* (1968), seu único número 1 nos Estados Unidos. No palco, ele fez história três vezes: em Monterey (1967), onde incendiou a guitarra no fim de "Wild Thing" e conquistou o próprio país; em Woodstock (1969), fechando o festival numa segunda-feira de manhã com a releitura desfigurada do hino americano; e na virada de 1970, quando o álbum ao vivo *Band of Gypsys*, com Billy Cox e Buddy Miles, apontou a direção funk que ele não teve tempo de seguir.
>
> Hendrix morreu em Londres em 18 de setembro de 1970, aos 27 anos, no auge — era o músico mais bem pago do mundo. Deixou um quarto álbum inacabado e um arquivo tão vasto que os lançamentos póstumos de estúdio já são mais de quatro vezes os que ele viu em vida. Em 1992, o Experience entrou para o Rock & Roll Hall of Fame, que o descreve como possivelmente o maior instrumentista da história do rock. Quatro anos de carreira bastaram: depois dele, a guitarra nunca mais foi a mesma.

## Parceiros por fase (o campo "integrantes" de um artista solo)

### Era sideman (1962–1966) — a formação antes da fama

Hendrix serviu como paraquedista na **101ª Divisão Aeroterrestre** em Fort Campbell, Kentucky, onde conheceu o baixista **Billy Cox** — tocaram juntos na banda de quartel King Kasuals. Dispensado em 1962, trabalhou no circuito chitlin' como guitarrista de apoio: **Isley Brothers** (1964), **Little Richard** (1965), **Curtis Knight and the Squires** (1965–66), entre outros. A discografia registra **24 singles como guitarrista de apoio** antes da fama. Fontes: Amoeba Music (biografia); Wikipedia EN (discografia).

### The Jimi Hendrix Experience (1966–1969) — a banda clássica

Montada em Londres por **Chas Chandler** (baixista dos Animals, virado empresário e produtor da banda), que viu Hendrix no Café Wha?, em Nova York, e o levou à Inglaterra em setembro de 1966.

| Nome | Função | Nota |
|---|---|---|
| Jimi Hendrix | guitarra, voz | |
| Noel Redding | baixo | entrou em **29/09/1966**; saiu quando o trio se desfez, em meados de 1969 |
| Mitch Mitchell | bateria | fechou a formação em **06/10/1966**; o parceiro mais longevo — voltou em 1970 |

Primeiros singles, todos top 10 no Reino Unido: "Hey Joe" (16/12/1966), "Purple Haze" e "The Wind Cries Mary" (1967). Fontes: Wikipedia EN (verbete e discografia; datas de entrada de Redding e Mitchell).

### Gypsy Sun and Rainbows (1969) — a banda de Woodstock

Sexteto montado para o festival, com velhos parceiros do circuito e do Exército:

| Nome | Função | Nota |
|---|---|---|
| Mitch Mitchell | bateria | do Experience |
| Billy Cox | baixo, backing vocals | o amigo de Fort Campbell |
| Larry Lee | guitarra base, voz | outro veterano do circuito chitlin'; canta "Mastermind" e "Gypsy Woman" no show |
| Juma Sultan | percussão | |
| Jerry Velez | percussão (congas) | grafado "Gerardo 'Jerry' Velez" em parte das fontes |

**Divergência registrada:** o site oficial chama Woodstock de "primeira e única apresentação pública oficial" do grupo; fonte acadêmica sobre o festival (WPI) registra que a banda ainda tocou **mais duas vezes** antes de se desfazer. Fontes: site oficial (enciclopédia, verbete de 18/08/1969); Bethel Woods Center; WPI.

### Band of Gypsys (1969–1970)

| Nome | Função | Nota |
|---|---|---|
| Billy Cox | baixo | |
| Buddy Miles | bateria, voz | autor e voz de "Them Changes" e "We Gotta Live Together" |

Formação toda negra e virada para o funk/R&B. Fez quatro apresentações no **Fillmore East, Nova York, em 31/12/1969 e 01/01/1970**; o álbum ao vivo saiu dos shows de 01/01/1970 (ver Discografia). Durou pouco — no mesmo ano de 1970, Hendrix já excursionava com Cox e Mitchell. Fontes: Wikipedia EN (Band of Gypsys).

### O trio de 1970 (turnê Cry of Love)

Hendrix (guitarra, voz), **Billy Cox** (baixo) e **Mitch Mitchell** (bateria) — a formação dos shows finais, incluindo o Isle of Wight e o último show, em Fehmarn (ver seção de turnês). Fonte: créditos dos álbuns ao vivo do período (*Blue Wild Angel: Live at the Isle of Wight*); setlist.fm (turnê registrada como "Cry of Love").

## Discografia conferida

### Em vida — 3 álbuns de estúdio (todos com o Experience)

Conforme a discografia da Wikipedia EN, cruzada com a página viva do site em 10/12/2026:

| # | Ano | Título | Selo | Nota |
|---|---|---|---|---|
| 1 | 1967 | Are You Experienced | Track (RU, 12/05/1967) / Reprise (EUA, 23/08/1967) | estreia. **As duas edições são discos diferentes no repertório e na capa:** os três primeiros singles britânicos ("Hey Joe", "Purple Haze", "The Wind Cries Mary") ficaram fora do LP britânico e abriram o americano. RU nº 2, EUA nº 5 |
| 2 | 1967 | Axis: Bold as Love | Track (RU, 01/12/1967) / Reprise (EUA, 15/01/1968) | gravado às pressas para cumprir o contrato de dois álbuns em 1967; "Little Wing" e "Spanish Castle Magic". RU nº 5, EUA nº 3 |
| 3 | 1968 | Electric Ladyland | Reprise (EUA, 16/10/1968) / Track (RU, 25/10/1968) | álbum duplo; "All Along the Watchtower" e "Voodoo Child (Slight Return)"; **único nº 1 dele nos EUA**. **Divergência registrada:** uma fonte secundária traz 16/09/1968 para a edição americana — prevalece 16/10, da discografia da Wikipedia EN |

### Em vida — ao vivo (fora da lista de estúdio)

- ***Band of Gypsys* (1970)** — Capitol (EUA, 25/03/1970) / Track (RU, 12/06/1970). **É álbum AO VIVO, não de estúdio:** gravado em 01/01/1970 no Fillmore East, com Cox e Miles; foi o último álbum completo lançado antes da morte, seis meses depois. "Machine Gun" é o ponto alto. **Falta no cadastro atual — entra, marcado como ao vivo.**
- Notas (não entram em nenhuma lista de álbuns dele): *Historic Performances Recorded at the Monterey International Pop Festival* (1970, Reprise) é LP **dividido com Otis Redding**, lançado em 26/08/1970, ainda em vida; a trilha *Woodstock: Music from the Original Soundtrack and More* (1970, Atlantic/Cotillion) traz a apresentação dele no festival; *Smash Hits* (1968 RU / 1969 EUA) é a **coletânea** lançada em vida.

### Póstumos de estúdio — 13, em seção separada (não inflam a lista de vida)

Conforme a discografia póstuma da Wikipedia EN (13 álbuns de estúdio póstumos). Hendrix morreu gravando o que seria o quarto álbum; os três primeiros itens abaixo são tentativas de montá-lo, e a definitiva é *First Rays*:

| # | Ano | Título | Selo | Nota |
|---|---|---|---|---|
| 1 | 1971 | The Cry of Love | Reprise / Track | primeira tentativa de montar o 4º álbum, a partir das sessões finais |
| 2 | 1971 | Rainbow Bridge | Reprise | trilha do filme homônimo |
| 3 | 1972 | War Heroes | Reprise / Polydor | |
| 4 | 1974 | Loose Ends | Polydor | lançado só no Reino Unido |
| 5 | 1975 | Crash Landing | Reprise | **polêmico:** o produtor Alan Douglas regravou partes com músicos de estúdio que nunca tocaram com Hendrix |
| 6 | 1975 | Midnight Lightning | Reprise | idem |
| 7 | 1980 | Nine to the Universe | Reprise | jams instrumentais |
| 8 | 1995 | Voodoo Soup | MCA | segunda tentativa do 4º álbum |
| 9 | 1997 | First Rays of the New Rising Sun | MCA | a tentativa definitiva, já sob a Experience Hendrix: mixes originais restaurados e um dos títulos que Hendrix cogitava para o disco |
| 10 | 1997 | South Saturn Delta | MCA | outtakes e lados B |
| 11 | 2010 | Valleys of Neptune | Legacy | |
| 12 | 2013 | People, Hell and Angels | Legacy | |
| 13 | 2018 | Both Sides of the Sky | Legacy | o mais recente da série |

### Correções ao cadastro atual (10 itens exibidos) — é a maior correção desta leva de cadastros

- **Faltam todos os discos de vida:** os 3 de estúdio (*Are You Experienced*, *Axis: Bold as Love*, *Electric Ladyland*) e o *Band of Gypsys* **não estão na lista atual**.
- **7 dos 10 itens atuais são póstumos sem nenhuma marcação:** *Rainbow Bridge*, *The Cry of Love*, *War Heroes*, *Midnight Lightning*, *Crash Landing*, *Nine to the Universe* e *Both Sides of the Sky* — vão para a seção de póstumos acima.
- **3 itens não constam das discografias oficiais (Wikipedia EN, de vida e póstuma) — remover:**
  - ***Strange Things* (1968)** — não localizado em nenhuma das discografias oficiais consultadas.
  - ***Flashing* (1968)** — é um dos dois álbuns da era **Curtis Knight** lançados com capas e títulos enganosos, que **Hendrix denunciou publicamente** (o outro é *Get That Feeling*, 1967): demos e outtakes dele como sideman, vendidos como se fossem discos solo. Não é álbum dele.
  - ***Welcome to the Electric Circus* (1994)** — não localizado nas discografias oficiais consultadas; provável coletânea não oficial.
- **`ativa: true` → `false`** e **`cidade` vazia → Seattle**, como na tabela de cadastro.

## Site, Instagram, YouTube e demais canais

Confirmações conferidas em 10/12/2026:

- **Site oficial — confirmado: https://www.jimihendrix.com/** — campo "Website" do verbete da Wikipedia EN; é o site do espólio (Experience Hendrix / Sony Legacy), visitado nesta data.
- **Instagram — confirmado: @jimihendrix** — https://www.instagram.com/jimihendrix/ — conta oficial do espólio; já constava do cadastro do site (pela regra de migração do `perfis.json` v2, entra como confirmado, fonte "cadastro atual").
- **YouTube — confirmado:** canal oficial **Jimi Hendrix**, ID **UCEqrtYLjy1o4hvaUI0J530w** — https://www.youtube.com/channel/UCEqrtYLjy1o4hvaUI0J530w — já constava do cadastro.
- **Spotify — confirmado:** https://open.spotify.com/artist/776Uo845nYHJpNaStv1Ds4 — já constava do cadastro; o site oficial linka playlist própria no Spotify.
- **Loja oficial — confirmada:** o site oficial vende merch pela loja da Legacy Recordings e mantém a gravadora própria do espólio, Dagger Records (bootlegs oficiais), anunciada na página inicial.
- **Facebook e X — NÃO confirmados nesta pesquisa:** páginas com o nome existem, mas sem confirmação a partir do site oficial nas fontes levantadas. Não cadastrar como oficiais.
- **TikTok — NÃO confirmado:** idem.

### Perfis (formato `perfis.json` v2)

| rede | arroba | url | status | conferido_em | fonte |
|---|---|---|---|---|---|
| site | — | https://www.jimihendrix.com/ | confirmado | 2026-12-10 | Wikipedia EN (campo Website); visita ao site |
| instagram | jimihendrix | https://www.instagram.com/jimihendrix/ | confirmado | 2026-12-10 | cadastro atual (migração perfis.json v2); conta do espólio |
| youtube | — (canal UCEqrtYLjy1o4hvaUI0J530w) | https://www.youtube.com/channel/UCEqrtYLjy1o4hvaUI0J530w | confirmado | 2026-12-10 | cadastro atual |
| spotify | — | https://open.spotify.com/artist/776Uo845nYHJpNaStv1Ds4 | confirmado | 2026-12-10 | cadastro atual; site oficial linka o Spotify |
| facebook | jimihendrix | — | **nao-confirmado** | 2026-12-10 | sem link a partir do site oficial nas fontes levantadas |
| x | — | — | **nao-confirmado** | 2026-12-10 | idem |
| tiktok | — | — | **nao-confirmado** | 2026-12-10 | idem |

## Setlists e shows (campo novo do hub)

- **setlist.fm — atenção, são DUAS entradas de artista:** **Jimi Hendrix** (ID `bd6ad56`) concentra a fase 1969–1970 (a turnê Cry of Love responde pela maioria dos setlists dessa entrada), e **The Jimi Hendrix Experience** (ID `3d6ad57`) concentra 1966–1969, incluindo Monterey. O campo `setlistfm` do hub deve registrar as duas, ou a busca da página perde metade dos shows.
- **Setlist de referência — Woodstock, Bethel, Nova York, 18/08/1969 (segunda-feira, ~9h da manhã), com o Gypsy Sun and Rainbows:** Message to Love · Hear My Train A Comin' · Spanish Castle Magic · Red House · Mastermind · Lover Man · Foxey Lady · Jam Back at the House · Izabella · Gypsy Woman · Fire · Voodoo Child (Slight Return) · **Star Spangled Banner** · Purple Haze · Woodstock Improvisation · Villanova Junction Blues · Hey Joe (site oficial, enciclopédia — verbete do show).

### Shows e turnês marcantes

| Show / turnê | Data | Nota | Fonte |
|---|---|---|---|
| Monterey Pop Festival (Monterey County Fairgrounds, Califórnia) | **18/06/1967** | a estreia americana do Experience. Setlist de 9 músicas, fechado com "Wild Thing" — **durante a qual Hendrix incendiou a guitarra** no palco (anotação do próprio setlist.fm). Foi o show que o fez famoso nos EUA | setlist.fm (setlist do show); Wikipedia EN |
| Woodstock (Bethel, Nova York) | **18/08/1969** | headliner e artista mais bem pago do festival; por causa dos atrasos, tocou na **segunda-feira de manhã, ~9h–11h15**, para o público restante (estimativas entre ~40 mil, Bethel Woods, e menos de 200 mil, WPI — **divergência registrada**). A releitura de "The Star-Spangled Banner", dentro de um medley de mais de meia hora, virou a imagem do festival | site oficial; Bethel Woods Center; WPI |
| Fillmore East, Nova York — Band of Gypsys | **31/12/1969 e 01/01/1970** | quatro apresentações na virada do ano com Cox e Miles; as de 01/01 viraram o álbum *Band of Gypsys*, com a versão definitiva de "Machine Gun" | Wikipedia EN (Band of Gypsys) |
| Isle of Wight Festival (Afton Down, Inglaterra) | **31/08/1970** | com o trio de 1970 (Cox e Mitchell), já na madrugada: abriu com "God Save the Queen" e "Sgt. Pepper's" e tocou "Machine Gun", "Freedom" e "Dolly Dagger". **Divergência registrada:** o setlist.fm data o show em 31/08/1970; parte das listas o agrupa no dia 30/08, o dia do festival em que a noite começou | setlist.fm |
| Open Air Love & Peace Festival, Fehmarn, Alemanha | **06/09/1970** | **o último show da vida dele** — 12 dias antes da morte. Setlist com "Killing Floor", "Hey Baby (New Rising Sun)" e "Room Full of Mirrors" | setlist.fm |

**Passagem pelo Brasil: nenhuma — e é importante registrar.** Hendrix **nunca tocou no Brasil** (nem na América do Sul): a carreira de palco dele, de 1966 a 1970, se concentrou em Reino Unido, Europa Ocidental e América do Norte, como mostram as bases de setlists e as turnês documentadas. Diferente de Bowie e Legião, aqui não há casa brasileira para ligar no bloco Palco — a ausência é o dado.

## Setups e regulagens (campo novo do hub)

Só o que tem fonte; o grau de cada fonte está dito. A base é o Equipboard (página do artista) e os índices de rig que o cruzam, mais museus para a guitarra-símbolo.

**Jimi Hendrix (guitarra e voz)**

- **Fender Stratocaster de destro, virada e reencordoada** — Hendrix era canhoto e tocava guitarras de destro de cabeça para baixo, com as cordas reordenadas; o captador da ponte, inclinado ao contrário nessa posição, é parte do timbre. Fontes: MET (descrição técnica da guitarra de Woodstock, exposição *Play It Loud*, 2019, via Wikimedia Commons); Equipboard.
- **A Stratocaster de Woodstock — Fender Stratocaster 1968, Olympic White, braço de maple:** comprada em Nova York em 1968 e usada até ~1970. Hendrix a deu a **Mitch Mitchell** em 1970; leiloada nos anos 90, foi comprada por **Paul Allen** e hoje é peça central do **MoPOP (Museum of Pop Culture), em Seattle** — a cidade natal dele. Fontes: MET/MoPOP (ficha da peça, via Wikimedia Commons); Guitar World; Equipboard.
- **Outras guitarras documentadas:** Gibson Flying V e Gibson SG Custom aparecem nos índices de equipamento (grau médio — Equipboard e índices derivados); a Stratocaster pintada à mão por ele foi a destruída em Monterey (ver Shows).
- **Marshall Super Lead 100 W (modelo 1959) em stacks** — o amplificador-assinatura: pilhas de cabeçotes de 100 W com caixas 4×12, **com os controles no máximo** ("dimed"), usando o feedback do amplificador como recurso musical. Os primeiros Marshalls foram comprados direto de Jim Marshall no outono de 1966. Fontes: Equipboard; Far Out Magazine; índices de rig (grau médio no detalhe dos controles).
- **Sunn** (primeiras turnês americanas) e **Fender Twin Reverb** (estúdio) aparecem nos índices de equipamento — grau médio, registrar como secundários.
- **Dallas Arbiter Fuzz Face** — o fuzz principal: unidades de **germânio** no início e de **silício (BC108)** depois, modificadas pelo técnico **Roger Mayer**. É o fuzz de "Purple Haze" e de metade do som do Experience. Fontes: Equipboard; índices de rig cruzados com o Equipboard.
- **Wah Vox** (Clyde McCoy/V846; no período americano, também o Cry Baby da Thomas Organ) — "Voodoo Child (Slight Return)" abre com ele. Fontes: Equipboard; Far Out Magazine.
- **Roger Mayer Octavia** — o pedal de oitava acima construído por Mayer para Hendrix; o solo de **"Purple Haze"** é o registro clássico. Fontes: Equipboard; índices de rig.
- **Uni-Vibe (Shin-ei; distribuído nos EUA como Univox Uni-Vibe)** — o efeito de chorus/vibrato por fotocélula que ele adotou de **1969** em diante; o registro definitivo é **"Machine Gun"**, no Fillmore East, em 01/01/1970. Fontes: Equipboard; Far Out Magazine.
- **Afinação meio tom abaixo (Eb)** — frequente nas gravações ao vivo do período 1967–68 (grau médio — índices de rig).

**Billy Cox (baixo) e Mitch Mitchell / Buddy Miles (bateria):** nenhum setup individual com fonte confiável foi localizado nesta pesquisa — **pendente**, não registrar nada sem fonte.

## Curiosidades (com fonte)

- **O canhoto da Strat virada:** Hendrix tocava guitarras de destro viradas de cabeça para baixo e reencordoadas — a ficha técnica do MET registra as modificações da guitarra de Woodstock para isso (porca e strap buttons adaptados à encordoação de canhoto) (MET, via Wikimedia Commons).
- **A guitarra queimada de Monterey:** em 18/06/1967, no fim de "Wild Thing", Hendrix encharcou a Stratocaster pintada à mão com fluido de isqueiro, incendiou-a e a destruiu no palco — o setlist.fm anota o fato no próprio setlist do show (setlist.fm; Wikipedia EN).
- **A guitarra de Woodstock mora na cidade natal:** a Stratocaster branca de 1968 está exposta no **MoPOP, em Seattle**, depois de passar por Mitch Mitchell e por um leilão recorde à época (£198 mil em 1990) (Guitar World; MET/MoPOP).
- **O baixista veio do quartel:** Billy Cox, baixista de Woodstock e do Band of Gypsys, conheceu Hendrix no Exército, em Fort Campbell, onde os dois — paraquedistas da 101ª Aeroterrestre — montaram uma banda de serviço, os King Kasuals (Amoeba Music).
- **Hall of Fame:** o Jimi Hendrix Experience entrou para o **Rock & Roll Hall of Fame em 1992**; a instituição descreve Hendrix como "arguably the greatest instrumentalist in the history of rock music" — possivelmente o maior instrumentista da história do rock (Wikipedia EN).

## Produtos nas lojas associadas

Estado em 10/12/2026, a partir do **garimpo automático do site** (`src/_data/garimpo.json`). **Nenhum preço é registrado aqui** (regra da casa):

- **Garimpo vazio:** a lista do garimpo automático para `jimi-hendrix` está **vazia** na consulta de 10/12/2026 — a página da banda hoje não exibe nenhuma oferta. Não há vitrine do Hendrix (as vitrines montadas até aqui são Nirvana, Kiss, Raul, Ozzy, Queen, Beatles e Led Zeppelin).
- **Fila de garimpo (prioridade):** os 3 álbuns de estúdio (*Are You Experienced*, *Axis: Bold as Love*, *Electric Ladyland*), o *Band of Gypsys* ao vivo e *First Rays of the New Rising Sun* — sempre nas reedições oficiais da **Experience Hendrix / Legacy (Sony)**, que são as edições correntes do catálogo.
- **ALERTA de garimpo (ligado à correção da discografia):** o mercado brasileiro é cheio de CDs da **era Curtis Knight** vendidos como "Jimi Hendrix" — o material dos álbuns que ele próprio denunciou (*Get That Feeling*, *Flashing*) e de coletâneas não oficiais com capas enganosas. Garimpar **só** lançamentos oficiais (Experience Hendrix/Legacy e os selos originais Track/Reprise/Polydor nas edições antigas); título fora da discografia conferida nesta ficha não entra.

## Escala

**Internacional** — já aplicada no cadastro, manter. É o caso direto da régua do site: americano de trajetória e mercado globais — Rock & Roll Hall of Fame (1992), headliner de Woodstock e do Isle of Wight, o músico mais bem pago do mundo no auge, catálogo reeditado mundialmente pela Legacy/Sony. Sem vínculo com cena local ou nacional brasileira — e, registrado na seção de shows, ele nunca se apresentou no Brasil. Sem selo adicional.

## Comunidades e tributos ligados

- **Experience Hendrix Tour** — a turnê tributo oficial do espólio, com guitarristas convidados tocando o repertório dele; linkada na página inicial do site oficial. É projeto do espólio, não banda do cadastro — fica como referência de comunidade, sem `tributos_ligados`.
- **Tributos ligados:** nenhum tributo a Hendrix consta do cadastro de bandas do site nesta data — campo vazio, sem nada a linkar.

## Fontes

- Wikipedia EN — Jimi Hendrix: https://en.wikipedia.org/wiki/Jimi_Hendrix
- Wikipedia EN — Jimi Hendrix discography: https://en.wikipedia.org/wiki/Jimi_Hendrix_discography
- Wikipedia EN — Jimi Hendrix posthumous discography: https://en.wikipedia.org/wiki/Jimi_Hendrix_posthumous_discography
- Wikipedia EN — Band of Gypsys: https://en.wikipedia.org/wiki/Band_of_Gypsys
- Britannica — Jimi Hendrix: https://www.britannica.com/biography/Jimi-Hendrix
- Site oficial: https://www.jimihendrix.com/ (incl. a enciclopédia oficial, verbete do show de Woodstock: https://www.jimihendrix.com/encyclopedia/?cat=08-18-1969)
- Instagram oficial: https://www.instagram.com/jimihendrix/
- YouTube oficial: https://www.youtube.com/channel/UCEqrtYLjy1o4hvaUI0J530w
- Spotify: https://open.spotify.com/artist/776Uo845nYHJpNaStv1Ds4
- setlist.fm — Jimi Hendrix (ID bd6ad56) e The Jimi Hendrix Experience (ID 3d6ad57); setlist de Monterey, 18/06/1967: https://www.setlist.fm/setlist/the-jimi-hendrix-experience/1967/monterey-county-fairgrounds-monterey-ca-23d49c33.html
- Bethel Woods Center for the Arts — Hendrix em Woodstock: https://www.bethelwoodscenter.org/news/detail/jimi-hendrix-50-years-of-peace-music
- WPI — Hendrix and Woodstock, 10 fatos: https://www.wpi.edu/news/woodstock
- Amoeba Music — biografia de Jimi Hendrix: https://www.amoeba.com/jimi-hendrix/artist/142237/bio
- Equipboard — Jimi Hendrix: https://equipboard.com/pros/jimi-hendrix (e o artigo sobre a Stratocaster de Woodstock: https://equipboard.com/posts/jimi-hendrix-white-strat)
- Guitar World — o que aconteceu com as Stratocasters de Hendrix: https://www.guitarworld.com/features/jimi-hendrix-fender-stratocasters
- MET / MoPOP — ficha da Stratocaster de Woodstock (exposição *Play It Loud*, 2019), via Wikimedia Commons
- Far Out Magazine — o rig de Jimi Hendrix: https://faroutmagazine.co.uk/what-was-jimi-hendrixs-guitar-rig/
- Garimpo do site (produtos): src/_data/garimpo.json (consulta de 10/12/2026 — lista da banda vazia)

## Observações para a operação

- Ao aplicar: preencher `cidade` (Seattle), `texto`, `integrantes` (pelas fases acima), corrigir **`ativa` para `false`** e substituir a discografia pelos **3 de estúdio em vida** + *Band of Gypsys* marcado como ao vivo + os **13 póstumos em seção separada**; remover *Strange Things*, *Flashing* e *Welcome to the Electric Circus* (sem lastro nas discografias oficiais — *Flashing* é material da era Curtis Knight que o próprio Hendrix denunciou). `site`, `instagram`, `youtube`, `spotify`, `pais_iso` e `escala` já cadastrados estão corretos e agora têm fonte de confirmação registrada.
- Campos novos do hub: `setlistfm` — **registrar as duas entradas** (`bd6ad56` para Jimi Hendrix, `3d6ad57` para The Jimi Hendrix Experience); `turnes_marcantes` (a tabela acima — o destaque editorial é a **ausência** de show no Brasil, registrada de propósito); `setups` (só os itens com fonte; os de Cox, Mitchell e Miles ficam pendentes); `perfis` (tabela acima; Facebook, X e TikTok ficam `nao-confirmado` e fora do site); `playlist_spotify` não localizada — pendente.
- Produtos: garimpo automático hoje vazio para a banda; a fila e o alerta anti-Curtis Knight estão na seção de produtos. Nenhum `p:<id>` existe ainda para Hendrix.
- **Foto e logo:** esta entrega não traz foto nem logo. Pela regra da casa, foto real de artista só sai da pasta "Awhuuu! · Capas" do Drive ou é fornecida pelo Evandro; o wordmark, pelo press kit do espólio (Experience Hendrix/Sony Legacy).
- Divergências que ficam registradas e não devem ser "resolvidas" sem fonte nova: data americana de *Electric Ladyland* (16/10 × 16/09 numa fonte secundária — proposto 16/10); público presente na hora do show de Woodstock (~40 mil, Bethel Woods × menos de 200 mil, WPI); Isle of Wight datado 31/08 (setlist.fm) × agrupado em 30/08 em parte das listas; Gypsy Sun and Rainbows com "única apresentação pública oficial" em Woodstock (site oficial) × mais duas apresentações (WPI); estilos do infobox (5 gêneros) × resumos que comprimem para 4.
