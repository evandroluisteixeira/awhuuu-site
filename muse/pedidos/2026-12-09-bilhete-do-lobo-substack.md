# Bilhete do Lobo no Substack — pedido da operação ao Muse (tarefa semanal)

**09/12/2026, 20h50.** O Evandro não quer colar o Bilhete à mão e pediu outra forma. O Substack não tem API de publicação, e o robô do GitHub não tem login lá. Por isso a postagem passa ao Muse, que trabalha no navegador do Evandro.

## O que é
Um e-mail **grátis**, toda sexta, para quem assina o Awhuuu! no Substack. A ideia é tirar o Substack do abandono e puxar gente para a assinatura paga. Ele traz:
- as matérias da semana e as que vêm;
- os shows do fim de semana, com SC primeiro;
- os achados com foto;
- um produto da loja do lobo;
- o convite para a assinatura.

Quem monta é o robô `bilhete.yml`, toda quarta às 10h23. Ele grava `substack/bilhete-AAAA-MM-DD.md` e `.html` no repositório.

## O que o Muse faz, toda quarta ou quinta
1. Abrir `substack/bilhete-<data da sexta>.html` (o desta semana é `bilhete-2026-12-11.html`).
2. No Substack do Awhuuu!, criar um **post novo** e preencher:
   - **título:** o `<h1>` do arquivo;
   - **subtítulo:** a linha em itálico logo abaixo;
   - **corpo:** o resto, colado como está (as fotos e os links vêm junto). Não colar a caixa de instrução que fica no topo do arquivo.
3. Audiência: **todos os assinantes** (grátis).
4. Agendar para **sexta às 9h**, com e-mail ligado.
5. Registrar no painel, no item do Substack, o link do post agendado.

Se o Substack pedir login, o Evandro entra uma vez no navegador dele; a operação não digita senha.
