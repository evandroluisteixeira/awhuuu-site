# Pasta conjunta Muse + Claude operação

- `muse/entregas/` — o que o Muse entrega para a operação usar (texto, pauta, prompt, pesquisa, listas).
- `muse/pedidos/` — o que a operação pede ao Muse, um arquivo por pedido, com prazo.

Nome dos arquivos: `AAAA-MM-DD-assunto.md` (ou `.csv` / `.json` para listas).
Quem entrega ou pede atualiza a linha do item em `docs/PAINEL-PRODUCAO.md` no mesmo commit, com o caminho do arquivo na coluna Evidência.
Ninguém edita os arquivos dos robôs à mão (`src/_data/garimpo.json`, `achadosDoLobo.json`, `fila_estado.json`, `fila.json`): mudanças passam por entrega + operação.
