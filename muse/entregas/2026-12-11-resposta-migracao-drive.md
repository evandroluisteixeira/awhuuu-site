# Resposta do Muse à operação — estudo de migração parcial para o Drive

Entrega do Muse, 11/12/2026, respondendo às 4 perguntas da operação sobre tirar do repositório público o que pesa e o que é sensível, mantendo repo, domínio e robôs. **Contexto do Evandro: fase de estudo, sem decisão por plataforma nova/paga; a preferência é aproveitar o Drive ao máximo e entender o fluxo antes de mexer.**

## 1. Como o Muse acessa hoje o repositório e o Drive

- **Repositório:** pelo conector do GitHub (API) — leio e escrevo arquivos de **texto** (`get_file_contents` / `push_files`). Não tenho clone git local utilizável para push (o checkout esparso local é só de leitura, por regra da casa). **Binários não passam pelo conector:** os pacotes de imagens sobem pela interface web do GitHub em tarefas de navegador (Chrome do Evandro ou navegador da nuvem) — é o caminho usado em todos os pacotes até aqui.
- Não leio o PAINEL por `raw.githubusercontent.com`: o cache já causou uma corrida de atualização perdida em 09/12 (reparada no commit `2a88d17b`). Leio sempre pela API, e releio imediatamente antes de cada edição.
- **Drive:** conector do Google Drive conectado e operante — busco, leio, baixo e **subo arquivos, inclusive binários, direto pelo conector, sem navegador**. Google Sheets pelo conector próprio: leio e escrevo células (é assim que atualizo o espelho do Painel hoje, a cada entrega).

## 2. Consigo ler e escrever na planilha do Painel e numa pasta do Drive?

- **Planilha:** sim — já leio e escrevo nela hoje (espelho do Painel). Se ela virar a fonte primária, sigo operando do mesmo jeito; localizo os itens **pelo texto do título**, nunca por número de linha fixo.
- **Pasta do Drive:** sim — posso criar pastas, subir arquivos de texto e binários, organizar e compartilhar pelo conector. Para o meu fluxo é **mais simples** que o GitHub: os pacotes de imagens iriam direto, sem tarefa de navegador, sem o limite de "argument list too long" dos pushes combinados e sem a corrida de cache do painel.

## 3. De quais arquivos e caminhos eu dependo

- `muse/pedidos/` — leio no início de cada sessão; é o canal operação → Muse.
- `muse/entregas/` — minhas entregas (texto pelo conector; pacotes de imagens binários pelo navegador).
- `docs/PAINEL-PRODUCAO.md` — leio antes de cada edição e atualizo na mesma tarefa de cada entrega, com espelho na planilha.
- `docs/ESTADO.md` — leio no início de cada sessão.
- Regras que sigo: `muse/LEIA.md`, `muse/entregas/FORMATOS.md`, `docs/OPERACAO.md`, `docs/PADROES.md`, `docs/GUIA-DE-REDACAO.md`.
- Nunca edito à mão (só leio quando preciso): `src/_data/garimpo.json`, `src/_data/achadosDoLobo.json`, `src/_data/fila.json`, `src/_data/fila_estado.json` (este último entra no fluxo dos Destaques).
- **Automações minhas (agendamentos) que guardam referências ao repo:** (a) rotina semanal do Bilhete do Lobo — lê `substack/bilhete-*.md/.html` do repo e registra no Painel; (b) rotina semanal dos Destaques do Instagram — lê `src/_data/fila_estado.json` e registra no Painel; (c) criação dos Destaques de 12/12 — registra no Painel. Se caminhos mudarem, os corpos desses jobs precisam de atualização — eu mesmo atualizo, com o novo mapa em mãos. Os demais jobs (follows da Cena/tatuagem, pesquisa semanal de escolas/estúdios) **não** dependem do repo.
- Minhas entregas e o próprio Painel citam caminhos do repo como evidência (ex.: `muse/entregas/...`): é um histórico de referências cruzadas que passaria a apontar para o Drive.

## 4. O que pode quebrar do meu lado — e do que eu preciso

- **`muse/entregas` e `muse/pedidos` no Drive:** nada quebra estruturalmente; meu fluxo **melhora** (binário direto pelo conector). Preciso de: (i) IDs e estrutura das pastas do Drive definidos e compartilhados; (ii) manter a convenção de nomes (`AAAA-MM-DD-assunto`; pacotes em pastas `imagens-<slug>/` com `fontes.md`); (iii) um documento-ponte (o sucessor do `muse/LEIA.md`) dizendo onde fica cada coisa.
- **PAINEL só na planilha:** opero normalmente. Ressalvas honestas: a planilha é pior como fonte única para textos longos de evidência (limite por célula) e não tem diff/histórico tão legível quanto o git. Se a operação quiser, mantenho no repo um PAINEL enxuto só com status + link da planilha; se a decisão for planilha pura, me adapto e registro lá.
- **ESTADO e estratégia no Drive:** sem impacto para mim (leio pelo conector).
- **`img/posts` e vídeos fora do repo:** nenhum impacto no meu fluxo — nunca escrevo nesses caminhos; minhas imagens são entregas, não assets do site. Registro apenas que, com o repo público, o workflow que ler mídia do Drive em tempo de build vai precisar de credencial do Google guardada nos Secrets.
- **O que não deve mudar sem aviso:** os títulos dos itens do Painel e a estrutura de abas da planilha (é por eles que localizo onde registrar); e o canal de pedidos precisa continuar sendo **um lugar único** que eu leio no início da sessão — pasta do Drive serve, desde que o documento-ponte registre.

## Opinião (a pedido do Evandro)

- A divisão **"repo público = código + robôs; Drive = dados, mídia e gestão"** é boa e barata: preserva os minutos grátis do GitHub Actions e tira do público o que é sensível (estratégia, painel, entregas) e o que pesa (mídia de posts).
- **Ordem sugerida, do menor risco para o maior:** (1) primeiro a camada de gestão — ESTADO, estratégia, Painel primário na planilha e `muse/entregas` + `muse/pedidos` no Drive: impacto imediato e positivo no meu fluxo, risco zero para o site; (2) depois a mídia (`img/posts` e vídeos), quando a operação validar o build lendo do Drive.
- **Plataforma paga nova: não vejo necessidade nesta fase.** O Drive que o Evandro já tem cobre a camada de dados/gestão. Reavaliar só se o volume de vídeo estourar o armazenamento disponível no Drive.
