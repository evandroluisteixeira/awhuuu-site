"""Cenas da Semana de janeiro de 2027: 11, 18, 20, 25 e 27/01. python3 ferramentas/arte/janeiro_cenas.py [slug]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cena_tipo import *

def pegadas(im, d, x0, y0, x1, y1):
    """Pegadas do curupira: a trilha sobe e os dedos apontam para baixo."""
    for i in range(6):
        cx = x0 + (x1 - x0) * (0.32 if i % 2 else 0.68); cy = y0 + 42 + (y1 - y0 - 90) * i / 5
        c = SANGUE if i == 5 else OSSO
        d.ellipse([cx - 27, cy - 42, cx + 27, cy + 26], fill=c)
        for k in range(5): d.ellipse([cx - 33 + k * 14, cy + 32 - abs(k - 2) * 3, cx - 23 + k * 14, cy + 43 - abs(k - 2) * 3], fill=c)

def mesas(im, d, x0, y0, x1, y1):
    """Mesas de escola, um compensado em cima e um microfone: o palco."""
    w = (x1 - x0) / 4; topo = y0 + (y1 - y0) * 0.60
    d.rectangle([x0 - 12, topo - 26, x1 + 12, topo - 8], fill=SANGUE)
    for i in range(4):
        a = x0 + i * w
        d.rectangle([a + 5, topo, a + w - 5, topo + 16], fill=OSSO)
        for p in (a + 14, a + w - 22): d.rectangle([p, topo + 16, p + 8, y1 - 20], fill=OSSO)
    cx = (x0 + x1) / 2
    d.line([cx, topo - 26, cx, y0 + 70], fill=OSSO, width=8)
    d.line([cx - 50, topo - 30, cx + 50, topo - 30], fill=OSSO, width=8)
    d.ellipse([cx - 26, y0 + 20, cx + 26, y0 + 82], fill=OSSO)

def caudas(im, d, x0, y0, x1, y1):
    """Uma cauda que vira duas."""
    cx = (x0 + x1) / 2; h = y1 - y0
    for s, cor in ((1, SANGUE), (-1, OSSO)):
        for k in range(600):
            t = k / 599; y = y1 - 30 - h * 0.88 * t
            ab = max(0, t - 0.35) / 0.65
            x = cx + s * (ab ** 0.8) * (x1 - x0) * 0.36 + math.sin(t * 7) * 24 * (1 - ab * .4)
            r = 25 - 13 * t
            d.ellipse([x - r, y - r, x + r, y + r], fill=cor if t > 0.35 else OSSO)

def lampada(im, d, x0, y0, x1, y1):
    """A lâmpada fora do soquete."""
    cx = (x0 + x1) / 2; cy = y0 + (y1 - y0) * 0.62; r = (y1 - y0) * 0.21
    for k in range(13):
        a = math.pi * k / 12
        d.line([cx - math.cos(a) * r * 1.3, cy + math.sin(a) * r * 1.3, cx - math.cos(a) * r * 1.65, cy + math.sin(a) * r * 1.65], fill=SANGUE, width=7)
    d.line([cx, y0, cx, y0 + 40], fill=OSSO, width=6)
    d.rectangle([cx - 42, y0 + 40, cx + 42, y0 + 88], fill=OSSO)
    topo = cy - r * 1.02
    for k in range(3): d.rectangle([cx - 34, topo - 46 + k * 16, cx + 34, topo - 37 + k * 16], fill=SEPIA)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=OSSO)
    d.line([cx - 30, cy - 12, cx - 12, cy + 22, cx, cy - 12, cx + 12, cy + 22, cx + 30, cy - 12], fill=SANGUE, width=6)

def fita(im, d, x0, y0, x1, y1):
    """Fita K7 da primeira demo."""
    cy = (y0 + y1) / 2; w = x1 - x0; h = w * 0.63; t = cy - h / 2; esc = (20, 18, 16)
    d.rounded_rectangle([x0, t, x1, t + h], 18, fill=OSSO)
    d.rectangle([x0 + 24, t + 24, x1 - 24, t + h * 0.66], fill=esc)
    d.text(((x0 + x1) / 2, t + 24 + h * 0.09), 'DEMO · JUL/1989', font=fonte('monob', int(w / 16)), fill=OSSO, anchor='mm')
    for s in (-1, 1):
        cx = (x0 + x1) / 2 + s * w * 0.2; r = w * 0.075; c = t + h * 0.46
        d.ellipse([cx - r, c - r, cx + r, c + r], fill=SANGUE); d.ellipse([cx - r * .4, c - r * .4, cx + r * .4, c + r * .4], fill=OSSO)
    d.polygon([(x0 + w * .2, t + h), (x0 + w * .25, t + h * .8), (x1 - w * .25, t + h * .8), (x1 - w * .2, t + h)], fill=esc)

K = 'CENA DA SEMANA · '
SOC = 'Fonte: Mateus Felipe Socha, dissertação, UFFS, 2021'
BLO = 'Fontes: blog Heavy em Fpolis; L. F. Oliveira, Além do Mito Nórdico, 2025'
P = {
 'curupira': lambda: montar('curupira', K + 'GUARAMIRIM', ([('CURUPIRA', 170), ('ROCK CLUB', 150)], 'GUARAMIRIM · DESDE 1992'), pegadas,
   (['CURUPIRA', 'ROCK CLUB'], 'O BAILE QUE DEU ERRADO', 'no meio do mato, desde 1992 · arrasta →'), [
   ('9 DE MAIO DE 1992', ['ERA PARA SER', 'BAILE SERTANEJO'], 'Ivair Nicocelli ergueu um salão na terra da família, com lagoa e árvore em volta. Não ia ninguém. Os amigos roqueiros propuseram outra coisa: seis bandas na mesma noite.', 'Fonte: Edson Luís de Souza, ao Overmundo, 2006', '92', 104),
   ('O PÚBLICO', ['40 QUILÔMETROS', 'DE BICICLETA'], 'Teve gente que foi de Joinville e de Blumenau pedalando. Depois do show, ainda faltava a volta. Quem via a banda dos amigos montava a sua.', 'Fonte: Edson Luís de Souza, ao Overmundo, 2006', '40', 104),
   ('O CRÍTICO DA CASA', ['O BANANEIRA'], 'Quando gostava do show, ele plantava bananeira no meio do público. Se ficava em pé, a banda já sabia como tinha ido.', 'Fonte: Edson Luís de Souza, ao Overmundo, 2006', '!', 150),
   ('QUEM PASSOU', ['DO CÓLERA AO', 'CANSEI DE SER SEXY'], 'Cólera em 1998. Ratos de Porão em 2000. The Varukers, da Inglaterra, em 2001. Cansei de Ser Sexy em 2006. E a Eutha, de São José, dezenove vezes.', 'Fonte: linha do tempo do blog Histórico do Curupira', '750', 96),
   ('O ADEUS', ['ACABOU. TRÊS MESES', 'DEPOIS, TINHA SHOW'], 'Dezembro de 2000: três dias de despedida, mais de vinte bandas. Em 10 de março de 2001, a lista registra outro show. Veio um incêndio, e ele continuou.', 'Fontes: Histórico do Curupira; blog do clube, 2011', '2001', 96),
   ('AS FITAS', ['QUEM GUARDOU', 'TUDO ISSO'], 'Edson juntou os cartazes desde o primeiro show e digitalizou mais de 450 fitas demo. Uma pesquisa de doutorado usou arquivos como o dele.', 'Fonte: Ricardo Neumann, revista Resgate, 2014', 'K7', 104)],
   ['QUAL A MAIOR LOUCURA', 'QUE VOCÊ JÁ FEZ PARA', 'CHEGAR A UM SHOW?']),
 'banda-repolho': lambda: montar('banda-repolho', K + 'CHAPECÓ', ([('BANDA', 130), ('REPOLHO', 200)], 'CHAPECÓ · DESDE 1991'), mesas,
   (['REPOLHO'], 'O PALCO ERAM AS MESAS DA ESCOLA', 'o rock que assumiu o sotaque · arrasta →'), [
   ('6 DE JULHO DE 1991', ['UM COMPENSADO', 'E UMA MÚSICA SÓ'], 'Colégio Pedro Maciel. Juntam as mesas, põem uma chapa em cima. O guitarrista, autor da música, não sobe. A banda toca "Chapecó", e acabou o show.', SOC, '1', 104),
   ('O NOME', ['A DELES É ALFACE.', 'A NOSSA É REPOLHO'], 'Havia na cidade uma banda chamada A Face. Demétrio Panarotto ouviu o nome, trocou a verdura e ficou.', SOC, 'A', 96),
   ('A BATERIA', ['EM CIMA DE', 'UM PAPELÃO'], 'Ensaiavam num porão de chão batido. Anderson Gambatto montava a bateria em cima de um papelão.', SOC, '91', 110),
   ('JUNHO DE 1993', ['"GRUNGE-RURAL"'], 'Foi assim que a revista Bizz definiu o som, depois de um show em Curitiba. A banda de Chapecó tinha dois anos.', 'Fonte: Bizz, junho de 1993, citada por Socha, UFFS, 2021', '93', 130),
   ('AO VIVO NA TV', ['O PEDIDO:', 'AQUELA NÃO'], 'Aniversário da cidade, Jornal do Almoço na praça. A organização pede que não toquem "Chapecó", que fala mal da aniversariante. Eles sobem ao palco fantasiados.', SOC, 'TV', 120, ('src/img/materias/banda-repolho/praca-desbravador.webp', 'A catedral e o Desbravador, no Centro de Chapecó, hoje. Foto: Faxinalense, CC BY-SA 4.0', 0.5, 0.35)),
   ('A COLONAGEM', ['O XINGAMENTO', 'VIROU BANDEIRA'], 'Chamar de colono era ofensa. A Repolho pegou o sotaque e a horta e fez rock com isso, do lado de quem fala assim.', SOC, '!', 110, ('src/img/materias/banda-repolho/chapeco-centro.webp', 'O Centro de Chapecó. Foto: Ddcostella, CC BY-SA 3.0', 0.5, 0.5))],
   ['QUE PALAVRA DO SEU', 'LUGAR MERECIA VIRAR', 'NOME DE BANDA?']),
 'munoz': lambda: montar('munoz', K + 'FLORIPA', ([('MUÑOZ', 220)], 'DOIS IRMÃOS · FLORIANÓPOLIS'), caudas,
   (['MUÑOZ'], 'DOIS IRMÃOS, UMA PAREDE DE SOM', 'pararam quando dava certo · arrasta →'), [
   ('QUEM', ['UMA GUITARRA', 'E UMA BATERIA'], 'Mauro Fontoura canta e toca guitarra. Samuel toca bateria. São de Mineiros, em Goiás, montaram a banda em Uberlândia e fizeram de Florianópolis a casa.', 'Fonte: Rifferama, 2025', '2', 112, ('src/img/materias/munoz/uberlandia.webp', 'Uberlândia, onde a banda começou. Foto: Will7, CC BY-SA 4.0', 0.5, 0.3)),
   ('JUNHO DE 2016', ['SETE BANDAS,', 'UMA SALA'], 'Depois de dois festivais de stoner, gente de quatro estados foi parar na casa dos irmãos e tocou lá. Virou parte do documentário Medusalodoom.', 'Fonte: Rifferama', '7', 120),
   ('NEKOMATA, 2019', ['O GATO DE', 'DUAS CAUDAS'], 'O bicho do folclore japonês dá nome ao disco. Entram percussão e sintetizador. "Vodum" repete o mesmo riff do começo ao fim, feito mantra.', 'Fonte: Rifferama, 2019', '19', 120),
   ('MARÇO DE 2020', ['NADA DE SHOW', 'PELA INTERNET'], 'Enquanto muita banda gravava na sala, o Muñoz preferiu parar. A pausa já estava na cabeça dos dois antes da pandemia.', 'Fonte: Mauro Fontoura, ao Rifferama, 2025', '20', 112),
   ('TWINS, 2025', ['GÊMEOS, COM UMA', 'MÚSICA DE TUBA'], 'Oito faixas captadas pelos próprios irmãos. Uma é de Ty Segall. Outra é de Theon Cross, que toca tuba, refeita para guitarra e bateria.', 'Fonte: Rifferama, 2025', '8', 104),
   ('O PALCO', ['CONTINUAM', 'SENDO DOIS'], 'Duas faixas do disco novo têm camadas demais para tocar ao vivo. Em vez de chamar mais gente, eles deixaram as duas de fora.', 'Fonte: Mauro Fontoura, ao Rifferama, 2025', '2', 120)],
   ['QUAL O MAIOR BARULHO', 'QUE VOCÊ JÁ OUVIU', 'DUAS PESSOAS FAZEREM?'], ('src/img/cena/bandas/munoz.webp', 'Mauro e Samuel Fontoura. Divulgação / Muñoz', 0.5, 0.3)),
 'bar-ocidente': lambda: montar('bar-ocidente', K + 'PORTO ALEGRE', ([('BAR', 130), ('OCIDENTE', 180)], 'PORTO ALEGRE · DESDE 1980'), lampada,
   (['OCIDENTE'], 'O OVO, A LÂMPADA E O SOBRADO', 'o bar que insiste desde 1980 · arrasta →'), [
   ('16 DE MAIO DE 1984', ['A ESTREIA DOS', 'REPLICANTES'], 'Quarta-feira. Voam ovos e cuspe. Wander Wildner desatarraxa uma lâmpada e leva a língua ao soquete. Uma mesa de luz entra em curto.', 'Fonte: Jornal do Comércio, 2019', '84', 112),
   ('DEZEMBRO DE 1980', ['SEIS AMIGOS,', 'NENHUM TELHADO'], 'Abrem um bar num casarão do fim do século 19, na Osvaldo Aranha. Chovia dentro. Daqueles sócios, ficou um: Fiapo Barth.', 'Fontes: Jornal do Comércio, 2020; Brasil de Fato, 2021', '80', 112, ('src/img/materias/bar-ocidente-replicantes/sobrado.webp', 'O sobrado do Ocidente, no Bom Fim. Foto: Eugenio Hansen, OFS, CC BY-SA 3.0', 0.5, 0.35)),
   ('AO MEIO-DIA', ['PUNK À NOITE,', 'ARROZ NO ALMOÇO'], 'Desde abril de 1981 o bar serve almoço vegetariano. Mesma porta, outra clientela. Ou a mesma, de ressaca.', 'Fonte: Jornal do Comércio, 2020', '12h', 104),
   ('JUNHO DE 1989', ['BOM FIM,', 'PEQUIM'], 'A polícia invade o bar. A resposta é um show no Araújo Vianna e um movimento com o nome da cidade que estava no noticiário do mundo inteiro.', 'Fonte: Brasil de Fato, 2021', '89', 140, ('src/img/materias/bar-ocidente-replicantes/araujo-vianna.webp', 'O Araújo Vianna. Foto: Eugenio Hansen, OFS, CC BY-SA 4.0', 0.5, 0.4)),
   ('PERTO DE 1996', ['DOIS ANOS', 'SEM NOITE'], 'Briga com a vizinhança, e a noite fecha. A esquina esvazia e fica perigosa. Os vizinhos percebem que gente na rua era segurança. A noite volta.', 'Fonte: Fiapo Barth, ao Jornal do Comércio, 2022', '2', 130),
   ('JULHO DE 2021', ['SOCORRO', 'OCIDENTE'], 'Com a porta fechada pela pandemia, a casa fez um festival on-line para pagar as contas. Continua lá.', 'Fonte: Brasil de Fato, 2021', 'SOS', 140)],
   ['QUE BAR DA SUA CIDADE', 'NÃO PODE FECHAR', 'NUNCA?'], ('src/img/materias/bar-ocidente-replicantes/porta.webp', 'A porta do Ocidente à noite. Foto: Eduardo Otubo, CC BY 2.5', 0.6, 0.5)),
 'necrobutcher': lambda: montar('necrobutcher', K + 'FLORIPA', ([('A BANDA QUE', 120), ('NUNCA FEZ', 130), ('SHOW', 170)], 'NECROBUTCHER · 1988'), fita,
   (['A BANDA QUE', 'NUNCA FEZ SHOW'], 'NECROBUTCHER · FLORIANÓPOLIS, 1988', 'da garagem para o mundo, pelo correio · arrasta →'), [
   ('CAPOEIRAS', ['TRÊS MENINOS', 'E UMA GARAGEM'], 'Tinham entre 15 e 17 anos em 1989. Ensaiavam na garagem do baterista. Procuraram um baixista e não acharam.', BLO, '15', 112),
   ('JULHO DE 1989', ['A BLASFÊMIA NO', 'ESTÚDIO GOSPEL'], 'A primeira demo se chama Schizophrenic Christianity. Foi gravada num estúdio evangélico de São José.', BLO, '†', 104),
   ('O CORREIO', ['QUARENTA AMIGOS', 'QUE NUNCA VIRAM'], 'Cada um trocava carta e fita com mais de quarenta pessoas. Zines de Foz do Iguaçu e do Peru falavam deles. Show na cidade, nenhum.', BLO, '40', 96),
   ('AS IDEIAS', ['CONTRA O DESFILE', 'DE 7 DE SETEMBRO'], 'Eram vegetarianos e distribuíam na rua manifesto contra o militarismo. O barulho vinha com bilhete.', BLO, '7', 96),
   ('O OUTRO LADO', ['O QUE ESSA CENA', 'PRECISA OUVIR'], 'Uma pesquisa da UFFS mostra que cresceu a simpatia pelo nazismo em parte do black metal do estado. Banda assim não entra aqui.', 'Fonte: Leandro Freitas Oliveira, dissertação, UFFS, 2024', '!', 96),
   ('2013', ['AS FITAS VIRARAM', 'VINIL LÁ FORA'], 'Um selo americano juntou as duas demos e os ensaios de 1989 num LP. Quase um quarto de século depois. Show, nenhum.', 'Fontes: Spirit of Metal; Sound Cave', 'LP', 100)],
   ['QUAL BANDA DA SUA', 'CIDADE SÓ EXISTIU', 'NA GARAGEM?']),
}
if __name__ == '__main__':
    for s in (sys.argv[1:] or P): P[s]()
