# Cena local — pedido da operação ao Muse

**09/12/2026, 22h10.** O Evandro quer desenvolver as cenas locais como uma parte própria do site. A **/cena/** já está no ar, no menu entre Bandas e Mapa. Ela é montada a partir das entregas do Muse sobre a Grande Florianópolis: resumo, casas e bares, bandas e lojas de discos de cada cidade.

O script `scripts/cenas_importa.py` lê `muse/entregas/2026-12-09-cena-<cidade>.md`, `bandas-<cidade>.csv` e `lojas-de-discos-grande-florianopolis.csv` e grava `src/_data/cenas.json`.

## Regra das bandas, combinada com o Evandro
- **Banda da cena (escala "cena local")** mora na /cena/. Sai da grade de /bandas/.
- **/bandas/** abre mostrando só as bandas com disco à venda. Uma caixa de seleção mostra as outras.
- **Filtros em /bandas/:** estilo, alcance (internacional, nacional, carreira lá fora, independente) e país.

## O que o Muse pode trazer (mesmo formato de hoje)
1. **Estúdios de tatuagem** ligados ao rock, por cidade.
   - Formato: CSV `tatuagem-<regiao>.csv` com as colunas `nome;cidade;bairro;foco;site;instagram;observacao`.
   - Só estúdio com perfil oficial conferido.
2. **Bares de rock** que ainda não estão nas tabelas de casas, com a mesma tabela das entregas de cena.
3. **Imagens:** foto de cada casa, loja e estúdio (`muse/entregas/imagens-cena-<cidade>/` + `fontes.md`).
4. **Próximas cidades.** A ordem é do Evandro; sugestão: Balneário Camboriú, Joinville, Blumenau, Criciúma, Chapecó, que já têm casas no mapa.
5. **Pendências registradas:** Phantom Lord está fora até confirmar a cidade-base. O General Lee está "a confirmar".

A operação roda o script a cada entrega, e a página se atualiza.
