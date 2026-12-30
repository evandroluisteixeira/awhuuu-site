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

def entrega(nome):
    """A entrega mais nova com esse nome, seja qual for a data na frente (AAAA-MM-DD-<nome>)."""
    a = sorted(E.glob("????-??-??-" + nome))
    if not a: raise SystemExit("falta a entrega " + nome)
    return a[-1]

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
    {"slug": "norte-catarinense", "nome": "Norte Catarinense", "pais": "Brasil", "pais_iso": "BR", "estado": "SC",
     "foto": "/img/cena/norte-catarinense.webp", "foto_alt": "A cidade de Joinville vista de um morro coberto de mata",
     "foto_credito": "Foto: Damien Mathews, CC BY 1.0, via Wikimedia Commons", "foto_fonte": "https://commons.wikimedia.org/wiki/File:Downtown_Joinville.jpg",
     "lojas": "2026-12-29-lojas-de-discos-norte-catarinense.csv",
     "cidades": [("joinville", "Joinville"), ("jaragua-do-sul", "Jaraguá do Sul e arredores"), ("sao-bento-do-sul", "São Bento do Sul")]},
    {"slug": "vale-do-itajai", "nome": "Vale do Itajaí e litoral norte", "pais": "Brasil", "pais_iso": "BR", "estado": "SC",
     "foto": "/img/cena/vale-do-itajai.webp", "foto_alt": "O Centro de Blumenau visto do rio Itajaí-Açu",
     "foto_credito": "Foto: Raphael dos Passos Borba, via Wikimedia Commons", "foto_fonte": "https://commons.wikimedia.org/wiki/File:Blumenau_center_from_Itajai-Acu_river.JPG",
     "cidades": [("blumenau", "Blumenau"), ("balneario-camboriu", "Balneário Camboriú"), ("itajai", "Itajaí"), ("brusque", "Brusque"), ("dona-emma", "Dona Emma e Alto Vale")]},
    {"slug": "oeste-catarinense", "nome": "Oeste Catarinense", "pais": "Brasil", "pais_iso": "BR", "estado": "SC",
     "foto": "/img/cena/oeste-catarinense.webp", "foto_alt": "O monumento O Desbravador, no Centro de Chapecó",
     "foto_credito": "Foto: Seiblitz, CC BY-SA 4.0, via Wikimedia Commons", "foto_fonte": "https://commons.wikimedia.org/wiki/File:O_Desbravador.jpg",
     "cidades": [("chapeco", "Chapecó")]},
    {"slug": "sao-paulo", "nome": "São Paulo", "pais": "Brasil", "pais_iso": "BR", "estado": "SP",
     "foto": "/img/cena/sao-paulo.webp", "foto_alt": "Entrada da Galeria do Rock pela Avenida São João, com as rampas onduladas dos andares de lojas",
     "foto_credito": "Foto: MariliaKaz, CC BY-SA 4.0, via Wikimedia Commons", "foto_fonte": "https://commons.wikimedia.org/wiki/File:Shopping_Center_Grandes_Galerias_-_Galeria_do_Rock_3.jpg",
     "lojas": "2026-12-30-lojas-de-discos-sao-paulo.csv",
     "cidades": [("sao-paulo", "São Paulo")]},
    {"slug": "porto-alegre", "nome": "Porto Alegre", "pais": "Brasil", "pais_iso": "BR", "estado": "RS",
     "foto": "/img/cena/porto-alegre.webp", "foto_alt": "Fachada rosada da Casa de Cultura Mario Quintana, o antigo Hotel Majestic, com as passarelas sobre a travessa no Centro Histórico de Porto Alegre",
     "foto_credito": "Foto: Silfeb, CC BY-SA 4.0, via Wikimedia Commons", "foto_fonte": "https://commons.wikimedia.org/wiki/File:Casa_de_Cultura_Mario_Quintana_-_Antigo_Hotel_Majestic_01.jpg",
     "lojas": "2026-12-30-lojas-de-discos-porto-alegre.csv",
     "cidades": [("porto-alegre", "Porto Alegre")]},
    {"slug": "belo-horizonte", "nome": "Belo Horizonte", "pais": "Brasil", "pais_iso": "BR", "estado": "MG",
     "foto": "/img/cena/belo-horizonte.webp", "foto_alt": "Praça da Liberdade, em Belo Horizonte, com a fonte luminosa, as palmeiras imperiais e o Palácio da Liberdade ao fundo",
     "foto_credito": "Foto: Michelle Tamietti, CC BY 3.0, via Wikimedia Commons", "foto_fonte": "https://commons.wikimedia.org/wiki/File:Pra%C3%A7a_da_Liberdade_-_Belo_Horizonte.jpg",
     "lojas": "2026-12-30-lojas-de-discos-belo-horizonte.csv",
     "cidades": [("belo-horizonte", "Belo Horizonte")]},
    {"slug": "sul-catarinense", "nome": "Sul Catarinense", "pais": "Brasil", "pais_iso": "BR", "estado": "SC",
     "foto": "/img/cena/sul-catarinense.webp", "foto_alt": "Vista aérea do centro de Criciúma ao anoitecer, com os prédios iluminados",
     "foto_credito": "Divulgação / Prefeitura de Criciúma", "foto_fonte": "https://www.criciuma.sc.gov.br/noticia/centenario-de-criciuma-celebracoes-reforcaram-a-identidade-memoria-e-pertencimento-da-comunidade-em-2025/19370",
     "cidades": [("criciuma", "Criciúma"), ("tubarao", "Tubarão")]},
    {"slug": "curitiba", "nome": "Curitiba", "pais": "Brasil", "pais_iso": "BR", "estado": "PR",
     "foto": "/img/cena/curitiba.webp", "foto_alt": "Um raio cai sobre Curitiba à noite",
     "foto_credito": "Foto: Fábio Henrique Jacob Stella, CC BY-SA 3.0, via Wikimedia Commons", "foto_fonte": "https://commons.wikimedia.org/wiki/File:Curitiba_Midnight.jpg",
     "lojas": "2026-12-29-lojas-de-discos-curitiba.csv",
     "cidades": [("curitiba", "Curitiba")]},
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
        md = entrega(f"cena-{sl}.md").read_text(encoding="utf-8")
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
        for r in csv.reader(open(entrega(f"bandas-{sl}.csv"), encoding="utf-8"), delimiter=";"):
            if len(r) < 3 or r[0].lower() == "nome": continue
            if FORA.get(r[0].strip(), sl) != sl: continue
            bandas.append(extra("bandas", r[0].strip(), {"nome": r[0].strip(), "estilo": r[2].strip(), "inicio": (r[3] if len(r) > 3 else "").strip(),
                           "instagram": insta(r[4] if len(r) > 4 else ""), "site": (r[5] if len(r) > 5 else "").strip()}
                           | ({"disco": r[7].strip(), "disco_ano": r[8].strip(), "disco_link": r[9].strip()} if len(r) > 9 and r[7].strip() else {})))
        lj = [extra("lojas", l["nome"], {"nome": l["nome"], "bairro": l["bairro"], "foco": l["foco"], "instagram": insta(l["instagram"]), "site": l["site"]})
              for l in lojas if slug(l["cidade"]) == sl]
        mais = EXTRA.get("mais", {})
        casas += [extra("casas", x["nome"], dict(x), sl) for x in mais.get("casas", {}).get(sl, [])]
        lj += [extra("lojas", x["nome"], dict(x)) for x in mais.get("lojas", {}).get(sl, [])]
        cidades.append({"slug": sl, "nome": nome, "resumo": resumo, "casas": casas, "bandas": bandas, "lojas": lj, "tatuagem": EXTRA.get("tatuagem", {}).get(sl, [])})
    saida["regioes"].append({k: v for k, v in reg.items() if k not in ("lojas", "cidades")} | {"cidades": cidades})
(R / "src" / "_data" / "cenas.json").write_text(json.dumps(saida, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
for reg in saida["regioes"]:
    for c in reg["cidades"]:
        print(reg["nome"], "/", c["nome"], "casas", len(c["casas"]), "bandas", len(c["bandas"]), "lojas", len(c["lojas"]))
