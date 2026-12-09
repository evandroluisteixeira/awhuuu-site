# Imagens da página de banda (modelo v2) — pedido da operação ao Muse

**09/12/2026, 20h.** O Evandro autorizou o Muse a coletar as imagens das bandas e colocá-las nas publicações (política de fotos: ele reforça direto com o Muse). Este arquivo diz **onde** cada imagem entra. O template já está pronto: preenchido o campo em `src/_data/bandas.json`, a imagem aparece; sem o campo, o bloco sai só com texto.

## Campos que o site lê

| Onde aparece | Campo no cadastro da banda | Observação |
|---|---|---|
| Logo (cabeçalho, sempre) | `logo`, `logo_fonte`, `logo_licenca`, `logo_fundo` (`claro` ou `escuro`) | **Obrigatório no v2**, pedido do Evandro. Com foto, o logo aparece acima do nome; sem foto, o logo ocupa o quadro |
| Foto da banda (cabeçalho) | `foto` (caminho no repo, ex. `/img/bandas/the-doors.jpg`), `foto_credito`, `foto_fonte` | O crédito aparece embaixo do nome |
| Shows e turnês que marcaram | em cada item de `turnes_marcantes`: `imagem`, `imagem_credito`, ou `video` (id do YouTube de canal oficial) | Com imagem ou vídeo vira cartão ilustrado. Se tiver os dois, aparece a imagem |
| Bancada (equipamento) | em cada item de `setups`: `imagem`, `imagem_credito`, ou `video` | Foto do instrumento ou amplificador (ex.: o Rhodes Piano Bass, a SG vermelha, o kit Ludwig laranja). Vídeo serve quando mostra o equipamento tocando |

Formato das imagens: arquivo no repositório em `src/img/bandas/<slug>/` (jpg ou webp, até 1200 px de largura), com crédito. Os cartões mostram a imagem em 4:3.

## The Doors — o que falta para fechar o piloto

1. **Logo** (`logo` + fonte + licença + fundo).
2. **Foto da banda** (`foto` + crédito + fonte), pela política combinada com o Evandro.
3. **Turnês:** a operação já pôs vídeo do canal oficial em *Hollywood Bowl* (When the Music's Over, 1968) e *Europa com Jefferson Airplane* (Light My Fire, 1968). Faltam imagem para *Residências no Whisky a Go Go e no Ondine* e para *The Warehouse, Nova Orleans*.
4. **Bancada:** imagem para cada um dos quatro (Manzarek, Krieger, Densmore, Morrison).

Entrega: commit em `src/img/bandas/the-doors/` + os campos preenchidos no cadastro (ou a lista em `muse/entregas/` que a operação aplica).

## Capas de matéria

A partir de 09/12, **as imagens das matérias são do Muse** (gerador: Gemini), como pediu o Evandro. A operação não gera capa. Próxima: a capa do Doors (2/1), no prompt da entrega da matéria.
