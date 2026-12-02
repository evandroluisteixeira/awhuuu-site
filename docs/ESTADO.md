# ESTADO DO AWHUUU (quadro único de produção)

Todo chat ou tarefa do AWHUUU começa lendo este arquivo e o PADROES.md, e termina atualizando a seção "Em andamento".
Regra de foco: o que não está aqui não está sendo feito.

## Em andamento (2/12/2026)
- Ozzy republicado em 2/12 12h (carrossel IG e FB, vídeo no TikTok, story IG e FB). O Evandro apaga os posts antigos.
- Capas próprias em todas as matérias de dezembro. Todas têm imagem própria, Paul (29/12) incluído.
- Vitrines de banda: feitas Nirvana, Kiss, Raul, Ozzy, Queen. Próxima: Beatles, até 14/12.
- Rascunhos novos da semana: quarta, 2/12.

## Vendas: achados do lobo (desde 2/12)
- Um produto por dia ao meio-dia: Reels no IG, TikTok e Reels no FB; o mesmo vídeo vai para os Stories (IG e FB) às 12h05.
- Fonte única: `src/_data/achadosDoLobo.json` (preço conferido, link de afiliado, foto, personagem). Ele gera os vídeos (`python3 ferramentas/video/produto.py src/_data/achadosDoLobo.json pasta/ [id ...]`, 10 s, sem IA) e o bloco "Achados do lobo" no alto de /links/ (aparece a partir da data do post).
- Semana 1 agendada no Metricool (vídeos em img/posts/achados/, commit 57aecb9): 3/12 Nirvana Unplugged 451087353, 4/12 Kiss Destroyer 451088012, 5/12 jaqueta de couro (Shopee) 451088044, 6/12 Raul Krig-ha 451088078, 7/12 Ozzy Blizzard 451088109, 8/12 Queen Opera 451088139; stories 451088682/709/734/777/799/820.
- Música: o Metricool só põe música do Instagram em conta Business ligada a página do Facebook (a @awhuuu.rock não está), e a música automática do TikTok só vale para fotos. Por isso a fábrica aceita "trilha" (mp3 próprio ou livre de direitos) gravada no vídeo. Faltam as trilhas.
- Vitrola Raveo Spazio ficou de fora: Shopee R$ 1.549 contra R$ 1.139–1.180 no Magalu e na KaBuM. Volta com o link do Magalu Influencer.
- 9/12 em diante: produtos das listas do Mercado Livre do Evandro.

## Datas a lembrar (os lembretes agendados foram apagados em 2/12; quem abrir o chat confere aqui)
- 11/12 e 18/12: Último Bonde de sexta (carrossel dos shows do fim de semana, a partir de src/_data/agenda.json).
- 17/12: "Raul, Exu e o rock de encruzilhada" volta a ser só para pagantes no Substack (o Evandro tem evento na agenda).
- Até 24/12: conferir se a playlist do Spotify 3tJgms9XOykwUzHDM3Z8G3 está pública; se não estiver, tirar spotify_playlist de src/materias/noite-feliz-lua-cheia.md.
- 28/12: balanço de dezembro (métricas, Clube, afiliados) e pauta de janeiro.

## Radar (ideias, sem prazo)
- Magalu Marketplace: a conta é de vendedor, não de afiliado. Só vale com fornecedor ou dropshipping (CDs, discos, roupa, instrumentos). Estudar fornecedores, nota fiscal pelo MEI e margem antes de qualquer passo.
- Shopee (painel affiliate.shopee.com.br, logado em 2/12): busca em Oferta > Oferta de produto; "Obter link" gera s.shopee.com.br/... A comissão base é 3%, mas alguns vendedores pagam extra ("comissão da marca", 12–18%): priorizar esses (ex.: jaqueta de couro legítimo R$ 649 a 13%, vitrola Raveo R$ 1.549 a 12%+3%). O canal Shopee Vídeo tem comissão própria: dá para postar lá os vídeos de produto. O painel tem "Abrir API" (links e busca por programa, sem Claude); a inscrição é do Evandro e a chave vai para um Secret do GitHub.
- Mercado Livre: listas de afiliado criadas pelo Evandro. Eu sugiro o tema, ele monta a lista, o link vai na bio e nos posts.
- Anúncio pago com produto de afiliado: conferir antes as regras de cada programa (Amazon, ML, Shopee). Produto próprio continua sem anúncio pago.
- Parcerias (anunciantes, casas, bandas): a página existe, mas saiu da Agenda até ser repensada.

## Custo (créditos do Claude)
- Publicação do site no horário: GitHub (espera.yml), sem crédito. As duas tarefas agendadas do Claude que faziam isso ficam desligadas.
- Agenda de shows: GitHub Actions (agenda.yml) com o Gemini, toda segunda, sem crédito. Funcionando desde 2/12 (lê os sites das casas; o Gemini só organiza o texto). A rotina de segunda do Claude foi desligada. Ficaram sem dono: vídeos e fotos das matérias da semana e o relatório do Clube (fazer no chat quando houver tempo).
- Tarefas agendadas do Claude: só as indispensáveis. Busca de agenda e checagens repetitivas vão para ferramentas gratuitas (GitHub Actions, Google, Gemini).
- Imagens e vídeos: o Evandro gera nas ferramentas gratuitas (Gemini, Designer) a partir das descrições que eu escrevo.
