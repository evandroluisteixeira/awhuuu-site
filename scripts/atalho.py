"""Endereço curto de cada achado do lobo: awhuuu.com.br/<curto>/ (Bia, 24/12/2026, plano de vendas aprovado).

O link escrito na legenda do Reel quase não traz ninguém ao site; o endereço curto vai na tela do vídeo
para quem vê digitar. O site leva /<curto>/ para a página do produto (src/atalho.njk, src/_data/atalhos.js).

Regra: nome curto da banda (ozzy, ramones, beatles, raul, legiao); sem banda, as duas primeiras partes do id.
Não pode bater com página do site (src/, editorias) e não repete entre achados com menos de 20 dias de
distância: o segundo ganha uma palavra do produto (legiao-livro).

Uso: python3 scripts/atalho.py [--desde AAAA-MM-DD]   preenche "curto" nos achados a partir da data (padrão: hoje)
"""
import datetime as dt
import json
import os
import re
import sys

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
ARQ = os.path.join(RAIZ, "src", "_data", "achadosDoLobo.json")
JANELA = 20  # dias em que dois achados não dividem o mesmo endereço


def reservados():
    nomes = {"p", "ir", "hoje", "ultima", "img", "css", "js", "audio", "video", "hq", "jogos", "materias", "editoria"}
    for n in os.listdir(os.path.join(RAIZ, "src")):
        nomes.add(re.sub(r"\.(njk|md|html|11ty\.js|js)$", "", n).lower())
    try:
        nomes |= {e["slug"] for e in json.load(open(os.path.join(RAIZ, "src", "_data", "editorias.json"), encoding="utf-8"))}
    except Exception:
        pass
    return nomes


def _partes(s):
    return [x for x in re.sub(r"[^a-z0-9-]", "", (s or "").lower()).split("-") if x]


# Nome pelo qual o fã chama a banda, quando não é a primeira palavra.
APELIDO = {"david-bowie": "bowie", "led-zeppelin": "zeppelin", "pink-floyd": "floyd", "black-sabbath": "sabbath",
           "iron-maiden": "maiden", "deep-purple": "purple", "guns-n-roses": "guns", "red-hot-chili-peppers": "chili",
           "rolling-stones": "stones", "the-rolling-stones": "stones", "jimi-hendrix": "hendrix", "janis-joplin": "janis",
           "elvis-presley": "elvis", "bob-dylan": "dylan", "lou-reed": "loureed", "patti-smith": "patti",
           "rita-lee": "ritalee", "titas": "titas", "paralamas-do-sucesso": "paralamas", "capital-inicial": "capital"}


def base_de(a):
    if (a.get("banda") or "") in APELIDO:
        return APELIDO[a["banda"]]
    banda = _partes(a.get("banda"))
    if banda:
        if banda[0] == "the" and len(banda) > 1:
            banda = banda[1:]
        if len(banda[0]) >= 4 or len(banda) == 1:
            return banda[0]
        if len(banda[1]) >= 4:
            return banda[1]
        return "".join(banda[:2])  # ac-dc -> acdc
    p = _partes(a.get("produto") or a["id"])
    return "".join(p[:2]) if len(p) > 1 and len(p[0]) < 6 else p[0]


def extra_de(a):
    """Uma palavra do produto que não seja da banda, para desempatar."""
    banda = set(_partes(a.get("banda")))
    for x in _partes(a.get("produto") or a["id"]):
        if x not in banda and x not in ("the", "cd", "lp", "de", "do", "da", "e") and not x.isdigit():
            return x
    return None


def dia(a):
    return dt.date.fromisoformat(a["data"][:10])


def preencher(achados, desde, reserv=None):
    reserv = reserv if reserv is not None else reservados()
    usados = [(a["curto"], dia(a)) for a in achados if a.get("curto")]
    novos = []
    for a in sorted(achados, key=lambda x: x["data"]):
        if a.get("curto") or dia(a) < desde:
            continue
        perto = {c for c, d in usados if abs((d - dia(a)).days) < JANELA}
        b = base_de(a)
        cand = [b]
        e = extra_de(a)
        if e:
            cand.append(f"{b}-{e}")
        cand += [f"{b}-{dia(a):%d%m}"]
        for c in cand:
            if c not in reserv and c not in perto:
                a["curto"] = c
                usados.append((c, dia(a)))
                novos.append(a)
                break
    return novos


def main():
    args = sys.argv[1:]
    desde = dt.date.fromisoformat(args[args.index("--desde") + 1]) if "--desde" in args else dt.date.today()
    doc = json.load(open(ARQ, encoding="utf-8"))
    novos = preencher(doc["achados"], desde)
    with open(ARQ, "w", encoding="utf-8") as f:
        json.dump(doc, f, ensure_ascii=False, indent=1)
        f.write("\n")
    for a in novos:
        print(f"{a['data'][:10]} {a['id']} -> /{a['curto']}/")


if __name__ == "__main__":
    main()
