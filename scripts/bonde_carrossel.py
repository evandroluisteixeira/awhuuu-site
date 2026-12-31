"""Gera o carrossel do Último Bonde a partir de src/_data/agenda.json.

Uso: python3 scripts/bonde_carrossel.py REPO INICIO FIM SAIDA [TITULO DA LISTA]
Precisa de playwright com chromium. Ex.: python3 scripts/bonde_carrossel.py . 2026-12-11 2026-12-13 img/posts/dezembro/bonde-1112
"""
import json, sys, base64, pathlib, datetime, html
from playwright.sync_api import sync_playwright

repo, ini, fim, saida = sys.argv[1:5]
titulo_lista = sys.argv[5] if len(sys.argv) > 5 else None
repo = pathlib.Path(repo)
out = repo / saida
out.mkdir(parents=True, exist_ok=True)
F = pathlib.Path('/tmp/fonts')
F.mkdir(exist_ok=True)
import urllib.request
for f in ['anton/Anton-Regular.ttf', 'sairastencilone/SairaStencilOne-Regular.ttf', 'spacemono/SpaceMono-Regular.ttf', 'spacemono/SpaceMono-Bold.ttf']:
    local = repo / 'ferramentas/arte/fontes' / f.split('/')[1]  # 24/12: a do repositório primeiro (o GitHub respondeu 429 e o robô caiu)
    if local.exists():
        (F/local.name).write_bytes(local.read_bytes())
    elif not (F/f.split('/')[1]).exists():
        urllib.request.urlretrieve('https://raw.githubusercontent.com/google/fonts/main/ofl/' + f, F/f.split('/')[1])

def b64(p, mime):
    return f"data:{mime};base64," + base64.b64encode(pathlib.Path(p).read_bytes()).decode()

fontes = f"""
@font-face{{font-family:Anton;src:url({b64(F/'Anton-Regular.ttf','font/ttf')})}}
@font-face{{font-family:Stencil;src:url({b64(F/'SairaStencilOne-Regular.ttf','font/ttf')})}}
@font-face{{font-family:Mono;src:url({b64(F/'SpaceMono-Regular.ttf','font/ttf')})}}
@font-face{{font-family:Mono;font-weight:700;src:url({b64(F/'SpaceMono-Bold.ttf','font/ttf')})}}
"""
emblema = b64(repo/'src/img/awhuuu-emblema.webp', 'image/webp')
palavra = b64(repo/'src/img/awhuuu-palavra.webp', 'image/webp')
arte = b64(repo/'src/img/capas/ultimo-bonde.webp', 'image/webp')

CREME, VERM, TAN = '#f1dcae', '#d8262b', '#c99a5b'
ruido = "data:image/svg+xml;utf8," + "<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .09 0'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>"

base_css = f"""{fontes}
*{{margin:0;padding:0;box-sizing:border-box}}
body{{width:1080px;height:1350px;background:#151312;color:{CREME};position:relative;overflow:hidden}}
.ruido{{position:absolute;inset:0;background:url("{ruido}");pointer-events:none;z-index:5}}
.topo{{position:absolute;top:78px;left:72px;font-family:Stencil;font-size:34px;color:{TAN};letter-spacing:1px;z-index:6}}
.emb{{position:absolute;top:70px;right:70px;width:92px;height:92px;border-radius:50%;z-index:6}}
.rodape{{position:absolute;left:72px;right:72px;bottom:70px;border-top:1px solid #3a3330;padding-top:28px;font-family:Mono;font-size:24px;color:#8f8478;display:flex;justify-content:space-between;align-items:center;z-index:6}}
.rodape img{{height:92px}}
"""

DIAS = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM']
ag = json.load(open(repo/'src/_data/agenda.json'))
shows = sorted([s for s in ag['shows'] if ini <= s.get('data', '') <= fim and not s.get('publicidade')],
               key=lambda s: (s['data'], s.get('hora') or '99'))

# Nome limpo: tira "Banda - ", a data repetida e o nome da casa quando vem colado no título; hora como "20h".
import re as _re
def _limpa(s):
    s = dict(s)
    n = _re.sub(r'^\s*(banda|show)\s*[-–:]\s*', '', s.get('banda', ''), flags=_re.I)
    n = _re.sub(r'^\s*\[[^\]]*\]\s*', '', n)  # "[Reservas de mesa] Tributo…" → "Tributo…"
    n = _re.sub(r'[,|\-–]?\s*\d{1,2}/\d{1,2}(/\d{2,4})?\s*$', '', n).strip()
    loc = s.get('local', '')
    if loc and len(loc) > 3:
        n = _re.sub(r'\s+(no|na|em|@)\s+' + _re.escape(loc) + r'.*$', '', n, flags=_re.I).strip()
    # "… no Cafundó" com a casa "Cafundó Bar Cultural": tira o pedaço do nome da casa colado no título
    m = _re.search(r'\s+(no|na|@)\s+([^,()]+)$', n, flags=_re.I)
    if m and loc and loc.lower().startswith(m.group(2).strip().lower()):
        n = n[:m.start()].strip()
    if n.isupper() and len(n) > 4:
        n = _re.sub(r'(?<=\s)(De|Do|Da|Dos|Das|E|A|O|No|Na|Em|Com)(?=\s)', lambda m: m.group(1).lower(), n.title())
    s['banda'] = n.strip(' -,') or s.get('banda', '')
    h = s.get('hora', '')
    m = _re.match(r'^(\d{1,2}):(\d{2})', h)
    if m:
        s['hora'] = f"{int(m.group(1))}h" + (m.group(2) if m.group(2) != '00' else '')
    return s
shows = [_limpa(s) for s in shows]

# Cabem 6 shows na página da lista: Santa Catarina primeiro, depois o resto do país, na ordem das datas.
MAX_SHOWS = 6
def _rodizio(lista):
    # Alterna os dias (sex, sáb, dom, sex...) para o fim de semana inteiro caber; antes, 6 shows de sexta
    # enchiam a lista e o sábado sumia (Bonde de 18/12, corrigido em 17/12 pela operação).
    por_dia = {}
    for s in lista:
        por_dia.setdefault(s['data'], []).append(s)
    filas = [por_dia[d] for d in sorted(por_dia)]
    out = []
    while any(filas):
        for f in filas:
            if f:
                out.append(f.pop(0))
    return out
if len(shows) > MAX_SHOWS:
    sc = [s for s in shows if s.get('estado') == 'SC']
    resto = [s for s in shows if s.get('estado') != 'SC']
    shows = sorted((_rodizio(sc) + _rodizio(resto))[:MAX_SHOWS], key=lambda s: (s['data'], s.get('hora') or '99'))
if not titulo_lista:
    ufs = {s.get('estado') for s in shows}
    if len({s['cidade'] for s in shows}) <= 3:
        titulo_lista = None
    elif ufs == {'SC'}:  # 4 cidades ou mais quebravam em 3 linhas e cobriam a lista (teste de 18/12)
        titulo_lista = 'Santa Catarina'
    elif 'SC' in ufs:
        titulo_lista = 'Santa Catarina e pelo Brasil'
    else:
        titulo_lista = 'Pelo Brasil'

def dia(d):
    dt = datetime.date.fromisoformat(d)
    return f"{DIAS[dt.weekday()]} {dt.day}"

cidades = []
for s in shows:
    c = s['cidade']
    if c not in cidades:
        cidades.append(c)

def lista_cidades(cs):
    if len(cs) <= 1: return ''.join(cs)
    return ', '.join(cs[:-1]) + ' e ' + cs[-1]

d0 = datetime.date.fromisoformat(ini); d1 = datetime.date.fromisoformat(fim)
periodo = f"{d0.day} A {d1.day}/{d1.month:02d}"
total = 3

def pagina(corpo, n, extra_css=''):
    return f"<html><head><meta charset='utf-8'><style>{base_css}{extra_css}</style></head><body><div class='ruido'></div><div class='topo'>ÚLTIMO BONDE</div><img class='emb' src='{emblema}'>{corpo}<div class='rodape'><span>@awhuuu.rock</span><span>{n}/{total}</span><img src='{palavra}'></div></body></html>"

capa = f"""<html><head><meta charset='utf-8'><style>{base_css}
.arte{{position:absolute;inset:0;background:url({arte}) center/cover}}
.esc{{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35) 0%,rgba(0,0,0,0) 25%,rgba(0,0,0,0) 50%,rgba(10,6,5,.9) 78%,#0b0807 100%)}}
.t{{position:absolute;left:72px;right:72px;bottom:150px;z-index:6}}
.t h1{{font-family:Anton;font-size:150px;line-height:1;color:{CREME};letter-spacing:1px}}
.t h1 span{{color:{VERM}}}
.t p{{font-family:Mono;font-size:28px;letter-spacing:3px;color:{CREME};margin-top:28px}}
</style></head><body><div class='arte'></div><div class='esc'></div><div class='ruido'></div><div class='topo' style='color:{CREME}'>ÚLTIMO BONDE</div><img class='emb' src='{emblema}'>
<div class='t'><h1>ROCK AO VIVO<br><span>{periodo}</span></h1><p>A AGENDA DO AWHUUU! · ARRASTA →</p></div></body></html>"""

linhas = ''
for s in shows:
    nome = html.escape(s['banda'] if len(s['banda']) <= 60 else s['banda'][:58].rstrip() + '…')
    corpo = 44 if len(s['banda']) <= 38 else 36 if len(s['banda']) <= 48 else 30  # 31/12: nome longo encolhe em vez de sumir
    sub = []
    hora = s.get('hora', '').replace(':00', 'h').replace(':', 'h')
    sub.append(f"{html.escape(s['local'])}, {html.escape(s['cidade'])} ({s['estado']})")
    if hora: sub.append(hora)
    linhas += f"<div class='l'><div class='d'>{dia(s['data'])}</div><div><div class='n' style='font-size:{corpo}px'>{nome}</div><div class='s'>{' · '.join(sub)}</div></div></div>"

lista = pagina(f"""<div class='cab'><div class='k'>ESTE FIM DE SEMANA</div><h2>{html.escape(titulo_lista or lista_cidades(cidades)).upper()}</h2></div><div class='ls'>{linhas}</div>""", 2,
f""".cab{{position:absolute;top:210px;left:72px;right:72px}}
.k{{font-family:Stencil;font-size:40px;color:{VERM}}}
.cab h2{{font-family:Anton;font-size:76px;line-height:1.05;margin-top:10px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}}
.ls{{position:absolute;top:440px;left:72px;right:72px}}
.l{{display:grid;grid-template-columns:190px 1fr;border-top:1px solid #3a3330;padding:18px 0 16px}}
.d{{font-family:Stencil;font-size:34px;color:{VERM};padding-top:6px}}
.n{{font-family:Anton;font-size:44px;line-height:1.08;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}
.s{{font-family:Mono;font-size:22px;color:{TAN};margin-top:6px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}""")

cta = pagina(f"""<div class='lua'></div><div class='c'><h2>A AGENDA INTEIRA ESTÁ NO SITE</h2><p>Todos os shows, com filtro por cidade, mapa das casas e link do ingresso: awhuuu.com.br/agenda</p></div>""", 3,
f""".lua{{position:absolute;top:160px;left:290px;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#d9b47c 0 9%,transparent 10%),radial-gradient(circle at 62% 45%,#d8af78 0 10%,transparent 11%),radial-gradient(circle at 42% 70%,#dcb882 0 7%,transparent 8%),#ecd3a2;filter:blur(1px)}}
.c{{position:absolute;top:780px;left:72px;right:72px;text-align:center}}
.c h2{{font-family:Anton;font-size:92px;line-height:1.05}}
.c p{{font-family:Mono;font-size:30px;color:{TAN};margin-top:22px;line-height:1.45}}""")

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1080, 'height': 1350})
    for i, h in enumerate([capa, lista, cta], 1):
        pg.set_content(h); pg.wait_for_timeout(400)
        pg.screenshot(path=str(out/f"{i:02d}.jpg"), type='jpeg', quality=90)
    b.close()
json.dump(shows, open(out/'shows.json', 'w'), ensure_ascii=False, indent=1)
print(len(shows), 'shows ->', out)
