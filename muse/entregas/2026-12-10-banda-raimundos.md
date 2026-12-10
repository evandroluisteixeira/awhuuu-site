# Raimundos — cadastro completo proposto

Entrega do Muse, 10/12/2026. Ficha de banda no formato hub v2 (modelo: `muse/entregas/2026-12-09-modelo-pagina-banda-v2.md`; referência de formato: a ficha do Tom Zé, entregue em 10/12). O cadastro atual tem **texto vazio**, **instagram vazio**, **youtube_canal vazio** e uma discografia de **10 itens com três intrusos** — *Éramos 4* (2001), *O Embate do Século* (2012, split com o Ultraje a Rigor) e *Cantigas de Garagem* (2014, ao vivo) tratados como álbuns de estúdio —, **um integrante com o fim errado** (Fred Castro, 2020 em vez de 2007) e **três integrantes faltando** (Marquim, Caio Cunha e Jean Moura). Pesquisa em fontes públicas confiáveis (Wikipedia PT e EN, Discografia dos Raimundos, Discogs via Wikipedia, setlist.fm, site oficial raimundos.com.br, Instagram via conector, Spotify via API e imprensa). **Divergências reais entre fontes estão marcadas, não escondidas — inclusive a briga sobre o que é álbum de estúdio (*Cesta Básica* e *Éramos 4*), a data de estreia do primeiro disco e as datas de entrada/saída de Alf e Jean Moura.** Banda **viva e ativa**: lançou *XXX* em maio de 2025, fechou 2026 em turnê (último show 08/11/2026) e já anunciou a turnê "As Mais Pedidas" para 2027.

**Conferida a lista de matérias publicadas e agendadas em src/materias/ (27 arquivos .md, título de cada um) e feita busca por "Raimundos" em todo o repositório evandroluisteixeira/awhuuu-site (6 ocorrências): nenhuma matéria dedicada aos Raimundos e nenhuma menção real à banda em src/materias/ — as ocorrências são em `muse/entregas/2026-12-09-cena-biguacu.md` e `2026-12-09-microcenas-grande-florianopolis.md` (show em Biguaçu, 16/05/2026), `muse/pedidos/2026-12-09-padronizacao-bandas.md`, `src/_data/garimpo.json`, `src/_data/cenas.json` e `muse/entregas/2026-12-09-classificacao-bandas.csv` (a classificação de escala, ver "Escala e o selo"). Nenhum risco de duplicação de pauta.**

## Cadastro: atual × proposto

| Campo | Atual | Proposto |
|---|---|---|
| nome | Raimundos | manter |
| slug | raimundos | manter |
| tipo | banda | manter |
| cena | clássica | manter — **não é a linha editorial**: no cadastro geral, as 82 bandas são "clássica" e só 1 é "cena local"; o campo não distingue Clássica/Pesada/Sombra |
| cidade | Brasília | manter — formada em Brasília, DF |
| inicio / fim | 1987 / *(vazio)* | manter 1987. **Atividade: 1987–1990, 1992–presente** (hiato 1990–1992) |
| ativa | **true** | **manter true** — banda ativa; disco novo em 2025, shows em 2026, turnê anunciada para 2027 |
| estilos | punk rock, hardcore punk, alternative metal, alternative rock | manter os 4 e **acrescentar forrocore e crossover thrash** — gêneros dos infoboxes da Wikipedia EN (hardcore punk, punk rock, crossover thrash, forrocore); o "forrocore" é o termo-síntese da banda (hardcore + forró) |
| escala | nacional | manter **nacional, SEM o selo "carreira internacional"** — ver análise abaixo; a classificação de 09/12/2026 já os registra assim, e a apuração **confirma** |
| site | https://raimundos.com/ | **mudar para https://raimundos.com.br/** — **confirmado** como site oficial (ver canais; o .com também responde, mas o .com.br é o que a Wikipedia lista e o que foi lido com conteúdo atual nesta sessão) |
| instagram | *(vazio)* | **@raimundosrock** — **confirmado** como oficial (ver canais). Atenção: **@raimundos é outra pessoa** (conta pessoal privada) — nunca usar |
| youtube | https://www.youtube.com/user/raimundosrock | manter — **confirmado** como canal oficial (ver canais) |
| youtube_canal | *(vazio)* | **pendente** — o ID do canal (UC…) não foi capturado nesta sessão (ver Pendências) |
| spotify | cadastrado (3CfJckVRuukdJSvK3r89yJ) | manter — **confirmado** nesta sessão via API do Spotify (ver canais) |
| musicbrainz / wikidata | cadastrados (1c80f885-e832-4b84-864b-5deeda6a1248 / Q474218) | manter — **não reconferidos** nesta sessão |
| foto / logo | vazios | pendentes — foto real só da pasta "Awhuuu! · Capas" do Drive ou fornecida pelo Evandro (regra da casa); o site oficial tem material de divulgação |

## Texto de apresentação (proposto)

> Os Raimundos nasceram em Brasília, em 1987, quando dois vizinhos — Digão, na bateria, e Rodolfo Abrantes, na guitarra — resolveram tocar Ramones. O nome é um trocadilho com a banda que os formou, mas o som logo deixou de ser cópia: ao hardcore rápido e sujo eles somaram o forró do Nordeste — a batida, o humor e as histórias de duplo sentido — e inventaram o "forrocore", um dos sons mais inconfundíveis do rock brasileiro. O disco de estreia, *Raimundos* (1994), saiu pelo selo Banguela, dos Titãs, e abriu as portas do mainstream: vieram *Lavô Tá Novo* (1995), *Lapadas do Povo* (1997) e *Só no Forevis* (1999), o disco mais vendido da banda, com "Mulher de Fases", "Eu Quero Ver o Oco" e "O Pão da Minha Prima" grudados no rádio e na MTV.
>
> A banda atravessou a virada do século com uma troca que parecia o fim: Rodolfo saiu em 2001 e Digão — o baterista original, já na guitarra — assumiu o vocal. Em vez de parar, os Raimundos seguiram: *Kavookavala* (2002), o EP gratuito *Pt qQ cOizAh* (2005), o split com o Ultraje a Rigor (2012) e, em 2014, *Cantigas de Roda*, financiado pelos fãs em crowdfunding e produzido por Billy Graziadei, do Biohazard, em Los Angeles. Em 2023, perderam o baixista original Canisso, morto aos 57 anos — e o roadie Jean Moura, que Canisso vinha ensaiando como substituto, assumiu o baixo doze dias depois, num show em Minas Gerais.
>
> Três décadas depois, os Raimundos seguem na estrada com a mesma formação de palco que gravou o disco novo: Digão (voz e guitarra), Marquim (guitarra), Caio (bateria) e Jean Moura (baixo). Em maio de 2025 lançaram *XXX*, o primeiro álbum de inéditas em onze anos — onze faixas novas, som pesado de volta, com direito a edição DeluXXXe com Mike Muir, do Suicidal Tendencies, e o forrozeiro Zenilton, a maior influência nordestina da banda. Para quem chega agora: comece por *Raimundos* (1994), *Lavô Tá Novo* (1995) e *Só no Forevis* (1999) — e depois deixe o lobo guiar: tem hardcore, forró, humor e um dos repertórios ao vivo mais cantados do rock nacional.

## Formação, músicos e parcerias por fase

**Primeira fase (1987–1990)** — **Digão** (Rodrigo Aguiar) na bateria e **Rodolfo Abrantes** na guitarra, vizinhos em Brasília, influenciados por Dead Kennedys, Suicidal Tendencies e Ramones; atuavam como cover dos Ramones. **Canisso** (José Henrique Campos Pereira) entrou no baixo, fechando o trio. Primeiro show: Réveillon de 1988 (31/12/1988), na casa de Gabriel Thomaz (Autoramas). **Fred Castro**, presente nesse show, viria a ser o baterista. Separação em 1990: Canisso foi estudar Direito na UnB e teve filhos; Digão deixou a bateria por problemas auditivos e passou para a guitarra; Rodolfo casou-se e mudou-se para o Rio de Janeiro (Wikipedia PT).

**Retorno e sucesso comercial (1992–2000)** — volta em 1992 (show num bar de Goiânia); Digão já na guitarra, **Fred Castro** assume a bateria (1992). Formação clássica: **Rodolfo** (voz e guitarra), **Digão** (guitarra e backing vocal), **Canisso** (baixo e backing vocal) e **Fred** (bateria). Nessa fase: fita demo (1993), M2000 Summer Concerts em Santos (80 mil pessoas, banda revelação), estreia em disco (1994), *Lavô Tá Novo* (1995, produção do inglês Mark Dearnley), *Lapadas do Povo* (1997, gravado em Los Angeles, também com Dearnley), *Só no Forevis* (1999) e *MTV ao Vivo* (2000). **Tragédia da turnê *Lapadas do Povo*:** um acidente durante a turnê matou oito fãs; a banda cancelou os shows e voltou ao palco dois meses depois (Wikipedia PT/EN/PL — o local exato não foi confirmado nesta sessão, ver Pendências).

**A saída de Rodolfo e a virada (2001–2006)** — em janeiro de 2001 Rodolfo converteu-se ao neopentecostalismo; em **13/06/2001** anunciou o desligamento. A banda, com contrato vigente com a Warner prevendo mais um disco, lançou *Éramos 4* (2001) com material de acervo (ver "Fora da lista") e reconsiderou o fim com o apoio dos fãs: **Digão assume o vocal** e **Marquim** (ex-Peter Perfeito) entra na segunda guitarra. Primeiro show da nova formação: 28/10/2001, festival da Rádio Mix no Anhembi. *Kavookavala* (2002) é o primeiro disco de inéditas da nova formação. Em 2004 a banda rompe com a Warner e torna-se independente (Wikipedia PT).

**Trocas de 2007** — em março de 2007 Fred e Alf anunciam o projeto paralelo Supergalo; em junho a saída dos dois é anunciada. **Canisso retorna** ao baixo e **Caio Cunha** (ex-Bicolores Sapatos e Dr. Madeira) assume a bateria (2007). **Divergência de datas de Alf:** a Wikipedia EN registra Alf Sá no baixo em 2002–2007; um instantâneo antigo da Wikipedia PT registrava 2003–2006. Mantido 2002–2007 (EN), com a ressalva registrada — a coerência cronológica apoia 2002 (Alf substitui Canisso, que saiu em 2002) e 2007 (sai junto com Fred).

**2010 em diante** — formação Digão, Canisso, Marquim e Caio: DVD *Roda Viva* (2011), split *O Embate do Século* com o Ultraje a Rigor (2012), *Cantigas de Roda* (2014, crowdfunding, produção de **Billy Graziadei**, do Biohazard, no Firewater Studios, Los Angeles) e *Cantigas de Garagem* (2014, ao vivo em estúdio); DVD *Raimundos Acústico* gravado em Curitiba em 2016 e lançado em 2017, com participações de **Fred** (baterista original), **Ivete Sangalo**, **Alexandre Carlo** e **Marcão**. Rock in Rio 2022 (Palco Mundo, com o CPM 22) e Lollapalooza Brasil 2014 (Wikipedia PT).

**Morte de Canisso e fase atual (2023–presente)** — **Canisso morreu em 13/03/2023, aos 57 anos, vítima de infarto, em Santana de Parnaíba (SP)**; o último show dele foi em Santa Catarina, no fim de semana anterior (G1, 13/03/2023; Câmara de Santana de Parnaíba). O roadie **Jean Moura** assumiu o baixo — Canisso já vinha ensaiando Jean como substituto eventual — e o primeiro show com Jean foi **25/03/2023, em Cláudio (MG)**, doze dias depois da morte. Em junho de 2023, show-tributo a Canisso na Audio, em São Paulo, com BNegão, Andreas Kisser, Dinho Ouro Preto, Supla, Di Ferrero, Fiuk, Vitor Kley, Gabriel Thomaz e Jimmy London, com a renda para a família de Canisso. **Divergência:** a Wikipedia PT lista Jean Moura como integrante desde 2024 (músico de turnê em 2023); a Wikipedia EN lista 2023–presente. **Formação atual:** **Digão** (voz e guitarra), **Marquim** (guitarra e backing vocal), **Caio Cunha** (bateria e backing vocal) e **Jean Moura** (baixo e backing vocal) — confirmada também pela bio do Instagram oficial, que marca os quatro (@digaoraimundos, @marquimraimundo, @caioraimundos, @jean.rmds).

## Discografia de estúdio conferida

Conferida um a um contra a **Discografia dos Raimundos (Wikipedia PT)**, as **Wikipedias PT, EN, DE, FR, IT e PL**, o **Discogs** (via Wikipedia) e a imprensa. A lista proposta tem **7 álbuns de estúdio**. A contagem segue a classificação atual da Discografia PT — que rebaixou *Cesta Básica* e *Éramos 4* a compilações — e não as listas antigas, que chegavam a 8 ou 9 álbuns de estúdio; a divergência está registrada em "Fora da lista".

| # | Álbum | Ano | Selo | Natureza / nota |
|---|---|---|---|---|
| 1 | *Raimundos* | 1994 | Banguela | Estreia. Lançamento em 12/04/1994 (Discografia PT). **Divergência de data:** o Headbangers News data a estreia em 02/04/1994. Ouro (200 mil cópias). 45.º entre os 100 maiores discos da música brasileira (Rolling Stone Brasil, 2007) |
| 2 | *Lavô Tá Novo* | 1995 | WEA (Warner) | Lançamento em 03/11/1995. Produção de Mark Dearnley. Platina (500 mil cópias) |
| 3 | *Lapadas do Povo* | 1997 | WEA (Warner) | Lançamento em 27/10/1997. Gravado em Los Angeles, produção de Mark Dearnley. Ouro (208 mil cópias) |
| 4 | *Só no Forevis* | 1999 | WEA (Warner) | Lançamento em 27/05/1999. Disco mais vendido da banda (2 milhões de cópias). **Grafia:** "Forevis" (Discografia PT e cadastro atual); versões antigas da Wikipedia PT grafam "Forévis" |
| 5 | *Kavookavala* | 2002 | WEA (Warner) | Lançamento em 01/07/2002. Primeiro disco de inéditas da formação com Digão no vocal e Marquim na guitarra. Participação de Derrick Green (Sepultura) |
| 6 | *Cantigas de Roda* | 2014 | Independente | Lançamento oficial em 20/02/2014 (download digital em 05/02/2014). Financiado por crowdfunding no Catarse (mais de R$ 123 mil, meta de R$ 55 mil); produzido por Billy Graziadei (Biohazard), gravado no Firewater Studios, Los Angeles, em 2013 |
| 7 | *XXX* | 2025 | ONErpm | Lançamento em 21/05/2025. Primeiro álbum de inéditas em 11 anos (desde *Cantigas de Roda*) e primeiro com Jean Moura no baixo; 11 faixas inéditas. Título = duplo sentido: 30 anos de banda e o triplo X. **Edição DeluXXXe** lançada em 22/10/2025, com participações de Mike Muir (Suicidal Tendencies) e Zenilton |

**Correções ao cadastro atual (3 saem da lista de estúdio, 0 entram, 7 mantidos):**
- **Saem da lista de estúdio (3):** *Éramos 4* (2001) — **compilação** de material de acervo, não álbum de estúdio novo (ver "Fora da lista"); *O Embate do Século: Ultraje a Rigor vs. Raimundos* (2012) — **split** com o Ultraje a Rigor, não álbum solo de estúdio; *Cantigas de Garagem* (2014) — **ao vivo** em estúdio (Som Livre), não álbum de estúdio.
- **Não estava no cadastro e continua fora da lista de estúdio:** *Cesta Básica* (1996) — box/compilação (ver "Fora da lista"); registrar como compilação, não como estúdio.
- **Nenhum ano corrigido** entre os 7 mantidos: as datas do cadastro (1994, 1995, 1997, 1999, 2002, 2014, 2025) conferem com as fontes.
- Resultado: 10 itens atuais − 3 intrusos = **7 álbuns de estúdio**. A introdução atual da Wikipedia PT fala em "nove discos autorais" — conta *Cesta Básica* e *Éramos 4* como autorais; a tabela de discografia da mesma Wikipedia já os trata como compilação.

## Correções ao cadastro atual

Além da discografia, acima:
- **Texto vazio → texto de apresentação proposto** nesta entrega.
- **Instagram vazio → @raimundosrock**, confirmado (ver canais). **Nunca @raimundos** — é uma conta pessoal privada de outra pessoa.
- **Site: raimundos.com → raimundos.com.br** (ver canais).
- **YouTube mantido** (youtube.com/user/raimundosrock, canal oficial confirmado); **`youtube_canal` continua vazio** — o ID (UC…) não foi capturado (ver Pendências).
- **Estilos: entram forrocore e crossover thrash** (ver tabela).
- **Ativa: true — correto**, manter. Disco novo em 2025, turnê em 2026, turnê anunciada para 2027.
- **Integrantes — quatro correções:**
  - **Fred Castro: 1992–2020 → 1992–2007.** O cadastro erra o fim por 13 anos: Fred saiu em junho de 2007, junto com Alf (projeto Supergalo), e foi substituído por Caio.
  - **Alf Sá: 2003–2006 → 2002–2007** (Wikipedia EN; divergência com instantâneo antigo da PT registrada na Formação).
  - **Rodolfo Abrantes: 1987–2001 → 1987–1990; 1992–2001** (dois períodos, com o hiato 1990–1992).
  - **Canisso: 1987–2023 → 1987–1990; 1992–2002; 2007–2023** (três períodos; saiu em 2002, retornou em 2007; morte em 13/03/2023).
  - **Entram, porque faltavam:** **Marquim** (guitarra e backing vocal, 2001–presente), **Caio Cunha** (bateria e backing vocal, 2007–presente) e **Jean Moura** (baixo e backing vocal, 2023–presente; efetivo a partir de 2024 — divergência PT × EN).
  - **Digão:** refinar a função por período — bateria (1987–1990), backing vocal (1987–1990; 1992–2001), guitarra (1992–presente), vocal (2001–presente). Nome completo: Rodrigo Aguiar (Wikipedia EN).
- **Escala/selo:** nacional mantido; **selo continua vazio — sem "carreira internacional"**. Não é omissão: é a classificação já decidida em 09/12/2026 e confirmada pela análise abaixo.
- **Garimpo:** o slot `"raimundos"` em `src/_data/garimpo.json` **já tem 2 itens** (ver Produtos) — a vitrine não nasce do zero.

## Fora da lista de estúdio

Registrar à parte, não excluir do cadastro — são discos reais, só não são álbuns de estúdio da banda:
- **Box/compilação:** ***Cesta Básica* (1996, WEA)** — caixa com CD, história em quadrinhos (Angeli, contando "Puteiro em João Pessoa") e fita VHS; traz 3 músicas novas ("Infeliz Natal", "A Sua" e "Papeau Nuky Doe"), covers de Ramones e Sex Pistols, um remix de "Puteiro em João Pessoa" e faixas ao vivo do Hollywood Rock 1996. Ouro (200 mil cópias). **Divergência registrada:** as Wikipedias PT (versão antiga), DE, FR e IT o listam como álbum de estúdio; a Discografia PT atual o classifica como compilação — sigo a natureza de box/compilação e deixo a ressalva.
- **Compilação (material de acervo):** ***Éramos 4* (2001, WEA)** — lançado após a saída de Rodolfo para cumprir o contrato com a Warner: basicamente covers dos Ramones executados ao vivo no show de aniversário da rádio 89 FM (2000), com participação de **Marky Ramone**, ex-baterista dos Ramones, mais 3 faixas de estúdio resgatadas — a regravação de "Sanidade" (demo de 1992, com Digão no vocal) e dois covers. **Divergência registrada:** os artigos próprios da PT e da EN o chamam de "álbum de estúdio" (o sexto/sétimo); a Discografia PT atual o lista entre as compilações — sigo a natureza (ao vivo + resgate, sem material inédito de estúdio como projeto) e deixo a ressalva. **Divergência de data:** 15/09/2001 (infobox do artigo) × 11/10/2001 (tabela de compilações da Discografia PT) × outubro de 2001 (anúncio, no artigo da banda). Vendas: 100 mil cópias.
- **Split:** ***O Embate do Século: Ultraje a Rigor vs. Raimundos* (2012, Deck)** — as duas bandas regravam o repertório uma da outra; 5 mil cópias (Discografia Ultraje). **Divergência de data:** 10/07/2012 (Discografia dos Raimundos; Discografia do Ultraje) × 20/07/2012 (artigo dos Raimundos).
- **Ao vivo:** *MTV ao Vivo: Raimundos* (27/10/2000, WEA, 2×CD, gravado em maio de 2000 em Curitiba e São Paulo; 750 mil cópias, 2× Platina); *Roda Viva* (26/05/2011, ST2, DVD gravado no Kazebre Rock Bar, São Paulo; lançado no Bar Opinião, Porto Alegre); *Cantigas de Garagem* (24/11/2014, Som Livre, CD e DVD — *Cantigas de Roda* na íntegra, ao vivo em estúdio); *Raimundos Acústico* (2017, DVD gravado em Curitiba em 2016, com Fred, Ivete Sangalo, Alexandre Carlo e Marcão).
- **EP:** *Pt qQ cOizAh* (2005) — EP independente, disponibilizado gratuitamente na internet após o rompimento com a Warner.
- **Outras compilações:** *Warner 25 Anos* (2001), *Mais MTV Raimundos* (2005), *Nova Série* (2007).
- **Demo:** fita demo *Raimundos* (1993).
- **Tributo (não é disco da banda):** *Rumo ao Roda Viva* (2013) — CD-tributo organizado por fãs, com 15 faixas regravadas por bandas independentes, download gratuito.

## Canais oficiais e status dos perfis

Banda viva e ativa: os perfis abaixo são **oficiais e em uso**, não de legado.

| Canal | Valor | Status | Fonte |
|---|---|---|---|
| site | raimundos.com.br | **confirmado** | Lido em 10/12/2026: site ativo (WordPress) com feed do Instagram, logo, divulgação da turnê "As Mais Pedidas" 2027 e do álbum *XXX*; a Wikipedia PT o lista como página oficial. **Ressalva:** o cadastro traz raimundos.com, que também responde 200 — o conteúdo lido nesta sessão foi o do .com.br |
| instagram | **@raimundosrock** | **confirmado** | Conta **verificada**, lida via conector do Instagram em 10/12/2026: 553.748 seguidores, 2.293 posts, bio com os quatro integrantes (@digaoraimundos, @marquimraimundo, @caioraimundos, @jean.rmds), contato de shows (12) 98860-4447 e shows@raimundos.com.br, links para asmaispedidas.com.br e onerpm.link/xxx-deluxxxe. O site oficial embute o feed dessa conta |
| instagram (não usar) | @raimundos | **não é a banda** | Conta pessoal **privada** de um designer de interiores (234 seguidores), lida via conector em 10/12/2026 — **nunca exibir como canal da banda** |
| youtube | youtube.com/user/raimundosrock | **confirmado** | Página lida em 10/12/2026: "Canal Oficial dos Raimundos no Youtube"; vídeos mais vistos: "Mulher de Fases" part. Dinho Ouro Preto (Acústico, 50M), "Mulher de fases" (43M), "A mais pedida" feat. Érika Martins (18M). **Ressalva:** o ID do canal (UC…) não foi exibido na leitura — registrar quando a operação montar a página |
| spotify | artista `3CfJckVRuukdJSvK3r89yJ` | **confirmado** | Conferido via API do Spotify em 10/12/2026 — faixas mais ouvidas: "Mulher de fases" (≈239,5 milhões), "A mais pedida (feat. Érika Martins)" (≈71,6 milhões), "A Mais Pedida – Ao Vivo \| Acústico" (≈61,3 milhões), "Me lambe" (≈58,3 milhões), "Eu quero ver o oco" (≈50,6 milhões) |
| facebook | /raimundosrock | **não confirmado** | Citado nas descrições dos vídeos do próprio canal oficial no YouTube ("Facebook: /raimundosrock") — **não verificado nesta sessão; não exibir** até confirmação |
| bandcamp | — | **não localizado** | Cadastro atual vazio; nada a alterar |

## Palco

**setlist.fm:** artista **`4bd6c702`** — https://www.setlist.fm/setlists/raimundos-4bd6c702.html. São **1.457 shows documentados** entre 1988 e 2026 (contagem derivada do setlist.fm via What I've Heard, conferida em 10/12/2026), com 207 músicas tocadas e 14 turnês nomeadas; a página do artista registra **2.124 presenças marcadas por 1.250 usuários**. Músicas mais tocadas: "Mulher de fases" (251), "Eu quero ver o oco" (241), "Puteiro em João Pessoa" (241), "Palhas do coqueiro" (218) e "I Saw You Saying (That You Say That You Saw)" (211). Turnês nomeadas na plataforma: **RAM CAM CAM** (2024–2025), **Raimundos 30 Anos** (2024), **25 Anos** (2019–2020), **Acústico** (2017), **Sonic Highways World Tour** (2015 — abertura do Foo Fighters no Brasil), **Só No Forevis Tour** (2000), **Lapadas do Povo** (1997–1998) e **MTV ao Vivo Tour** (2001). A banda também toca covers no palco — Ramones ("Blitzkrieg Bop"), Sex Pistols e Sepultura ("Territory") aparecem nos setlists.

**Setlist de referência:** Fex Festival 2026, **Clube Atlético Aramaçan, Santo André (SP), 08/11/2026** — último show conhecido: Pela-saco · Esporrei na manivela · Mato véio · O pão da minha prima · Dia bonito (do *XXX*) · Pompem · I Saw You Saying (That You Say That You Saw) · Cuidado com esses cara aí · Me lambe · Mas vó · Palhas do coqueiro · Minha cunhada · (a exibição da plataforma trunca o restante). Link: https://www.setlist.fm/setlists/raimundos-4bd6c702.html

**Último show conhecido:** Fex Festival 2026, Clube Atlético Aramaçan, Santo André, **08/11/2026**. **Próximos shows:** turnê **"As Mais Pedidas" (2027)** — repertório escolhido pelo público, votação aberta em 18/11/2026 em asmaispedidas.com.br (23 músicas por voto); **Vibra Rock Brasil, Praça do Papa, Vitória (ES), 01/05/2027** — primeira atração confirmada, anunciada em 03/11/2026, com a turnê do álbum *XXX*.

**Shows no Brasil — a agenda de 2026 (turnê *XXX*):**

| Data | Local | Nota |
|---|---|---|
| 12/04/2026 | Cariacica (ES) | Abertura do Guns N' Roses — 7 shows da turnê brasileira do Guns em abril/2026 |
| 25/04/2026 | Estádio Olímpico do Pará (Mangueirão), Belém (PA) | Songkick |
| 30/06/2026 | Festival Jardins do Marquês, Oeiras, Portugal | **Fora do Brasil** — ver "Shows no exterior" |
| 02/08/2026 | Paço Municipal, Sorocaba (SP) | Festa Julina de Sorocaba 2026 |
| 23/08/2026 | Complexo da Usina Santa Bárbara, Santa Bárbara d'Oeste (SP) | Santa Bárbara Rock Fest 2026 (Palco Terra, 17h, turnê *XXX*) |
| 05/09/2026 | Classic Hall, Olinda (PE) | Rock n' Hall Festival 2026 |
| 07/11/2026 | Santo Rock Bar, Campinas (SP) | |
| 08/11/2026 | Clube Atlético Aramaçan, Santo André (SP) | Fex Festival 2026 — último show conhecido; setlist de referência (acima) |
| 2026 | João Rock, Ribeirão Preto (SP); Capital Moto Week, Brasília (DF); Planeta Atlântida 2026; Virada Cultural 2026, São Paulo (SP) | Registrados no setlist.fm sem data capturada nesta sessão |

Marcos de palco no Brasil: **Monsters of Rock 1994** e **Hollywood Rock**, ao lado de grupos clássicos como Motörhead e Iron Maiden; **M2000 Summer Concerts** (Santos, 80 mil pessoas, banda revelação); **Porão do Rock 2025** (Arena BRB Mané Garrincha, Brasília, 23–24/05/2025); **Rock in Rio 2022** (Palco Mundo, com o CPM 22); **Lollapalooza Brasil 2014**; **João Rock 2026** (setlist.fm).

**Shows no exterior (documentados):**

| Quando | Local | Nota |
|---|---|---|
| 30/06/2026 | Festival Jardins do Marquês, Oeiras, Portugal | Show confirmado (Songkick; Loudmemories) — o único show estrangeiro com data e local confirmados nesta sessão |
| sem data capturada | Espanha (1 show) | O Loudmemories (derivado do setlist.fm, 172 shows) conta 1 show na Espanha; local e data não foram capturados (ver Pendências) |
| a partir de 1995 | — | A Wikipedia PL afirma que "em 1995 começaram as turnês internacionais" e o Cancioneros repete que "as turnês também se tornaram internacionais" — **nenhuma data ou cidade estrangeira dos anos 1990 foi localizada em nenhuma fonte consultada** |
| 1997 e 2013 | Los Angeles, EUA | **Gravação, não show:** *Lapadas do Povo* (1997) e *Cantigas de Roda* (Firewater Studios, 2013) foram gravados em Los Angeles — não contam como turnê |

**Divergência de cobertura:** o Loudmemories conta 172 shows em **3 países** (Brasil 170, Portugal 1, Espanha 1); o What I've Heard, também derivado do setlist.fm, conta 1.457 shows em **6 países** — os dois agregadores cobrem o setlist.fm de forma diferente; os números de cada um estão citados com a fonte, não fundidos.

## Bancada (setups)

Os Raimundos não são um caso de "setup de guitarras com modelos documentados": **nenhum modelo específico de guitarra, baixo, bateria ou amplificador foi localizado em fonte confiável nesta sessão** — não cadastrar equipamento sem fonte (ver Pendências). O que está documentado:

| Item | Período | Fonte | Status |
|---|---|---|---|
| **Voz e guitarra — Digão** | guitarra 1992–presente; vocal 2001–presente | Wikipedia PT/EN | Documentado (função, não modelo) |
| **Guitarra — Marquim** | 2001–presente | Wikipedia PT/EN | Documentado (função, não modelo) |
| **Bateria — Fred Castro (1992–2007); Caio Cunha (2007–presente)** | — | Wikipedia PT/EN | Documentado (função, não modelo) |
| **Baixo — Canisso (1987–2002; 2007–2023); Alf Sá (2002–2007); Jean Moura (2023–presente)** | — | Wikipedia PT/EN | Documentado (função, não modelo) |
| **Bateria convidada — Marky Ramone** (ex-Ramones) | *Éramos 4* (2001), show da 89 FM | Wikipedia PT/EN | Documentado |
| **Participações em disco** — Derrick Green (Sepultura) em *Kavookavala*; **Sen Dog** (Cypress Hill) em "Dubmundos"; **Érika Martins** em "A mais pedida"; **Ivete Sangalo, Dinho Ouro Preto e Alexandre Carlo** no *Acústico* | 2002–2017 | Wikipedia PT; Discogs via Wikipedia; YouTube oficial | Documentado |
| **Produção** — Mark Dearnley (*Lavô Tá Novo*, *Lapadas do Povo*); **Billy Graziadei** (Biohazard, *Cantigas de Roda*, Firewater Studios, Los Angeles) | 1995–2014 | Wikipedia PT | Documentado |
| Modelos de guitarras, baixos, baterias e amplificadores de cada integrante | — | — | **Pendente** — sem fonte; não cadastrar |

## Curiosidades (com fonte)

1. **O nome é um trocadilho com Ramones** — e a banda começou como cover dos Ramones, antes de inventar o "forrocore" (Wikipedia PT/EN).
2. **A maior influência nordestina da banda é o forrozeiro Zenilton** — compositor de forró citado pelos integrantes como referência central; Zenilton voltou a gravar com eles na edição DeluXXXe de *XXX* (Wikipedia PT).
3. **O disco de estreia saiu pelo selo Banguela, criado pelos Titãs** (Wikipedia PT; Headbangers News).
4. **O disco de estreia é o 45.º entre os 100 maiores discos da música brasileira** (Rolling Stone Brasil, 2007) — o único da banda na lista (Consultoria do Rock).
5. ***Só no Forevis* (1999) vendeu 2 milhões de cópias** — o disco mais vendido da banda; o *MTV ao Vivo* (2000) é 2× Platina (Discografia dos Raimundos, Wikipedia PT).
6. **Oito fãs morreram num acidente durante a turnê de *Lapadas do Povo*** — a banda cancelou os shows e voltou ao palco dois meses depois (Wikipedia PT/EN/PL).
7. **Rodolfo saiu em 13/06/2001, depois de se converter ao neopentecostalismo** — e o baterista original Digão virou o vocalista (Wikipedia PT).
8. ***Éramos 4* (2001) nasceu de uma obrigação contratual** — sem material inédito, a banda montou o disco com o show-tributo aos Ramones com Marky Ramone e faixas resgatadas do acervo (Wikipedia PT).
9. ***Cantigas de Roda* (2014) foi pago pelos fãs** — crowdfunding no Catarse arrecadou mais de R$ 123 mil, contra uma meta de R$ 55 mil (Wikipedia PT).
10. **Canisso morreu em 13/03/2023, aos 57 anos, vítima de infarto, em Santana de Parnaíba (SP)** — e o último show dele foi em Santa Catarina, no fim de semana anterior (G1, 13/03/2023; Câmara de Santana de Parnaíba).
11. **O substituto de Canisso era o roadie da banda** — Jean Moura, que Canisso vinha ensaiando para eventuais substituições, estreou no baixo 12 dias depois da morte, em Cláudio (MG) (Wikipedia PT).
12. ***XXX* (2025) é o primeiro disco de inéditas em 11 anos** — e o título brinca com os 30 anos de banda e com o triplo X (Wikipedia PT).
13. **"Mulher de fases" tem ≈239,5 milhões de plays no Spotify** (10/12/2026) — é também a música mais tocada ao vivo da banda (251 setlists no setlist.fm).
14. **Em abril de 2026, abriram 7 shows da turnê brasileira do Guns N' Roses** (imprensa regional, 03/11/2026).
15. **O primeiro show foi num Réveillon, na casa de um amigo** — 31/12/1988, na casa de Gabriel Thomaz (Autoramas), em Brasília (Wikipedia PT/FR).

## Produtos (vitrine)

A vitrine dos Raimundos **já existe em parte** — o slot `"raimundos"` em `src/_data/garimpo.json` já tem **2 itens** (CD *Lavô tá novo*, edição especial 2026, e CD *Só No Forevis*, via Magalu). Sem nenhum preço manual — o preço vive dentro do `/p/<id>/`, nunca na página da banda. Prioridades para o garimpo (CD e vinil):
- **Essenciais de estúdio:** *Raimundos* (1994), *Lapadas do Povo* (1997), *Kavookavala* (2002), *Cantigas de Roda* (2014), *XXX* (2025, incluindo a edição DeluXXXe).
- **De nicho que o fã procura:** *Cesta Básica* (1996, box com CD + HQ do Angeli + VHS) — item de colecionador, bom "achado do lobo" se aparecer com procedência; *O Embate do Século* (2012, split com o Ultraje a Rigor).
- **Ao vivo:** *MTV ao Vivo* (2000, 2×CD) e *Raimundos Acústico* (2017, DVD/CD).
- **Atenção do garimpo:** a edição especial 2026 de *Lavô tá novo* já circula nas associadas — conferir se há edições especiais equivalentes dos demais discos da fase Warner. E vale a regra da casa: vendedores com denúncia de falsificação ficam fora da vitrine.

## Escala e o selo "carreira internacional" — análise

**Pedido expresso: registrar a classificação decidida pelo Evandro. Conclusão: NACIONAL, SEM o selo "carreira internacional" — e a apuração confirma a classificação que já está no arquivo `muse/entregas/2026-12-09-classificacao-bandas.csv` ("Raimundos; nacional; Brasil (Brasília); sucesso nacional dos anos 90 em diante, circuito por todo o país", sem selo).** Os Raimundos não estão entre os 11 nacionais com o selo decididos em 09/12/2026, e o registro de shows no exterior não sustenta incluí-los:

1. **O único show estrangeiro com data e local confirmados é de 2026.** Festival Jardins do Marquês, Oeiras, Portugal, 30/06/2026 (Songkick; Loudmemories). Um segundo show, na Espanha, aparece nas contagens derivadas do setlist.fm sem local nem data capturados.
2. **A afirmação de "turnês internacionais a partir de 1995" não se confirma em detalhe.** A Wikipedia PL e o Cancioneros repetem a frase, mas nenhuma fonte consultada nomeia uma cidade, uma casa ou uma data estrangeira dos anos 1990 — nem a Wikipedia PT, nem a EN, nem o setlist.fm nas páginas lidas. É uma afirmação sem lastro documental nesta sessão.
3. **Gravar fora não é tocar fora.** *Lapadas do Povo* (1997) e *Cantigas de Roda* (2013) foram gravados em Los Angeles — estúdio, não palco.
4. **O paralelo correto é o da Nação Zumbi, não o do Ratos de Porão.** A Nação Zumbi ficou nacional sem selo por decisão do Evandro em 09/12/2026 ("episódios internacionais pontuais, sem base fora — episódio pontual não muda a escala"); o Ratos de Porão tem o selo com turnês por Europa, Américas e Ásia desde os anos 1980 e turnê europeia de 15 shows em 7 países só em 2026. Os Raimundos estão no primeiro caso: um show em Portugal em 2026, um na Espanha sem data e uma frase sem lastro sobre 1995.
5. **A agenda atual é nacional — e a de 2027 também.** Turnê *XXX* pelo Brasil em 2026, turnê "As Mais Pedidas" em 2027 (votação no site brasileiro) e Vibra Rock Brasil em Vitória (01/05/2027).

**Manter: nacional, sem selo "carreira internacional".** Se o Evandro quiser rever a decisão, o fato novo que mudaria o quadro seria a documentação de uma turnê estrangeira dos anos 1990 (datas e cidades) — hoje inexistente nas fontes consultadas.

## Pendências

- **Foto oficial e logo:** regra da casa — foto real só da pasta "Awhuuu! · Capas" do Drive ou fornecida pelo Evandro; o site oficial (raimundos.com.br) tem material de divulgação e é o caminho natural para o press kit.
- **YouTube:** a URL legada (youtube.com/user/raimundosrock) está confirmada como canal oficial; o ID do canal (UC…) não foi exibido na leitura — registrar quando a operação montar a página.
- **Facebook:** /raimundosrock é citado nas descrições do próprio canal no YouTube, mas não foi verificado nesta sessão — **não exibir** até confirmação.
- **MusicBrainz / Wikidata:** MBID 1c80f885-e832-4b84-864b-5deeda6a1248 e Q474218 mantidos sem reconferência nesta sessão.
- **Setups de palco:** nenhum modelo de guitarra, baixo, bateria ou amplificador foi localizado em fonte confiável — não cadastrar sem fonte; vale uma passada em entrevistas/equipamentos (ex.: rig rundowns) numa próxima sessão.
- **Datas exatas a confirmar no setlist.fm:** o show na Espanha (país e data) e os shows de 2026 sem dia capturado (João Rock, Capital Moto Week, Planeta Atlântida, Virada Cultural).
- **Divergências registradas e não resolvidas:** data da estreia (12/04/1994 × 02/04/1994); data de *Éramos 4* (15/09/2001 × 11/10/2001); data de *O Embate do Século* (10/07/2012 × 20/07/2012); *Cantigas de Roda* (20/02/2014 oficial × 05/02/2014 digital); Alf Sá (2002–2007 × 2003–2006); Jean Moura (efetivo 2024 × desde 2023); cobertura estrangeira do setlist.fm (3 países × 6 países, conforme o agregador); local exato do acidente da turnê *Lapadas do Povo* (oito fãs mortos).
- **`playlist_spotify`:** não localizada nesta pesquisa — pendente (verificar se os Raimundos já figuram na playlist "Pesada" do Awhuuu! no Spotify).
- **Selo de *Raimundos Acústico* (2017):** não localizado nesta sessão — confirmar antes de publicar a tabela de "Fora da lista" com selo completo.
