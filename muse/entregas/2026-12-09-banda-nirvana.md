# Nirvana — cadastro completo proposto

Entrega do Muse, 09/12/2026. Cadastro refeito a partir de pesquisa em fontes públicas confiáveis (Wikipedia EN — verbete e discografia —, Wikipedia PT — Hollywood Rock —, setlist.fm, MusicBrainz, Live Nirvana, Equipboard e imprensa especializada de equipamento) e cruzado com o cadastro atual do site, com a ficha de produtos do Nirvana do próprio Muse (08/12) e com a entrega de vetos de 09/12 (`2026-12-09-vetos-fichas.csv`). **Correções importantes em relação ao cadastro atual:** (1) o campo `ativa` está `true` — a banda acabou em 1994; (2) a discografia atual traz um quarto título, **"Trust No One" (2002), que não consta da discografia oficial** — os álbuns de estúdio são 3; (3) os períodos dos bateristas estão fundidos em intervalos contínuos que escondem as interinidades (Dale Crover) e um período errado (Aaron Burckhard); (4) faltam os músicos de turnê de 1993–1994 (Pat Smear, John Duncan, Lori Goldston, Melora Creager).

## Cadastro: atual × proposto

| Campo | Atual | Proposto |
|---|---|---|
| nome | Nirvana | manter |
| slug | nirvana | manter |
| tipo | banda | manter |
| cidade | Aberdeen | manter — formada em Aberdeen, Washington, em 1987 (Wikipedia EN). A base de operações e a cena são Seattle, para onde a banda se desloca no fim dos anos 80; a origem cadastrada é Aberdeen |
| pais | Estados Unidos | manter (bandeira US no cabeçalho); `pais_iso` = US (já preenchido) |
| inicio | 1987 | manter — fundada por Kurt Cobain e Krist Novoselic em 1987 (Wikipedia EN) |
| fim | 1994-04-05 | manter — a banda se desfez com a morte de Kurt Cobain, em 05/04/1994 (o corpo foi encontrado em 08/04; Wikipedia EN) |
| ativa | **true (errado)** | **false** — banda encerrada em 1994. As apresentações posteriores com o nome (Hall da Fama 2014, FireAid e SNL50 em 2025) são reuniões comemorativas de Novoselic, Grohl e Pat Smear com vocalistas convidadas — não são a banda ativa (ver Turnês) |
| estilos | grunge, alternative rock, rock, noise rock | **grunge, rock alternativo, punk rock, hard rock** (Wikipedia EN). Sai o genérico "rock" e o "noise rock", que não é a classificação do verbete |
| cena | clássica | manter (linha editorial) |
| escala | internacional | manter — já classificado em 09/12, sem selo |
| site | https://www.nirvana.com/ | manter — site oficial (infobox da Wikipedia EN) |
| instagram | *(vazio)* | **@nirvana.official.band — confirmado** pelas descrições dos vídeos oficiais do canal (Vevo/Geffen) (ver seção de canais). O @nirvana, sem complemento, **não** foi confirmado a partir de fonte oficial nesta pesquisa — fica como pendência de validação, não exibir até confirmar |
| youtube | https://www.youtube.com/channel/UCFMZHIQMgBXTSxsr86Caazw | manter — canal oficial "Nirvana" (handle @nirvana), ~11 milhões de inscritos |
| spotify | https://open.spotify.com/artist/6olE6TJLqED3rqDCT0FyPh | manter — ID `6olE6TJLqED3rqDCT0FyPh`, o artista oficial |
| bandcamp | https://nirvana.bandcamp.com/ | manter — já no cadastro |
| setlistfm | *(novo campo do hub)* | **https://www.setlist.fm/setlists/nirvana-7bd69ee8.html** — confirmado (ID do artista `7bd69ee8`) |
| musicbrainz / wikidata | 5b11f4ce-a62d-471e-81fc-a69a8278c7da / Q11649 | manter |
| logo | /img/bandas/logos/nirvana.webp (domínio público, Commons) | manter — o cabeçalho segue abrindo com o logo enquanto não houver `foto_oficial` |

## Texto de apresentação (proposto)

> Formada em Aberdeen, no estado de Washington, em 1987, por Kurt Cobain e Krist Novoselic, o Nirvana saiu dos porões da cena de Seattle para virar, em menos de cinco anos, a banda que definiu uma geração. Depois da estreia crua de *Bleach* (1989), pelo selo independente Sub Pop, e da chegada do baterista Dave Grohl em 1990, o trio lançou *Nevermind* (1991): "Smells Like Teen Spirit" derrubou o hair metal, tirou Michael Jackson do topo da Billboard e vendeu cerca de 30 milhões de cópias no mundo — sem que a banda soubesse o que fazer com esse tamanho de sucesso. A resposta foi *In Utero* (1993), gravado com Steve Albini para soar áspero de propósito, e o *MTV Unplugged* gravado em novembro de 1993, a banda despida de distorção e maior do que nunca. A turnê europeia de 1994 foi interrompida em março; em 5 de abril de 1994, Cobain morreu, aos 27 anos, e o Nirvana acabou. Ficaram três discos de estúdio, um dos maiores catálogos do rock e uma influência que não arrefeceu: em 2014, no primeiro ano de elegibilidade, a banda entrou para o Rock and Roll Hall of Fame.

## Integrantes

**Formação definitiva (1990–1994) — o trio:**

| Nome | Função | Período |
|---|---|---|
| Kurt Cobain | voz, guitarra | 1987–1994 (fundador; até sua morte, 05/04/1994) |
| Krist Novoselic | baixo (e acordeão no *Unplugged*) | 1987–1994 (fundador) |
| Dave Grohl | bateria, backing vocal | 1990–1994 — entrou em setembro de 1990, vindo do Scream; primeiro show em 11/10/1990, em Olympia (Wikipedia EN) |

**A sucessão de bateristas (1987–1990):**

| Nome | Função | Período |
|---|---|---|
| Aaron Burckhard | bateria | 1987–**1988** (o cadastro diz 1987–1987 — corrigir). Primeiro baterista; saiu no início de 1988 (Wikipedia EN) |
| Dale Crover | bateria (interino) | **1988 e 1990** — não um período contínuo 1987–1990, como está no cadastro. Baterista dos Melvins: tocou na demo de janeiro de 1988 (três faixas dessa demo entraram em *Bleach*: "Floyd the Barber", "Paper Cuts" e "Downer"), cobriu datas de 1988 e voltou como interino em agosto–setembro de 1990, entre a saída de Channing e a entrada de Grohl (Wikipedia EN) |
| Dave Foster | bateria | 1988 — poucos meses, na primavera de 1988; demitido (Wikipedia EN) |
| Chad Channing | bateria | 1988–1990 — o baterista de *Bleach* (exceto as três faixas da demo com Crover) e da sessão de abril de 1990 em que "Polly" foi gravada; saiu em junho de 1990 (Wikipedia EN) |
| Dan Peters | bateria | 1990 — baterista do Mudhoney; tocou **um único show** (22/09/1990, Seattle) e gravou o single "Sliver" com a banda, antes da entrada de Grohl (Wikipedia EN) |

**Segunda guitarra:**

| Nome | Função | Período |
|---|---|---|
| Jason Everman | guitarra rítmica, backing vocal | 1989 — entrou em fevereiro e saiu durante a primeira turnê americana, em julho de 1989. É creditado como guitarrista em *Bleach* (emprestou os US$ 606,17 das sessões), mas **não tocou no disco** (Wikipedia EN) |

**Músicos de turnê 1993–1994 (faltam no cadastro):**

| Nome | Função | Período |
|---|---|---|
| Pat Smear | guitarra rítmica, backing vocal | 1993–1994 — ex-Germs; estreou com a banda no *Saturday Night Live* de 25/09/1993 e virou o quarto homem de palco da era *In Utero* (Wikipedia EN) |
| John Duncan | guitarra rítmica | 1993 — "Big John" Duncan (ex-The Exploited) cobriu alguns shows de meados de 1993 (Wikipedia EN) |
| Lori Goldston | violoncelo | 1993–1994 — turnê de *In Utero* e o *MTV Unplugged* (Wikipedia EN) |
| Melora Creager | violoncelo | 1994 — perna europeia final da turnê (Wikipedia EN) |

**Convidados do *MTV Unplugged* (18/11/1993):** Cris e Curt Kirkwood (Meat Puppets), em três músicas dos Meat Puppets gravadas pela banda na sessão (Wikipedia EN).

**Nomes anteriores (1987–1988):** antes de fixar Nirvana, no início de 1988, a banda se chamou **Skid Row**, **Pen Cap Chew**, **Bliss** e **Ted Ed Fred** (infobox da Wikipedia EN).

## Discografia conferida

**Álbuns de estúdio — 3, e só 3** (Wikipedia EN, verbete e página de discografia, cruzados um a um):

| Ano | Álbum | Observação |
|---|---|---|
| 1989 | Bleach | estreia, 15/06/1989, Sub Pop. Produção de Jack Endino. As sessões custaram **US$ 606,17**, valor impresso na contracapa (Wikipedia EN) |
| 1991 | Nevermind | 24/09/1991, DGC. Produção de Butch Vig. Nº 1 da Billboard 200 (desbancou *Dangerous*, de Michael Jackson, em janeiro de 1992); ~30 milhões de cópias no mundo; 13× platina nos EUA (Wikipedia EN, discografia) |
| 1993 | In Utero | 21/09/1993 nos EUA (13/09 no Reino Unido — **divergência de data entre as edições**, registrar as duas), DGC. Produção de Steve Albini. Nº 1 nos EUA e no Reino Unido; ~15 milhões no mundo (Wikipedia EN, discografia) |

**Fora da lista de estúdio (registrar à parte, como no cadastro da Legião):**

- **Incesticide (14/12/1992) — coletânea** de lados B, raridades e sobras da fase Sub Pop, lançada pela DGC/Sub Pop também para concorrer com os bootlegs da época (Wikipedia EN, discografia).
- **MTV Unplugged in New York (01/11/1994) — ao vivo.** Gravado em 18/11/1993 nos Sony Music Studios, em Nova York. Póstumo; venceu o Grammy de Melhor Performance de Música Alternativa em 1996 (Wikipedia EN). É o disco da vitrine e da página `/p/nirvana-mtv-unplugged-in-new-york/` já no ar.
- **From the Muddy Banks of the Wishkah (1996) — ao vivo** póstumo, montado por Novoselic e Grohl.
- **Nirvana (29/10/2002) — coletânea** de sucessos com a inédita "You Know You're Right"; **Sliver: The Best of the Box (2005)** e **Icon (2010)** — coletâneas. **With the Lights Out (2004)** — caixa de raridades (Wikipedia EN, discografia).
- **EPs:** *Blew* (1989) e *Hormoaning* (1992).

**Correção ao cadastro atual:** a discografia cadastrada traz **"Trust No One" (2002)** como quarto título. O título **não consta** da discografia oficial (Wikipedia EN: 3 álbuns de estúdio, 4 coletâneas, 5 ao vivo — nenhum "Trust No One") e não é um lançamento oficial da banda/DGC/Sub Pop. **Proposto: remover da discografia.** Se a operação quiser manter o registro, que seja fora da lista de álbuns e marcado como não oficial — na lista de estúdio ele induz o leitor a um quarto disco que não existe.

**Vendas — divergência entre fontes, não cravar número único:** *Nevermind* ~30 milhões no mundo (Wikipedia EN, discografia); para a banda como um todo, a Wikipedia EN cita a RIAA com 60 milhões de unidades só nos EUA (critério que soma singles e vídeos) e a imprensa costuma falar em mais de 75 milhões de discos no mundo. Usar as fórmulas por disco e a qualitativa ("uma das bandas mais vendidas de todos os tempos").

## Site, Instagram, YouTube e demais canais

Canais de **legado** — a banda acabou em 1994; quem mantém os canais é o espólio/gravadora (Geffen/UMe), com Novoselic e Grohl à frente dos relançamentos. Status por canal:

- **Site oficial — confirmado: https://www.nirvana.com/** — indicado no infobox da Wikipedia EN e já no cadastro; concentra catálogo, loja oficial e as edições de aniversário.
- **YouTube — confirmado: canal "Nirvana", ID `UCFMZHIQMgBXTSxsr86Caazw` (handle @nirvana)** — já no cadastro; é o canal dos clipes oficiais e dos vídeos do *Unplugged* e de Reading 1992 (~11 milhões de inscritos, Chartmetric via imprensa).
- **Spotify — confirmado como artista:** Nirvana, ID `6olE6TJLqED3rqDCT0FyPh` — já no cadastro.
- **Instagram — confirmado: @nirvana.official.band** — é o perfil indicado nas descrições dos vídeos oficiais do canal (bloco padrão Vevo/Geffen: "Instagram: instagram.com/nirvana.official.band"). **Ressalva:** o perfil curto **@nirvana** existe e é amplamente tratado como oficial pela imprensa, mas **não foi localizado vínculo a partir de fonte oficial** (site ou descrição de vídeo) nesta pesquisa — pela regra da casa, cadastrar @nirvana.official.band como confirmado e deixar @nirvana como **nao-confirmado** até a operação validar qual dos dois o site oficial referencia.
- **Facebook — confirmado: facebook.com/Nirvana** — mesma fonte (descrições oficiais dos vídeos).
- **X (Twitter) — confirmado: @Nirvana (twitter.com/Nirvana)** — mesma fonte.
- **Bandcamp — manter:** https://nirvana.bandcamp.com/ — já no cadastro.

## Setlists e turnês (campo novo do hub)

- **setlist.fm do artista: https://www.setlist.fm/setlists/nirvana-7bd69ee8.html** — confirmado (ID `7bd69ee8`; ~200 setlists da banda, 1987–1994). **Atenção ao aplicar:** a página também lista os setlists das reuniões póstumas (Hall da Fama 2014, Saint Vitus 2014, FireAid e SNL50 em 2025) sob o nome da banda — a fase da banda mesmo termina em 01/03/1994.

- **Turnês e shows marcantes (com fonte):**
  - **O primeiro show — Raymond (WA), março de 1987**: festa numa casa, ainda sem nome fixo; a cronologia de shows do Live Nirvana abre aí (Live Nirvana, Concert Chronology).
  - **Primeira turnê europeia — com o Tad, outubro–dezembro de 1989** (a turnê "Heavier Than Heaven"): a banda ainda era a segunda guitarra de Jason Everman já fora; o giro europeu pelo circuito independente selou a reputação que chamou a atenção das grandes gravadoras (Wikipedia EN).
  - **Reading Festival, Inglaterra — 30/08/1992**: o show de encerramento que virou lenda — Cobain entrou no palco de cadeira de rodas, com roupão e peruca de hospital, ironizando os boatos sobre sua saúde, e a banda entregou um dos sets mais celebrados da carreira (Wikipedia EN; setlist.fm).
  - **Buenos Aires, Estádio Vélez Sarsfield — 30/10/1992**: a plateia hostilizou com objetos a banda de abertura, Calamity Jane (formada por mulheres); Cobain respondeu provocando a introdução de "Smells Like Teen Spirit" a noite inteira sem tocá-la e despejando o repertório mais obscuro da banda (Wikipedia EN; setlist.fm).
  - **Hollywood Rock, Brasil — janeiro de 1993, a única passagem pelo país:** **São Paulo, Estádio do Morumbi (Cícero Pompeu de Toledo), 16/01/1993** — público de **110 mil pessoas, o maior da carreira da banda**; a apresentação entrou para a biografia de Cobain como uma das piores da banda, em meio a covers zombeteiros e desleixo deliberado. **Rio de Janeiro, Praça da Apoteose, 23/01/1993** — show transmitido ao vivo pela TV Globo; Cobain, muito intoxicado, **cuspiu nas lentes das câmeras da emissora** e tentou destruir equipamentos do palco; no bis, voltou de lingerie e tiara (Wikipedia PT — Hollywood Rock; MusicBrainz; Nirvana Live Guide; Live Nirvana). Entre os dois shows, a banda gravou demos num estúdio da BMG no Rio (MusicBrainz; Live Nirvana).
  - **MTV Unplugged — Sony Music Studios, Nova York, 18/11/1993**: a gravação do acústico, com Pat Smear, Lori Goldston e os irmãos Kirkwood; Cobain pediu a cenografia como um funeral, com lírios e velas (Wikipedia EN; setlist.fm).
  - **O último show — Terminal 1, aeroporto de Munique, 01/03/1994**: fim da perna europeia da turnê de *In Utero*; a turnê foi cancelada dias depois e Cobain morreu um mês depois (setlist.fm; Wikipedia EN).
  - **Reuniões (não são a banda ativa):** Rock and Roll Hall of Fame, 10/04/2014 (com Joan Jett, Kim Gordon, St. Vincent e Lorde nos vocais) e os sets beneficentes de 2025 (FireAid e SNL50), sempre Novoselic, Grohl e Pat Smear com convidadas (Wikipedia EN; setlist.fm).

- **Setlist de referência — Terminal 1, Munique, 01/03/1994 (o último show)** (setlist.fm — abertura do show, transcrição parcial; a lista completa fica no link do artista): *My Best Friend's Girl* (cover dos Cars); *Radio Friendly Unit Shifter; Drain You; Breed; Serve the Servants; Come as You Are; Sliver; Dumb*…

## Setups e regulagens (campo novo do hub)

Só o que tem fonte; o grau de cada fonte está dito. O setup do Nirvana é quase todo o de Cobain — e é um dos mais documentados do rock, graças ao técnico de guitarra **Earnie Bailey** e aos produtores Butch Vig e Steve Albini.

**Kurt Cobain (guitarra e voz):**

- **Guitarras principais:** **Fender Mustang Competition 1969, Lake Placid Blue** com faixa de corrida — a guitarra-símbolo da era *Nevermind*; **Fender Jaguar 1965 sunburst**, modificada com humbuckers DiMarzio — a principal de palco e estúdio a partir de 1991; **Univox Hi-Flier** (cópia de Mosrite) na era *Bleach*; **Fender Jag-Stang**, o modelo híbrido Jaguar+Mustang que ele desenhou com a Fender em 1993, usado em poucos shows de 1994 (Equipboard; Guitar.com; imprensa especializada).
- **O violão do *Unplugged*:** **Martin D-18E de 1959**, com captador Bartolini instalado, ligado no Fender Twin Reverb dele usado como monitor — o arranjo é relato do técnico Earnie Bailey (Guitar.com). O instrumento foi vendido em leilão em junho de 2020 por US$ 6,01 milhões, então o maior valor já pago por uma guitarra (Julien's Auctions).
- **Pedais — a cadeia curta que todo mundo copia:** **Boss DS-1 Distortion** (a distorção de *Bleach* e *Nevermind*) → **Boss DS-2 Turbo Distortion** (assume ao vivo a partir do fim de setembro de 1991 e é a distorção da era *In Utero*/*Unplugged*); **Electro-Harmonix Small Clone** (o chorus aquoso de "Come as You Are"); **Electro-Harmonix Big Muff** em "Lithium" (segundo Butch Vig); **Tech 21 SansAmp** como drive principal de *In Utero* (segundo Steve Albini); **Electro-Harmonix PolyChorus** no solo de "Heart-Shaped Box" (Equipboard; Guitar.com; relatos de Vig e Albini à imprensa especializada).
- **Amplificação de palco (1990–1994):** pré-amplificador **Mesa/Boogie Studio .22** ligado a potências **Crown Power Base 2** e, de janeiro de 1992, **Crest 4801**, em caixas **Marshall 4×12** (Equipboard; imprensa especializada a partir da equipe de palco).
- **Regulagem documentada (grau médio — guia de reprodução):** o DS-1 de Cobain é reproduzido na literatura de timbre com Level no máximo, Tone por volta de 4 e Distortion por volta de 7 (Guitar World, via guias de setup) — registrar como ponto de partida de reprodução, não como foto do pedalboard.

**Krist Novoselic (baixo):**

- **Gibson Ripper L9-S** — o baixo principal dele nas eras *Nevermind* e *In Utero* (Equipboard). No *Unplugged*, além do baixo acústico, ele toca **acordeão** em "Jesus Doesn't Want Me for a Sunbeam" (registro audiovisual da sessão; já consta da função dele no cadastro).

**Dave Grohl (bateria):**

- Kits **Tama** nas eras *Nevermind*/*In Utero*, conforme o Equipboard (comunidade, grau médio). Modelo e medidas por fase — **pendente** de fonte mais forte; não detalhar por inferência.

## Curiosidades (com fonte)

- Antes de ser Nirvana, a banda rodou por **Skid Row, Pen Cap Chew, Bliss e Ted Ed Fred** entre 1987 e 1988 (Wikipedia EN).
- *Bleach* custou **US$ 606,17** para gravar — o valor saiu impresso na contracapa, e quem emprestou o dinheiro, Jason Everman, foi creditado como segundo guitarrista no disco **sem ter tocado uma nota nele** (Wikipedia EN).
- "Smells Like Teen Spirit" nasceu de um grafite de **Kathleen Hanna** (Bikini Kill) na parede de Cobain: "Kurt smells like Teen Spirit" — Teen Spirit era uma marca de desodorante, e Cobain só descobriu depois (Wikipedia EN).
- *In Utero* quase se chamou **"I Hate Myself and I Want to Die"** — o título provisório foi trocado por medo de a piada não ser entendida (Wikipedia EN).
- A banda entrou para o **Rock and Roll Hall of Fame em 2014, no primeiro ano de elegibilidade**, e recebeu o **Grammy Lifetime Achievement Award em 2023** (Wikipedia EN).
- O show de São Paulo no Hollywood Rock (16/01/1993), diante de 110 mil pessoas, foi **o maior público da carreira do Nirvana** — e, na lembrança da equipe registrada na biografia de Cobain, um dos piores shows da banda (Wikipedia PT — Hollywood Rock).

## Produtos nas lojas associadas

A **vitrine do Nirvana já existe no site** (é uma das bandas com vitrine montada) e a página de produto do *MTV Unplugged* está no ar: `/p/nirvana-mtv-unplugged-in-new-york/`, com a capa original. Da ficha de produtos do Nirvana do Muse (08/12/2026) e das verificações de 09/12:

- **Veto aplicado (regra do Evandro: detectou falso, tira da lista):** o CD do Nirvana vendido pela loja **Total Cd's (Shopee)** foi **REMOVIDO da ficha** — compradores relataram réplica ("aparentemente falso", sem código IFPI) nas avaliações. O veto está registrado em `muse/entregas/2026-12-09-vetos-fichas.csv` (Total Cd's — Shopee). **Não listar oferta desse vendedor para o Nirvana.**
- Depois do veto, a oferta de referência do *Unplugged* em CD ficou no **Magalu (R$ 59,90, preço de 08/12)** — preço manual, **expirado**: rechecar antes de qualquer republicação (preço nunca vai na página da banda, só dentro de `/p/`).
- **Mercado Livre — pendência conhecida:** o botão "Ver no Mercado Livre" da página do *Unplugged* abria o **perfil social** do Awhuuu, não o disco (verificado em 09/12); e o CD do *Unplugged* e o CD de *Nevermind* estão entre os 16 produtos **sem link `meli.la` gerável** — as ofertas de ML do Nirvana dependem da solução de links em discussão com a operação (painel, item da verificação de links de 09/12).
- Links Magalu só comissionam gerados de dentro de `magazinevoce.com.br/magazineawhuuu`; ofertas Shopee das fichas usam URL direta e precisam virar `s.shopee.com.br` no portal de afiliados (mesmos avisos das demais fichas).

## Escala

**Internacional (Aberdeen/Seattle, Estados Unidos — bandeira US), sem selo.** Já classificado no cadastro e na entrega de classificação de 09/12: banda estrangeira de alcance global — *Nevermind* vendeu ~30 milhões no mundo e a banda é referência central do rock dos anos 90. O selo "independente" é para estrangeiras de nicho, o que não é o caso.

## Fontes

- Wikipedia EN — Nirvana (band): https://en.wikipedia.org/wiki/Nirvana_(band)
- Wikipedia EN — Nirvana discography: https://en.wikipedia.org/wiki/Nirvana_discography
- Wikipedia PT — Hollywood Rock: https://pt.wikipedia.org/wiki/Hollywood_Rock
- setlist.fm — Nirvana: https://www.setlist.fm/setlists/nirvana-7bd69ee8.html
- MusicBrainz — Nirvana (eventos e gravações da passagem pelo Brasil, jan/1993): https://musicbrainz.org/artist/5b11f4ce-a62d-471e-81fc-a69a8278c7da
- Live Nirvana — Concert Chronology (1993): https://www.livenirvana.com/concerts/93.php
- Nirvana Live Guide — 1993: http://www.nirvanaguide.com/1993.php.html
- Site oficial — Nirvana: https://www.nirvana.com/
- Equipboard — Kurt Cobain: https://equipboard.com/pros/kurt-cobain
- Guitar.com / imprensa especializada de equipamento — o rig de Cobain por disco (relatos de Butch Vig, Steve Albini e do técnico Earnie Bailey), compilados em Tonebox e Tonelify a partir das fontes primárias
- Julien's Auctions — venda do Martin D-18E de 1959 (junho de 2020)
- Ficha de produtos do Nirvana (Muse, 08/12/2026) e entrega de vetos (09/12/2026): muse/entregas/2026-12-09-vetos-fichas.csv

## Observações para a operação

- Ao aplicar: preencher `texto`, `instagram` (@nirvana.official.band), `setlistfm` e corrigir **`ativa` para false** e os **estilos**; manter `site`, `youtube`, `spotify`, `bandcamp`, `musicbrainz`, `wikidata` e o `logo` como estão.
- **Discografia:** deixar os 3 álbuns de estúdio na lista principal; mover *Incesticide* e *MTV Unplugged in New York* para as notas de coletânea/ao vivo (com *From the Muddy Banks of the Wishkah* e as coletâneas póstumas); **remover "Trust No One" (2002)**, que não é lançamento oficial.
- **Integrantes:** corrigir Burckhard para 1987–1988 e Crover para interino 1988/1990 (dois períodos, não um intervalo); acrescentar Pat Smear, John Duncan, Lori Goldston e Melora Creager como músicos de turnê 1993–1994. O erro mais provável neste cadastro é tratar a sucessão de bateristas como ruído: ela é parte da história (5 bateristas antes de Grohl, um deles por um show só).
- Pendências: validar se o site oficial referencia @nirvana ou @nirvana.official.band antes de trocar o Instagram confirmado; setup de Grohl além do "Tama" genérico (modelo/medidas por fase) segue pendente de fonte forte; `playlist_spotify` não localizada nesta pesquisa.
- Comunidade (nunca como oficial): **Live Nirvana** (livenirvana.com) — o arquivo de fãs que documenta sessões e shows e serviu de fonte a esta ficha; pode entrar em `comunidades` como referência de fãs.
- Foto real da banda para o cabeçalho: pela regra da casa, só da pasta "Awhuuu! · Capas" do Drive ou fornecida pelo Evandro — não extraída desta pesquisa. (O pacote de imagens da página já entregue pelo Muse cobre o que há em licença livre; ver a entrega de imagens da banda.)
