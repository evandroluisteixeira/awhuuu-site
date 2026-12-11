# Awhuuu! — site

Site do Awhuuu! (awhuuu.com.br), feito com [Eleventy](https://www.11ty.dev/) e publicado no GitHub Pages.

## Como editar sem código
1. Entre em https://app.pagescms.org com a sua conta do GitHub.
2. Escolha o repositório `awhuuu-site`.
3. Em **Matérias**, crie ou edite uma matéria. Em **Editorias** e **Configurações do site**, ajuste o resto.
4. Salve. O site se atualiza sozinho em um ou dois minutos.

## Regras que o site segue
- Matéria com data futura só aparece no dia e hora marcados. O site é reconstruído de hora em hora (no minuto 5): a matéria entra no ar poucos minutos depois do horário marcado.
- Marque **Rascunho** para guardar uma matéria sem publicar.
- Os **Achados** (links de afiliado) só aparecem quando "Mostrar os Achados" estiver ligado nas configurações.
- Sem capa própria, a matéria usa a capa da editoria.

## Onde fica cada coisa
- `src/materias/` — uma matéria por arquivo
- `src/_data/editorias.json` — as editorias
- `src/_data/site.json` — nome, redes, afiliados
- `src/_includes/` — o layout
- `src/css/estilo.css` — cores e tipografia
- `img/posts/` — artes dos posts agendados no Buffer (não mover)
- `ferramentas/arte/` — o script que desenha os carrosséis

## Para quem mexe no código
```
npm install
MOSTRAR_FUTURO=1 npm run dev   # mostra também as matérias agendadas
```

## Onde fica o cérebro

Desde 11/12/2026 o PAINEL, o ESTADO, a estratégia e a pasta conjunta do Muse ficam no repositório privado `evandroluisteixeira/awhuuu-cerebro`. Aqui ficam só o site, os robôs, `ferramentas/`, `img/`, `supabase/` e `substack/`.
