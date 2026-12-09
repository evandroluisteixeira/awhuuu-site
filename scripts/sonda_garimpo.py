"""Sonda temporária: o que o GitHub consegue ler para o garimpo automático de produtos."""
import json, re, time, urllib.request, urllib.parse
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36", "Accept-Language": "pt-BR,pt;q=0.9"}
def get(u, h=UA):
    try:
        with urllib.request.urlopen(urllib.request.Request(u, headers=h), timeout=30) as r:
            return r.status, r.geturl(), r.read().decode("utf-8", "replace")
    except Exception as e:
        return getattr(e, "code", "erro"), u, str(e)[:200]
# 1. Magalu: busca dentro da loja
for u in ["https://www.magazinevoce.com.br/magazineawhuuu/busca/iron+maiden+cd/", "https://www.magazineluiza.com.br/busca/iron+maiden+cd/"]:
    s, fim, h = get(u)
    print("MAGALU", u, s, fim, len(h))
    m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', h, re.S)
    print("  next_data:", bool(m))
    if m:
        d = json.loads(m.group(1)); txt = json.dumps(d)
        for k in ("products", "items", "searchResult"):
            print("  chave", k, txt.count('"%s"' % k))
        prods = re.findall(r'"title":"([^"]{5,120})".{0,400}?"price":"?([\d.]+)', txt)[:5]
        print("  amostra:", prods)
        ids = re.findall(r'"id":"([a-z0-9]{9,12})"', txt)[:5]; print("  ids:", ids)
        urls = re.findall(r'"url":"([^"]+/p/[^"]+)"', txt)[:3]; print("  urls:", urls)
# 2. Mercado Livre: API pública de busca
s, fim, h = get("https://api.mercadolibre.com/sites/MLB/search?q=cd%20iron%20maiden&limit=3", {"User-Agent": "awhuuu-bot"})
print("ML API", s, h[:200])
s, fim, h = get("https://lista.mercadolivre.com.br/cd-iron-maiden")
print("ML LISTA", s, len(h), "poly-card" in h, h.count("MLB"))
# 3. MusicBrainz
for i in range(3):
    s, fim, h = get("https://musicbrainz.org/ws/2/release-group/?query=artist:%22Iron%20Maiden%22%20AND%20primarytype:album%20AND%20status:official&fmt=json&limit=5", {"User-Agent": "awhuuu-garimpo/0.1 ( https://awhuuu.com.br )"})
    if s == 200:
        d = json.loads(h); print("MB", [g["title"] for g in d.get("release-groups", [])]); break
    print("MB", s); time.sleep(3)
