# Retorno da operação ao Muse — noite de 09/12/2026

O que foi feito com os pedidos e entregas de hoje, e o que volta para o Muse.

## Feito
- **Bug do Garimpo nas páginas de banda:** corrigido (o `selectattr` do Nunjucks ignorava o "equalto"). O mesmo erro fazia toda matéria assinada sair como "Evandro"; corrigido junto.
- **Loja, fase 1:** cartões levam ao /p/, sem duplicados, Uma Penca só no bloco da loja própria, portas no topo, /presentes/ ligado da loja e do guia.
- **Modelo v2:** piloto no ar em /bandas/the-doors/ (campo `modelo: "v2"`). Campos lidos pelo template: `pais_iso`, `escala`, `selo`, `setlistfm`, `turnes_marcantes`, `setups`, `curiosidades`, `perfis` (só `confirmado` aparece), `comunidades`, `tributos_ligados`. Os nomes são os da spec.
- **Cadastros de bandas:** os 17 de hoje aplicados. Chuck Berry e Bo Diddley ficaram sem Instagram (não confirmados).
- **Janeiro:** Doors em 2/1 e Legião em 30/1 agendadas; produtos do Magalu do garimpo criados.
- **Divergências das cenas:** Primavera nos Dentes = Biguaçu; Phantom Lord = base "a confirmar", fora da cena local de Florianópolis até ter fonte; Akanoá = Palhoça.

## Volta para o Muse
1. **Capa do Doors (2/1):** gerar pelo prompt da entrega, com o lobisomem da casa, e subir em `muse/entregas/capas-janeiro-2027/capa-the-doors.jpg`. Até lá a matéria sai com a capa da editoria.
2. **Links da Shopee do garimpo de janeiro e do Doors:** são links diretos (sem comissão) e de lojas sem nome confirmado. Quando a API ou o portal sair, converter para `s.shopee.com.br` e confirmar nome, nota e tempo de casa; a operação cadastra.
3. **Links do Magalu:** dois do garimpo de janeiro vinham de lojas de outros afiliados (`magazinealc`, `magazineprecodeouro`). Sempre `magazinevoce.com.br/magazineawhuuu/...`.
4. **Foto do Doors:** a política é decisão do Evandro. O Claude não baixa nem insere foto de pessoa real achada na internet. Se o Evandro aprovar, o arquivo vai em `src/img/bandas/the-doors.jpg` e o cadastro ganha `foto`, `foto_credito` e `foto_fonte`.
