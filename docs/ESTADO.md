# ESTADO DO AWHUUU (o que vale hoje)

Todo chat ou tarefa do AWHUUU começa lendo docs/PAINEL-PRODUCAO.md (quadro único, com espelho na planilha) e este arquivo, e termina atualizando o PAINEL. A lista de tarefas é só o PAINEL (9/12, decisão do Evandro). Este arquivo guarda só o que vale hoje: regras, datas e como os robôs funcionam.

**Histórico:** tudo o que estava aqui até 11/12 (republicações, levas de reescrita, IDs do Metricool, números de cada semana, painéis das lojas, radar de ideias, fases do Substack) está, sem cortes, em `docs/historico/ESTADO-ate-2026-12-11.md`. Quando um item daqui envelhecer, ele vai para um arquivo novo em `docs/historico/` em vez de crescer aqui.

## Datas a conferir
- 14/12 (seg): rodada de Preços, Garimpo e Shopee depois do conserto de 11/12.
- 17/12 (qui): primeira rodada do Último Bonde automático (bonde.yml).
- 17/12: "Raul, Exu e o rock de encruzilhada" volta a ser só para pagantes no Substack. Quem faz é o Muse, no navegador do Evandro (o Evandro não cola nem publica no Substack; ver docs/OPERACAO.md).
- 21/12: conferir o estoque do CD dos Pogues (achado de 24/12, só 1 unidade na Amazon em 3/12); trocar se esgotar.
- 25/12: Carta da Lua Cheia (carta.yml gera substack/carta-AAAA-MM.md).
- 28/12: balanço de dezembro: métricas, Clube (tabela interessados), afiliados e painéis das quatro lojas, teste dos achados no TikTok (contra a mediana de ~190 views), quantas páginas /p/ entraram no índice do Google, resposta à linha Sombra (Madame Satã).
- 3/1: últimos achados feitos à mão; a partir de 4/1 os achados são automáticos (o robô só preenche dia vazio).

## Aguardando
- Evandro: aprovar a assinatura sonora (ferramentas/video/trilhas/assinatura-*.mp3; nenhuma entra em peça antes disso). Confirmar no app da Shopee se ativou o ShopeePay (único meio de pagamento de afiliado CPF).
- Muse: identidade visual de Cena, casas e bandas (muse/pedidos/2026-12-11-identidade-visual-casas-bandas.md). Rotina de segunda: pôr os stories da semana nos destaques Matérias e Achados (muse/pedidos/2026-12-10-destaques-instagram.md).
- Repositório (11/12): o Evandro escolheu limpar o repositório atual (mídia e cérebro no Drive), mas só depois de conversar com o Muse. Até lá nada muda de lugar.

## Regras que valem (decisões do Evandro)
- Comunicação (9/12): nada de chamada para bandas ou público mandarem ou cadastrarem show. Bandas e shows entram só por busca automática. As chamadas levam para as áreas do site.
- Vitrine (4/12): o cliente escolhe a loja; cadastrar todas as lojas onde o produto existe. Preço não vai gravado em vídeo, imagem ou texto novo. Amazon sem preço (só preço vindo da API, pelo contrato de Associados).
- Mercado Livre (9/12): usar só os links oficiais do Gerador (meli.la ou link completo, que abrem o perfil social com o produto no topo). Link montado à mão não.
- Produto próprio (Uma Penca) não leva aviso de afiliado nem anúncio pago. Anúncio pago com produto de afiliado: conferir antes as regras de cada programa.
- Ordem das cenas (10/12): a capital abre a lista da região; regiões com capital vêm antes (scripts/cenas_importa.py, CAPITAIS).
- Cartões (10/12): cada item mostra a própria foto; sem foto, o logo; sem os dois, cartão provisório com o nome. Acabou o cabeçalho de tijolo com neon.
- Search Console na conta Google do Awhuuu! (no Chrome do Evandro é a conta u/2; a u/1 é de outra pessoa, não usar).
- Substack pago: R$ 15/mês ou R$ 150/ano (Primeira Fila); o plano de apoio em fases está no histórico.
- Custo: tarefas agendadas do Claude só as indispensáveis; o repetitivo vai para GitHub Actions e Gemini. Imagens e vídeos de IA o Evandro gera nas ferramentas gratuitas a partir das descrições.
- Respostas automáticas da Meta (IG e Messenger, 9/12): textos aprovados no histórico, seção "Regras de comunicação".

## Como funciona (uma linha por mecanismo)
- Publicação nas redes: publicar.yml roda scripts/fila_buffer.py toda hora (grupo de fila próprio, publicar-redes). Fila em src/_data/fila.json, estado em fila_estado.json, painel em /bastidor/postar/. Mantém até 10 agendados por rede no Buffer grátis. Entra o que tiver `carrossel` na matéria, os achados e src/_data/posts_avulsos.json. Item que perde a hora fica "perdido". Metricool não publica mais (limite de 20 posts/mês).
- Buffer, canais: Instagram 6b06ecd68541f09ecb9d8ebf, Facebook 6b12df298541f09ecb44c72b, TikTok 6b06edc68541f09ecb9d9c42. Primeiro comentário só no pago (no Facebook o link vai na legenda). O robô puxa as artes por raw.githubusercontent.com: se o repositório ficar privado, isso quebra.
- Achados do lobo: um por dia ao meio-dia (Reel IG e FB; TikTok 13h30 seg, qua e sex com #publi e conteúdo de marca; story às 17h). Fonte: src/_data/achadosDoLobo.json; vídeos por ferramentas/video/produto.py. Chamada COMENTA LOBO; o Beacons responde com /links/ (achado do dia no topo). Story diz RESPONDE LOBO (-> /ir/hoje/); story de matéria RESPONDE UIVO (-> /ir/ultima/).
- Garimpo do lobo: garimpo.yml (seg e qui ~6h37) busca na loja Magalu do Awhuuu!, grava src/_data/garimpo.json; vetos em src/_data/garimpo_vetos.json. No fim, achados_auto.py enche os próximos 9 dias vazios (CD R$ 25-90, vinil no sábado, nota >= 4,6; sem preço no vídeo).
- Preços: precos.yml (seg e qui ~6h53) lê Mercado Livre e Magalu e grava src/_data/precos.json. Execução vermelha + e-mail = reposição urgente (às vezes é só o passo de aviso). Regras em docs/LOJAS.md.
- Vitrine Shopee: shopee.yml (seg 7h41) pela API de afiliados (liberada 11/12) grava src/_data/shopee.json. Para mudar, editar src/_data/shopeeBuscas.json (buscas, deve_ter, excluir, fixos) e rodar à mão.
- Agenda de shows: agenda.yml (seg) pela busca da Sympla (sem IA) mais o Gemini lendo os sites das casas. Se a Sympla mudar, o resumo diz "Sympla: 0".
- Último Bonde: bonde.yml (qui ~10h17) monta o carrossel da sexta em img/posts/bonde/ e o texto dos grupos do Facebook (src/_data/grupos_semana.json). Quem posta nos grupos é o Evandro.
- Publicação do site no horário: espera.yml (sem crédito). O GitHub atrasa os agendamentos deste repositório em horas; o vigia compensa os semanais.
- Stories: ferramentas/arte/stories.py materias gera o story.jpg de cada carrossel novo. Destaque não se cria por API.
- Fila dos robôs: um grupo de concurrency deixa só uma rodada esperando. Publicar nas redes tem grupo próprio desde 11/12; os outros seis seguem em dados-do-site, com pull --rebase antes de gravar.

## Pendências técnicas
- Parar de guardar vídeos novos no repositório (cada rodada baixa ~1,6 GB). Faz parte da limpeza do repositório, que espera o sim do Evandro.
- Trocar checkout@v4 e setup-node@v4 (aviso de Node 20).
