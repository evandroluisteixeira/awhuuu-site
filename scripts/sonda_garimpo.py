"""Sonda temporária 2: estrutura de um produto na busca da loja Magalu."""
import json, re, urllib.request
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36", "Accept-Language": "pt-BR,pt;q=0.9"}
h = urllib.request.urlopen(urllib.request.Request("https://www.magazinevoce.com.br/magazineawhuuu/busca/iron+maiden+cd/", headers=UA), timeout=30).read().decode()
d = json.loads(re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', h, re.S).group(1))
def acha(o, caminho=""):
    if isinstance(o, dict):
        for k, v in o.items():
            if k == "products" and isinstance(v, list) and v:
                yield caminho + "/" + k, v
            yield from acha(v, caminho + "/" + k)
    elif isinstance(o, list):
        for i, v in enumerate(o[:3]):
            yield from acha(v, caminho + f"[{i}]")
for cam, lst in acha(d):
    print("CAMINHO", cam, "n=", len(lst))
    print("PRODUTO", json.dumps(lst[0], ensure_ascii=False)[:2500])
    for p in lst[:8]:
        print("ITEM", {k: p.get(k) for k in ("id", "title", "url", "path", "price", "seller", "rating", "brand") if k in p})
    break
