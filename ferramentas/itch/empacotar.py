"""Rode antes: npx @11ty/eleventy. Empacota um jogo do site (página já construída em _site) como ZIP autônomo para itch.io e portais.
Uso: python3 empacotar.py estrada-666 saida.zip"""
import re, os, sys, zipfile
SITE=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','_site'); slug=sys.argv[1]; saida=sys.argv[2]
h=open(f'{SITE}/jogos/{slug}/index.html').read()
h=re.sub(r'<script[^>]*umami[^>]*></script>','',h)
h=re.sub(r'<script[^>]*conta-sync\.js[^>]*></script>','',h)
h=re.sub(r'\?v=\d+','',h)
# versão de vitrine: sem barra do site, rodapé, aviso de cookies nem medição de anúncios (o itch não é o site)
h=re.sub(r'<header class="barra">.*?</header>','',h,flags=re.S)
h=re.sub(r'<footer>.*?</footer>','',h,flags=re.S)
h=re.sub(r'<script>(?:(?!</script>).)*(?:fbevents|googletagmanager)(?:(?!</script>).)*</script>','',h,flags=re.S)
h=h.replace('</head>','<style>#consentimento{display:none!important}main#conteudo{padding-top:0}</style></head>')
h=h.replace('</main>','</main><p style="text-align:center;margin:24px 0;font-family:monospace"><a href="https://awhuuu.com.br/jogos/" target="_blank" rel="noopener">Mais jogos, matérias e o podcast do Morto-Vivo em awhuuu.com.br</a></p>')
ARQ=set()
def eh_arquivo(p): return bool(re.search(r'\.(css|js|webp|png|jpg|jpeg|svg|mp3|ogg|wav|woff2?|ttf|ico|json|gif)$',p))
def coleta(texto):
    for p in re.findall(r'["\'(](/(?:img|js|css|audio|fontes|fonts|som|sons|media)/[^"\')\s?#]+)',texto):
        if eh_arquivo(p) and os.path.exists(SITE+p): ARQ.add(p)
coleta(h)
vistos=set()
while True:
    novos=[p for p in ARQ if p not in vistos and p.endswith(('.css','.js'))]
    if not novos: break
    for p in novos:
        vistos.add(p); coleta(open(SITE+p,encoding='utf-8',errors='ignore').read())
# links de página: abrem o site numa aba nova
def link(m):
    p=m.group(2)
    if eh_arquivo(p.split('?')[0]): return m.group(0)
    return f'{m.group(1)}="https://awhuuu.com.br{p}" target="_blank" rel="noopener"'
h=re.sub(r'(href)="(/[^"]*)"',link,h)
def rel(t): return re.sub(r'(["\'(])/((?:img|js|css|audio|fontes|fonts|som|sons|media)/)',r'\1\2',t)
with zipfile.ZipFile(saida,'w',zipfile.ZIP_DEFLATED) as z:
    z.writestr('index.html',rel(h))
    for p in sorted(ARQ):
        d=open(SITE+p,'rb').read()
        if p.endswith(('.css','.js')): d=rel(d.decode('utf-8','ignore')).encode()
        z.writestr(p[1:],d)
print(saida, len(ARQ),'arquivos', round(os.path.getsize(saida)/1e6,2),'MB')
