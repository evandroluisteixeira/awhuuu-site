# ESTADO DO AWHUUU (quadro único de produção)

Todo chat ou tarefa do AWHUUU começa lendo este arquivo e o PADROES.md, e termina atualizando a seção "Em andamento".
Regra de foco: o que não está aqui não está sendo feito.

## Em andamento (2/12/2026)
- Ozzy republicado em 2/12 12h (carrossel IG e FB, vídeo no TikTok, story IG e FB). O Evandro apaga os posts antigos.
- Capas próprias em todas as matérias de dezembro. Todas têm imagem própria, Paul (29/12) incluído.
- Vitrines de banda: feitas Nirvana, Kiss, Raul, Ozzy, Queen e Beatles (2/12, 31 itens). Próxima: a banda da próxima matéria.
- Beatles, pendências: (1) as 22 ofertas do Mercado Livre estão com meli.la (gerados em 2/12 pelo botão Compartilhar do app; o link sai na resposta da requisição stripe/user/links). (2) Vendedores conferidos em 2/12: vinis da STMEDIA GROUP e da Tecno4 Store (lojas de importados com muitas vendas) entraram. Ficaram de fora, com a Amazon no lugar: CDs da Rainbow Record Studio (Anthology 1, 2 e 4, Azul, Yellow Submarine a R$ 50–59) e da Tienda Yulin (Anthology 3), com cara de cópia; o CD do Magical Mystery Tour de R$ 140 (usado); o Álbum Branco de R$ 160 (vendedor não identificado); o CD Vermelho de R$ 50 (FAF2808, sem estoque claro). (3) Anthology 1 ficou de fora: sem preço na Amazon e só a oferta suspeita no ML.
- Rascunhos novos da semana: quarta, 2/12.

## Vendas: achados do lobo (desde 2/12)
- Um produto por dia ao meio-dia: Reels no IG, TikTok e Reels no FB; o mesmo vídeo vai para os Stories (IG e FB) às 12h05.
- Fonte única: `src/_data/achadosDoLobo.json` (preço conferido, link de afiliado, foto, personagem). Ele gera os vídeos (`python3 ferramentas/video/produto.py src/_data/achadosDoLobo.json pasta/ [id ...]`, 10 s, sem IA) e o bloco "Achados do lobo" no alto de /links/ (aparece a partir da data do post).
- Semana 1 agendada no Metricool (vídeos com trilha em img/posts/achados/, commit bf3a816): 3/12 Nirvana Unplugged 451229056, 4/12 Kiss Destroyer 451229089, 5/12 jaqueta de couro (Shopee) 451229124, 6/12 Raul Krig-ha 451229158, 7/12 Ozzy Blizzard 451229186, 8/12 Queen Opera 451229225; stories 451179223/254/289/317/342/378.
- Música: riffs de guitarra próprios, sintetizados por `ferramentas/video/riffs.py` (estrada, punk, lama, galope; aprovados pelo Evandro em 2/12, com distorção de dois estágios; pedido para as próximas: distorção mais forte, som mais sinistro). Cada achado escolhe o seu em "trilha". A música do catálogo do Instagram pelo Metricool exige conta Business ligada a página do Facebook; a automática do TikTok só vale para fotos.
- Clique direto: (1) TikTok mudado para conta comercial em 2/12, aguardando aprovação; depois, pôr awhuuu.com.br/links no campo Site. (2) Instagram: Beacons Smart Reply ATIVO desde 2/12 (conta @awhuuu no Beacons, Instagram conectado): em qualquer post, comentário com "lobo" (sem exigir texto exato) recebe resposta pública e um direct com botão "Ver o achado do lobo" → https://awhuuu.com.br/links/ (o achado do dia é o primeiro da lista). Legendas da semana 1 já dizem "Comenta LOBO". Nos próximos vídeos do IG, trocar a chamada "LINK NA BIO" por "COMENTA LOBO". (3) Stories seguem automáticos por enquanto (adesivo de link só à mão).
- Magalu Influencer (loja "magazineawhuuu", painel magazinevoce.com.br/admin, logado em 2/12; entra com o e-mail e um código que chega no Gmail): link de afiliado = qualquer produto aberto dentro da loja, formato https://www.magazinevoce.com.br/magazineawhuuu/<nome>/p/<código>/<cat>/<sub>/?seller_id=<vendedor>. Busca: /magazineawhuuu/busca/<termo>/. O número que aparece antes do nome no cartão é a comissão estimada. Comissão de eletrônicos baixa (~2%).
- Vitrola Raveo Spazio ficou de fora: Shopee R$ 1.549 contra R$ 1.139–1.180 no Magalu e na KaBuM. Volta com o link do Magalu Influencer.
- Semana 2 (9 a 15/12) pronta no site e em vídeo (img/posts/achados/, chamada COMENTA LOBO): 9 LZ IV, 10 guitarra Konig (da lista "Primeira guitarra"), 11 Elvis 30 #1 Hits, 12 Giannini G-100 (lista), 13 kit Bravo BEG100 (lista), 14 baixo Höfner em miniatura (dia do Cavern), 15 Álbum Branco em vinil. Agendada no Metricool em 2/12 com o ok do Evandro (Reels IG, FB e TikTok às 12h; stories às 12h05): 9/12 451436002 e 451436016, 10/12 451436695 e 451436324, 11/12 451436730 e 451436745, 12/12 451437089 e 451437104, 13/12 451437125 e 451437142, 14/12 451437519 e 451437545, 15/12 451437586 e 451437617. A Tagima TW530 da lista ficou de fora: o Compartilhar não gerou link nela em 2/12.

## Datas a lembrar (os lembretes agendados foram apagados em 2/12; quem abrir o chat confere aqui)
- 11/12 e 18/12: Último Bonde de sexta (carrossel dos shows do fim de semana, a partir de src/_data/agenda.json).
- 17/12: "Raul, Exu e o rock de encruzilhada" volta a ser só para pagantes no Substack (o Evandro tem evento na agenda).
- Até 24/12: conferir se a playlist do Spotify 3tJgms9XOykwUzHDM3Z8G3 está pública; se não estiver, tirar spotify_playlist de src/materias/noite-feliz-lua-cheia.md.
- 28/12: balanço de dezembro (métricas, Clube, afiliados) e pauta de janeiro.

## Radar (ideias, sem prazo)
- Magalu Marketplace: a conta é de vendedor, não de afiliado. Só vale com fornecedor ou dropshipping (CDs, discos, roupa, instrumentos). Estudar fornecedores, nota fiscal pelo MEI e margem antes de qualquer passo.
- Shopee (painel affiliate.shopee.com.br, logado em 2/12): busca em Oferta > Oferta de produto; "Obter link" gera s.shopee.com.br/... A comissão base é 3%, mas alguns vendedores pagam extra ("comissão da marca", 12–18%): priorizar esses (ex.: jaqueta de couro legítimo R$ 649 a 13%, vitrola Raveo R$ 1.549 a 12%+3%). O canal Shopee Vídeo tem comissão própria: dá para postar lá os vídeos de produto. O painel tem "Abrir API" (links e busca por programa, sem Claude); a inscrição é do Evandro e a chave vai para um Secret do GitHub. VITRINE AUTOMÁTICA (2/12): scripts/shopee_vitrine.py + .github/workflows/shopee.yml (toda segunda 7h41, sem Claude) buscam pela API de afiliados (productOfferV2), filtram nota ≥ 4,6 e ≥ 30 vendas, ficam com a maior comissão, geram link curto (subId "vitrine") e gravam src/_data/shopee.json, que aparece em /loja/ como "Achados da Shopee". As buscas ficam em src/_data/shopeeBuscas.json. FALTA: acesso à Open API. Em 2/12 o botão "Aplicar" da página Abrir API estava desativado e o link "entre em contato" da página está quebrado (aparece como texto); o pedido tem de ir pelo suporte de afiliados da Shopee. Depois do acesso, o Evandro e gravar SHOPEE_APP_ID e SHOPEE_SECRET nos Secrets do GitHub; depois, rodar a ação "Vitrine Shopee" à mão (Actions > Vitrine Shopee > Run workflow) e conferir o resultado.
- Mercado Livre: listas de afiliado criadas pelo Evandro. Eu sugiro o tema, ele monta a lista, o link vai na bio e nos posts.
- Anúncio pago com produto de afiliado: conferir antes as regras de cada programa (Amazon, ML, Shopee). Produto próprio continua sem anúncio pago.
- Parcerias (anunciantes, casas, bandas): a página existe, mas saiu da Agenda até ser repensada.

## Custo (créditos do Claude)
- Publicação do site no horário: GitHub (espera.yml), sem crédito. As duas tarefas agendadas do Claude que faziam isso ficam desligadas.
- Agenda de shows: GitHub Actions (agenda.yml) com o Gemini, toda segunda, sem crédito. Funcionando desde 2/12 (lê os sites das casas; o Gemini só organiza o texto). A rotina de segunda do Claude foi desligada. Ficaram sem dono: vídeos e fotos das matérias da semana e o relatório do Clube (fazer no chat quando houver tempo).
- Tarefas agendadas do Claude: só as indispensáveis. Busca de agenda e checagens repetitivas vão para ferramentas gratuitas (GitHub Actions, Google, Gemini).
- Imagens e vídeos: o Evandro gera nas ferramentas gratuitas (Gemini, Designer) a partir das descrições que eu escrevo.
