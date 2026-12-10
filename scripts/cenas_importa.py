"""Monta src/_data/cenas.json a partir das entregas do Muse (muse/entregas/*cena-*.md, bandas-*.csv, lojas-de-discos-*.csv).
Rodar de novo quando chegar entrega nova:  python scripts/cenas_importa.py"""
import csv, json, re, glob, unicodedata, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
E = R / "muse" / "entregas"

def slug(s):
    s = unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")

def limpa(s):
    s = re.sub(r"\*\*|\*|`", "", s)
    s = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", s)
    return re.sub(r"\s+", " ", s).strip()

def secao(txt, titulo):
    m = re.search(r"^## " + titulo + r".*?\n(.*?)(?=^## |\Z)", txt, re.S | re.M)
    return m.group(1) if m else ""

def primeira_tabela(bloco):
    linhas, achou = [], False
    for l in bloco.split("\n"):
        if l.startswith("|"):
            achou = True
            c = [x.strip() for x in l.strip().strip("|").split("|")]
            if not re.match(r"^:?-+:?$", c[0]):
                linhas.append(c)
        elif achou and l.strip() and not l.startswith("|"):
            break
    return linhas[1:] if linhas else []

def insta(u):
    u = (u or "").strip()
    if not u: return ""
    if u.startswith("@"): return "https://www.instagram.com/" + u[1:].strip("/") + "/"
    return u

# Divergências decididas pela operação em 09/12 (painel): a banda fica só na cidade indicada; "" = fora até confirmar a base.
FORA = {"Primavera nos Dentes": "biguacu", "Akanoá": "palhoca", "Phantom Lord": ""}
CIDADES = [("florianopolis", "Florianópolis"), ("sao-jose", "São José"), ("palhoca", "Palhoça"), ("biguacu", "Biguaçu")]
lojas = list(csv.DictReader(open(E / "2026-12-09-lojas-de-discos-grande-florianopolis.csv", encoding="utf-8"), delimiter=";"))
saida = {"_leia": "Gerado por scripts/cenas_importa.py a partir das entregas do Muse; não editar à mão.", "regiao": "Grande Florianópolis", "cidades": []}
for sl, nome in CIDADES:
    md = (E / f"2026-12-09-cena-{sl}.md").read_text(encoding="utf-8")
    resumo = []
    for par in secao(md, "Resumo da cena").strip().split("\n\n"):
        if not par.strip() or par.startswith(("|", "#")): continue
        resumo += [limpa(x) for x in re.split(r"\n(?=\d+\.\s|- )", par) if x.strip()]
    casas = []
    for c in primeira_tabela(secao(md, "Casas")):
        if len(c) < 4: continue
        prog, status = limpa(c[2]), limpa(c[3])
        if re.search(r"fechad|não é casa", (prog + " " + status).lower()): continue
        casas.append({"nome": limpa(c[0]), "bairro": limpa(c[1]), "programacao": prog, "status": status.split(" — ")[0]})
    bandas = []
    f = E / f"2026-12-09-bandas-{sl}.csv"
    for r in csv.reader(open(f, encoding="utf-8"), delimiter=";"):
        if len(r) < 3 or r[0].lower() == "nome": continue
        if FORA.get(r[0].strip(), sl) != sl: continue
        bandas.append({"nome": r[0].strip(), "estilo": r[2].strip(), "inicio": (r[3] if len(r) > 3 else "").strip(),
                       "instagram": insta(r[4] if len(r) > 4 else ""), "site": (r[5] if len(r) > 5 else "").strip()})
    lj = [{"nome": l["nome"], "bairro": l["bairro"], "foco": l["foco"], "instagram": insta(l["instagram"]), "site": l["site"]}
          for l in lojas if slug(l["cidade"]) == sl]
    saida["cidades"].append({"slug": sl, "nome": nome, "resumo": resumo, "casas": casas, "bandas": bandas, "lojas": lj, "tatuagem": []})
(R / "src" / "_data" / "cenas.json").write_text(json.dumps(saida, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
for c in saida["cidades"]:
    print(c["nome"], "casas", len(c["casas"]), "bandas", len(c["bandas"]), "lojas", len(c["lojas"]), "resumo", len(c["resumo"]))
