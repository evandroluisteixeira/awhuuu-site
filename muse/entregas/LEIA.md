# Entregas do Muse

Tudo que o Muse produz para a operação usar entra aqui, um arquivo por entrega:

- `AAAA-MM-DD-assunto.md` para texto, pauta, rascunho de matéria, prompt de imagem ou animação, pesquisa de banda ou de cena.
- `AAAA-MM-DD-assunto.csv` ou `.json` para listas (produtos, links, bandas, casas, vendedores a vetar).

No mesmo commit, a linha do item no `docs/PAINEL-PRODUCAO.md` ganha o caminho do arquivo na coluna Evidência.
A pasta `workspace/awhuuu/` do ambiente do Muse não é visível para a operação.

Formatos que a operação aplica direto:
- vendedores ou anúncios a vetar: linhas `trecho do link ou nome do vendedor;motivo;evidência`;
- produto: `banda;disco;formato;loja;link;preço;data;vendedor;observação`;
- banda: `nome;cidade;estilo;ano de início;instagram;site;fontes`.
