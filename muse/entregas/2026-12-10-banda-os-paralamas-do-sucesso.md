# Os Paralamas do Sucesso — cadastro completo proposto (banda)

Entrega do Muse, 10/12/2026. Ficha de banda no formato hub v2 (modelo: `muse/entregas/2026-12-09-modelo-pagina-banda-v2.md`; referências de formato: as fichas do Ozzy Osbourne, da Rita Lee, do Raul Seixas, do Gilberto Gil e do Tom Zé, entregues em 09 e 10/12). O cadastro atual tem **texto, cidade, Instagram e YouTube vazios**, `inicio` em **1977**, três integrantes **sem datas** e uma discografia de **17 itens com dois problemas** — uma duplicata (*Cinema Mudo*, 1990) e um item sem correspondência nas discografias consultadas (*Paralamas Em Espanhol*, 1993) —, **um título errado** (*9 luas*, que é *Nove Luas*) e **um disco em espanhol faltando** (*9 Lunas*, 1996). Pesquisa em fontes públicas confiáveis (Wikipedia PT e EN/FR/IT/ES, Discografia de Os Paralamas do Sucesso na Wikipedia PT, Discogs, setlist.fm e o agregador What I've Heard, site oficial osparalamas.com.br, Spotify via API, Instagram via conector, YouTube via vidIQ, Roland, Equipboard). **Divergências reais entre fontes estão marcadas, não escondidas — inclusive o ano de fundação (1977 × 1982), a cidade (Rio de Janeiro × Seropédica) e o ano de *Brasil Afora* (2008 × 2009).** Banda **viva e ativa há mais de 40 anos**: a turnê atual é a "Paralamas Clássicos", com shows no Brasil e na América Latina em 2026 e show marcado em Buenos Aires para 23/03/2027.

**Conferida a lista de matérias publicadas e agendadas em src/materias/ (28 entradas, título e conteúdo de cada uma, via busca no repositório): nenhuma matéria dedicada aos Paralamas do Sucesso e nenhuma menção além de dois papéis coadjuvantes — a noite Rock Voador no Circo Voador em 23/04/1983 (circo-voador.md) e a indicação da fita demo da Legião Urbana à EMI pelos Paralamas, já contratados da gravadora (legiao-urbana-estreia-1985.md). Nenhum risco de duplicação de pauta — e a segunda menção é uma ponte pronta para uma futura matéria sobre a banda.**

## Cadastro: atual × proposto

| Campo | Atual | Proposto |
|---|---|---|
| nome | Os Paralamas do Sucesso | manter |
| slug | os-paralamas-do-sucesso | manter |
| tipo | banda | manter |
| cena | clássica | manter |
| cidade | *(vazio)* | **Rio de Janeiro, RJ** — infobox da Wikipedia PT; ver a divergência com Seropédica nas Correções |
| inicio / fim | 1977 / *(vazio)* | **1982** / *(vazio)* — **correção** (ver Divergência: 1977 é o ano dos antecedentes, não da fundação) |
| ativa | **true** | **manter true** — banda ativa; turnê "Paralamas Clássicos" com dezenas de shows em 2026 e agenda até março de 2027 |
| estilos | rock, new wave, ska | **rock, pop rock, reggae, ska, new wave, pós-punk** — gêneros do infobox da Wikipedia PT (pop rock, reggae rock, ska, new wave, pós-punk), mantendo os três já cadastrados |
| escala | nacional | **manter nacional, COM o selo "carreira internacional"** — o selo está **vazio** no cadastro atual; a análise abaixo propõe **concedê-lo** (decisão do Evandro) |
| site | https://www.osparalamas.com.br/ | manter — **confirmado** como site oficial (ver canais; com uma ressalva no rodapé) |
| instagram | *(vazio)* | **@osparalamas** — **confirmado** como oficial e verificado (ver canais) |
| youtube | *(vazio)* | **canal @osparalamasdosucesso** — **confirmado** como canal oficial (ver canais) |
| youtube_canal | *(vazio)* | **UC_wrATnEKU3ShAbTzHOx7qg** |
| spotify | cadastrado (7EM9m7HOXxVgP9oEpDDv70) | manter — **confirmado** nesta sessão via API do Spotify (ver canais) |
| musicbrainz / wikidata | cadastrados (f197a8df-ac2b-4e78-9913-4abf13741f12 / Q2701611) | manter — o MBID confere com o exibido na página do artista no setlist.fm |
| foto / logo | vazios | pendentes — foto real só da pasta "Awhuuu! · Capas" do Drive ou fornecida pelo Evandro (regra da casa); o site oficial tem seção de fotos |

## Texto de apresentação (proposto)

> Os Paralamas do Sucesso são o trio que transformou o rock brasileiro numa ponte para a América Latina inteira. Herbert Vianna (voz e guitarra), Bi Ribeiro (baixo) e João Barone (bateria) se juntaram no Rio de Janeiro em 1982 — Herbert e Bi eram amigos de infância de Brasília, e Barone assumiu a bateria ainda naquele ano, no lugar de Vital Dias, a quem a banda homenageou no primeiro sucesso, "Vital e sua Moto". O disco de estreia, *Cinema Mudo* (1983), chegou com humor e ska; *O Passo do Lui* (1984) estourou com "Meu Erro", "Óculos" e "Ska" e levou o trio ao primeiro Rock in Rio, em 1985, num dos shows mais lembrados do festival.
>
> *Selvagem?* (1986) politizou o som e abriu as portas de Montreux, na Suíça, em 1987 — o show virou o primeiro disco ao vivo, *D*. Enquanto o Brasil os esquecia, a América do Sul os adotava: os discos em espanhol *Paralamas* (1991) e *Dos Margaritas* (1994) fizeram da banda ídolo na Argentina, no Uruguai, no Chile e na Venezuela, e *Severino* (1994) foi gravado em Londres com produção de Phil Manzanera e participação de Brian May, do Queen. A volta por cima veio com *Vamo Batê Lata* (1995), o ao vivo mais vendido da carreira, e com *Nove Luas* (1996) e *Hey Na Na* (1998); o *Acústico MTV* (1999) ganhou o Grammy Latino.
>
> Em 2001, um acidente de ultraleve em Mangaratiba matou Lucy, mulher de Herbert, e deixou o guitarrista paraplégico — e a banda respondeu com *Longo Caminho* (2002), disco cru, direto e cheio de shows lotados. Vieram *Hoje* (2005), *Brasil Afora* (2009) e *Sinais do Sim* (2017), o 21.º disco da carreira. Em 2025, fizeram o primeiro show como atração principal num estádio, no Allianz Parque, em São Paulo; em 2026, a turnê "Paralamas Clássicos" passou por quatro noites na La Trastienda, em Buenos Aires, e por Santiago, no Chile — e já tem Movistar Arena, em Buenos Aires, marcado para março de 2027. Para quem chega agora: comece por *Cinema Mudo* (1983), *Selvagem?* (1986) e o *Acústico MTV* (1999) — e depois deixe o lobo guiar: tem ska, reggae, samba, rock e a América Latina inteira cantando junto.

## Formação, músicos e parcerias por fase

O trio é o mesmo desde 1982 — a única troca de integrante aconteceu no ano de fundação. Ao redor dele, uma banda de apoio estável, com os famosos "numerais" de paralama.

**Antecedentes (1977–1981)** — Herbert Vianna e Bi Ribeiro, amigos de infância de Brasília, reencontram-se no Rio em 1977 e começam a ensaiar; em 1981 voltam a tocar juntos com o baterista Vital Dias, num sítio em Mendes e na casa da avó de Bi, em Copacabana, com canções humorísticas e o nome **As Cadeirinhas da Vovó** — com Ronel e Naldo como vocalistas (Wikipedia PT).

**Fundação e a troca de baterista (1982)** — decidem se profissionalizar; Ronel e Naldo saem, Herbert assume o vocal e nasce Os Paralamas do Sucesso. Vital falta a uma apresentação na **Universidade Federal Rural do Rio de Janeiro, em Seropédica**, e **João Barone** o substitui — e assume de vez (Wikipedia PT; Roland). A demo de "Vital e sua Moto" na Fluminense FM rende o contrato com a EMI (Wikipedia PT).

**Formação atual (1982–presente):**

| Integrante | Função | Período | Nota |
|---|---|---|---|
| **Herbert Vianna** | vocal, guitarra, violão | 1982–presente | Vocalista, guitarrista e principal compositor; nascido em João Pessoa, 04/05/1961 |
| **Bi Ribeiro** | baixo | 1982–presente | Amigo de infância de Herbert, de Brasília |
| **João Barone** | bateria | 1982–presente | Substituiu Vital Dias ainda em 1982; nascido no Rio de Janeiro, 05/08/1962 |

**Ex-integrante:** **Vital Dias** — bateria, 1982, sem nenhuma contribuição gravada; morreu em 03/03/2015, aos 55 anos, de câncer (Wikipedia PT; Lista de membros).

**Músicos de apoio — os "paralamas numerados" (Wikipedia PT; Lista de membros):**

| Músico | Função | Período | Nota |
|---|---|---|---|
| **João Fera** | teclado, percussão | 1987–presente (percussão: 1987–1993 e 2007–presente) | O "quarto paralama"; entrou no show de Montreux (1987) e tocou em todos os álbuns seguintes, exceto *Severino* |
| **Monteiro Jr.** | saxofone | 1989–presente | "Quinto paralama" atual (era o "sexto" até 2007) |
| **Bidu Cordeiro** | trombone | 1997–presente | "Sexto paralama" atual (era o "sétimo" até 2007) |
| George Israel | saxofone | 1987–1989 | Do Kid Abelha; "quinto paralama" original |
| Mattos Nascimento | trombone | 1988 | Gravou *Bora-Bora*; "sétimo paralama" original |
| Senô Bezerra | trombone | 1988–1997 | "Oitavo paralama" |
| Demétrio Bezerra | trompete | 1988–2002 | "Sétimo paralama"; saiu pouco depois da volta pós-acidente |
| Eduardo Lyra | percussão | 1993–2007 | |

**Participações de estúdio e parcerias:** **Jotinha** (tecladista da banda de Roberto Carlos) em *O Passo do Lui*; **Leo Gandelman** no sax de "Ska"; **Gilberto Gil** — coautor e voz em "A Novidade" (*Selvagem?*, 1986); **Tim Maia** — autor de "Você", regravada em *Selvagem?*; **Fito Páez** — autor de "Trac-Trac" (*Os Grãos*, 1991) e parceiro argentino; **Charly García** — participação especial; **Brian May** (Queen) — guitarra em "El Vampiro Bajo el Sol" (*Severino*, 1994); **Djavan** — voz em "Uma Brasileira" (*Vamo Batê Lata*, 1995); **Carlinhos Brown** — coautor de "Uma Brasileira"; **Dado Villa-Lobos** e **Zizi Possi** — participações no *Acústico MTV* (1999); **Andreas Kisser** — guitarra em "Ponto de Vista" (*Hoje*, 2005); **Zé Ramalho** — voz em "Mormaço" (*Multishow ao Vivo: Brasil Afora*); **Pitty** — voz em "Tendo a Lua" no mesmo ao vivo; **Marisa Monte** — voz em "O Amor Não Sabe Esperar" (*Hey Na Na*, 1998); **José Fortes** — empresário histórico da banda, o "quarto elemento" do documentário *Os Quatro Paralamas* (Roberto Berliner), sobre Herbert, Bi, João e ele (Wikipedia PT; YouTube).

**Projetos paralelos documentados:** Herbert Vianna solo — *Ê Batumarê* (1992), *Santorini Blues* (1997), *O Som do Sim* (2000, com Cássia Eller, Nana Caymmi, Sandra de Sá e Marcos Valle); João Barone — produtor (Fábio Fonseca, Conexão Japeri com Ed Motta, Supla, Los Djangos) e o projeto **Call The Police**, com Rodrigo Santos e Andy Summers, interpretando o repertório do The Police (Wikipedia PT/EN; Roland).

## Discografia de estúdio conferida

Conferida um a um contra as discografias da **Wikipedia PT** (artigo principal e página "Discografia de Os Paralamas do Sucesso"), **EN, FR, IT e ES**, o **Discogs** (box *1983–2015*, 22 CDs) e o **MusicBrainz** (via agregador What I've Heard). A lista proposta tem **13 álbuns de estúdio em português + 3 versões em espanhol = 16 itens**. Selos conforme a página de discografia da Wikipedia PT (EMI até 2009; Universal em 2017).

| # | Álbum | Ano | Selo | Natureza / nota |
|---|---|---|---|---|
| 1 | *Cinema Mudo* | 1983 | EMI | Estreia em LP; "Vital e sua Moto" é o primeiro sucesso |
| 2 | *O Passo do Lui* | 1984 | EMI | "Meu Erro", "Óculos", "Me Liga", "Romance Ideal", "Ska"; Platina (PMB) |
| 3 | *Selvagem?* | 1986 | EMI | "Alagados", "A Novidade" (com Gilberto Gil), "Melô do Marinheiro", "Você" (Tim Maia); Platina (PMB) |
| 4 | *Bora-Bora* | 1988 | EMI | Primeiro trio de metais; "O Beco", "Quase um Segundo", "Uns Dias"; Platina (PMB) |
| 5 | *Big Bang* | 1989 | EMI | "Perplexo", "Lanterna dos Afogados"; Platina (PMB) |
| 6 | *Os Grãos* | 1991 | EMI | "Trac-Trac" (Fito Páez), "Tendo a Lua" |
| 7 | *Severino* | 1994 | EMI | Gravado em Londres, produção de Phil Manzanera; Brian May em "El Vampiro Bajo el Sol" |
| 8 | *Nove Luas* | 1996 | EMI | **Título corrigido** (o cadastro diz "9 luas"). "Lourinha Bombril", "La Bella Luna", "Ela Disse Adeus"; Platina (PMB) |
| 9 | *Hey Na Na* | 1998 | EMI | "O Amor Não Sabe Esperar" (com Marisa Monte); Ouro (PMB) |
| 10 | *Longo Caminho* | 2002 | EMI | O disco da volta pós-acidente; "O Calibre", "Seguindo Estrelas", "Cuide Bem do Seu Amor"; Platina (PMB) |
| 11 | *Hoje* | 2005 | EMI | "Na Pista", "Ponto de Vista" (com Andreas Kisser); regravação de "Deus lhe Pague" (Chico Buarque), escolhida por votação no site oficial; Ouro (PMB) |
| 12 | *Brasil Afora* | 2009 | EMI | **Divergência de ano:** a tabela da página de discografia da Wikipedia PT diz **2008**; o artigo principal, as Wikipedias FR/IT/EN e o MusicBrainz dizem **2009** — mantido 2009, como já está no cadastro. "A Lhe Esperar", "Meu Sonho"; participações de Carlinhos Brown e Zé Ramalho |
| 13 | *Sinais do Sim* | 2017 | Universal | Último álbum de estúdio até esta entrega; faixa-título como primeiro single; o 21.º disco da carreira (Rolling Stone Brasil) |

**Versões em espanhol (estúdio, para o mercado latino — registadas à parte, não como duplicatas):**

| # | Álbum | Ano | Selo | Natureza / nota |
|---|---|---|---|---|
| E1 | *Paralamas* | 1991 | EMI | **Divergência de ano:** a tabela da discografia PT e a Wikipedia ES dizem **1991**; o texto do artigo principal da Wikipedia PT diz **1992** ("coletânea de versões em espanhol"). Mantido 1991. **2× Platina (CAPIF, Argentina)** |
| E2 | *Dos Margaritas* | 1994 | EMI | Versão hispânica de *Severino*, lançada em simultâneo com ele; "Dos Margaritas" e "Coche Viejo" tocaram forte nas rádios latinas |
| E3 | *9 Lunas* | 1996 | EMI | **Faltava no cadastro atual.** Versão em espanhol de *Nove Luas* (Discogs; tabela da discografia PT) |

**Correções ao cadastro atual (2 saem, 1 entra, 14 mantidos):**
- **Entra, porque faltava:** *9 Lunas* (1996), versão em espanhol de *Nove Luas*.
- **Saem da lista de estúdio (2):** *Cinema Mudo* (1990) — **duplicata** do álbum de estreia de 1983; não existe disco de estúdio novo com esse título em 1990 (o lançamento da banda em 1990 é a coletânea *Arquivo*; ver "Fora da lista"). O item vem da lista de *release groups* do MusicBrainz, que data uma reedição em CD em 1990; *Paralamas Em Espanhol* (1993) — **sem correspondência** nas discografias consultadas (Wikipedia PT/EN/FR/IT/ES, Discogs). O disco em espanhol correspondente é *Paralamas* (1991); o título "Paralamas Em Espanhol" só reaparece como disco-bônus do box *1983–2015* (2015). O item também vem do MusicBrainz (ver "Fora da lista").
- **Correção de título:** *9 luas* → ***Nove Luas*** (1996).
- **Resultado:** 17 itens atuais − 2 que saem + 1 que entra = **16 itens (13 em português + 3 em espanhol)**.

**Divergências entre fontes (registradas, não escondidas):**
- **Contagem de estúdio:** o artigo principal da Wikipedia PT e as Wikipedias EN/FR/IT listam **13** álbuns de estúdio em português; a página "Discografia de Os Paralamas do Sucesso" (PT) traz **15** no infobox, **"treze + dois em espanhol"** no texto de abertura e **16 linhas** na tabela de estúdio (13 + 3 em espanhol). Sigo o consenso de 13 + 3 versões à parte.
- **Ao vivo e coletâneas na mesma página:** o infobox diz 10 ao vivo e 11 compilações; o texto diz 7 ao vivo e 4 coletâneas; as tabelas listam 9 ao vivo e 7 compilações — a página está internamente inconsistente; uso as tabelas (ver "Fora da lista").
- **Vendas:** os números divergem entre fontes (ex.: *Selvagem?* 750 mil na tabela PT × 700 mil no artigo principal × 600 mil na EN; *O Passo do Lui* 350 mil × 250 mil; *Nove Luas* 600 mil × 550 mil). **Por isso a tabela desta ficha não traz vendas** — só certificações (PMB/CAPIF), que são as mesmas em todas as fontes.

## Correções ao cadastro atual

Além da discografia, acima:
- **Cidade vazia → Rio de Janeiro, RJ.** Infobox da Wikipedia PT e artigo principal ("formada em 1982 no Rio de Janeiro"). **Divergência:** a "Lista de membros" da Wikipedia PT diz que a banda foi "formada em Seropédica em 1982" — é lá que fica a Universidade Rural, palco do show em que Barone substituiu Vital. O cadastro segue o padrão das demais fichas (cidade de origem do infobox); a nuance de Seropédica fica no texto e nas Pendências.
- **`inicio` 1977 → 1982.** **Divergência:** a Wikipedia EN diz "formed in Rio de Janeiro in 1977" e a IT diz "fondato nel 1981 a Seropédica"; a Wikipedia PT (infobox e artigo) diz **1982–presente** e explica que 1977 é o ano em que Herbert se mudou de Brasília para o Rio e reencontrou Bi — os antecedentes, não a fundação. O ano 1977 do cadastro atual vem dessa leitura da EN.
- **Estilos (rock, new wave, ska) → rock, pop rock, reggae, ska, new wave, pós-punk** (infobox da Wikipedia PT).
- **Texto vazio → texto de apresentação proposto** nesta entrega.
- **Instagram vazio → @osparalamas**, confirmado e verificado (ver canais).
- **YouTube e `youtube_canal` vazios → @osparalamasdosucesso / UC_wrATnEKU3ShAbTzHOx7qg**, confirmado (ver canais).
- **Integrantes sem datas → datas preenchidas** (Herbert e Bi: desde 1982; Barone: 1982, já estava certo) e **Vital Dias incluído como ex-integrante** (1982).
- **Ativa: true — correto**, manter. A banda fez dezenas de shows em 2026 e tem agenda até março de 2027.
- **Escala/selo:** nacional mantido; **selo "carreira internacional" proposto** (estava vazio) — análise abaixo.
- **Garimpo:** o slot `"os-paralamas-do-sucesso"` em `src/_data/garimpo.json` **já existe e tem 2 produtos** (ver Produtos) — a vitrine nasce com esta ficha, não do zero.

## Fora da lista de estúdio

Registrar à parte, não excluir do cadastro — são discos reais, só não são álbuns de estúdio de carreira em português:
- **Versões em espanhol:** *Paralamas* (1991), *Dos Margaritas* (1994) e *9 Lunas* (1996) — ver tabela própria acima.
- **Ao vivo:** *D* (1987, Montreux); *Vamo Batê Lata* (1995) — o maior vendedor da carreira, cerca de 1 milhão de cópias, Diamante (PMB); *Acústico MTV: Os Paralamas do Sucesso* (1999) — Grammy Latino de melhor álbum de rock brasileiro (2000); *Uns Dias ao Vivo* (2004, CD e DVD); *Hoje ao Vivo* (2006, DVD); *Rock in Rio 1985: Os Paralamas do Sucesso* (2007, CD e DVD); *Legião Urbana e Paralamas Juntos* (2009, CD e DVD); *Multishow ao Vivo: Brasil Afora* (2011, CD e DVD); *Multishow ao Vivo: Os Paralamas do Sucesso – 30 Anos* (2014, CD e DVD).
- **Compilações:** *Os Paralamas do Sucesso* (1987); ***Arquivo* (1990)** — a coletânea lançada no ano do item duplicado do cadastro (*Cinema Mudo*, 1990); *Pólvora* (1997, box com 8 CDs remasterizados no Abbey Road); *Arquivo II: 1991–2000* (2000); *Arquivo de Imagens – Os Melhores Videoclipes* (2003, DVD); *Arquivo 3: 2001–2010* (2010); *1983–2015* (2015, box com 20 CDs + 2 discos-bônus, um de raridades e um em espanhol, *Paralamas Em Espanhol*).
- **Não confirmado como disco de estúdio:** ***Paralamas Em Espanhol* (1993)** — item do cadastro atual sem correspondência nas discografias consultadas; o título só reaparece como disco-bônus do box de 2015. **Não repor na lista de estúdio sem fonte** (ver Pendências). O mesmo vale para ***Cinema Mudo* (1990)**, tratado aqui como duplicata da reedição em CD do álbum de 1983.
- **Discos solo de Herbert Vianna (não entram na discografia da banda):** *Ê Batumarê* (1992), *Santorini Blues* (1997), *O Som do Sim* (2000).

## Canais oficiais e status dos perfis

Banda viva e ativa: os perfis abaixo são **oficiais e em uso**, não de legado.

| Canal | Valor | Status | Fonte |
|---|---|---|---|
| site | osparalamas.com.br | **confirmado** | Infobox e ligações externas da Wikipedia PT/EN; site ativo em 10/12/2026, com agenda atualizada (shows até 23/03/2027), loja oficial de vinis e cerveja "O Calibre". **Ressalva:** o rodapé da home traz texto de spam (assistência técnica de celulares, "Hacklink Paneli", apostas) — indício de invasão/SEO spam no site; a agenda em si está atualizada e coerente com o setlist.fm |
| instagram | **@osparalamas** | **confirmado** | Conta **verificada**, lida via conector do Instagram em 10/12/2026: **900.380 seguidores, 3.776 posts**, bio "Bi Ribeiro + João Barone + Herbert Vianna / Ingressos para shows & links para streamings:", links para linktr.ee/osparalamas e para o site oficial |
| youtube | canal **@osparalamasdosucesso** | **confirmado** | A descrição de vídeos oficiais diz "acesse o canal oficial: /osparalamasdosucesso"; vidIQ registra o canal com **641 mil inscritos, 605 milhões de visualizações e 100 vídeos** (31/10/2026), criado em 22/10/2008, país Brasil |
| youtube_canal | **UC_wrATnEKU3ShAbTzHOx7qg** | **confirmado** | O relatório do canal com esse ID é intitulado "Os Paralamas Do Sucesso" e bate com os números do vidIQ (640 mil inscritos) |
| spotify | artista `7EM9m7HOXxVgP9oEpDDv70` | **confirmado** | Conferido via API do Spotify em 10/12/2026 — faixas mais ouvidas: "Aonde Quer Que Eu Vá" (≈241,7 milhões), "Lanterna Dos Afogados" (≈182,2 milhões), "Meu Erro" (≈152,9 milhões), "Uma Brasileira" (≈97,3 milhões). A leitura direta da página open.spotify.com falhou nesta sessão (erro de extração); a confirmação é pela API, que resolveu o ID para o artista certo |
| hub de links | linktr.ee/osparalamas | **confirmado** como hub oficial | Citado na bio do Instagram oficial (a página em si não foi aberta nesta sessão) |
| facebook | — | **existe, URL não capturada** | A bio do Instagram oficial linka uma página do Facebook (URL vazia na leitura) e a Wikipedia PT cita a "página oficial do Facebook" da banda (post de 03/03/2015 sobre Vital Dias). **Não exibir** até confirmar a URL |
| x / twitter | @os_paralamas | **não confirmado** | Citado num repost de blog no Bluesky como perfil da banda no X, com anúncio de "Nova Turnê 2027" — **não exibir** até confirmação independente |
| bandcamp | — | **não localizado** | Cadastro atual vazio; nada a alterar |

## Palco

**setlist.fm:** artista **`43d6c7ef`** — https://www.setlist.fm/setlists/os-paralamas-do-sucesso-43d6c7ef.html. Os números abaixo vêm do setlist.fm via o agregador What I've Heard (contagem sobre o setlist.fm, conferida em 10/12/2026): **1.144 shows documentados, de 29/01/1983 (Circo Voador, Rio de Janeiro) a 11/12/2026 (Estacionamento do RioMar, Fortaleza)**; **218 músicas diferentes tocadas, 96 delas covers**; noite típica de ~20 músicas; **764 casas em 352 cidades de 16 países**. Turnês nomeadas na plataforma: **"Paralamas Clássicos" (2021–2026, 337 noites — a atual)**, "Sinais do Sim" (2017–2020, 141), "30 Anos" (2013–2016, 190), "Brasil Afora" (2009–2012, 17), "Bora Bora" (1988–1989, 15), "Big Bang" (1990, 8) e "Acústico MTV" (1999, 3). **Divergência:** o artigo da Wikipedia PT diz que a turnê "Paralamas Clássicos" começou em **2022** (40 anos da banda); os registros do setlist.fm a contam desde **2021**.

**Músicas mais tocadas** (entre as 360 noites com setlist registrado): "Meu Erro" (319 noites, 89%), "Óculos" (300), "Alagados" (299), "Lanterna dos Afogados" (297), "Uma Brasileira" (286), "Lourinha Bombril" (282), "Vital e sua Moto" (280), "Cuide Bem do Seu Amor" (261), "Ska" (260), "O Beco" (259), "Aonde Quer Que Eu Vá" (252) e "Caleidoscópio" (252). **Abertura mais comum:** "Vital e sua Moto" (178 das 360 noites). **Encerramento mais comum:** "Meu Erro" (153 das 360 noites). **Maior set registrado:** 38 músicas, em 03/04/2016, no Anfiteatro Pôr-do-Sol, Porto Alegre.

**Setlist de referência:** Marina da Glória, Rio de Janeiro, **06/12/2026** (Festival Clássicos do Brasil; turnê "Paralamas Clássicos"): Vital e sua Moto · Cinema Mudo · Ska · Lourinha Bombril · Trac-Trac · O Calibre · Selvagem / Polícia · Uns Dias · Cuide Bem do Seu Amor · Tendo a Lua · Aonde Quer Que Eu Vá · Lanterna dos Afogados · O Amor Não Sabe Esperar · Gostava Tanto de Você / Você (Tim Maia) · O Beco · A Novidade (Gilberto Gil) · Melô do Marinheiro / Marujo Dub · Alagados · Uma Brasileira · Óculos · bis: Ela Disse Adeus · Caleidoscópio · Meu Erro. Link: https://www.setlist.fm/setlist/os-paralamas-do-sucesso/2026/marina-da-gloria-rio-de-janeiro-brazil-3b758018.html

**Último show documentado:** Praça Rui Barbosa, Bauru (SP), **09/12/2026** (turnê "Paralamas Clássicos"; show realizado, sem setlist completo publicado até esta entrega). O último show com setlist completo é o da Marina da Glória, acima (06/12/2026). **Próximo show:** **Estacionamento do RioMar, Fortaleza (CE), 11/12/2026** (site oficial e setlist.fm). A agenda oficial segue: 14/12 Navio Dominguinho em Alto-mar, 19/12 Juventus Live Hall (São Paulo), 27/12 Mangaratiba (RJ), 31/12 Réveillon na Beira-mar de Torres (RS), 24/01/2027 Nova Iguaçu (RJ), 06/03/2027 Montes Claros (MG), 13/03/2027 Niterói (RJ) e **23/03/2027 Movistar Arena, Buenos Aires (Argentina)**.

**Shows no Brasil — marcos (setlist.fm; Wikipedia PT):** Rock in Rio 1985 (16/01/1985, um dos shows mais lembrados do festival), 2015 (Palco Mundo), 2019 (Palco Mundo) e 2024 (Rock in Rio 40 Anos); Lollapalooza Brasil 2023 (Interlagos); **primeiro show como atração principal num estádio: Allianz Parque, São Paulo, 31/05/2025** (mais de 30 músicas); Circo Voador (primeiro show documentado, 29/01/1983; e a noite Rock Voador, 23/04/1983, tema da matéria circo-voador.md). Cidades mais frequentes: São Paulo (121 noites), Rio de Janeiro (114), Brasília (37), Curitiba (24) e Fortaleza (24).

**Shows no exterior (documentados no setlist.fm e na Wikipedia PT/ES):**

| Quando | Local | Nota |
|---|---|---|
| 1987 | Montreux, Suíça | **Festival de Montreux 1987** — o show virou o ao vivo *D* |
| 1988 | Buenos Aires, Argentina | Abertura para **Tina Turner**, 03/01/1988 |
| 1988–1990 | Argentina, Uruguai, Chile, Venezuela | Primeiras turnês sul-americanas; popularidade crescente no continente |
| 1991–1996 | Argentina, Uruguai, Chile, Paraguai, Colômbia, Venezuela, México | Fase dos discos em espanhol; "a banda mais argentina do Brasil" (O Globo, 2026) |
| 11/01/2025 | Estádio Mario Alberto Kempes, Córdoba, Argentina | Festival Bum Bum 2025 |
| 16/04/2025 | Parque del Río Olimar, Treinta y Tres, Uruguai | |
| 09–10/07/2025 | Oeiras e Porto, Portugal | Jardins do Palácio Marquês de Pombal (Oeiras) e Super Bock Arena (Porto) — retorno a Portugal |
| 26–27/09/2025 | Posadas e Buenos Aires, Argentina | Umma (Posadas) e C Complejo Art Media (Buenos Aires) |
| 16/02/2026 | Medio y Medio, Punta Ballena, Uruguai | |
| 28–31/05/2026 | La Trastienda Club, Buenos Aires, Argentina | **Quatro noites seguidas** na turnê "Paralamas Clássicos" |
| 16/09/2026 | Teatro Nescafé de las Artes, Santiago, Chile | |
| 23/03/2027 | Movistar Arena, Buenos Aires, Argentina | **Anunciado** — no site oficial; ainda não realizado na data desta entrega |

Buenos Aires é a 4.ª cidade mais frequente da banda (24 noites), atrás só de São Paulo, Rio e Brasília. Somam-se, pela bibliografia da banda, datas na Espanha, no Paraguai, em Portugal, na França e na Suíça ao longo da carreira (AllMusic/codamusic).

## Bancada (setups)

| Item | Período | Fonte | Status |
|---|---|---|---|
| **Herbert Vianna — Gibson Les Paul** | carreira | Infobox da Wikipedia PT ("Instrumento(s) notável(eis): Gibson Les Paul") | Documentado — o instrumento-símbolo dele |
| **Herbert Vianna — Gibson L6S** | início | Equipboard (citando texto do site oficial) | Documentado **com ressalva** — foi a primeira "guitarra de verdade", comprada pelo pai |
| **Herbert Vianna — Fender Stratocaster "The Strat" (série especial)** | carreira | Equipboard (citando texto do site oficial) | Documentado **com ressalva** — duas unidades: uma azul metálica e uma "Cherry Maple Red" |
| **Herbert Vianna — Jackson Soloist; Gibson Les Paul Custom e Goldtop** | carreira | Equipboard (lista comunitária, citando o site oficial) | Registrado — fonte secundária comunitária; confirmar antes de detalhar na página |
| **Herbert Vianna — correia DiMarzio ClipLock** | desde os anos 1980 | Equipboard | Registrado — usa em todas as guitarras desde os anos 1980 |
| **João Barone — Roland V-Drums: SPD-SX (atual), Octapad (anos 1980), SPD-S/SPD-SX** | anos 1980–presente | Roland (página oficial de artistas V-Drums) | Documentado — "Desde os anos 1980, parte do meu acervo sonoro incluía o lendário Octapad… Atualmente, utiliza o pad SPD-SX" |
| **João Barone — pads PDX-6** | projeto Call The Police | Roland | Documentado — set percussivo do projeto com Rodrigo Santos e Andy Summers |
| **João Fera — teclado** | 1987–presente | Wikipedia PT; Lista de membros | Documentado — o "quarto paralama" |
| **Metais ao vivo — Monteiro Jr. (sax), Bidu Cordeiro (trombone)** | 1989– / 1997–presente | Wikipedia PT; Lista de membros | Documentado — a seção de metais atual do palco |
| **Bi Ribeiro — baixo (modelo)** | — | — | **Pendente** — nenhuma fonte nesta sessão traz marca/modelo do baixo dele. Não cadastrar |
| Amplificadores e pedais de Herbert | — | — | **Pendente** — sem fonte nesta sessão. Não cadastrar |

## Curiosidades (com fonte)

1. **O nome da banda nasceu de uma piada de infância com o amigo Vital Dias** — e o primeiro sucesso, "Vital e sua Moto" (1983), é uma homenagem a ele, o baterista original que saiu em 1982 (Wikipedia PT).
2. **Antes dos Paralamas, eles eram As Cadeirinhas da Vovó** — banda cômica de 1981, com canções como "Vovó Ondina é Gente Fina", ensaiada na casa da avó de Bi, em Copacabana (Wikipedia PT).
3. **O show do Rock in Rio 1985 entrou para a história do festival** — Herbert defendeu no palco a ausência de bandas paulistas e deu uma bronca na plateia que vaiava artistas da MPB; a produção do grupo, acostumado a danceterias, tinha só um vaso com uma planta do camarim como decoração (Wikipedia PT).
4. **"A banda mais argentina do Brasil"** — homenageados pelo River Plate durante a turnê em Buenos Aires em 2026; Buenos Aires é a 4.ª cidade onde mais tocaram (24 noites), e o disco *Paralamas* (1991) foi 2× Platina na Argentina (O Globo, 29/05/2026; Wikipedia PT; What I've Heard).
5. **Gravaram com um Queen:** Brian May toca guitarra em "El Vampiro Bajo el Sol", de *Severino* (1994), disco gravado em Londres com produção de Phil Manzanera, do Roxy Music (Wikipedia PT).
6. **O acidente que quase acabou com a banda:** em 04/02/2001, o ultraleve pilotado por Herbert caiu em Mangaratiba; a mulher dele, Lucy, morreu, e ele ficou paraplégico. Bi e João voltaram aos ensaios assim que Herbert mostrou que podia tocar — e *Longo Caminho* (2002) virou o disco da volta (Wikipedia PT).
7. **Três Grammys Latinos + um prêmio honorário:** melhor álbum de rock brasileiro por *Acústico MTV* (2000), *Longo Caminho* (2003) e *Hoje* (2006), e o prêmio honorário da Academia do Grammy Latino (2007) — a bio da Roland soma "quatro Grammys Latinos" contando o honorário (Wikipedia PT; Roland).
8. **Segundos maiores vencedores do VMB da MTV Brasil**, com 15 prêmios, atrás só de Pitty — incluindo Clipe do Ano por "Loirinha Bombril" (1996), "Busca Vida" (1997) e "Ela Disse Adeus" (1998) (Wikipedia PT).
9. **Herbert Vianna está entre os 30 maiores ícones brasileiros da guitarra e do violão**, segundo a Rolling Stone Brasil (Wikipedia PT, artigo de Herbert Vianna).
10. **Indicaram a Legião Urbana à EMI:** Herbert e Bi, já contratados da gravadora, levaram a fita demo da banda de Brasília aos executivos — e a Legião assinou em 1984 (matéria legiao-urbana-estreia-1985.md, no ar no site).
11. **O "quarto paralama" é um empresário:** José Fortes, empresário histórico da banda, é o quarto elemento do documentário *Os Quatro Paralamas*, de Roberto Berliner (YouTube).
12. **O disco mais vendido da carreira não é de estúdio:** *Vamo Batê Lata* (1995), ao vivo, vendeu cerca de 1 milhão de cópias e é Diamante (Wikipedia PT, Discografia).
13. **Livro próprio:** *Os Paralamas do Sucesso: Vamo Batê Lata*, de Jamari França (Editora 34, 2003), e o livro *1, 2, 3, 4! Contando o Tempo com Os Paralamas do Sucesso*, à venda na loja do site oficial (Wikipedia PT; osparalamas.com.br).

## Produtos (vitrine)

A vitrine dos Paralamas **já existe e tem 2 produtos** — o slot `"os-paralamas-do-sucesso"` em `src/_data/garimpo.json` (gerado em 09/12/2026, pelo robô; não editar à mão) traz **o CD de *Hey Na Na* (1998), vendedor xandymusic**, e **o CD de *Hoje* (2005), vendedor Wdcdsmusic** — ambos Magalu, via magazinevoce. Sem nenhum preço manual nesta ficha — o preço vive dentro do `/p/<id>/`, nunca na página da banda. Prioridades para o garimpo (CD e vinil):
- **Essenciais de estúdio:** *Cinema Mudo* (1983), *O Passo do Lui* (1984), *Selvagem?* (1986), *Bora-Bora* (1988), *Nove Luas* (1996), *Longo Caminho* (2002), *Sinais do Sim* (2017).
- **Ao vivo que o fã procura:** *Vamo Batê Lata* (1995) e *Acústico MTV* (1999) — os dois maiores vendedores da carreira.
- **De nicho que o fã procura:** *Severino* (1994), *Paralamas* (1991, em espanhol) e *Dos Margaritas* (1994, em espanhol); o box *1983–2015* (20 CDs).
- **Vinis remasterizados da loja oficial:** *Cinema Mudo* (vinil verde e vermelho), *O Passo do Lui* (vinil verde), *Selvagem?* (vinil creme) e *Severino* (edição especial) — a loja do site oficial os lista; vale checar se chegam às lojas associadas.
- **Livros:** *Os Paralamas do Sucesso: Vamo Batê Lata*, de Jamari França (Editora 34, 2003), e *1, 2, 3, 4! Contando o Tempo com Os Paralamas do Sucesso*.
- **Atenção do garimpo:** vale a regra da casa — vendedores com denúncia de falsificação ficam fora da vitrine. Os dois vendedores atuais do slot (xandymusic, Wdcdsmusic) estão na lista de confiáveis do garimpo.

## Escala e o selo "carreira internacional" — análise

**Pedido expresso: registrar a classificação decidida pelo Evandro. Conclusão: NACIONAL, COM selo "carreira internacional" — o selo está vazio no cadastro atual e esta análise propõe concedê-lo.** Diferente do caso do Tom Zé (selo por legado, sem agenda estrangeira corrente), o dos Paralamas é um caso de **carreira internacional estrutural e corrente**, documentado fato a fato:

1. **Discos feitos para o mercado latino.** Três álbuns de estúdio em espanhol — *Paralamas* (1991, **2× Platina na Argentina**), *Dos Margaritas* (1994) e *9 Lunas* (1996) — gravados para a América hispânica, não como curiosidade, mas como frente de carreira (Wikipedia PT/ES; Discogs).
2. **Turnês latino-americanas desde os anos 1980, sem interrupção até hoje.** Argentina, Uruguai, Chile, Venezuela, Paraguai, Colômbia e México nos anos 1990 (Wikipedia ES); em 2025–2026: Córdoba, Posadas e Buenos Aires (Argentina), Treinta y Tres e Punta Ballena (Uruguai), Santiago (Chile) e Porto e Oeiras (Portugal); **quatro noites seguidas na La Trastienda, Buenos Aires, em maio de 2026** (setlist.fm).
3. **Buenos Aires é a 4.ª cidade onde a banda mais tocou na vida (24 noites)**, atrás só de São Paulo, Rio e Brasília — nenhuma outra cidade estrangeira chega perto disso no repertório de uma banda nacional (What I've Heard/setlist.fm).
4. **Palcos de prestígio fora do Brasil.** Montreux Jazz Festival (1987, virando o ao vivo *D*); abertura para Tina Turner em Buenos Aires (1988); gravação de *Severino* em Londres com Phil Manzanera e Brian May (1994).
5. **Agenda internacional corrente, não só legado.** O site oficial anuncia **Movistar Arena, Buenos Aires, em 23/03/2027** — show futuro, fora do Brasil, na data desta entrega.
6. **Alcance documentado: 16 países, 764 casas, 352 cidades** em 1.144 shows (setlist.fm via What I've Heard).
7. **Reconhecimento crítico internacional de primeira linha.** Três Grammys Latinos (2000, 2003, 2006) + prêmio honorário da Academia do Grammy Latino (2007).

**Propor: nacional, com selo "carreira internacional".** É o caso mais forte entre os nacionais com selo até aqui — carreira internacional por discos, turnês e agenda corrente, não por episódios ocasionais.

## Pendências

- **Foto oficial e logo:** regra da casa — foto real só da pasta "Awhuuu! · Capas" do Drive ou fornecida pelo Evandro; o site oficial tem seção de fotos (caminho natural para o press kit). A foto de 2012 da Wikipedia PT (João Barone, Herbert Vianna e Bi Ribeiro, da esquerda para a direita) é uma referência de composição, não a foto da página.
- **Cidade de origem:** Rio de Janeiro (infobox) × Seropédica (Lista de membros) — a proposta segue o infobox; confirmar com o Evandro se a ficha deve registrar Seropédica como cidade de formação.
- **Ano de fundação:** 1982 (PT) × 1977 (EN) × 1981 (IT) — a proposta segue a PT; o texto público evita cravar 1977 como fundação.
- **Facebook:** a página oficial existe (linkada na bio do Instagram; citada pela Wikipedia PT), mas a URL não foi capturada nesta sessão — **não exibir** até confirmar.
- **X / Twitter (@os_paralamas):** citado só num repost de blog — **não exibir** até confirmação independente.
- **"Paralamas Em Espanhol" (1993) e "Cinema Mudo" (1990):** itens do cadastro atual sem correspondência nas discografias consultadas; propõe-se a remoção da lista de estúdio. Se a operação encontrar a fonte (edição MusicBrainz), repor em "Fora da lista" com a natureza certa — não como estúdio.
- **Site oficial com spam no rodapé:** o rodapé da home traz texto de SEO spam (assistência técnica, apostas) — avisar a operação; o site segue no ar e com a agenda atualizada, mas vale checar se houve invasão.
- **Bancada:** modelo do baixo do Bi Ribeiro, amplificadores e pedais de Herbert — sem fonte nesta sessão; não cadastrar sem fonte. Os itens do Equipboard (lista comunitária) valem como pista, não como fonte final.
- **Turnê 2027:** um repost de blog cita "Nova Turnê 2027" a partir de 17/04 (Qualistage, Rio) e 01/05 (Espaço Unimed, São Paulo) — não confirmado no site oficial nesta sessão (a agenda oficial vai até 23/03/2027, Buenos Aires). Confirmar quando a operação montar a página.
- **`playlist_spotify`:** não localizada nesta pesquisa — pendente.

**DECISÃO — 11/12/2026: selo "carreira internacional" CONCEDIDO.** O Evandro delegou a decisão ao Muse ("pode usar as informações que você tem para decidir"). Aplicado o critério dos demais casos, sobre a análise desta ficha: carreira internacional estrutural e corrente (3 discos de estúdio em espanhol, 2× platina na Argentina, shows em 16 países, 3 Grammys Latinos + prêmio honorário, agenda internacional corrente). **Paralamas = nacional, COM selo** — 12º nacional com o selo.
