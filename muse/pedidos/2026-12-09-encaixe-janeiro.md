# Encaixe das matérias de janeiro/2027 — o que falta para montar

**Pedido da operação, 09/12/2026.** Base: os cinco rascunhos em `muse/entregas/2026-12-09-materia-*.md` e a pauta `2026-12-09-pauta-janeiro-2027.md`. Prazo da revisão com o Evandro: 19/12.

## 1. Decisões do Evandro (antes da revisão de texto)

1. **Ozzy, 20/1, repete matéria publicada.** "Ozzy e o morcego: ele achou que era de borracha" (`/mondo-bizarro/ozzy-e-o-morcego/`) está no ar desde 1/12/2026, na mesma editoria, com o mesmo show de Des Moines, mas tem só 588 palavras (abaixo do padrão do texto do Raul). Opções: (a) o rascunho do Muse **substitui o texto da matéria existente, no mesmo endereço**, e o 20/1 vira a data de relançamento pelos 45 anos (o Google já conhece a página; não nasce página duplicada); (b) trocar a pauta de Pesada de 20/1. Recomendação da operação: (a).
2. **Peter Steele, 4/1, está na editoria errada.** O rascunho usa `editoria: as-imortais`, que é a editoria das mulheres do rock. A vampira apresenta a **linha** Sombra, não a editoria. Sugestão: `editoria: hora-do-lobo` (ou `mondo-bizarro`), `linha: sombra`, `assina: vampira`.
3. **Legião, 2/1, não é Porão.** Pelos PADROES, Porão é underground, autoral, cena local e bandas obscuras; Legião é "rock brasileiro histórico", que é a linha **Clássica**. Além disso, a Legião sai em 30/12 (Mané Garrincha) e de novo em 2/1. Opções: manter as duas e trocar a linha para Clássica, ou empurrar a estreia de 1985 para mais tarde no mês.
4. **Capa de disco com foto de gente.** O rascunho do Peter Steele diz que a capa de *Bloody Kisses* não entra em carrossel nem Reel "porque tem foto de pessoas". A regra do Evandro (28/11) é o contrário: a capa original do disco aparece em todas as peças de divulgação, mesmo com foto de alguém. O que segue proibido é **foto de artista** fora da pasta "Awhuuu! · Capas" do Drive.

## 2. Produtos: troca de ids (o site tem um id por disco, com CD e vinil juntos)

| No rascunho | No site | Situação em 09/12 |
|---|---|---|
| `p:ozzy-diary-of-a-madman-cd` / `-vinil` | `p:ozzy-osbourne-diary-of-a-madman` | CD e vinil (Mercado Livre) |
| `p:ozzy-blizzard-of-ozz-cd` / `-vinil` | `p:ozzy-osbourne-blizzard-of-ozz` | CD (ML e Magalu), vinil (Amazon) |
| `p:pink-floyd-animals-cd` / `-vinil` | `p:pink-floyd-animals` | só CD (Magalu); **falta o vinil 2018 Remix** |
| `p:pink-floyd-wish-you-were-here-cd` | `p:pink-floyd-wish-you-were-here` | só vinil importado (Magalu); **falta CD** |
| `p:pink-floyd-dark-side-vinil` | — | **não existe**: garimpar |
| `p:legiao-urbana-que-pais-e-este-cd` | `p:legiao-urbana-que-pais-e-este` | CD (ML e Magalu) |
| `p:legiao-urbana-1985-cd` | — | **não existe**: garimpar (é o produto principal da matéria) |
| `p:legiao-urbana-dois-cd`, `p:legiao-urbana-as-quatro-estacoes-cd` | — | **não existem**: garimpar |
| Bowie: Blackstar CD e vinil, Heroes CD, Hunky Dory CD | — | **não existem** (o Magalu tem Aladdin Sane, Diamond Dogs, Hours e The Next Day; Ziggy em vinil só na Amazon, `p:david-bowie-ziggy-stardust`) |
| Type O Negative: Bloody Kisses (CD e vinil), October Rust (vinil) | — | **não existem**. Banda cadastrada em 09/12 (`/bandas/type-o-negative/`); o garimpo do Magalu leu 140 anúncios e não aprovou nenhum |
| Livro *Soul on Fire* (Jeff Wagner) | — | **não existe**: provavelmente só importado (Amazon) |
| Box *Animals 50* (22/1/2027) | — | entra quando aparecer nas lojas |

**Pedido ao Muse:** para os itens marcados "garimpar", entregar em `muse/entregas/` um `.csv` no formato de produto (`banda;disco;formato;loja;link;preço;data;vendedor;observação`), com o vendedor já auditado (autenticidade, réplica, fanmade, usado vendido como novo). Link de afiliado: Magalu só de dentro da loja `magazineawhuuu`; Shopee pelo portal de afiliados (`s.shopee.com.br`); Mercado Livre pelo Gerador oficial; Amazon com `tag=awhuuu-20`. A API da Shopee deve sair em 11/12 e pode resolver parte disso sozinha: conferir antes de garimpar à mão.

## 3. Prompts de imagem e animação: o que o teste de 09/12 mostrou

Teste feito com o prompt da capa do Peter Steele (vidIQ, 2 imagens e 1 vídeo de 8 s, 72 créditos).

- **"Contrabaixo" vira contrabaixo acústico.** O gerador desenhou o instrumento de orquestra; Peter Steele tocava baixo elétrico. Escrever **"baixo elétrico" (electric bass guitar)**.
- **Sem imagem de referência, a personagem muda.** Com `src/img/personagens/vampira-loja-de-discos.webp` como referência, a vampira saiu igual (rosto, franja, gargantilha de spikes). Todo prompt com personagem deve dizer qual imagem de referência usar.
- **Paleta.** "Preto, verde-escuro e osso" foge da marca. Funcionou: "traço de gravura com hachuras, papel envelhecido, preto, vermelho-sangue e osso/sépia, com um único detalhe em verde".
- **Dois astros no céu.** "Amanhecer" junto com "lua" desenhou um sol e uma lua juntos. Escolher um dos dois.
- **Animação.** O prompt (c) funciona como está (névoa, corvo voando, cabeça virando devagar). Na animação, o rosto perde um pouco o traço de gravura nos últimos segundos; pedir "keep the engraved woodcut look on her face" ajuda.
- **Formato.** As ferramentas geram 9:16, 16:9 ou 1:1; o 4:5 sai do 9:16 recortado.

## 4. Pendências que já estavam nos rascunhos (seguem valendo)

Links reais dos vídeos (`LINK-DO-YOUTUBE`), faixa do Spotify, playlists (Spotify do Evandro e YouTube do Awhuuu!), números de certificação conferidos na fonte (RIAA), capas das matérias geradas pelo Evandro a partir dos prompts.
