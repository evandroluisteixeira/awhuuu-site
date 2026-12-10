# Padronização das bandas — pedido da operação ao Muse

**09/12/2026, 21h50.** O Evandro pediu para padronizar todas as páginas de banda. A operação já fez a parte de estrutura (abaixo), e agora as 83 páginas têm o mesmo esqueleto do Doors. O que falta é conteúdo, e cada bloco só aparece quando o campo existe. O que faltar continua invisível; não aparece "em breve" nem vazio.

## Feito pela operação (commit desta noite)
- **Modelo v2 em todas as bandas:** os atalhos Comprar, Descobrir, Palco e Comunidade, e os blocos de turnês, Bancada, curiosidades e perfis, que aparecem quando há dado.
- **Escala e selo nas 83:** aplicada a classificação de 09/12. O Tom Zé ficou como "carreira internacional" e o Type O Negative como internacional.
- **Bandeira pelo país nas 83.**
- **Parte de compra igual em todas:** "<banda> nas lojas" e a linha dos discos ainda não achados.

## O que o Muse completa, banda a banda
Usar o mesmo formato das entregas de cadastro e de imagens de hoje. As imagens vão no pacote `muse/entregas/imagens-<slug>/`, com `fontes.md`.
1. **texto** (2 a 4 parágrafos, com fontes). Hoje 65 bandas estão sem.
2. **logo** (campos `logo`, `logo_fonte`, `logo_licenca`, `logo_fundo`). Hoje 53 bandas estão sem; o Evandro quer logo em todas.
3. **foto** (`foto`, `foto_credito`, `foto_fonte`), pela política combinada com o Evandro.
4. **campos v2:**
   - `setlistfm`;
   - `turnes_marcantes`, com imagem ou vídeo de canal oficial;
   - `setups`, com imagem;
   - `curiosidades`;
   - `perfis` com status.
5. **cidade, instagram e integrantes**, onde faltam.

**Ordem:** primeiro as bandas com produto à venda, porque é para elas que o anúncio leva gente. A tabela abaixo já vem nessa ordem.

| Banda | Produtos à venda | Falta |
|---|---|---|
| Kiss (`kiss`) | 35 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| The Beatles (`the-beatles`) | 35 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Queen (`queen`) | 25 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Nirvana (`nirvana`) | 24 | texto, foto, instagram, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Raul Seixas (`raul-seixas`) | 22 | texto, logo, foto, cidade, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Ozzy Osbourne (`ozzy-osbourne`) | 18 | texto, logo, foto, cidade, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Led Zeppelin (`led-zeppelin`) | 17 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Iron Maiden (`iron-maiden`) | 15 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Black Sabbath (`black-sabbath`) | 14 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Ramones (`ramones`) | 9 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Pink Floyd (`pink-floyd`) | 8 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| AC/DC (`ac-dc`) | 7 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Motörhead (`motorhead`) | 7 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| David Bowie (`david-bowie`) | 6 | texto, logo, foto, cidade, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Metallica (`metallica`) | 6 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Judas Priest (`judas-priest`) | 3 | texto, logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Legião Urbana (`legiao-urbana`) | 3 | texto, foto, instagram, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Pearl Jam (`pearl-jam`) | 3 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Radiohead (`radiohead`) | 3 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Rita Lee (`rita-lee`) | 3 | logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Sister Rosetta Tharpe (`sister-rosetta-tharpe`) | 3 | logo, foto, instagram, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Big Mama Thornton (`big-mama-thornton`) | 2 | logo, foto, instagram, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Os Paralamas do Sucesso (`os-paralamas-do-sucesso`) | 2 | texto, logo, foto, instagram, cidade, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Raimundos (`raimundos`) | 2 | texto, logo, foto, instagram, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Rush (`rush`) | 2 | texto, logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| System of a Down (`system-of-a-down`) | 2 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| The Who (`the-who`) | 2 | texto, logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Titãs (`titas`) | 2 | texto, logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Alice in Chains (`alice-in-chains`) | 1 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Arch Enemy (`arch-enemy`) | 1 | texto, logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Barão Vermelho (`barao-vermelho`) | 1 | logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Deep Purple (`deep-purple`) | 1 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Elvis Presley (`elvis-presley`) | 1 | texto, logo, foto, cidade, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Foo Fighters (`foo-fighters`) | 1 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Ira! (`ira`) | 1 | logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Nervosa (`nervosa`) | 1 | texto, logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Patti Smith (`patti-smith`) | 1 | logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Ratos de Porão (`ratos-de-porao`) | 1 | logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Sex Pistols (`sex-pistols`) | 1 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| The Warning (`the-warning`) | 1 | texto, logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Against Me! (`against-me`) | 0 | texto, logo, foto, instagram, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Alien Weaponry (`alien-weaponry`) | 0 | texto, logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Angra (`angra`) | 0 | texto, logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Arandu Arakuaa (`arandu-arakuaa`) | 0 | texto, logo, foto, integrantes, v2 (setlist.fm, turnês, bancada, curiosidades) |
| As Mercenárias (`as-mercenarias`) | 0 | logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Bad Brains (`bad-brains`) | 0 | texto, foto, instagram, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Bikini Kill (`bikini-kill`) | 0 | texto, logo, foto, instagram, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Bo Diddley (`bo-diddley`) | 0 | logo, foto, instagram, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Cazuza (`cazuza`) | 0 | logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Chuck Berry (`chuck-berry`) | 0 | logo, foto, instagram, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Cólera (`colera`) | 0 | logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Crypta (`crypta`) | 0 | texto, logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Europe (`europe`) | 0 | texto, logo, foto, instagram, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Fishbone (`fishbone`) | 0 | texto, logo, foto, instagram, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Gilberto Gil (`gilberto-gil`) | 0 | texto, logo, foto, cidade, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Gojira (`gojira`) | 0 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Inocentes (`inocentes`) | 0 | logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Jimi Hendrix (`jimi-hendrix`) | 0 | texto, logo, foto, cidade, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Joan Jett (`joan-jett`) | 0 | texto, logo, foto, cidade, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Joy Division (`joy-division`) | 0 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Little Richard (`little-richard`) | 0 | logo, foto, instagram, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Living Colour (`living-colour`) | 0 | texto, logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Mamonas Assassinas (`mamonas-assassinas`) | 0 | foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Nação Zumbi (`nacao-zumbi`) | 0 | texto, logo, foto, instagram, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Os Mutantes (`os-mutantes`) | 0 | texto, logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Parafuso Silvestre (`parafuso-silvestre`) | 0 | logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Pitty (`pitty`) | 0 | texto, logo, foto, cidade, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Pixies (`pixies`) | 0 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Plebe Rude (`plebe-rude`) | 0 | logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Rage Against the Machine (`rage-against-the-machine`) | 0 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Secos & Molhados (`secos-molhados`) | 0 | texto, logo, foto, instagram, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Sepultura (`sepultura`) | 0 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Simple Plan (`simple-plan`) | 0 | texto, logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Siouxsie and the Banshees (`siouxsie-and-the-banshees`) | 0 | texto, logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Slash (`slash`) | 0 | texto, logo, foto, cidade, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Soundgarden (`soundgarden`) | 0 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| The Clash (`the-clash`) | 0 | texto, logo, foto, instagram, v2 (setlist.fm, turnês, bancada, curiosidades) |
| The Cure (`the-cure`) | 0 | texto, logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| The Rolling Stones (`the-rolling-stones`) | 0 | texto, logo, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| The Runaways (`the-runaways`) | 0 | texto, foto, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Tom Zé (`tom-ze`) | 0 | texto, logo, foto, instagram, cidade, v2 (setlist.fm, turnês, bancada, curiosidades) |
| Type O Negative (`type-o-negative`) | 0 | texto, logo, foto, instagram, v2 (setlist.fm, turnês, bancada, curiosidades) |