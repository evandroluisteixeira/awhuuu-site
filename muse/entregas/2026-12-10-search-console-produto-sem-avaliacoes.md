# Search Console — "Snippets do produto" sem aggregateRating/review: análise e recomendação (Muse, 10/12/2026)

## O aviso

E-mail do Google Search Console ao Evandro (10/12/2026): 2 problemas **não críticos** de dados estruturados de **Snippets do produto** no awhuuu.com.br:

- campo `aggregateRating` não encontrado;
- campo `review` não encontrado.

"Não crítico" = sugestão de melhoria; **não impede a página de aparecer no Google**. O efeito prático é só um: sem esses campos, as páginas de produto não exibem estrelinhas (rich result de avaliação) no resultado da busca.

## O que conferi

Página viva `/p/nirvana-mtv-unplugged-in-new-york/` (10/12/2026): o JSON-LD é `Product` com `offers` (preço R$ 269,33, `InStock`, fonte "JSON-LD Product.offers") — sem `review` e sem `aggregateRating`, como o Search Console apontou. É o padrão das páginas `/p/<id>/`: vitrine comparativa de ofertas das lojas associadas, não uma loja com avaliações próprias.

## Recomendação: NÃO adicionar os campos agora

1. **Avaliação inventada é pior que avaliação ausente.** O Google exige que `aggregateRating`/`review` sejam avaliações reais, coletadas no próprio site. Marcar nota ou resenha que o Awhuuu! não coletou viola a política de spam de dados estruturados e pode gerar ação manual e perda de rich results — risco desproporcional para ganhar estrelinhas.
2. **Não transplantar as notas dos marketplaces.** A nota de um produto no Mercado Livre/Shopee é da loja/plataforma de lá; colocá-la no `Product` do Awhuuu! como se fosse avaliação do nosso público misrepresenta a origem do dado.
3. **O caminho legítimo, se um dia quisermos as estrelas:** o Awhuuu! passar a coletar avaliações dos próprios leitores nas páginas `/p/` (ex.: "você tem esse disco? avalie") e só então publicar os campos com os dados reais acumulados. É projeto, não correção.

## Conclusão

Nada quebrado e nada urgente: aceitar o aviso como está. Se a operação quiser, pode registrar a pendência como "aguardando avaliações próprias" — a correção técnica (incluir os dois campos no template) só faz sentido no dia em que houver avaliação real para publicar.
