"""Pedradas #7 (Roots), #8 (Disintegration) e #9 (Secos & Molhados), janeiro de 2027. python3 ferramentas/arte/janeiro_pedradas.py [7 8 9]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pedrada_tipo import montar
G = 'Fonte: Flávio Garcia da Silva, dissertação, UFMG, 2019'
P = {
'7': lambda: montar('pedrada7', 7, ['ROOTS'], 'SEPULTURA · 1996 · ARRASTA →', [
  ('A FICHA', ['KORN, CARLINHOS', 'E XAVANTE'], 'Sexto do Sepultura, 20 de fevereiro de 1996. Gravado em Malibu com Ross Robinson, o produtor do Korn. Carlinhos Brown em Ratamahatta. E uma faixa gravada no Mato Grosso.', 'Fontes: Wikipedia (EN); Louder', '96', 96),
  ('NOVEMBRO DE 1995', ['TRÊS AVIÕES', 'ATÉ A ALDEIA'], 'Pimentel Barbosa, terra Xavante. Um dos aviões só leva equipamento. O técnico Evandro Lopes troca o gerador barulhento por duas baterias de carro.', G, '95', 104),
  ('A ESCOLHA', ['O CANTO VEIO', 'DE UM SONHO'], 'Os Xavante mostram primeiro um canto cerimonial. A banda não gosta. Aí mostram Datsi Wawere, canto de cura, trazido em sonho por um ancião. É esse.', G, '1', 104),
  ('A CARONA', ['FOI ESTRATÉGIA', 'DOS XAVANTE'], 'Jurandir Siridiwẽ conta que aceitaram para que o mundo soubesse do povo. Para ele, quem pegou carona na fama dos roqueiros foram os Xavante.', G, '!', 104),
  ('O ROSTO', ['NA CAPA, UM', 'KARAJÁ'], 'O rosto veio da nota de mil cruzeiros. Caimi Waiassé reconheceu a pintura: é Karajá, outro povo. Ele se surpreendeu quando viu.', G, '1000', 110),
  ('A CONTA', ['E O DINHEIRO', 'DOS DIREITOS?'], 'Cipassé diz que o povo recebeu na primeira venda do disco. Depois, não mais. O técnico Evandro Lopes ficou fora dos créditos.', G, '$', 104),
 ], ['ROOTS OU', 'CHAOS A.D.?'], tam_capa=230, disco=('roots.webp', 'O rosto saiu da antiga nota de mil cruzeiros. A arte do disco é de Michael Whelan.', None)),
'8': lambda: montar('pedrada8', 8, ['DISINTE-', 'GRATION'], 'THE CURE · 1989 · ARRASTA →', [
  ('A FICHA', ['MEDO DE FAZER', '30 ANOS'], 'Oitavo do Cure, 2 de maio de 1989. Robert Smith tinha feito trinta onze dias antes, e achava que era tarde para deixar um disco grande.', 'Fontes: Rolling Stone, 2019; Radio X', '30', 104),
  ('O SILÊNCIO', ['ELE PAROU', 'DE FALAR'], 'Robert Smith conta que queria um ambiente meio desagradável no estúdio e entrou numa das suas fases de não conversar com ninguém. Depois admitiu que era pretensão.', 'Fonte: Long Live Vinyl, 2019', 'PST', 120),
  ('MAS...', ['ROGER LEMBRA', 'DE GARGALHADA'], 'O tecladista Roger O\'Donnell conta outra história: piada, risada e bagunça. Segundo ele, o clima nunca foi sério.', 'Fontes: Long Live Vinyl, 2019; Stereoboard', 'HA', 104),
  ('O INCÊNDIO', ['FOGO NO', 'ESTÚDIO'], 'Primeira noite, pane elétrica no quarto de Smith. Ele volta para buscar a bolsa com as letras. As fotos de Mary saem chamuscadas. Delas vem Pictures of You.', 'Fonte: Radio X', '1', 120),
  ('O CRÉDITO', ['"OTHER', 'INSTRUMENT"'], 'Lol Tolhurst, fundador e amigo de escola, aparece assim no encarte: outro instrumento. Bebia muito. Disse que metade do disco não prestava. Três semanas depois, foi demitido por carta.', 'Fontes: Radio X; Long Live Vinyl, 2019', 'LOL', 120),
  ('A GRAVADORA', ['OUVIRAM E', 'DETESTARAM'], 'A Elektra escreveu à banda prevendo um desastre comercial. Dali saiu Lovesong, presente de casamento para Mary, que chegou ao segundo lugar nos Estados Unidos.', 'Fontes: The Quietus, 2019; Radio X', '2', 120),
 ], ['DISCO TRISTE', 'FAZ BEM?'], tam_capa=170, sem_foto=(['UM ROSTO NO', 'MEIO DAS FLORES'], 'É a primeira vez que o rosto de Robert Smith aparece reconhecível numa capa do Cure. A foto é de Andy Vella.', 'Fonte: Radio X')),
'9': lambda: montar('pedrada9', 9, ['SECOS &', 'MOLHADOS'], '1973 · QUATRO CANAIS · ARRASTA →', [
  ('A FICHA', ['QUINZE DIAS,', 'QUATRO CANAIS'], 'Estúdio Prova, São Paulo, de 23 de maio a 8 de junho de 1973. João Ricardo, Ney Matogrosso e Gerson Conrad, com uma banda que vinha do teatro.', 'Fonte: BBC News Brasil, 2023', '73', 104),
  ('A TIRAGEM', ['1.500 CÓPIAS.', 'DEZ DIAS'], 'Foi o tempo que durou a primeira leva. Em sete meses, chegou perto de 800 mil. Vendeu mais que Roberto Carlos no fim de 1973.', 'Fontes: BBC News Brasil, 2023; IstoÉ', '10', 104),
  ('O VINIL', ['DERRETERAM OS', 'OUTROS DISCOS'], 'Com a crise do petróleo, faltou matéria-prima. A gravadora derreteu encalhe para prensar mais Secos & Molhados.', 'Fonte: BBC News Brasil, 2023', 'PVC', 100),
  ('O CENSOR', ['A QUE PASSOU'], 'Ney até hoje não sabe como Primavera nos Dentes escapou da censura. A letra é de João Apolinário, que tinha lutado contra a ditadura portuguesa.', 'Fonte: Rolling Stone Brasil, 2025', 'OK', 130),
  ('O ROSTO', ['POR QUE ELE', 'PINTAVA A CARA'], 'Ney diz que era para poder andar na rua sem ser reconhecido. João Ricardo diz que era o glam de Bowie e Alice Cooper. Funcionou dos dois jeitos.', 'Fonte: Rolling Stone Brasil', '2', 104),
  ('AGOSTO DE 1974', ['ACABOU NO', 'FANTÁSTICO'], 'Um ano depois do disco, o país soube do fim pela televisão. Antes, os outros dois tinham pedido a Ney que largasse a maquiagem e a dança.', 'Fontes: BBC News Brasil; Rolling Stone Brasil', '74', 110),
 ], ['SANGUE LATINO', 'OU O VIRA?'], tam_capa=180, sem_foto=(['QUATRO CABEÇAS', 'NA BANDEJA'], 'Noite gelada de junho. Quatro músicos sentados em tijolos, com a cabeça entre pão, cebola e linguiça. A ideia veio de uma foto que Antônio Carlos Rodrigues tinha feito com a mulher, Ceni.', 'Fonte: BBC News Brasil, 2023')),
}
if __name__ == '__main__':
    for n in (sys.argv[1:] or P): P[n]()
