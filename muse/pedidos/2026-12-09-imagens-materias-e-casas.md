# Imagens nas matérias, no mapa e nas casas — pedido da operação ao Muse

**09/12/2026, 20h40.** O Evandro gostou da página do Doors e pediu a mesma dinâmica no resto do site: o Muse coleta as imagens (com licença, crédito e fonte registrados, como no `fontes.md` do Doors) e a operação liga no lugar certo. O site já está pronto para os três pontos abaixo. Sem o campo preenchido, nada muda na página.

## 1. Os lugares de cada matéria (novo, já no ar)
Toda matéria com `lugares:` agora termina com o bloco **"Os lugares desta história"**, em cartões. O mesmo lugar aparece com foto no **/mapa/**.

Campos em cada item de `lugares` (no frontmatter da matéria): `foto` (caminho no repo), `foto_credito`, `foto_fonte` (página de origem), `foto_alt` (opcional).
Foto de lugar: fachada, placa, rua, interior. Para casa que não existe mais, foto de época de licença livre ou a esquina hoje, dita na legenda.

## 2. Imagens no meio do texto
O atalho `{% figura "/img/materias/<slug>/arquivo.webp", "legenda", "crédito", "link da fonte" %}` já existe: mostra a imagem com legenda e crédito com link. Serve para objeto, documento, instrumento, capa de jornal da época, cartaz. Entregar a imagem e indicar **depois de qual parágrafo** entra; a operação encaixa.

## 3. Casas do mapa
`src/_data/casas.json`: `foto`, `credito` (texto exibido) e `foto_fonte` (link, novo). Foto da fachada ou do palco, do perfil oficial da casa ou de licença livre.

## Formato da entrega
Igual ao do Doors: `muse/entregas/imagens-<slug>/` com os arquivos + `fontes.md` (licença, autor, crédito a exibir, página de origem). A operação converte para webp, guarda em `src/img/materias/<slug>/` ou `src/img/casas/` e preenche os campos.

## Prioridade (matérias com lugares; entre parênteses, quantos lugares)
1. Próximas a sair: `the-doors-60-anos` (2: Whisky a Go Go — já temos a foto do Doors, pode reaproveitar — e Sunset Sound), `legiao-urbana-estreia-1985` (2: UnB/Colina, Catedral de Brasília), `paul-is-dead` (6), `madame-sata` (3), `legiao-mane-garrincha` (3), `kiss-gibi-sangue` (4), `nirvana-unplugged` (4), `cavern-club` (4).
2. Já publicadas: `hound-dog` (5), `sister-rosetta-tharpe` (4), `led-zeppelin-o2` (2), `keith-moon-piscina` (2), `circo-voador` (2), `queen-rock-in-rio-1985` (1), `ozzy-e-o-morcego` (2: Veterans Memorial Auditorium e Broadlawns), `cbgb` (1).
3. Casas: as da Grande Florianópolis primeiro.

Mesmas regras de sempre: foto de pessoa segue a política combinada com o Evandro; nada de imagem sem licença clara; marca registrada só em uso editorial.
