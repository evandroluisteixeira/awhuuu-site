"""Monta src/_data/cenas.json a partir das entregas do Muse (muse/entregas/*cena-*.md, bandas-*.csv, lojas-de-discos-*.csv).
Rodar de novo quando chegar entrega nova:  python scripts/cenas_importa.py"""
import csv, json, re, glob, unicodedata, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
import os
# As entregas do Muse ficam no repositório privado awhuuu-cerebro (variante B, 11/12/2026).
# Ordem: variável AWHUUU_ENTREGAS; muse/entregas deste repositório (até a virada); ../awhuuu-cerebro/muse/entregas.
E = pathlib.Path(os.environ["AWHUUU_ENTREGAS"]) if os.environ.get("AWHUUU_ENTREGAS") else next(
    (c for c in (R / "muse" / "entregas", R.parent / "awhuuu-cerebro" / "muse" / "entregas") if c.is_dir()),
    R / "muse" / "entregas")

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
# Regiões mapeadas. Para uma região nova: o Muse entrega cena-<cidade>.md (com "## Resumo da cena" e a tabela de "## Casas"),
# bandas-<cidade>.csv e o CSV de lojas; a operação acrescenta a região aqui e roda o script.
# Ordem (critério do Evandro, 10/12): a capital vem primeiro, na região e na lista de regiões;
# as outras cidades seguem a ordem da entrega do Muse.
CAPITAIS = {"florianopolis", "porto-alegre", "curitiba", "sao-paulo", "rio-de-janeiro", "belo-horizonte", "salvador", "recife",
            "fortaleza", "brasilia", "goiania", "belem", "manaus", "vitoria", "natal", "joao-pessoa", "maceio", "aracaju",
            "teresina", "sao-luis", "cuiaba", "campo-grande", "palmas", "porto-velho", "rio-branco", "macapa", "boa-vista"}
REGIOES = [
    {"slug": "grande-florianopolis", "nome": "Grande Florianópolis", "pais": "Brasil", "pais_iso": "BR", "estado": "SC",
     "foto": "/img/cena/grande-florianopolis.webp", "foto_alt": "A ponte Hercílio Luz iluminada à noite, em Florianópolis",
     "foto_credito": "Foto: Ricardo Gomes Faraco, CC BY 3.0, via Wikimedia Commons", "foto_fonte": "https://commons.wikimedia.org/wiki/File:Ponte_Herc%C3%ADlio_Luz_a_noite,_Floripa_-_SC._-_panoramio.jpg",
     "lojas": "2026-12-09-lojas-de-discos-grande-florianopolis.csv",
     "cidades": [("florianopolis", "Florianópolis"), ("sao-jose", "São José"), ("palhoca", "Palhoça"), ("biguacu", "Biguaçu")]},
]
# Fotos, Spotify, links de compra e outros campos que não vêm nas tabelas: src/_data/cenas_extra.json, por tipo e nome
EXTRA = json.loads((R / "src" / "_data" / "cenas_extra.json").read_text(encoding="utf-8")) if (R / "src" / "_data" / "cenas_extra.json").exists() else {}
# casas da cena que já têm página em /casas/ (src/_data/casas.json): ganham o link e a foto da casa
_CASAS = json.loads((R / "src" / "_data" / "casas.json").read_text(encoding="utf-8")).get("casas", [])
_CASA_POR_NOME = {}
for _c in _CASAS:
    if _c.get("slug") and _c.get("ativa", True) is not False:
        for _n in [_c["nome"]] + list(_c.get("nomes_na_agenda") or []):
            _CASA_POR_NOME[slug(_n).replace("-", "")] = _c
def casa_do_site(nome, cidade=""):
    k = slug(nome).replace("-", "")
    mesma = lambda c: not cidade or slug(c.get("cidade", "")) == cidade
    if k in _CASA_POR_NOME and mesma(_CASA_POR_NOME[k]):
        return _CASA_POR_NOME[k]
    for chave, c in _CASA_POR_NOME.items():  # "John Bull Pub Floripa" x "John Bull Floripa", só na mesma cidade
        if len(chave) > 6 and (chave in k or k in chave) and mesma(c):
            return c
    return None
# bandas da cena que já têm página em /bandas/ (src/_data/bandas.json): ganham o link e a foto ou o logo
_BANDA_POR_NOME = {slug(b["nome"]).replace("-", ""): b for b in json.loads((R / "src" / "_data" / "bandas.json").read_text(encoding="utf-8")).get("bandas", [])
                   if b.get("slug") and b.get("ativa", True) is not False}
_FECHADAS = {slug(c["nome"]).replace("-", "") for c in _CASAS if c.get("ativa") is False and c.get("nota_fechada")}
def fechada(nome):
    k = slug(nome).replace("-", "")
    return any(len(f) > 6 and (f in k or k in f) for f in _FECHADAS)
def extra(tipo, nome, item, cidade=""):
    if tipo == "casas":
        c = casa_do_site(nome, cidade)
        if c:
            item["pagina"] = c["slug"]
            f = c.get("foto") or c.get("foto_url")
            if f:
                item["foto"] = f
                item["foto_credito"] = c.get("credito") or ""
                if c.get("foto_fonte"):
                    item["foto_fonte"] = c["foto_fonte"]
    if tipo == "bandas":
        b = _BANDA_POR_NOME.get(slug(nome).replace("-", ""))
        if b:
            item["pagina"] = b["slug"]
            f = b.get("foto") or b.get("foto_url")
            if f:
                item["foto"] = f
                item["foto_credito"] = b.get("foto_credito") or ""
                if b.get("foto_fonte"):
                    item["foto_fonte"] = b["foto_fonte"]
            elif b.get("logo"):
                item["logo"], item["logo_fundo"] = b["logo"], b.get("logo_fundo") or "escuro"
    item.update(EXTRA.get(tipo, {}).get(slug(nome), {}))
    return item

saida = {"_leia": "Gerado por scripts/cenas_importa.py a partir das entregas do Muse e de src/_data/cenas_extra.json; não editar à mão.", "regioes": []}
REGIOES.sort(key=lambda r: not any(sl in CAPITAIS for sl, _ in r["cidades"]))
for reg in REGIOES:
    reg["cidades"] = sorted(reg["cidades"], key=lambda c: c[0] not in CAPITAIS)
    lojas = list(csv.DictReader(open(E / reg["lojas"], encoding="utf-8"), delimiter=";")) if reg.get("lojas") else []
    cidades = []
    for sl, nome in reg["cidades"]:
        md = (E / f"2026-12-09-cena-{sl}.md").read_text(encoding="utf-8")
        resumo = []
        for par in secao(md, "Resumo da cena").strip().split("\n\n"):
            if not par.strip() or par.startswith(("|", "#")): continue
            resumo += [limpa(x) for x in re.split(r"\n(?=\d+\.\s|- )", par) if x.strip()]
        casas = []
        for c in primeira_tabela(secao(md, "Casas")):
            if len(c) < 4: continue
            prog, status = limpa(c[2]), limpa(c[3])
            if re.search(r"fechad|não é casa", (prog + " " + status).lower()) or fechada(limpa(c[0])): continue
            casas.append(extra("casas", limpa(c[0]), {"nome": limpa(c[0]), "bairro": limpa(c[1]), "programacao": prog, "status": status.split(" — ")[0]}, sl))
        bandas = []
        for r in csv.reader(open(E / f"2026-12-09-bandas-{sl}.csv", encoding="utf-8"), delimiter=";"):
            if len(r) < 3 or r[0].lower() == "nome": continue
            if FORA.get(r[0].strip(), sl) != sl: continue
            bandas.append(extra("bandas", r[0].strip(), {"nome": r[0].strip(), "estilo": r[2].strip(), "inicio": (r[3] if len(r) > 3 else "").strip(),
                           "instagram": insta(r[4] if len(r) > 4 else ""), "site": (r[5] if len(r) > 5 else "").strip()}))
        lj = [extra("lojas", l["nome"], {"nome": l["nome"], "bairro": l["bairro"], "foco": l["foco"], "instagram": insta(l["instagram"]), "site": l["site"]})
              for l in lojas if slug(l["cidade"]) == sl]
        cidades.append({"slug": sl, "nome": nome, "resumo": resumo, "casas": casas, "bandas": bandas, "lojas": lj, "tatuagem": EXTRA.get("tatuagem", {}).get(sl, [])})
    saida["regioes"].append({k: v for k, v in reg.items() if k not in ("lojas", "cidades")} | {"cidades": cidades})
(R / "src" / "_data" / "cenas.json").write_text(json.dumps(saida, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
for reg in saida["regioes"]:
    for c in reg["cidades"]:
        print(reg["nome"], "/", c["nome"], "casas", len(c["casas"]), "bandas", len(c["bandas"]), "lojas", len(c["lojas"]))
