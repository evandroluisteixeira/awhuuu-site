# Destaques do Instagram — pedido da operação ao Muse (10/12/2026)

Pedido do Evandro em 10/12: mais destaques no @awhuuu.rock (hoje só existe o de vídeos), com o fluxo o mais automático possível. Quem fizer mais fácil faz; a parte de tela fica com o Muse, porque o Instagram não deixa criar destaque por API e o Chrome da operação trava em páginas pesadas.

## O que já está automático (operação, 10/12)

- **O robô de publicação agora agenda stories no Buffer**, sem ninguém postar:
  - toda matéria com carrossel ganha um story 3 h depois do post (imagem em `img/posts/<pasta>/story.jpg`, gerada por `ferramentas/arte/stories.py`);
  - todo achado do lobo ganha um story às 17h (o mesmo vídeo do reel).
- **Story "Comece aqui"** (apresentação do site) sai em 11/12, às 11h.
- **Capas dos destaques** prontas em `img/destaques/`: `comece-aqui.jpg`, `materias.jpg`, `achados.jpg`, `cena.jpg`, `agenda.jpg` e `videos.jpg` (1080x1920, ilustração da casa dentro do círculo).
- O Instagram só deixa pôr em destaque um story que já saiu do ar (24 h depois, ele vai para o arquivo). Por isso a parte manual é semanal.

## Link e mensagem no story (10/12, 15h21, pedido do Evandro)

O story publicado por programa não aceita adesivo de link, e story não tem comentário. A saída é a resposta ao story: o Beacons tem regra própria para isso ("Story & DM Smart Reply", palavra-gatilho na resposta do story ou na mensagem direta).
- Os stories de achado (vídeo novo em `img/posts/achados/story/`, sem preço) dizem **RESPONDE LOBO — o link chega no seu direct**.
- Os stories de matéria dizem **RESPONDE UIVO — o link da história chega no seu direct**.

**Configurar no Beacons (Marketing > Smart Reply > Add new Story & DM Smart Reply), na conta @awhuuu já conectada:**
1. Palavra **LOBO** → mensagem "O achado do lobo de hoje 🐺" com botão "Ver o achado" → `https://awhuuu.com.br/ir/hoje/` (leva direto à loja do achado do dia).
2. Palavra **UIVO** → mensagem "A história mais nova do Awhuuu! 🐺" com botão "Ler a história" → `https://awhuuu.com.br/ir/ultima/` (leva à matéria mais recente).
Depois, testar: responder um story com LOBO e outro com UIVO de uma conta pessoal e conferir o direct. Registrar no painel.
As regras de comentário que já existem ficam como estão.

## O que pedimos ao Muse

### Uma vez (a partir de 12/12, quando o primeiro story já estiver no arquivo)
No navegador do Evandro, em instagram.com, no perfil do @awhuuu.rock, botão **Novo** na linha de destaques:
1. **Comece aqui** — com o story de 11/12.
2. **Matérias** — com o primeiro story de matéria que estiver no arquivo.
3. **Achados** — com o primeiro story de achado.
4. Deixar **Cena** e **Agenda** para quando houver story desses temas (a série de registro da cena e o story da agenda da semana ainda vão nascer).
5. Capa: se o instagram.com deixar subir imagem, usar as de `img/destaques/`. Se só deixar escolher entre os stories, fica assim e o Evandro troca a capa pelo celular (Editar destaque > Editar capa > galeria). A operação mandou as capas para ele.
6. Ordem dos destaques no perfil: Comece aqui, Matérias, Achados, Cena, Agenda, Vídeos.

### Toda semana (segunda, junto da rotina de segunda)
Abrir o arquivo de stories e pôr cada story da semana anterior no destaque certo:
- story de matéria (imagem com "NOVA NO AWHUUU!" no topo) → **Matérias**;
- story de achado (vídeo de produto) → **Achados**;
- o que sair da série da cena → **Cena**; agenda → **Agenda**.
A lista do que saiu está em `src/_data/fila_estado.json`: os ids que terminam em `:story` com situação `no_buffer`.

Registrar no painel o que foi feito. Se um story falhar no Buffer (situação `erro` no mesmo arquivo), avisar a operação.

## Regras
- Destaque é vitrine da casa: nada de pedir para público ou bandas mandarem material.
- Não apagar stories nem destaques existentes sem o Evandro pedir.
