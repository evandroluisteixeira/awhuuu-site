# Nação Zumbi — cadastro completo proposto

Entrega do Muse, 10/12/2026. Ficha de banda no formato hub v2 (modelo: `muse/entregas/2026-12-09-modelo-pagina-banda-v2.md`; referências de formato: as fichas do Ozzy Osbourne, da Rita Lee, do Raul Seixas, do Gilberto Gil e do Tom Zé, entregues em 09 e 10/12). O cadastro atual tem **texto vazio**, **Instagram e YouTube vazios**, estilos com um único item ("mangue beat") e uma discografia de **10 itens com um intruso** — o split *Mundo Livre S.A. vs Nação Zumbi* (2013), disco dividido com outra banda, tratado como álbum de estúdio da Nação —, **faltando o disco novo *Outro Carnaval* (2026)**, lançado em 20/11/2026, e com o campo de integrantes desatualizado: **Pupillo sem data de saída** (deixou a banda em 2018), **"Gilmar Bolla Oito" grafado errado** (é Gilmar Bola 8) e **três integrantes atuais ausentes** (Gustavo da Lua, Tom Rocha e Neilton Carvalho), além de Canhoto, Ramon Lira e Kuki Storlaski. Pesquisa em fontes públicas confiáveis (Wikipedia PT, EN e FR, Discogs, Qobuz, Slipcue, setlist.fm, site oficial, Spotify, Instagram via conector e imprensa). **Divergências reais entre fontes estão marcadas, não escondidas — inclusive o ano de *Futura* (2005 × 2006) e o fato de a Wikipedia EN não contar *Radiola NZ Vol. 1* (2017) entre os álbuns de estúdio.** Banda **viva e ativa**: anunciou pausa em abril de 2022, voltou em abril de 2023 sem Lúcio Maia, lançou disco de inéditas em novembro de 2026 e está na turnê "Afrociberdelia 30 anos".

**Conferida a lista de matérias publicadas e agendadas em src/materias/ (27 arquivos: 26 .md + materias.11tydata.json, título e nome de cada um): nenhuma matéria dedicada à Nação Zumbi e nenhuma menção real à banda — a busca por "Nação Zumbi" no repositório só devolve arquivos de trabalho (`muse/entregas/2026-12-09-classificacao-bandas.md`, `muse/pedidos/2026-12-09-padronizacao-bandas.md`, `muse/entregas/2026-12-09-banda-barao-vermelho.md`) e `src/_data/trilhas.json`. Nenhum risco de duplicação de pauta.**

## Cadastro: atual × proposto

| Campo | Atual | Proposto |
|---|---|---|
| nome | Nação Zumbi | manter |
| slug | nacao-zumbi | manter |
| tipo | banda | manter |
| cena | clássica | manter |
| pais / pais_iso | Brasil / BR | manter |
| cidade | Recife | manter — Recife, Pernambuco (Wikipedia PT/EN) |
| inicio / fim | 1991 / *(vazio)* | manter 1991 (primeiro show, em Olinda, com o nome provisório "Loustal & Lamento Negro"). **Atividade: 1993–2022, 2023–presente** (infobox da Wikipedia PT — ver Correções) |
| ativa | **true** | **manter true** — banda viva e ativa; pausa anunciada em abril de 2022, retorno comunicado em abril de 2023, disco novo em 20/11/2026 e turnê "Afrociberdelia 30 anos" em curso (setlist.fm) |
| estilos | ["mangue beat"] | **manguebeat, funk rock, rock alternativo, heavy metal** — gêneros do infobox da Wikipedia PT (a grafia "manguebeat" é a do infobox; ver Correções) |
| escala | nacional | manter **nacional, SEM o selo "carreira internacional"** — decisão do Evandro, 09/12/2026, **confirmada** pela análise abaixo: os episódios internacionais são pontuais e não geram selo |
| selo | *(vazio)* | **manter vazio** — ver "Escala e o selo" |
| site | https://www.nacaozumbi.com.br/ | manter — **listado como página oficial** nas Wikipedias PT e EN; **ressalva:** a Wikipedia EN registra o site oficial arquivado no Wayback em 2019 — confirmar se está ativo (ver Pendências) |
| instagram | *(vazio)* | **@nacaozumbioficial** — **confirmado** como oficial e **verificado** (ver canais) |
| youtube | *(vazio)* | canal **UCRWEgrTg7sbxncMmLA2pQOg** — **indicado, não confirmado** nesta sessão (ver canais) |
| youtube_canal | *(vazio)* | **UCRWEgrTg7sbxncMmLA2pQOg** — idem |
| spotify | cadastrado (4Va55p3P2P96lIgzntievo) | manter — **confirmado** nesta sessão via API do Spotify (ver canais) |
| musicbrainz / wikidata | cadastrados (e3954b21-0d05-45ea-a057-e8cc4c9b1ab5 / Q6983583) | manter |
| foto / logo | vazios | pendentes — foto real só da pasta "Awhuuu! · Capas" do Drive ou fornecida pelo Evandro (regra da casa) |

## Texto de apresentação (proposto)

> A Nação Zumbi nasceu no Recife no início dos anos 1990, da união da banda de pós-punk Loustal com o bloco de samba-reggae Lamento Negro, sob a liderança do vocalista e compositor Chico Science — e, ao lado do Mundo Livre S/A, inventou o manguebeat. O primeiro show foi em 1991, em Olinda, como "Loustal & Lamento Negro"; no mesmo ano, Chico Science e Fred Zero Quatro escreveram o "Manifesto dos Caranguejos com Cérebro", com a antena parabólica fincada na lama como símbolo: maracatu, rock, funk, hip-hop e tecnologia, tudo ao mesmo tempo, tudo do mangue.
>
> Com Chico Science, a banda gravou só dois discos — *Da Lama ao Caos* (1994) e *Afrociberdelia* (1996), ambos de ouro — e os dois estão na lista dos 100 maiores discos brasileiros da Rolling Stone Brasil (13.º e 18.º lugares). Chico morreu num acidente de carro em 2 de fevereiro de 1997, aos 30 anos. A banda seguiu: Jorge Du Peixe, que tocava alfaia, assumiu o vocal, e o grupo gravou mais seis discos de inéditas — *CSNZ* (1998), *Rádio S.Amb.A.* (2000), *Nação Zumbi* (2002), *Futura* (2005), *Fome de Tudo* (2007) e *Nação Zumbi* (2014) —, o disco de versões *Radiola NZ Vol. 1* (2017) e, depois de uma pausa em 2022 e do retorno em 2023 sem o guitarrista Lúcio Maia, *Outro Carnaval* (2026), o primeiro de inéditas em 12 anos.
>
> É uma das bandas mais influentes da música brasileira: o manguebeat contaminou de Sepultura (o disco *Roots*) a Planet Hemp, O Rappa e Charlie Brown Jr., e as canções atravessaram gerações — "Maracatu Atômico", "A Praieira", "Manguetown", "Quando a Maré Encher" e "Um Sonho" seguem lotando shows no Brasil e no exterior. Para quem chega agora: comece por *Da Lama ao Caos* (1994) e *Afrociberdelia* (1996) — e depois deixe o lobo guiar: tem maracatu elétrico, samba de rua e a lama do Capibaribe virando futuro.

## Formação, músicos e parcerias por fase

**Loustal + Lamento Negro (1991–1993)** — a formação considerada "original" (Wikipedia PT): **Chico Science** (vocal), **Lúcio Maia** (guitarra) e **Dengue** (baixo), o trio da Loustal; **Toca Ogan** (percussão), **Gilmar Bola 8** e **Gira** (alfaias) e **Canhoto** (caixa), o coração percussivo do Lamento Negro; **Jorge Du Peixe** completou o time que gravou o primeiro álbum. **Otto** tocou percussão e efeitos com a banda em 1993.

**Era Chico Science (1993–1997)** — *Da Lama ao Caos* (1994) e *Afrociberdelia* (1996). Depois da turnê internacional do primeiro disco, em 1995, Canhoto saiu e entrou o baterista **Pupillo** (1995–2018); **Kuki Storlaski** assumiu a bateria em 1995 em passagem curta, segundo a ficha de ex-integrantes da Wikipedia PT. Chico Science morreu em 02/02/1997.

**Era Jorge Du Peixe no vocal (1998–2011)** — Du Peixe assume integralmente os vocais a partir de *CSNZ* (1998); **Marcos Matias** entra na alfaia em 1998 (já tocava nos shows desde 1998 e participou do clipe de "Malungo") e **Gustavo da Lua** (ex-Sheik Tosado) ocupa a vaga de Gira em 2002. Foi a formação que mais durou no grupo, cerca de 8 anos (Wikipedia PT). **Ramon Lira**, filho de Du Peixe, substituiu Marcos Matias temporariamente na alfaia em 2011–2012.

**Hiato e retorno (2012–2017)** — a banda volta de um hiato de dois anos e lança o segundo *Nação Zumbi* (2014); **Walace "Tom" Rocha** integra a alfaia e a percussão em 2014 e assume a bateria com o afastamento de Pupillo (2018). **Gilmar Bola 8** deixou o grupo no fim de 2015, com troca pública de acusações com a banda. **Gira** morreu em 14/06/2017. **Marcos Matias** voltou ao grupo quase 7 anos após a primeira passagem (2018). **Pupillo** saiu em setembro de 2018 para se dedicar à carreira de produtor.

**Pausa e retorno (2022–2023)** — em abril de 2022 a banda anunciou pausa por tempo indeterminado; em abril de 2023, Dengue comunicou ao Jornal do Commercio (Recife) o retorno às atividades, focando em singles, **sem Lúcio Maia** (guitarra, 1992–2022).

**Formação atual (2023–presente)** — **Jorge Du Peixe** (vocal e sampler; alfaia 1992–1997), **Alexandre Dengue** (baixo e backing vocals), **Toca Ogan** (percussão e voz), **Marcos Matias** (alfaia e percussão adicional), **Gustavo da Lua** (alfaia e percussão adicional), **Tom Rocha** (bateria; alfaia 2013–2018) e **Neilton Carvalho** (guitarra, 2023–presente; divide o tempo com a banda Devotos) (Wikipedia PT; Rock on Board, 2026; Aquitemdiversao).

## Discografia de estúdio conferida

Conferida um a um contra as discografias da **Wikipedia PT, EN e FR**, o **Discogs**, o **Qobuz**, o **Slipcue** e a imprensa de lançamento. A lista proposta tem **10 álbuns de estúdio** — 2 como Chico Science & Nação Zumbi e 8 como Nação Zumbi, dos quais **9 de inéditas** e 1 de versões (*Radiola NZ Vol. 1*). Selos conforme as fontes citadas.

| # | Álbum | Ano | Selo | Natureza / nota |
|---|---|---|---|---|
| 1 | *Da Lama ao Caos* | 1994 | Chaos / Sony Music | Como **Chico Science & Nação Zumbi**. Estreia; **disco de ouro** (100 mil cópias, em 1995). Produção de Liminha; gravado no Estúdio Nas Nuvens (RJ). 13.º na lista dos 100 maiores discos brasileiros da Rolling Stone Brasil |
| 2 | *Afrociberdelia* | 1996 | Chaos / Sony Music | Como **Chico Science & Nação Zumbi**. **Disco de ouro**. 18.º na lista da Rolling Stone Brasil; melhor grupo brasileiro de 1996 pela Associação de Críticos Musicais de São Paulo |
| 3 | *CSNZ* | 1998 | Chaos / Sony Music | Primeiro disco já sem Chico Science. **Álbum duplo:** o disco 1 traz material novo; o disco 2, remixes de David Byrne, Arto Lindsay, Mad Professor e Fila Brazillia, com Jorge Ben Jor em dueto na faixa de abertura (Slipcue) |
| 4 | *Rádio S.Amb.A.* | 2000 | YB Music | Primeiro disco só de inéditas com Du Peixe cantando todas as faixas; participações de Afrika Bambaataa e Lia de Itamaracá |
| 5 | *Nação Zumbi* | 2002 | Trama | Primeiro autointitulado |
| 6 | *Futura* | 2005 | Trama | **Divergência de ano:** a página da banda na Wikipedia PT lista 2006, mas o verbete do próprio disco traz "Lançamento 2005 / 21 de Fevereiro de 2006" e o texto diz "lançado em 2005"; **Discogs** (edições Trama 1106-2 e 1196-2), **Qobuz**, **Slipcue** e as Wikipedias EN e FR dizem **2005** — mantido 2005, como já está no cadastro. Produção da banda com Scotty Hard |
| 7 | *Fome de Tudo* | 2007 | Deckdisc | |
| 8 | *Nação Zumbi* | 2014 | SLAP / Som Livre | Segundo autointitulado. Pronto desde 2012, só chegou ao mercado em 2014; traz "Um Sonho" e "A Melhor Hora da Praia" (com Marisa Monte) |
| 9 | *Radiola NZ Vol. 1* | 2017 | Independente | **Disco de versões** (repertório alheio, entre elas "Amor", dos Secos & Molhados, com Ney Matogrosso). **Divergência registrada:** a Wikipedia PT o lista na discografia de estúdio; a Wikipedia EN **não** o inclui — conto como álbum de estúdio porque são gravações novas de estúdio, não antologia, e marco a natureza aqui e em "Fora da lista" |
| 10 | *Outro Carnaval* | 2026 | Babel (Selo Babel) | **Faltava no cadastro atual.** Primeiro álbum de inéditas em 12 anos; 9 faixas, 36 minutos; lançado em 20/11/2026 (Dia da Consciência Negra); produção de Fabio Pinczowski e Jorge Du Peixe com Dengue; participações de Brenda Corijin, Surama Ramos e Alessandra Leão. Primeiro disco sem Pupillo e sem Lúcio Maia |

**Correções ao cadastro atual (1 sai, 1 entra, 9 mantidos):**
- **Entra, porque faltava:** *Outro Carnaval* (2026).
- **Sai da lista de estúdio (1):** *Mundo Livre S.A. vs Nação Zumbi* (2013) — **disco dividido (split) com o Mundo Livre S/A**, em que cada banda regrava músicas da outra; a própria Wikipedia PT o lista em "Participações/Parcerias" da Nação Zumbi, não na discografia de estúdio (ver "Fora da lista").
- **Ano mantido com divergência registrada:** *Futura* fica em **2005** (o cadastro já dizia 2005; a Wikipedia PT da banda diz 2006 — ver tabela).
- Resultado: 10 itens atuais − 1 intruso + 1 que faltava = **10 álbuns de estúdio**.

## Correções ao cadastro atual

Além da discografia, acima:
- **Texto vazio → texto de apresentação proposto** nesta entrega.
- **Estilos: só "mangue beat" → manguebeat, funk rock, rock alternativo, heavy metal** (infobox da Wikipedia PT; a grafia do cadastro, "mangue beat" separado, vira "manguebeat").
- **Instagram vazio → @nacaozumbioficial**, confirmado e verificado (ver canais). **Atenção:** o handle **@nacaozumbi não devolve perfil** no conector — não exibir.
- **YouTube e `youtube_canal` vazios → canal UCRWEgrTg7sbxncMmLA2pQOg**, indicado pela Matrix/Universal, **não confirmado** nesta sessão — registrar como pendente de confirmação (ver canais).
- **Ativa: true — correto**, manter. Pausa de 2022–2023 encerrada; disco novo em 20/11/2026 e turnê "Afrociberdelia 30 anos" em curso.
- **Inicio 1991 — manter, com ressalva:** o primeiro show foi em 1991, mas o infobox da Wikipedia PT data o período em atividade de **1993–2022, 2023–presente** (contrato com a Chaos em julho de 1993, disco de estreia em 1994). O texto público usa 1991 como ano de formação.
- **Integrantes (correções):** **Pupillo** — incluir `ate: 2018` (saiu em setembro de 2018; hoje o campo está vazio); **"Gilmar Bolla Oito" → "Gilmar Bola 8"**, `ate: 2015`; **Chico Science** — `desde: 1993` (o cadastro diz 1991; a banda como "Chico Science & Nação Zumbi" se consolida em 1993 — ver Pendências); **incluir:** Gustavo da Lua (alfaia/percussão, desde 2002), Tom Rocha (alfaia 2013–2018; bateria desde 2018), Neilton Carvalho (guitarra, desde 2023), Canhoto (caixa, 1993–1995), Ramon Lira (alfaia, 2011–2012) e Kuki Storlaski (bateria, 1995); **funções a preencher** nos nove registros atuais, hoje vazias (ver Formação).
- **Escala/selo:** nacional sem selo **já está cadastrado e é confirmado** pela análise abaixo — não é correção, é validação (decisão do Evandro de 09/12/2026).
- **Garimpo:** o slot `"nacao-zumbi"` existe em `src/_data/garimpo.json`, mas está **vazio** — a vitrine nasce com esta ficha (ver Produtos).

## Fora da lista de estúdio

Registrar à parte, não excluir do cadastro — são discos reais, só não são álbuns de estúdio da Nação Zumbi:
- **Disco dividido / colaborativo:** ***Mundo Livre S.A. vs Nação Zumbi* (2013, Deck)** — split com o Mundo Livre S/A: cada banda regrava músicas da outra (ex.: Mundo Livre em "A Cidade", Nação em "Bolo de Ameixa"); lançado em 10/09/2013. É o intruso do cadastro atual. A Wikipedia do Mundo Livre S/A o lista como álbum de estúdio **deles**; na ficha da Nação, o lugar correto é aqui, como colaboração.
- **Ao vivo:** *Propagando ao Vivo* (2006, Trama); *Ao Vivo no Recife* (2012, Deckdisc) — DVD gravado em 2009 no Marco Zero, Recife, com Arnaldo Antunes, Siba e Os Paralamas do Sucesso.
- **Compilações:** *21 Grandes Sucessos: Chico Science & Nação Zumbi* (2000, Chaos); *Grandes Sucessos: Chico Science & Nação Zumbi* (2001, Sony Music); *Maxximum: Chico Science & Nação Zumbi* (2005, Sony BMG).
- **Projetos paralelos (não entram na discografia da banda):** *Baião Granfino* (regravações de Luiz Gonzaga) e **Los Sebosos Postizos** (releituras de Jorge Ben Jor), projetos do grupo no período entre *Nação Zumbi* (2014) e *Outro Carnaval* (2026) (Revista Bula, 2026).
- **Nota sobre *Radiola NZ Vol. 1*:** está na tabela de estúdio (gravações novas), mas é disco de versões — a operação deve sinalizar a natureza na página, para o leitor não esperar inéditas.

## Canais oficiais e status dos perfis

Banda viva e ativa: os perfis abaixo são **oficiais e em uso**, não de legado.

| Canal | Valor | Status | Fonte |
|---|---|---|---|
| site | nacaozumbi.com.br | **manter, com ressalva** | Infobox e ligações externas das Wikipedias PT e EN. **Ressalva:** a Wikipedia EN registra o site oficial arquivado no Wayback em 05/10/2019 — **confirmar se o site está ativo** antes de exibir como canal vivo (ver Pendências) |
| instagram | **@nacaozumbioficial** | **confirmado** | Conta **verificada**, lida via conector do Instagram em 10/12/2026: **240.495 seguidores, 514 posts**, bio com link "Outro Carnaval Pré-Save" (bfan.link/outro-carnaval) e e-mail de contato **ana@babelproducoes.com.br**; as descrições oficiais da banda no YouTube também citam "Instagram: /nacaozumbioficial" |
| instagram | @nacaozumbi | **não existe / não confirmado** | A busca pelo handle no conector em 10/12/2026 **não devolveu perfil** — **não exibir** |
| youtube | canal **UCRWEgrTg7sbxncMmLA2pQOg** | **indicado, não confirmado** | A ficha da banda na Matrix (Universal) lista esse canal como oficial; importações automáticas do canal oficial citam o handle **@nacaozumbi** no YouTube. O handle (@) e a titularidade **não foram confirmados** nesta sessão — **não publicar como oficial até confirmar** (ver Pendências) |
| spotify | artista `4Va55p3P2P96lIgzntievo` | **confirmado** | Conferido via API do Spotify em 10/12/2026 — faixas mais ouvidas: "Um Sonho" (≈45 milhões), "Maracatu Atômico" (≈27,7 milhões), "A Praieira" (≈25 milhões), "Da Lama ao Caos" (≈15 milhões), "Novas Auroras" (≈13,7 milhões), "A Melhor Hora da Praia" (≈13,3 milhões), "Manguetown" (≈12,6 milhões), "A Cidade" (≈9,7 milhões) |
| facebook | /nacaozumbi | **não confirmado** | Citado nas descrições antigas da banda no YouTube e na nota oficial de 2015 sobre a saída de Gilmar Bola 8 — nenhuma página verificável foi localizada nesta sessão — **não exibir** até confirmar |
| bandcamp | — | **não localizado** | Cadastro atual vazio; nada a alterar |
| loja oficial | nacaozumbi.lojavirtualnuvem.com.br | **indicado, não confirmado** | Listado na ficha da Matrix (Universal) como "Buy My Merch" — **não exibir** até confirmar que está ativa |

## Palco

**setlist.fm:** artista **`43d643eb`** — https://www.setlist.fm/setlists/nacao-zumbi-43d643eb.html. São **227 shows documentados de 1997 a 2026** (contagem do agregador What I've Heard a partir do setlist.fm, conferida em 10/12/2026), com **710 presenças marcadas por 471 usuários** e duração média de show de **1h32**. Turnê nomeada na plataforma em 2026: **"Afrociberdelia 30 anos"**. Músicas mais tocadas: "Manguetown" (61 noites), "Quando a Maré Encher" (57), "Maracatu Atômico" (56), "Meu Maracatu Pesa Uma Tonelada" (56) e "Foi de Amor" (44). O setlist.fm registra ainda 74 covers no repertório ao vivo — entre eles, "Quando a Maré Encher" é cover do Eddie e "Maracatu Atômico", de Jorge Mautner.

**Setlist de referência:** João Rock Festival 2026, Parque Permanente de Exposições, Ribeirão Preto, **2026** (show das 17h25 às 18h15): Computadores Fazem Arte · Defeito Perfeito · Foi de Amor · Novas Auroras · Um Passeio no Mundo Livre · Meu Maracatu Pesa Uma Tonelada · Manguetown · Samba Makossa / Banditismo por uma Questão de Classe · Um Sonho · Quando a Maré Encher · O Cidadão do Mundo · Maracatu Atômico.

**Último show conhecido:** Praça Pedro Américo, João Pessoa (PB), **26/11/2026** (agregador What I've Heard, a partir do setlist.fm; a página do artista no setlist.fm lista o show sem data capturada nesta leitura). **Próximos shows listados no setlist.fm:** MIMO Festival 2026 (Praça do Carmo, Olinda), Rock Rec Festival 2026 (Centro de Convenções de Pernambuco, Olinda) — datas não capturadas nesta sessão (ver Pendências).

**Shows no Brasil — a agenda de 2026 (turnê "Afrociberdelia 30 anos" e festivais):**

| Data | Local | Nota |
|---|---|---|
| 12/02/2026 | Praça do Carmo, Olinda (PE) | Abertura do Carnaval de Olinda 2026 (Prefeitura de Olinda) |
| 2026 | SESC Itaquera, São Paulo (SP) | Turnê "Afrociberdelia 30 anos" |
| 2026 | Circo Voador, Rio de Janeiro (RJ) | Turnê "Afrociberdelia 30 anos" |
| 2026 | Sesc Franca, Franca (SP) | Turnê "Afrociberdelia 30 anos"; show das 19h40 às 21h30 |
| 2026 | João Rock Festival, Ribeirão Preto (SP) | Setlist de referência (acima) |
| 2026 | São João de Caruaru, Caruaru (PE) | Polo Azulão |
| 2026 | Festival Pernambuco Meu País, Caruaru (PE) | Pátio de Eventos Luiz Gonzaga |
| 2026 | Audio, São Paulo (SP) | Turnê "Afrociberdelia 30 anos" |
| 26/11/2026 | Praça Pedro Américo, João Pessoa (PB) | Último show conhecido |

Datas exatas de 2026 não capturadas nesta sessão para SESC Itaquera, Circo Voador, Sesc Franca, João Rock, São João de Caruaru, Festival Pernambuco Meu País e Audio — o setlist.fm exibe os shows sem a data na leitura feita (ver Pendências).

**Shows no exterior (documentados):**

| Quando | Local | Nota |
|---|---|---|
| 1995–1996 | Europa e Estados Unidos | Turnês dos dois primeiros discos; encontraram Os Paralamas do Sucesso na Europa e tocaram com Gilberto Gil nos EUA (Wikipedia PT; biografia de Chico Science) |
| 2006 | Londres, Inglaterra | Programa de TV britânico *Later with Jools Holland* (BBC) (Wikipedia PT) |
| 23/04/2024 | New Morning, Paris, França | Show pelos 30 anos do manguebeat (paris.fr) |

A agência Amplifica Music lista a banda com disponibilidade o ano inteiro e "Territories: Worldwide (Brazil NO)" — ou seja, agenda internacional ativa via agente externo — mas **nenhuma turnê estrangeira longa ou residência fora está documentada nas fontes desta sessão**: os episódios são festivais, um programa de TV e turnês curtas dos anos 1990 (ver "Escala e o selo").

## Bancada (setups)

A bancada da Nação Zumbi é a da **bateria de percussão do maracatu eletrificado** — é isso que a página deve documentar, sem inventar equipamento de palco.

| Item | Período | Fonte | Status |
|---|---|---|---|
| **Alfaias** (tambores maiores do maracatu) | carreira | Wikipedia PT (formação original: Gilmar Bola 8 e Gira nas alfaias) | Documentado — instrumento-símbolo da banda |
| **Caixa** | 1993–1995 | Wikipedia PT (Canhoto na caixa) | Documentado |
| **Percussão e voz** | carreira | Wikipedia PT (Toca Ogan — percussão e voz) | Documentado |
| **Guitarra** | 1992–2022 (Lúcio Maia); 2023– (Neilton Carvalho) | Wikipedia PT; Rock on Board (2026) | Documentado — **modelo e amplificação não localizados** (ver Pendências) |
| **Baixo** | carreira (Dengue) | Wikipedia PT | Documentado — **modelo e amplificação não localizados** (ver Pendências) |
| **Bateria** | 1995–2018 (Pupillo); 2018– (Tom Rocha) | Wikipedia PT | Documentado — **kit não localizado** (ver Pendências) |
| **Sampler** | 1998– (Jorge Du Peixe, no vocal) | Wikipedia PT (Du Peixe — vocal e sampler) | Documentado |
| Setup de palco atual (2026) | — | — | **Pendente** — sem fonte; não cadastrar |

## Curiosidades (com fonte)

1. **Os dois primeiros discos são ouro e estão entre os 100 maiores do Brasil:** *Da Lama ao Caos* (13.º) e *Afrociberdelia* (18.º) na lista da Rolling Stone Brasil; ambos venderam mais de 100 mil cópias (Wikipedia PT).
2. **O manifesto do manguebeat nasceu como release:** em 1991, Chico Science e Fred Zero Quatro (Mundo Livre S/A) escreveram o "Manifesto dos Caranguejos com Cérebro", com uma antena parabólica fincada na lama como símbolo (Wikipedia PT).
3. **"Maracatu Atômico" não é deles:** é de Jorge Mautner, regravada primeiro por Gilberto Gil — e virou uma das músicas mais tocadas da banda ao vivo (56 noites) (Wikipedia PT; setlist.fm).
4. **"Quando a Maré Encher" é cover do Eddie:** banda recifense vizinha do manguebeat; a versão da Nação é a segunda música mais tocada ao vivo (57 noites) (setlist.fm).
5. **Chico Science morreu aos 30 anos, em 02/02/1997,** num acidente de carro na estrada entre Recife e Olinda; o enterro foi no dia seguinte, no Cemitério de Santo Amaro (Wikipedia PT).
6. **A banda influenciou o *Roots* do Sepultura:** a Wikipedia PT lista Sepultura (mais especificamente o álbum *Roots*), Soulfly, Planet Hemp, O Rappa, Charlie Brown Jr. e Cássia Eller entre os influenciados — e **Lúcio Maia gravou o primeiro disco do Soulfly** (Wikipedia PT).
7. **Cássia Eller gravou duas músicas deles:** "Corpo de Lama" e "Quando a Maré Encher" (Wikipedia PT).
8. **Tocaram no *Later with Jools Holland* (BBC) em 2006,** o programa britânico que só convida destaques da música mundial (Wikipedia PT).
9. **"Um Sonho" é a faixa mais ouvida da banda no Spotify** (≈45 milhões de plays) — e está entre as mais tocadas ao vivo, presente em todas as noites recentes registradas (Spotify, 10/12/2026; setlist.fm).
10. **O disco novo saiu no Dia da Consciência Negra:** *Outro Carnaval* foi lançado em 20/11/2026, e o título fala de recomeço, não de folia — "um outro carnaval: não o da festa pronta, mas o do corpo que insiste" (Rock on Board; Célula POP, 2026).
11. **O nome vem de Zumbi dos Palmares** — a "nação" do título é a nação dos quilombos; a banda se apresenta como herdeira dessa resistência (o nome e o manifesto do manguebeat; ver Pendências para a fonte exata da etimologia).
12. **"A Praieira" foi tema de novela:** entrou na trilha de *Tropicaliente* (1994); "A Cidade" foi tema de *Irmãos Coragem* (1995) (Wikipedia PT).

## Produtos (vitrine)

A vitrine da Nação Zumbi **ainda não existe** — o slot `"nacao-zumbi"` em `src/_data/garimpo.json` existe, mas está **vazio**. Prioridades para o garimpo (CD e vinil, sem nenhum preço manual — o preço vive dentro do `/p/<id>/`, nunca na página da banda):
- **Essenciais de estúdio:** *Da Lama ao Caos* (1994), *Afrociberdelia* (1996), *CSNZ* (1998), *Rádio S.Amb.A.* (2000), *Nação Zumbi* (2014) e *Outro Carnaval* (2026, lançamento — verificar disponibilidade em CD/vinil).
- **De nicho que o fã procura:** *Nação Zumbi* (2002), *Futura* (2005), *Fome de Tudo* (2007) e *Radiola NZ Vol. 1* (2017); os ao vivo *Propagando ao Vivo* (2006) e *Ao Vivo no Recife* (2012, DVD).
- **Livros:** *Maracatu Atômico: Tradition, Modernity, and Postmodernity in the Mangue Movement of Recife, Brazil* (Philip Galinsky, Routledge, 2013) — estudo acadêmico sobre o movimento, citado nas fontes; confirmar disponibilidade antes de incluir na vitrine.
- **Atenção do garimpo:** os dois primeiros discos têm reedições e tiragens de colecionador (o Slipcue registra a edição americana de *Da Lama ao Caos*, Sony/SDI, 1995) — bom "achado do lobo" com procedência. E vale a regra da casa: vendedores com denúncia de falsificação ficam fora da vitrine.

## Escala e o selo "carreira internacional" — análise

**Pedido expresso: registrar a classificação decidida pelo Evandro. Conclusão: NACIONAL, SEM o selo "carreira internacional" — o selo vazio já está cadastrado e esta análise o confirma fato a fato.** A decisão do Evandro (09/12/2026, registrada em `muse/entregas/2026-12-09-classificacao-bandas.md`) foi explícita: *"Episódio internacional pontual (um festival, uma turnê curta isolada) não gera nem selo — a banda segue nacional pura (é o caso da Nação Zumbi)"*. A apuração confirma:

1. **As turnês estrangeiras foram curtas e concentradas nos anos 1990.** As turnês pela Europa e pelos Estados Unidos aconteceram no ciclo dos dois primeiros discos (1995–1996), quando a banda ainda era Chico Science & Nação Zumbi (Wikipedia PT). Depois disso, não há registro de turnê estrangeira longa.
2. **Os episódios internacionais posteriores são pontuais.** *Later with Jools Holland* (BBC, 2006) é uma aparição única em programa de TV; o show do New Morning, em Paris (23/04/2024), é um show único pelos 30 anos do manguebeat. Nada de residência, selo estrangeiro próprio ou agenda anual fora.
3. **Não houve relançamento da carreira a partir do exterior.** Diferente de Tom Zé (contrato com a Luaka Bop, antologias e turnês estruturadas por EUA e Europa ao longo de quatro décadas), a Nação Zumbi não tem selo estrangeiro, disco pensado para o mercado externo nem circuito regular fora do Brasil.
4. **A agenda atual é nacional — e a presença internacional é via agente, não via carreira.** A Amplifica Music lista a banda com "Territories: Worldwide (Brazil NO)", ou seja, o booking internacional existe, mas como oferta de agente, sem turnê estrangeira documentada em 2025–2026; os shows de 2026 são todos no Brasil (Olinda, Recife, Caruaru, São Paulo, Rio, Ribeirão Preto, João Pessoa).
5. **O peso da banda é nacional, e isso não diminui a ficha.** Dois discos de ouro, dois discos no top 20 da Rolling Stone Brasil, influência documentada sobre Sepultura, Soulfly, Planet Hemp e O Rappa, e um disco novo em 2026 — tudo isso cabe no "nacional" sem precisar do selo. O selo é para trajetória internacional estruturada, e a da Nação Zumbi, por mais respeitada que seja fora, é episódica.

**Manter: nacional, sem selo "carreira internacional".**

## Pendências

- **Foto oficial e logo:** regra da casa — foto real só da pasta "Awhuuu! · Capas" do Drive ou fornecida pelo Evandro.
- **Site oficial:** a Wikipedia EN registra nacaozumbi.com.br arquivado no Wayback em 05/10/2019 — confirmar se o site está ativo e exibir só se estiver.
- **YouTube:** o ID do canal (UCRWEgrTg7sbxncMmLA2pQOg) vem da ficha da Matrix/Universal e o handle @nacaozumbi aparece em importações do canal oficial — confirmar a titularidade do canal antes de publicar como oficial.
- **Facebook:** /nacaozumbi citado em descrições antigas — nenhuma página verificável localizada; não exibir até confirmação.
- **Loja oficial:** nacaozumbi.lojavirtualnuvem.com.br listada na Matrix — confirmar se está ativa antes de exibir.
- **Datas exatas a confirmar no setlist.fm:** os shows de 2026 (SESC Itaquera, Circo Voador, Sesc Franca, João Rock, São João de Caruaru, Festival Pernambuco Meu País, Audio) e os próximos listados (MIMO Festival 2026, Rock Rec Festival 2026) — as datas não foram capturadas na leitura desta sessão; o último show conhecido (João Pessoa, 26/11/2026) veio do agregador, não da leitura direta da página do artista.
- **Chico Science — desde 1991 ou 1993:** o cadastro diz 1991; o primeiro show foi em 1991, mas a consolidação como "Chico Science & Nação Zumbi" e o contrato são de 1993. Decidir o padrão (ano de formação × ano de consolidação) antes de publicar o campo.
- **Etimologia do nome:** a ligação com Zumbi dos Palmares é o sentido corrente do nome, mas nenhuma fonte consultada nesta sessão a afirma expressamente — confirmar antes de publicar a curiosidade 11 como fato.
- **Bancada:** modelos de guitarra (Lúcio Maia / Neilton Carvalho), baixo (Dengue), kit de bateria (Pupillo / Tom Rocha) e o sampler de Du Peixe não localizados — não cadastrar sem fonte.
- **Selos a confirmar:** *Radiola NZ Vol. 1* (2017) está como Independente pelo infobox da Wikipedia PT (gravadoras "Independente (2017–2022)") — confirmar o selo do disco antes de publicar a tabela com selo completo.
- **`playlist_spotify`:** não localizada nesta pesquisa — pendente.
