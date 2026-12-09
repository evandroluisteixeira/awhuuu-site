# Modelo v2 da página de banda — o hub da banda (e esqueleto da página de casa de show)

**Spec do Muse, 09/12/2026, a partir da direção do Evandro do mesmo dia.**
Para a operação desenhar e montar. Nada muda no site com este arquivo.
Substitui e amplia o rascunho `workspace/awhuuu/bandas/modelo-pagina-banda.md` (v1, ambiente do Muse).

## A ideia (direção do Evandro)

A página da banda deixa de ser uma ficha e vira um **hub**: o lugar que conecta
tudo o que gira em torno da banda dentro do Awhuuu! — **coisas para vender e
coisas para descobrir**. Quem chega por uma matéria, uma Pedrada, um Achado ou
um show da agenda cai na página e encontra, num só lugar: o que comprar, a
história, os discos, os shows, os setlists, os setups dos instrumentos e a
comunidade (perfis oficiais, fã-clubes, tributos). Cada bloco existe para
levar a um próximo passo: comprar, ouvir, ir ao show, tocar junto, seguir a banda.

Vale o mesmo desenho, adaptado, para as **casas de show** (seção 5), e o
mapeamento cresce aos poucos até nível global (seção 6).

## 1. O que existe hoje (diagnóstico rápido)

Conferido em 09/12/2026 na página viva do Iron Maiden e nos dados do repo:

- `src/_data/bandas.json` já é rico: nome, slug, cidade, país, início/fim,
  ativa, estilos, integrantes (função e período), discografia (título + ano),
  site, Instagram, YouTube, Spotify, Bandcamp, MusicBrainz, Wikidata, campos
  de foto e de logo. 81 bandas no cadastro (o The Doors está entrando).
- O template atual já mostra: logo (a maioria das bandas não tem `foto`
  preenchida — o Maiden abre com o logo, não com foto), Garimpo do lobo,
  ficha (formação/origem), linha do tempo de integrantes e discos, próximos
  shows, vídeos do canal oficial, matérias e links oficiais.
- `src/_data/perfis.json` hoje é um mapa simples nome → @ do Instagram, usado
  pelo robô do Último Bonde para marcar casas, bandas e produtoras na legenda.
  A regra escrita no próprio arquivo: "Só cadastre @ conferido".
- `src/_data/casas.json` tem 38 casas com nome, cidade, UF, subgênero,
  Instagram, contato e endereço — sem foto, sem coordenadas, sem lenda local.
- O que falta para o hub: foto oficial com os integrantes no cabeçalho,
  bandeira do país, selo de escala visível, blocos de descoberta (setlists,
  turnês, setups), comunidade organizada e um sistema de marcação de perfis
  com status de conferência.

## 2. Cabeçalho da página de banda

Ordem e conteúdo do topo da página:

1. **Foto oficial da banda, com os integrantes** — imagem larga de abertura
   (hero), a banda inteira sempre que possível.
   - **REGRA DA FOTO (explícita, sem exceção): foto real de artista só vem da
     pasta "Awhuuu! · Capas" do Google Drive ou de arquivo fornecido pelo
     Evandro.** Nada de foto buscada em buscador, rede social ou banco de
     imagem para retratar a banda. Sem foto nessas condições, o cabeçalho usa
     o logo (como hoje) ou a capa de um disco — nunca uma foto de origem livre.
   - O cadastro indica a foto pelo campo `foto_oficial` (seção 7): nome do
     arquivo na pasta do Drive ou "a conseguir com o Evandro".
   - Crédito da foto registrado e exibido (`foto_credito`, que já existe).
2. **Nome da banda** em destaque, no padrão visual da casa.
3. **Bandeira do país** ao lado do nome, derivada do campo novo `pais_iso`
   (código ISO do país de origem; o campo `pais` atual guarda o nome).
4. **Cidade de origem** (campo `cidade` atual; ex.: "Leyton, Inglaterra").
5. **Anos de atividade** (`inicio`–`fim` ou "até hoje", campo `ativa`).
6. **Estilos** (campo `estilos` atual) como etiquetas.
7. **Selo de escala** — o selo visual da classificação entregue em 09/12:
   `escala` = cena local | nacional | internacional; quando houver, o selo
   adicional (`selo` = carreira internacional | independente). É campo novo,
   distinto do campo `cena`, que é linha editorial e continua existindo.
8. Atalhos do hub logo abaixo do cabeçalho (âncoras): Comprar · Descobrir ·
   Palco · Bancada · Comunidade.

## 3. Os blocos do hub (nesta ordem)

### 3.1 Comprar
- **Garimpo do lobo da banda** — só os discos daquela banda (é o comportamento
  esperado já registrado no pedido de correção do bug de 09/12: a seção mostra
  `garimpo.bandas[<id da banda>]`).
- **Discografia que vende**: cada disco de estúdio com capa original do álbum
  e botão para `awhuuu.com.br/p/<id>/` quando o produto existir; disco sem
  produto aparece sem botão, marcado "ainda não garimpado", e entra na fila
  de garimpo. Preço nunca na página da banda — preço só dentro de `/p/`.
- **Vitrine da banda** (quando existir, como nas 7 bandas que já têm) e
  **mais produtos ligados**: livros, merch e equipamento associados à banda,
  sempre por `/p/<id>/` existente. Nada de catálogo genérico.

### 3.2 Descobrir
- **A história** — o campo `texto` (2 a 4 parágrafos, voz da casa, com
  fontes), hoje vazio na maioria das bandas; as entregas de cadastro do Muse
  já o trazem (lote das pioneiras, Parafuso Silvestre).
- **Discografia completa** — a lista atual (título + ano), que alimenta o
  bloco Comprar.
- **Curiosidades** — 3 a 5 fatos checados, cada um com fonte (campo
  `curiosidades`: {fato, fonte}).
- **Linha do tempo** — a visualização atual de integrantes e discos continua,
  aqui ou junto da formação.
- **No Awhuuu!** — matérias, Pedradas e Achados da banda (já existe).
- **Ver e ouvir** — vídeos do canal oficial (já existe) e playlist do Spotify
  embutida quando houver (campo `playlist_spotify`).

### 3.3 Palco
- **Próximos shows** — da agenda, como hoje.
- **Setlists** — link da banda no **setlist.fm** (campo `setlistfm`) e, quando
  houver show recente relevante, o último setlist com data, cidade e fonte
  (setlist.fm). Sempre link externo com crédito; setlist não é conteúdo
  copiado para dentro da página sem fonte.
- **Turnês marcantes** — lista curta e curada (campo `turnes_marcantes`:
  {nome, anos, nota, fonte}): a turnê histórica, a primeira passagem pelo
  Brasil, a turnê atual. 2 a 4 por banda, com fonte.

### 3.4 Bancada (setups e regulagens)
- **Setup por integrante** (campo `setups`: {integrante, instrumento,
  equipamento, regulagem, fonte}): guitarra/baixo/bateria/teclado e voz —
  modelo do instrumento, amplificador, pedais e regulagens conhecidas
  (afinação, calibre de cordas, captação), sempre com a fonte da afirmação
  (entrevista, Equipboard, site oficial da marca).
- É bloco de descoberta para quem toca: link externo para a fonte completa;
  a página resume o essencial conferido, não copia artigo de terceiros.

### 3.5 Comunidade
- **Perfis oficiais da banda** nas redes — exibidos a partir do sistema de
  marcação da seção 4 (só perfil com status **confirmado** aparece como
  oficial).
- **Comunidades ligadas** (campo `comunidades`: {nome, tipo, url, fonte}) —
  fã-clubes oficiais ou reconhecidos, grupos e páginas de fãs relevantes,
  marcados como comunidade (nunca como perfil oficial).
- **Tributos e covers ligados** — bandas tributo do próprio cadastro que
  homenageiam esta banda (campo `tributos_ligados`, por slug), com caminho de
  volta: a página do tributo linka a banda homenageada. É a ponte entre o
  cadastro geral e a Cena Local.
- **Casas onde a banda toca** — quando houver histórico na agenda, as casas
  do mapa ligadas à banda (ponte para a página da casa, seção 5).

## 4. Sistema de marcação de perfis oficiais (`perfis.json` v2)

Hoje o `perfis.json` é um mapa nome → @ pensado só para o Instagram e para o
Último Bonde. O hub precisa do mesmo cadastro, estruturado e com status:

**Estrutura proposta** (uma entrada por perfil):

```json
{
  "nome": "Iron Maiden",
  "tipo": "banda",
  "slug": "iron-maiden",
  "rede": "instagram",
  "arroba": "ironmaiden",
  "url": "https://www.instagram.com/ironmaiden/",
  "status": "confirmado",
  "conferido_em": "2026-12-09",
  "fonte": "link no site oficial da banda"
}
```

Campos: `nome` (como aparece na agenda/publicação), `tipo`
(banda | casa | produtora), `slug` (quando for banda ou casa do cadastro),
`rede` (instagram, facebook, tiktok, youtube, x, threads…), `arroba` (o @ sem
a arroba), `url`, `status` (**confirmado** | **nao-confirmado**),
`conferido_em` (data da conferência), `fonte` (onde o @ foi conferido: site
oficial, a própria rede, a casa/banda diretamente).

**Regras (as vigentes, agora escritas para o sistema inteiro):**

1. **@ só entra e só é exibido/marcado com status `confirmado`.** Perfil
   `nao-confirmado` fica no cadastro como pendência de pesquisa, invisível no
   site e fora das marcações.
2. O **Último Bonde** continua marcando casas, bandas e produtoras na legenda
   do Instagram — mas só a partir desta lista e só os `confirmado`.
3. A página da banda e a da casa leem os perfis oficiais **desta mesma
   lista** (fonte única: nada de @ solto dentro do `bandas.json`/`casas.json`
   divergindo do `perfis.json`; os campos `instagram` atuais viram espelho ou
   são substituídos pela consulta à lista, a critério da operação).
4. Migração: os @ atuais do `perfis.json` já entraram pela regra "só @
   conferido" — migram como `confirmado`, com `fonte` = "cadastro atual" e
   `conferido_em` = data da migração. Os campos `instagram` de bandas e casas
   entram como `nao-confirmado` até conferência individual.
5. Quem confere: o Muse, nas entregas de cadastro (banda, cena e casa já
   trazem os perfis com status e fonte — seção 7); a operação aplica.

## 5. Esqueleto da página de casa de show (mesmo desenho de hub)

1. **Cabeçalho** — foto da casa (do perfil oficial da casa ou fornecida;
   sempre com `foto_fonte` e crédito registrados), nome, **cidade/UF** (e
   país, quando o mapeamento sair do Brasil — bandeira pela mesma regra das
   bandas), subgêneros (campo atual `subgenero`).
2. **Mapa** — a casa no mapa do Awhuuu! (campos novos `lat`/`lng` no
   `casas.json`; endereço atual continua exibido).
3. **Agenda da casa** — próximos shows na casa, da agenda do site; e o
   histórico recente ("quem já tocou aqui").
4. **Bandas que tocam lá** — bandas do cadastro com shows (agendados ou
   recentes) na casa, linkando para o hub de cada banda.
5. **Lenda local** — o campo `lenda_local` que as entregas de cena do Muse já
   definiram: a lenda urbana/folclore que dá cara à cena daquela cidade
   (ex.: Florianópolis = A Bruxa, de Franklin Cascaes). Casa em cidade sem
   cena mapeada fica sem o bloco até a pesquisa chegar.
6. **Comunidade** — perfis oficiais da casa pelo mesmo sistema da seção 4;
   contato (campo atual) e links.
7. Campos novos no `casas.json`: `foto`, `foto_fonte`, `lat`, `lng`,
   `lenda_local`, `slug` (para casar com agenda e perfis).

## 6. Expansão gradual (o mapa até nível global)

- **Ponto de partida:** as bandas do cadastro atual (81 + The Doors entrando)
  e as 38 casas do mapa atual. Nenhum bloco novo trava a página: bloco sem
  dado simplesmente não aparece.
- **Ordem sugerida de enriquecimento:** (1) bandas com matéria, vitrine ou
  garimpo ativo — as que vendem e as da pauta; (2) cena local da Grande
  Florianópolis e as cenas já mapeadas; (3) bandas nacionais; (4) bandas
  internacionais, banda a banda, quando a pesquisa do Muse chegar nelas —
  mesmo cabeçalho, mesma bandeira, mesmos blocos.
- **Casas:** o mapa cresce cidade a cidade junto com as cenas; casas fora do
  Brasil entram com o mesmo esqueleto quando a agenda cobrir a região.
- O ritmo é o das entregas de cadastro que já estão no painel (item "Bandas:
  pesquisa e mapeamento das cenas locais"): um lote por vez, com fontes, e a
  operação aplica no template.

## 7. O que muda no cadastro: campos novos nas entregas do Muse

A partir desta spec, as entregas de pesquisa de banda do Muse (arquivo por
banda em `muse/entregas/`, no formato de FORMATOS.md) passam a trazer, além
dos campos atuais (texto, integrantes, discografia, canais):

| Campo | Conteúdo | Observação |
|---|---|---|
| `foto_oficial` | arquivo na pasta "Awhuuu! · Capas" do Drive ou "a conseguir com o Evandro" | Muse indica; foto real de artista só Drive/Evandro (seção 2) |
| `pais_iso` | código ISO do país de origem | para a bandeira do cabeçalho |
| `escala` / `selo` | cena local / nacional / internacional; carreira internacional / independente | classificação já entregue em 09/12; manter atualizada |
| `setlistfm` | URL da banda no setlist.fm | bloco Palco |
| `turnes_marcantes` | {nome, anos, nota, fonte} (2 a 4) | bloco Palco |
| `setups` | {integrante, instrumento, equipamento, regulagem, fonte} | bloco Bancada |
| `perfis` | {rede, arroba, url, status, conferido_em, fonte} por rede | alimenta o `perfis.json` v2 (seção 4); @ não confirmado vem marcado como tal |
| `comunidades` | {nome, tipo, url, fonte} | fã-clubes e grupos; nunca como oficial |
| `tributos_ligados` | slugs das bandas tributo do cadastro | bloco Comunidade |
| `curiosidades` | {fato, fonte} (3 a 5) | bloco Descobrir (já previsto na v1) |
| `playlist_spotify` | ID/URL da playlist (da casa ou oficial) | bloco Descobrir (já previsto na v1) |

Para casas, as entregas de cena passam a trazer também: `foto` + `foto_fonte`,
`lat`/`lng` quando conferidos, `lenda_local` (já definido) e os `perfis` da
casa no mesmo formato da tabela.

**Regras que não mudam:** preço só dentro de `/p/`; sem preço de Amazon fora
da API; capa original do disco é essencial e entra; @ só confirmado; nenhuma
chamada para bandas ou público enviarem material — cadastro é por pesquisa,
com aprovação do Evandro; Império (tributo do qual o Evandro participa) não
entra em material do Awhuuu!.

## 8. Piloto sugerido

O The Doors, que está sendo cadastrado agora (matéria de 2/1 já entregue):
nasce direto no modelo v2 — cabeçalho completo, blocos na ordem e perfis com
status — e serve de prova do template antes da aplicação nas demais bandas.
