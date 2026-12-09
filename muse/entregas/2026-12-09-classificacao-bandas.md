# Classificação das bandas por escala — cena local, nacional, internacional

Entrega do Muse, 09/12/2026. Decisão do Evandro (09/12/2026): as bandas do cadastro precisam ser diferenciadas entre **cena local**, **nacional** e **internacional**, julgando pela **trajetória** e pelos **produtos** — não só pela origem. A lista completa, banda a banda, está em `muse/entregas/2026-12-09-classificacao-bandas.csv` (formato `banda;escala;justificativa resumida`).

Resultado sobre as 81 bandas de `src/_data/bandas.json`, já com as decisões do Evandro sobre os casos de fronteira (09/12/2026, detalhadas no fim deste documento): **54 internacional, 26 nacional, 1 cena local**. A conta: internacional são só as 54 estrangeiras (4 delas com o selo **independente**); nacional são as 18 de antes mais 8 brasileiras com o selo **carreira internacional** (Sepultura, Angra, Crypta, Nervosa, Ratos de Porão, Os Mutantes, Gilberto Gil e Tom Zé — este pelo legado, ver "Casos de fronteira"); cena local é a Parafuso Silvestre — e a Dazaranha já está decidida como cena local para quando for cadastrada.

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
- **Nacional** — carreira consolidada no país inteiro: turnês e circuito nacional, discos com distribuição nacional, presença em mídia nacional. Episódios fora do país (um festival, uma turnê curta) não mudam a escala. É também a escala da banda brasileira com carreira lá fora, que carrega o selo **carreira internacional** (ver "Os selos").
- **Internacional** — carreira fora do país de origem de forma sustentada: turnês internacionais recorrentes, lançamentos e distribuição internacionais, público e mídia fora. No cadastro atual, depois das decisões de 09/12/2026, é a escala das bandas **estrangeiras** (a brasileira com agenda no exterior virou nacional com selo — e o Tom Zé também, pelo legado; ver "Casos de fronteira").

### Os selos

A escala diz onde a banda está; o **selo** marca o caso especial sem mudar a escala:

- **carreira internacional** — para a banda **brasileira** de escala **nacional** que tem **agenda de shows no exterior confirmada**. Era o antigo grupo das "brasileiras classificadas internacional": Sepultura, Angra, Crypta, Nervosa, Ratos de Porão, Os Mutantes, Gilberto Gil e Tom Zé. A vitrine e a página mostram o selo; a escala continua nacional. A regra geral é o selo só entrar com agenda fora confirmável — a única exceção é o Tom Zé, que ganhou o selo **pelo legado**, por decisão direta do Evandro (ver "Casos de fronteira").
- **independente** — para a banda **estrangeira** de escala **internacional** que é **de nicho/independente**: trajetória internacional real, mas circuito independente e pouca venda no Brasil. Hoje: Alien Weaponry, The Warning, Against Me! e Fishbone. O nome do selo foi sugestão do Evandro ("independente ou o que calhar") e pode ser trocado sem mexer na classificação.

### Quando a banda está nos dois mundos

- A escala é **uma só**: a maior alcançada de forma sustentada. Mas a **presença** pode ser em mais de uma área do site.
- Banda **local com produto em loja nacional** continua cena local — o produto entra na vitrine e no garimpo normalmente; o que manda é onde a banda toca e constrói público. (É o caminho natural das bandas da cena de Florianópolis quando começarem a vender.)
- Banda **nacional ou internacional com base numa cidade mapeada** aparece também na página da cena dessa cidade, num bloco do tipo "daqui para o mundo" — **sem** virar cena local.
- Banda **estrangeira** entra sempre como internacional, mesmo a de nicho: a cena local dela é fora do Brasil e não é a nossa área de Cena Local. A de nicho recebe o selo **independente**.
- Banda **brasileira com agenda de shows no exterior** não sobe para internacional: fica **nacional com o selo carreira internacional**. Episódio internacional pontual (um festival, uma turnê curta isolada) não gera nem selo — a banda segue nacional pura (é o caso da Nação Zumbi).
- Artista histórico já falecido é classificado pela trajetória e pelo legado/distribuição do catálogo, não por shows atuais.

## Como a operação aplica

1. **Cadastro (`bandas.json`)**: campo novo `escala`, com os valores `local`, `nacional`, `internacional`, preenchido a partir do CSV desta entrega; e campo opcional `selo`, com os valores `carreira internacional` ou `independente`, para os casos marcados no CSV. Atenção: o campo `cena` atual é a linha editorial (clássica etc.) e **não** é a escala — hoje a Parafuso Silvestre está com `cena: "cena local"`, o que mistura as duas coisas; a escala dela vai para o campo novo.
2. **Página da banda**: selo com a escala — e, quando houver, o selo especial (carreira internacional / independente) ao lado. Na banda de escala local, link direto para a página da cena da cidade dela; na banda nacional/internacional de cidade mapeada, o bloco "daqui para o mundo" na cena.
3. **Área Cena Local**: lista, por cidade, as bandas com `escala = local` daquela cidade, junto das casas — é lá que a Parafuso Silvestre entra, além de continuar no cadastro geral. As 20 bandas da cena de Florianópolis entregues hoje (`2026-12-09-bandas-florianopolis.csv`) são cena local por definição e entram na área quando forem cadastradas.
4. **Mapa**: filtro por escala — cena local mostra casas e bandas locais da cidade; nacional/internacional mostram a origem das bandas.
5. **Agenda/Bonde**: show de banda local ganha destaque na página da cena da cidade onde ela toca.

## Casos de fronteira — decisões do Evandro (09/12/2026)

Os quatro casos foram decididos pelo Evandro em 09/12/2026 e já estão aplicados no CSV:

1. **Brasileiras com agenda no exterior → nacional com selo "carreira internacional".** Angra, Crypta, Nervosa e Ratos de Porão têm turnês internacionais recorrentes e selos/distribuição fora (o Ratos faz turnê europeia de 15 shows em 7 países em 2026; a Crypta tem agenda na Europa e na América do Norte em 2026); Sepultura está na turnê mundial de despedida, com datas na América do Norte, Europa e Austrália até agosto/2026; Os Mutantes fizeram turnês recorrentes por EUA e Europa em 2023–2025; Gilberto Gil tem a turnê Tempo Rei com Buenos Aires e Santiago (2025) e mini-turnê europeia anunciada para abril/2026. As sete com agenda confirmada viraram **nacional** com o selo **carreira internacional** — e o Tom Zé, a oitava do grupo, foi resolvido pelo Evandro no mesmo dia (subitem abaixo), totalizando oito nacionais com selo. A classificação muda a vitrine, não os fatos.
   - **Tom Zé — resolvido pelo Evandro (09/12/2026).** Ele estava no grupo das oito, mas a checagem de 09/12 não encontrou agenda no exterior confirmável hoje: a agenda recente dele é só no Brasil (shows em São Paulo, Rio e Florianópolis em 2025–2026, aos 89–90 anos), e as turnês fora do país são históricas (anos 90, pelo selo Luaka Bop; turnê europeia de 2005). O Evandro decidiu na hora: **pelo legado**, ele entra como **nacional com o selo carreira internacional**. Fica registrada a exceção: é o único caso em que o selo entra sem agenda atual no exterior.
2. **Nação Zumbi — mantém nacional, sem selo.** Decisão do Evandro: os episódios internacionais são pontuais (festivais e turnês curtas fora), e episódio pontual não muda a escala nem gera selo.
3. **Dazaranha — cena local.** Decisão do Evandro: embora seja a maior banda autoral de SC, faz poucos shows pelo Brasil e o circuito é centrado no estado — quando for cadastrada no `bandas.json` (hoje ela só está na entrega da cena de Florianópolis, `2026-12-09-bandas-florianopolis.csv`), entra como **cena local** (Grande Florianópolis), no cadastro geral e na área Cena Local, como a Parafuso Silvestre.
4. **Estrangeiras de nicho — internacional com selo "independente".** Alien Weaponry, The Warning, Against Me! e Fishbone continuam **internacional** pela trajetória, agora com o selo **independente**, que marca o internacional de nicho/independente (circuito independente, pouca venda no Brasil). O nome do selo foi deixado aberto pelo Evandro ("independente ou o que calhar") — trocar o nome não muda a classificação.

## Fontes e base

Cadastro atual (`src/_data/bandas.json`: origem, cidade, período, discografia) e vitrines do site (Beatles, Kiss, Led Zeppelin, Nirvana, Ozzy, Queen e Raul Seixas têm vitrine própria). Conferências rápidas com fonte onde o cadastro não bastava: Arandu Arakuaa (Wikipedia pt/en; O Globo, "Metal de índio", 14/12/2016 — shows só em festivais brasileiros, Europa era plano) e Ratos de Porão (Wikipedia pt/en; setlist.fm — turnês por Europa, Américas e Ásia). Para as estrangeiras consagradas e as brasileiras de carreira conhecida, a justificativa é direta, a partir do cadastro e da trajetória pública.

Checagem de agenda no exterior (09/12/2026), feita para aplicar a regra do selo: Sepultura (datas oficiais da turnê Celebrating Life Through Death — América do Norte, Europa e Austrália até agosto/2026), Crypta (turnê europeia jun–ago/2026 e norte-americana out–nov/2026, via Concert Archives/Last.fm), Os Mutantes (histórico de shows 2023–2025 nos EUA e na Europa, via Concert Archives), Gilberto Gil (Buenos Aires 31/10/2025 e Santiago 04/11/2025 na turnê Tempo Rei; mini-turnê europeia anunciada para abril/2026, com show no Coliseu do Porto em 10/04/2026) e Tom Zé (agenda 2025–2026 só no Brasil — Sesc Itaquera, Circo Voador, Festival Saravá em Florianópolis; turnês fora históricas, anos 90–2005, via Dicionário Cravo Albin da MPB e Bandsintown).
