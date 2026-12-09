# Cadastro completo — Parafuso Silvestre (Florianópolis, cena local)

Entrega do Muse, 09/12/2026. Prioridade 1 do inventário de bandas com pouca informação (`workspace/awhuuu/bandas/bandas-pouca-informacao.md`): a Parafuso Silvestre era a única das 81 bandas com `texto`, mas estava **sem discografia e sem integrantes** — e é a banda-modelo da **cena local** (escala decidida pelo Evandro em 09/12/2026). Esta entrega traz o cadastro completo proposto para a operação aplicar em `src/_data/bandas.json`, com fontes para cada campo.

Linha no formato da operação (FORMATOS.md):
`Parafuso Silvestre;Florianópolis;rock alternativo e psicodélico autoral;2013;https://www.instagram.com/parafusosilvestre/;https://linktr.ee/parafusosilvestre;UDESC, FCC, DAC/UFSC, Bandcamp da banda, Rifferama, Last.fm (ver Fontes)`

## Ficha proposta (campos do bandas.json)

| Campo | Valor proposto | Observação |
|---|---|---|
| nome | Parafuso Silvestre | já está |
| slug | parafuso-silvestre | já está |
| tipo | banda | já está |
| **escala** | **cena local** | campo novo da classificação entregue em 09/12 (`2026-12-09-classificacao-bandas.md`); banda de Florianópolis, fica no cadastro geral **e** entra na área Cena Local |
| pais | Brasil | já está |
| cidade | Florianópolis (SC) | já está |
| inicio | 2013 | já está — formada nos corredores do Ceart/UDESC |
| fim | (vazio — banda ativa) | já está |
| estilos | rock alternativo, rock psicodélico, rock progressivo | mantidos; a imprensa e a própria banda somam influências de pop e de trilhas sonoras (ver texto) |
| site | https://linktr.ee/parafusosilvestre | **novo** — não há site próprio localizado; o Linktree é a página oficial de links da banda (citado como canal oficial pela imprensa, ver Fontes) |
| instagram | https://www.instagram.com/parafusosilvestre/ | já está — confirmado |
| youtube | https://www.youtube.com/ParafusoSilvestre | já está — confirmado |
| youtube_canal | (vazio) | ID do canal não confirmado nesta pesquisa |
| spotify | https://open.spotify.com/artist/7qWggXLAZeipkkY6F63liz | **novo** — ID de artista confirmado via RecentMusic e Tunedex (bases de dados do Spotify) |
| bandcamp | https://parafusosilvestre.bandcamp.com | já está |
| musicbrainz | (vazio) | busca no MusicBrainz em 09/12/2026 não localizou cadastro da banda |
| wikidata | (vazio) | não localizado |
| ativa | true | já está — álbum novo em 2025 e agenda ativa |
| foto / foto_url / logo | (vazios) | fora do escopo desta pesquisa; seguem pendentes como nas demais bandas |

## Correção para a operação: o campo `cena`

Hoje a entrada está com `cena: "cena local"`. Isso mistura duas coisas: **`cena` é a linha editorial** do site (nas outras 80 bandas o campo traz a linha, ex.: "clássica"), e **"cena local" é a escala** da banda — que, pela entrega de classificação de 09/12, vai no **campo novo `escala`**. Correção proposta: `escala: "cena local"` e o campo `cena` volta a receber a linha editorial que a operação definir para a banda (não é "cena local").

## Integrantes (propostos, no formato do cadastro)

Formação atual — quarteto estável desde a fundação, confirmado por UDESC, FCC, Bandcamp e imprensa em todas as fases da banda:

| Nome | Função | Desde | Até |
|---|---|---|---|
| Taro Löcherbach | voz, guitarra | 2013 | (atual) |
| Juarez Mendonça Júnior | bateria, synths e samples | 2013 | (atual) |
| Julio Victor | guitarra, baixo | 2013 | (atual) |
| Bruno Arceno | guitarra, baixo | 2013 | (atual) |

Formação inicial:

| Nome | Função | Desde | Até |
|---|---|---|---|
| Guilherme de Moraes | teclados | 2013 | (ver observação) |

Observações:
- **Julio Victor** é o nome artístico de **Julio Victor Neves de Sousa** (créditos de composição nas plataformas — Deezer/Qobuz). Manter "Julio Victor" no campo nome, como a banda divulga.
- **Guilherme de Moraes** consta como tecladista na formação divulgada em 2013 (FCC/Teatro Ademir Rosa, quando a banda era um quinteto). A partir de 2017, todas as formações divulgadas (UDESC, DAC/UFSC, imprensa) são o quarteto acima. O ano de saída não está documentado nas fontes — por isso o "até" fica em aberto aqui; a operação decide se registra só a passagem de 2013.
- Os quatro integrantes são egressos/estudantes do curso de Música da UDESC, onde a banda nasceu.

Bloco pronto para o cadastro:

```json
"integrantes": [
  { "nome": "Taro Löcherbach", "funcao": "voz, guitarra", "desde": "2013", "ate": "" },
  { "nome": "Juarez Mendonça Júnior", "funcao": "bateria, synths e samples", "desde": "2013", "ate": "" },
  { "nome": "Julio Victor", "funcao": "guitarra, baixo", "desde": "2013", "ate": "" },
  { "nome": "Bruno Arceno", "funcao": "guitarra, baixo", "desde": "2013", "ate": "" },
  { "nome": "Guilherme de Moraes", "funcao": "teclados", "desde": "2013", "ate": "" }
]
```

## Discografia (proposta, no formato do cadastro)

Lançamentos principais (EPs, álbuns, registros ao vivo e trilha):

```json
"discografia": [
  { "titulo": "Contra o Corpo e Contra a Mente", "ano": "2017" },
  { "titulo": "Atos Mortos", "ano": "2018" },
  { "titulo": "Parafuso Silvestre (Acústico)", "ano": "2022" },
  { "titulo": "Antropofonia", "ano": "2022" },
  { "titulo": "Guarda-volumes", "ano": "2025" }
]
```

Detalhe de cada um:
- **Contra o Corpo e Contra a Mente** (EP, março/2017) — estreia em disco; 4 faixas; primeira parte de uma trilogia conceitual sobre uma pessoa perdida entre sonho e realidade, inspirada nas óperas rock (The Wall, Tommy). Entre os melhores EPs catarinenses de 2017 (Rifferama).
- **Atos Mortos** (EP, maio/2018) — segunda parte da trilogia; 3 faixas, cada uma com lyric video. Entre os melhores EPs de SC em 2018 (Rifferama). A terceira parte da trilogia foi anunciada para 2019, mas não saiu como EP — a banda seguiu em singles.
- **Parafuso Silvestre (Acústico)** (álbum ao vivo, maio/2022) — gravado em 29/03/2022 no Teatro Ademir Rosa (CIC), sem plateia, no período da pandemia; 8 músicas, em áudio e vídeo.
- **Antropofonia** (álbum ao vivo/sessão, 06/12/2022) — episódio da série Antropofonia (curso de Cinema da UFSC, TV UFSC, Covil Filmes), gravado em 10/07/2022 no Ceart/UDESC, com o artista visual Diego de Los Campos pintando ao vivo; inclui a então inédita "Um Tipo de Paz".
- **Guarda-volumes** (álbum de estúdio, 12/11/2025) — primeiro álbum de estúdio; 10 faixas; gravado no estúdio próprio da banda em Florianópolis com o produtor Rafael Pfleger; projeto executado via FCC com recursos da Política Nacional Aldir Blanc; precedido por seis singles (2024–2025); entre os melhores álbuns de SC em 2025 (Rifferama).

Singles e trilhas (para a operação decidir se entram na discografia ou ficam como registro complementar):
- **Tudo Que o Vento Afaga** (single, 2019) — lançado com clipe e o mini-doc "Diário de Estrada" (CIC, 26/06/2019); faixa gravada no estúdio Space Blues (São Paulo).
- **Desdentado** (single, 18/12/2019) — gravado no Estúdio Magic Place (nov/2019); saiu com clipe.
- **Mergulho** (single, 11/08/2020) — produzido remotamente na pandemia; primeira experiência da banda só com bateria eletrônica. (Imprensa de 2021 citou o single como de 2019; vale a data do Bandcamp da banda, 2020.)
- **Falar Pra Quê? — Ao Vivo no Festival Rifferama** (single ao vivo, 2021).
- **O Que Eles Querem? — Ao Vivo no Festival Rifferama** (single ao vivo, 2021) — feat. Maurício Peixoto.
- **Absurdo Feroz** (single, 18/11/2021) — mais pesado, influência do rock alternativo dos anos 90.
- **Isso Sempre Acontece [Trilha Sonora Parafuso Silvestre]** (trilha, 2022) — trilha original do curta-metragem "Isso sempre acontece", de Lara Koer (Prêmio Catarinense de Cinema 2019).
- **Um Tipo de Paz** (single, 08/11/2023) — a canção que estreou no Antropofonia (2022); entrou no Guarda-volumes.
- **Precisamente** (single, 18/07/2024) — abre a campanha do Guarda-volumes.
- **Combatendo Distrações** (single, 29/08/2024).
- **Outro Universo** (single, 03/10/2024).
- **Desastres Naturais** (single, 27/11/2024) — feat. Jean Mafra (parceria de composição).
- **Rarefeito — Trilha "Salva na Nuvem"** (trilha, 05/05/2025) — música da trilha sonora original do curta "Salva na Nuvem" (Prêmio Catarinense de Cinema / Lei Paulo Gustavo).
- **Spam Suspeito e as Possíveis Fraudes** (single, 28/07/2025).
- **O Inimigo** (single, 17/09/2025) — último single antes do álbum; esboço original anterior à própria banda.

Participação:
- **Festival de Bandas Camerata Florianópolis** (álbum ao vivo coletivo, 26/10/2022) — show de 16/02/2022 no Teatro Ademir Rosa com a Camerata Florianópolis; a Parafuso entra com "Desdentado", "Flor" e "Tudo Que o Vento Afaga" (dist. Tratore).

## Produtos

- **Nenhum disco físico (CD ou vinil) localizado à venda** — nem nas lojas associadas (Magalu, Shopee, Amazon, Mercado Livre), nem em lojas de discos, na pesquisa de 09/12/2026. Coerente com a escala cena local: a banda é independente e distribui digital.
- **Venda digital no Bandcamp**: os 7 lançamentos da página da banda estão à venda em download (a discografia digital completa sai por US$ 26,10 no Bandcamp).
- **Distribuição digital**: Tratore (os lançamentos saem como "Parafuso Silvestre [dist. Tratore]").
- **Merch pontual**: em julho/2021 a banda fez crowdfunding na Benfeitoria (para gravar duas músicas inéditas, um clipe em animação e produtos) com recompensas produzidas com artistas locais — ilustrações inspiradas nas músicas estampadas nos produtos. Não é venda contínua em loja.
- **Fomento**: o Guarda-volumes foi executado com recursos públicos (FCC / Política Nacional Aldir Blanc) — registro de trajetória, não produto.

## Texto de apresentação proposto

O `texto` atual do cadastro é a versão curta ("Quarteto de Florianópolis nascido em 2013 no curso de Música da UDESC…"). Proponho substituir pela versão ampliada abaixo, no mesmo padrão, escrita só a partir das fontes:

> Quarteto de rock alternativo de Florianópolis, nascido em 2013 nos corredores do Centro de Artes (Ceart) da UDESC, do encontro de estudantes do curso de Música. Nas letras em português de Taro Löcherbach e nos arranjos cheios de camadas, a banda mistura guitarras, sintetizadores, samples e beats a influências do pop, das trilhas sonoras de cinema e games e da música brasileira — Julio Victor e Bruno Arceno se revezam entre a guitarra e o baixo, e Juarez Mendonça Júnior comanda a bateria, os synths e os samples.
>
> A estreia em disco foi o EP Contra o Corpo e Contra a Mente (2017), primeira parte de uma trilogia conceitual sobre uma pessoa perdida entre sonho e realidade, seguida pelo EP Atos Mortos (2018) e por uma série de singles. Em 2022, o grupo tocou com a Camerata Florianópolis, gravou um álbum acústico no Teatro Ademir Rosa, fez a trilha do curta "Isso sempre acontece" e estrelou um episódio da série Antropofonia, lançado também como álbum. O primeiro álbum de estúdio, Guarda-volumes (2025), resgata rascunhos de mais de uma década em dez faixas de som mais pop e direto — sem abandonar as letras imagéticas que são a marca da banda. É a banda-modelo da cena local de Florianópolis no Awhuuu!: trajetória construída na cidade, nos palcos da universidade e nos festivais catarinenses.

## Fontes

Formação, origem e trajetória:
- UDESC — "Parafuso Silvestre sobe ao palco externo do Misturada Musical da Udesc nesta quinta": https://www.udesc.br/noticia/parafuso_silvestre_sobe_ao_palco_externo_do_misturada_musical_da_udesc_nesta_quinta
- UDESC — "Quarto Festival de Bandas da Udesc será realizado em 28 de junho, no CIC": https://www.udesc.br/noticia/quarto_festival_de_bandas_da_udesc__sera_realizado_em_28_de_junho__no_cic
- DAC/UFSC — Projeto 12:30 recebe a banda Parafuso Silvestre (história, EP e bios dos integrantes): https://dac.ufsc.br/2017/08/page/2/
- FCC — Teatro Ademir Rosa (formação de 2013, com Guilherme de Moraes nos teclados): https://www.cultura.sc.gov.br/noticias/1436-tar-teatro-ademir-rosa?start=495
- FCC — Camerata Florianópolis, Festival de Bandas (16/02/2022): https://cultura.sc.gov.br/programacao/1461-camerata-florianopolis-festival-de-bandas?date=2022-02-16-20-30
- FCC — lançamento do clipe e single "Tudo Que o Vento Afaga" (trilogia, EPs): https://www.cultura.sc.gov.br/programacao/822-lancamento-do-videoclipe-e-single-da-musica-tudo-que-o-vento-afaga-da-banda-parafuso-silvestre
- FCC — episódio Antropofonia da banda (MIS): https://www.cultura.sc.gov.br/noticias/1417-noticias-mis?start=105

Discografia e lançamentos:
- Bandcamp oficial da banda (discografia, datas e fichas dos lançamentos): https://parafusosilvestre.bandcamp.com/music — ver também as páginas de "Desdentado" (18/12/2019) e "Mergulho" (11/08/2020)
- Rifferama — "Os melhores EPs lançados em Santa Catarina em 2018" (Atos Mortos): https://rifferama.com/os-melhores-eps-lancados-em-santa-catarina-em-2018/
- Rifferama — "'Guarda-volumes' é o baú de vontades da Parafuso Silvestre" (álbum, 12/11/2025, ficha técnica): https://rifferama.com/guarda-volumes-e-o-bau-de-vontades-da-parafuso-silvestre/
- Rifferama — "Parafuso Silvestre divulga último single de 'Guarda-volumes'" (campanha de singles, Aldir Blanc): https://rifferama.com/parafuso-silvestre-divulga-ultimo-single-de-guarda-volumes/
- Rifferama — "Parafuso Silvestre apresenta quatro shows do DVD acústico" (acústico de 2022 e trajetória): https://rifferama.com/parafuso-silvestre-apresenta-quatro-shows-do-dvd-acustico/
- Rifferama — "Parafuso Silvestre estrela episódio do projeto Antropofonia": https://rifferama.com/parafuso-silvestre-estrela-episodio-do-projeto-antropofonia/
- Rifferama — "Parafuso Silvestre grava trilha sonora para curta-metragem" ("Isso sempre acontece"): http://rifferama.com/parafuso-silvestre-grava-trilha-sonora-para-curta-metragem/
- Deezer — "Absurdo Feroz" (data de lançamento 18/11/2021): https://www.deezer.com/en/album/268980002
- Spotify (via RecentMusic e Tunedex, que espelham os dados do Spotify — ID do artista e datas): https://recentmusic.com/artist/7qWggXLAZeipkkY6F63liz/ e https://tunedex.routenote.com/artist/parafuso-silvestre-7qWggXLAZeipkkY6F63liz
- YouTube — curta "Salva na Nuvem" (trilha sonora original da Parafuso Silvestre, música "Rarefeito"): https://www.youtube.com/watch?v=QQfe-dIz8rw

Links oficiais e produtos:
- Ambrosia — "Visceral e fantástico: ouça o novo single da Parafuso Silvestre" (single Absurdo Feroz e canais oficiais: Linktree, YouTube, Instagram, Bandcamp): https://ambrosia.com.br/musica/visceral-e-fantastico-ouca-o-novo-single-da-parafuso-silvestre/
- A Capivara Deu Cria — "Última semana de crowdfunding da Parafuso Silvestre" (Benfeitoria, produtos com artistas locais, discografia até 2021): https://acapivaradeucria.com.br/2021/07/28/ultima-semana-de-crowdfunding-da-parafuso-silvestre/
- Last.fm — biografia da banda: https://www.last.fm/music/Parafuso+Silvestre/+wiki
- MusicBrainz — busca por artista sem cadastro da banda (consulta em 09/12/2026): https://musicbrainz.org/search?query=Parafuso+Silvestre&type=artist&method=indexed
