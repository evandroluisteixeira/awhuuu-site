# Classificação das bandas por escala — cena local, nacional, internacional

Entrega do Muse, 09/12/2026. Decisão do Evandro (09/12/2026): as bandas do cadastro precisam ser diferenciadas entre **cena local**, **nacional** e **internacional**, julgando pela **trajetória** e pelos **produtos** — não só pela origem. A lista completa, banda a banda, está em `muse/entregas/2026-12-09-classificacao-bandas.csv` (formato `banda;escala;justificativa resumida`).

Resultado sobre as 81 bandas de `src/_data/bandas.json`: **62 internacional, 18 nacional, 1 cena local**.

## Os critérios

**Trajetória** (o que pesa mais):
- cidade-base e onde a banda toca de fato: circuito de casas da própria cidade/região, turnês pelo país ou turnês fora do país;
- tempo de estrada e regularidade: episódio isolado não muda a escala; vale o que é sustentado ao longo da carreira;
- presença em mídia: imprensa local/regional, mídia nacional ou mídia e público fora do país.

**Produtos**:
- tem produtos à venda nas lojas associadas / vitrine no site;
- lançamentos físicos com distribuição nacional (gravadora ou distribuição ampla no país);
- ou só lançamento independente, tiragem local, streaming e Bandcamp.

### As três escalas

- **Cena local** — base e circuito numa cidade ou região metropolitana (no nosso caso, a Grande Florianópolis e as cenas que formos mapeando). Shows majoritariamente locais/regionais, mídia local, produtos independentes ou só digitais quando existem. É a escala da **Parafuso Silvestre**: dimensão diferente das outras bandas do cadastro.
- **Nacional** — carreira consolidada no país inteiro: turnês e circuito nacional, discos com distribuição nacional, presença em mídia nacional. Episódios fora do país (um festival, uma turnê curta) não mudam a escala.
- **Internacional** — carreira fora do país de origem de forma sustentada: turnês internacionais recorrentes, lançamentos e distribuição internacionais, público e mídia fora. Vale para a banda estrangeira consagrada e para a brasileira com carreira lá fora (Sepultura é o caso clássico).

### Quando a banda está nos dois mundos

- A escala é **uma só**: a maior alcançada de forma sustentada. Mas a **presença** pode ser em mais de uma área do site.
- Banda **local com produto em loja nacional** continua cena local — o produto entra na vitrine e no garimpo normalmente; o que manda é onde a banda toca e constrói público. (É o caminho natural das bandas da cena de Florianópolis quando começarem a vender.)
- Banda **nacional ou internacional com base numa cidade mapeada** aparece também na página da cena dessa cidade, num bloco do tipo "daqui para o mundo" — **sem** virar cena local.
- Banda **estrangeira** entra sempre como internacional, mesmo a de nicho: a cena local dela é fora do Brasil e não é a nossa área de Cena Local.
- Artista histórico já falecido é classificado pela trajetória e pelo legado/distribuição do catálogo, não por shows atuais.

## Como a operação aplica

1. **Cadastro (`bandas.json`)**: campo novo `escala`, com os valores `local`, `nacional`, `internacional`, preenchido a partir do CSV desta entrega. Atenção: o campo `cena` atual é a linha editorial (clássica etc.) e **não** é a escala — hoje a Parafuso Silvestre está com `cena: "cena local"`, o que mistura as duas coisas; a escala dela vai para o campo novo.
2. **Página da banda**: selo com a escala. Na banda de escala local, link direto para a página da cena da cidade dela; na banda nacional/internacional de cidade mapeada, o bloco "daqui para o mundo" na cena.
3. **Área Cena Local**: lista, por cidade, as bandas com `escala = local` daquela cidade, junto das casas — é lá que a Parafuso Silvestre entra, além de continuar no cadastro geral. As 20 bandas da cena de Florianópolis entregues hoje (`2026-12-09-bandas-florianopolis.csv`) são cena local por definição e entram na área quando forem cadastradas.
4. **Mapa**: filtro por escala — cena local mostra casas e bandas locais da cidade; nacional/internacional mostram a origem das bandas.
5. **Agenda/Bonde**: show de banda local ganha destaque na página da cena da cidade onde ela toca.

## Casos de fronteira — para decisão do Evandro

Classifiquei pela regra (trajetória sustentada + produtos), mas estes merecem o seu martelo, porque no imaginário do site eles também são "nossos":

- **Brasileiras classificadas internacional**: Angra, Crypta, Nervosa e Ratos de Porão têm turnês internacionais recorrentes e selos/distribuição fora (o Ratos, por exemplo, faz turnê europeia de 15 shows em 7 países em 2026); Sepultura é o caso fora de dúvida. Os Mutantes, Tom Zé e Gilberto Gil entram como internacional por culto, selos e turnês fora ao longo de décadas. Se preferir, elas podem aparecer como **nacional com selo de carreira internacional** — a classificação muda a vitrine, não os fatos.
- **Nação Zumbi — nacional**: carreira nacional consolidada, com festivais e turnês pontuais fora. Se os episódios internacionais pesarem mais para você, ela sobe para internacional.
- **Dazaranha** (ainda não está no `bandas.json`; está na entrega da cena de Florianópolis): 30+ anos, é a maior banda autoral de SC e tem reconhecimento fora do estado, mas o circuito é centrado em SC. Quando for cadastrada, vale decidir: cena local (Grande Florianópolis) com destaque, ou nacional.
- **Estrangeiras de nicho** (Alien Weaponry, The Warning, Against Me!, Fishbone): internacional pela trajetória, embora vendam pouco no Brasil — a escala mede trajetória e produtos, não venda local.

## Fontes e base

Cadastro atual (`src/_data/bandas.json`: origem, cidade, período, discografia) e vitrines do site (Beatles, Kiss, Led Zeppelin, Nirvana, Ozzy, Queen e Raul Seixas têm vitrine própria). Conferências rápidas com fonte onde o cadastro não bastava: Arandu Arakuaa (Wikipedia pt/en; O Globo, "Metal de índio", 14/12/2016 — shows só em festivais brasileiros, Europa era plano) e Ratos de Porão (Wikipedia pt/en; setlist.fm — turnês por Europa, Américas e Ásia). Para as estrangeiras consagradas e as brasileiras de carreira conhecida, a justificativa é direta, a partir do cadastro e da trajetória pública.
