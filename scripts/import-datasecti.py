"""Importa abas de eixos e da atuação regional, preservando os CSVs originais."""
import argparse
import collections
import csv
import datetime
import hashlib
import json
from pathlib import Path
import re
import shutil
import unicodedata

ROOT = Path(__file__).resolve().parent.parent
ARCHIVE = ROOT / "verification/datasecti"
AXES = {"educacao": "Educação", "inteligencia-artificial": "IA", "universidades": "Universidades", "social": "Social", "startups": "Startups", "ecossistema": "Ecossistema"}
REGIONAL_FILENAME = "acoes-secti-(Os líderes preenchem as ações aqui) - Imperatriz.csv"

def normalized(value):
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in unicodedata.normalize("NFD", value.lower()) if unicodedata.category(c) != "Mn"))

parser = argparse.ArgumentParser()
parser.add_argument("--input-directory", type=Path, default=ARCHIVE / "sources")
parser.add_argument("--consolidation", choices=["unique-cross-axis", "all-axis-records"], default="all-axis-records")
args = parser.parse_args()
(ARCHIVE / "sources").mkdir(parents=True, exist_ok=True)
ibge = json.loads((ROOT / "verification/estacoes/map/municipalities.json").read_text(encoding="utf-8"))
city_names = {normalized(city["nome"]): city["nome"] for city in ibge}
city_names[normalized("Governador Edison Lobão")] = "Ribeirãozinho do Maranhão"
city_names[normalized("Campestre")] = "Campestre do Maranhão"
records = []
audit = {"files": [], "excludedRows": [], "unreportedQuantities": [], "dateIssues": [], "unmatchedLocations": collections.Counter()}

def cities_from(value):
    found = set()
    for part in re.split(r"[,;\n/]|\s+e\s+", value):
        key = normalized(part)
        if key in city_names:
            found.add(city_names[key])
        elif key:
            audit["unmatchedLocations"][part.strip()] += 1
    return sorted(found)

sources = [(axis, "Inteligência Artificial" if name == "IA" else name, f"Planilha sem título - {name}.csv", "axis") for axis, name in AXES.items()]
regional_source = args.input_directory / REGIONAL_FILENAME
if regional_source.exists() or (ARCHIVE / "sources" / REGIONAL_FILENAME).exists():
    sources.append(("imperatriz", "Imperatriz", REGIONAL_FILENAME, "region"))
for axis_id, expected_owner, filename, scope in sources:
    file = args.input_directory / filename
    if not file.exists() and scope == "region":
        file = ARCHIVE / "sources" / filename
    raw = file.read_bytes()
    archived = ARCHIVE / "sources" / filename
    if file.resolve() != archived.resolve():
        shutil.copyfile(file, archived)
    rows = list(csv.reader(raw.decode("utf-8-sig").splitlines(keepends=True)))
    audit["files"].append({"axis": axis_id, "scope": scope, "file": filename, "sha256": hashlib.sha256(raw).hexdigest(), "rows": len(rows) - 1})
    for index, row in enumerate(rows[1:], start=2):
        row += [""] * max(0, 11 - len(row))
        owner, title, kind, date, venue, locations, audience, amount, helpers, modality = (item.strip() for item in row[:10])
        year_match = re.search(r"\b(202[3-6])\b", date)
        if not owner or not title or not year_match:
            audit["excludedRows"].append({"axis": axis_id, "row": index, "title": title, "quantity": amount, "reason": "Linha de total sem data de ação"})
            continue
        if normalized(owner) != normalized(expected_owner):
            raise ValueError(f"Eixo responsável inesperado em {filename}, linha {index}: {owner}")
        year = year_match.group(1)
        try:
            iso_date = datetime.datetime.strptime(date, "%d/%m/%Y").date().isoformat()
        except ValueError:
            iso_date = None
            audit["dateIssues"].append({"axis": axis_id, "row": index, "raw": date, "year": year, "action": "Ano explícito preservado; dia e mês não inferidos"})
        if amount.isdigit():
            quantity = int(amount)
        else:
            quantity = None
            audit["unreportedQuantities"].append({"axis": axis_id, "row": index, "raw": amount})
        records.append({"axis": axis_id, "sourceRow": index, "title": title, "type": kind, "date": iso_date, "rawDate": date, "year": year, "venue": venue, "audience": audience, "municipalities": cities_from(locations), "quantity": quantity, "modality": modality, "auxiliaryAxes": helpers})
        if scope == "region":
            records[-1].update({"municipality": city_names.get(normalized(locations), locations), "photoUrl": row[10].strip()})

def impact(item, general=False):
    """Público que entra nos impactos: zero para inscrições, público geral de feiras e turmas já contadas.

    Evento registrado por mais de um eixo conta uma vez no geral; no balanço de
    cada eixo, só é descontado quando o registro contado é do próprio eixo.
    """
    if item.get("repeatedEvent") and (general or item["repeatedEvent"]["countedAxis"] == item["axis"]):
        return 0
    return 0 if item.get("repeatedAudience") or item.get("enrollment") or item.get("thirdPartyAudience") else item["quantity"] or 0

def summary(items, general=False):
    types = collections.Counter(item["type"] for item in items)
    city_counts = collections.Counter(city for item in items for city in item["municipalities"])
    # O tipo só normaliza variações de caixa/acentuação; não transforma minicurso em oficina.
    normalized_types = {}
    for label, value in types.items():
        key = normalized(label)
        if key in normalized_types:
            normalized_types[key]["value"] += value
        else:
            normalized_types[key] = {"label": label, "value": value}
    result = {"actions": len(items), "directImpacts": sum(impact(item, general) for item in items), "municipalities": len(city_counts), "unreportedQuantities": sum(item["quantity"] is None for item in items), "annual": [{"year": str(year), "actions": sum(item["year"] == str(year) for item in items), "directImpacts": sum(impact(item, general) for item in items if item["year"] == str(year))} for year in range(2023, 2027)], "types": sorted(normalized_types.values(), key=lambda item: -item["value"]), "cities": [{"name": name, "actions": count} for name, count in city_counts.most_common()]}
    undated = sum(item["year"] is None for item in items)
    if undated:
        result["undatedActions"] = undated
    return result

# Centelha pertence exclusivamente a Universidades na apresentação do site.
# As cópias já existentes nessa aba não voltam a ser somadas.
source_records = records
def centelha_key(item):
    return (normalized(item["title"]), item["rawDate"], tuple(item["municipalities"]), item["quantity"])
university_centelha = {centelha_key(item) for item in source_records if item["axis"] == "universidades" and "centelha" in normalized(item["title"])}
records = []
audit["programAssignments"] = []
for item in source_records:
    if item["axis"] == "startups" and "centelha" in normalized(item["title"]):
        duplicate = centelha_key(item) in university_centelha
        audit["programAssignments"].append({"program": "Centelha", "sourceAxis": "startups", "targetAxis": "universidades", "sourceRow": item["sourceRow"], "title": item["title"], "quantity": item["quantity"], "alreadyInTarget": duplicate})
        if not duplicate:
            records.append({**item, "axis": "universidades", "sourceAxis": "startups"})
            university_centelha.add(centelha_key(item))
    else:
        records.append(item)

# Em Startups, a planilha repete o público da mesma turma a cada encontro.
# Todas as linhas continuam como ações, mas cada turma entra uma única vez nos
# impactos, pelo maior público registrado (no ano do primeiro registro com ele).
def startup_cohort(item):
    title = normalized(item["title"])
    online = re.search(r"Encontro Online \((.+?)\)", item["title"])
    if online:
        return f"Trilhas 2026 · {online.group(1)}"
    if item["type"] in ("Minicurso", "Palestra", "Imersão") and ("pisim" in title or "psim" in title or "startups" in title):
        if "ideacao" in title:
            return "PISIM 2025 · Ideação"
        if "operacao" in title:
            return "PISIM 2025 · Operação"
    if title.startswith(("workshoptrilhas", "workshophackathontrilhas")):
        return "Workshops Trilhas 2A" if item["date"] <= "2024-08-31" else "Workshops Trilhas 2B"
    return f"Lançamento repetido · {title} · {item['rawDate']} · {item['quantity']} · {','.join(item['municipalities'])}"

# Inscrição em edital não é participação: a linha fica como ação, sem impactos.
audit["enrollments"] = []
for item in records:
    if item["axis"] == "startups" and normalized(item["title"]).startswith("inscricoesnotrilhas"):
        item["enrollment"] = True
        audit["enrollments"].append({"axis": item["axis"], "row": item["sourceRow"], "title": item["title"], "removed": item["quantity"]})

# Público total de eventos de terceiros não é público atendido pela SECTI.
third_party_events = {("universidades", "participacaonasbpc"), ("social", "participacaonafeiradoempreendedor2026")}
audit["thirdPartyAudiences"] = []
for item in records:
    if (item["axis"], normalized(item["title"])) in third_party_events:
        item["thirdPartyAudience"] = True
        audit["thirdPartyAudiences"].append({"axis": item["axis"], "row": item["sourceRow"], "title": item["title"], "removed": item["quantity"]})

cohorts = collections.defaultdict(list)
for item in records:
    if item["axis"] == "startups" and item["quantity"] is not None:
        cohorts[startup_cohort(item)].append(item)
audit["repeatedAudiences"] = []
for cohort, items in cohorts.items():
    if len(items) == 1:
        continue
    counted = min(items, key=lambda item: (-item["quantity"], item["date"], item["sourceRow"]))
    for item in items:
        if item is not counted:
            item["repeatedAudience"] = cohort
    total = sum(item["quantity"] for item in items)
    audit["repeatedAudiences"].append({"axis": "startups", "cohort": cohort, "actions": len(items), "declared": total, "counted": counted["quantity"], "removed": total - counted["quantity"], "countedRow": counted["sourceRow"], "rows": sorted(item["sourceRow"] for item in items)})

# Eventos iguais lançados em mais de uma linha ou eixo, revisados com o usuário.
# Conta o maior público ("audiences" indica quantas turmas distintas havia).
same_events = json.loads((ROOT / "src/content/datasecti-same-events.json").read_text(encoding="utf-8"))
audit["sameEvents"] = []
matched = set()
for event in same_events:
    items, missing = [], []
    for ref in event["records"]:
        found = next((item for item in records if id(item) not in matched and item["axis"] == ref["axis"] and normalized(item["title"]) == normalized(ref["title"]) and item["rawDate"] == ref["date"] and item["quantity"] == ref["quantity"]), None)
        if found is None:
            missing.append(ref)
        else:
            matched.add(id(found))
            items.append(found)
    # Estável: em empate, vale a ordem da lista do evento.
    ranked = sorted(items, key=lambda item: -item["quantity"])
    counted, repeated = ranked[:event["audiences"]], ranked[event["audiences"]:]
    for item in repeated:
        item["repeatedEvent"] = {"event": event["event"], "countedAxis": counted[0]["axis"]}
    audit["sameEvents"].append({"event": event["event"], "counted": [{"axis": item["axis"], "row": item["sourceRow"], "quantity": item["quantity"]} for item in counted], "repeated": [{"axis": item["axis"], "row": item["sourceRow"], "quantity": item["quantity"]} for item in repeated], "removed": sum(item["quantity"] for item in repeated), "missing": missing})

# Complementos fora das planilhas ficam separados dos CSVs originais.
# Ano e público ausentes permanecem nulos; não entram nas séries anuais.
# Se a planilha passar a registrar a mesma inauguração, ela prevalece.
additions_file = ROOT / "src/content/datasecti-additions.json"
additions = json.loads(additions_file.read_text(encoding="utf-8"))
audit["supplementalActions"] = []
addition_ids = set()
for addition in additions:
    if addition["id"] in addition_ids:
        raise ValueError(f"Complemento duplicado: {addition['id']}")
    addition_ids.add(addition["id"])
    axis_id = addition["axis"]
    city = city_names.get(normalized(addition["municipality"]))
    year = addition["year"]
    if axis_id not in AXES or city is None or (year is not None and str(year) not in {"2023", "2024", "2025", "2026"}):
        raise ValueError(f"Complemento inválido: {addition['id']}")
    duplicate = any(item["axis"] == axis_id and normalized(item["type"]) == normalized(addition["type"]) and city in item["municipalities"] for item in records)
    audit["supplementalActions"].append({**addition, "alreadyInSource": duplicate})
    if duplicate:
        continue
    records.append({"axis": axis_id, "sourceRow": None, "sourceId": addition["id"], "source": addition["source"], "title": addition["title"], "type": addition["type"], "date": addition["date"], "rawDate": addition["date"] or (str(year) if year is not None else ""), "year": str(year) if year is not None else None, "venue": "", "audience": "", "municipalities": [city], "quantity": addition["quantity"], "modality": "Presencial", "auxiliaryAxes": ""})

by_axis = {axis: summary([item for item in records if item["axis"] == axis]) for axis in AXES}
by_region = {}
regional_rows = [item for item in records if item["axis"] == "imperatriz"]
if regional_rows:
    partner_ids = {"eixoeducacao": "educacao", "eixoia": "inteligencia-artificial", "eixoecossistema": "ecossistema", "eixostartup": "startups", "eixostartups": "startups"}
    partners = collections.defaultdict(list)
    for item in regional_rows:
        key = normalized(item["auxiliaryAxes"])
        if key not in partner_ids:
            raise ValueError(f"Eixo auxiliar regional não reconhecido: {item['auxiliaryAxes']}")
        partners[partner_ids[key]].append(item)
    by_region["imperatriz"] = {**summary(regional_rows), "label": "Imperatriz e Região Tocantina", "period": "2026", "partners": {axis: summary(items) for axis, items in partners.items()}}
    by_region["imperatriz"]["activities"] = [{key: item[key] for key in ("sourceRow", "title", "type", "rawDate", "venue", "municipality", "audience", "quantity", "auxiliaryAxes", "modality", "photoUrl")} for item in regional_rows]
education_rows = [item for item in records if item["axis"] == "educacao"]
def education_group(pattern):
    return summary([item for item in education_rows if re.search(pattern, unicodedata.normalize("NFKD", item["title"].lower()).encode("ascii", "ignore").decode())])
groups = {"robotics": education_group(r"robot|arduino|lego|roboi|matraqueiro|fofao"), "games3d": education_group(r"games?|jogos?|3d"), "inovaGalera": education_group(r"inova\s+galera"), "maratoninha": education_group(r"maratoninha")}
centelha_rows = [item for item in records if item["axis"] == "universidades" and "centelha" in normalized(item["title"])]
projects = {"centelhaUniversities": summary(centelha_rows)}

# Auditoria de cópias entre abas. Por padrão, o geral soma todos os registros,
# como critério do panorama; a alternativa de deduplicação é somente opcional.
cross_groups = collections.defaultdict(list)
for item in records:
    fingerprint = (normalized(item["title"]), normalized(item["type"]), item["rawDate"], normalized(item["venue"]), tuple(item["municipalities"]), item["quantity"], normalized(item["audience"]), normalized(item["modality"]))
    cross_groups[fingerprint].append(item)
consolidated = []
audit["crossAxisDuplicates"] = []
for group in cross_groups.values():
    by_owner = collections.defaultdict(list)
    for item in group:
        by_owner[item["axis"]].append(item)
    if len(by_owner) > 1:
        audit["crossAxisDuplicates"].append({"title": group[0]["title"], "quantity": group[0]["quantity"], "records": [{"axis": item["axis"], "row": item["sourceRow"]} for item in group]})
    consolidated.extend(max(by_owner.values(), key=len))
general_records = consolidated if args.consolidation == "unique-cross-axis" else records
audit["consolidation"] = {"method": args.consolidation, "axisRecords": len(records), "crossAxisCopies": len(records) - len(consolidated), "generalActions": len(general_records)}

# Categorias gerais preservam todas as linhas: cada registro entra uma única vez.
category_lookup = {
    "oficina": "Oficinas e aulas", "oficinaaula": "Oficinas e aulas",
    "curso": "Cursos e capacitações", "capacitacao": "Cursos e capacitações", "minicurso": "Cursos e capacitações",
    "divulgacao": "Divulgação", "evento": "Eventos e participações", "participacao": "Eventos e participações", "seminario": "Eventos e participações", "imersao": "Eventos e participações",
    "reuniao": "Reuniões e visitas técnicas", "visitatecnica": "Reuniões e visitas técnicas",
    "mentoria": "Mentorias", "palestra": "Palestras, apresentações e talks", "apresentacao": "Palestras, apresentações e talks", "talk": "Palestras, apresentações e talks",
    "rodadeconversa": "Rodas de conversa e podcasts", "podcast": "Rodas de conversa e podcasts",
    "hackathon": "Hackathons e ideathons", "ideathon": "Hackathons e ideathons",
    "inauguracaoestacaotech": "Implantação de Estação Tech", "montagemdeequipamentoset": "Implantação de Estação Tech",
    "mentoriasoficinaseencontros": "Mentorias, oficinas e encontros",
    "encontro": "Eventos e participações", "avaliacao": "Avaliação de projetos",
}
global_types = collections.Counter()
for item in general_records:
    key = normalized(item["type"])
    if key not in category_lookup:
        raise ValueError(f"Tipo sem categoria: {item['type']}")
    global_types[category_lookup[key]] += 1
overall = summary(general_records, general=True)

# Público por município: somente ações com uma única cidade permitem atribuição
# local. Totais de ações com várias cidades não são repetidos nem rateados.
municipal_audience = collections.defaultdict(lambda: {"municipalParticipations": 0, "reportedParticipationActions": 0, "sharedAudienceActions": 0, "unreportedQuantities": 0})
for item in general_records:
    for city in item["municipalities"]:
        audience = municipal_audience[city]
        if item["quantity"] is None:
            audience["unreportedQuantities"] += 1
        elif len(item["municipalities"]) == 1:
            audience["municipalParticipations"] += impact(item, general=True)
            audience["reportedParticipationActions"] += 1
        else:
            audience["sharedAudienceActions"] += 1
overall["cities"] = [{**city, **municipal_audience[city["name"]]} for city in overall["cities"]]
overall["actionTypes"] = [{"label": name, "value": count, "training": name in ("Oficinas e aulas", "Cursos e capacitações")} for name, count in global_types.most_common()]
overall["trainingActions"] = sum(item["value"] for item in overall["actionTypes"] if item["training"])
overall["annual"] = [{**item, "cumulativeActions": sum(row["actions"] for row in overall["annual"] if row["year"] <= item["year"]), "cumulativeImpacts": sum(row["directImpacts"] for row in overall["annual"] if row["year"] <= item["year"])} for item in overall["annual"]]
output = {"period": "2023–2026", "axes": by_axis, "regions": by_region, "overall": overall, "educationGroups": groups, "projects": projects}
audit["unmatchedLocations"] = dict(audit["unmatchedLocations"])
all_groups = {**by_axis, **by_region}
audit["summary"] = {axis: {key: value[key] for key in ("actions", "directImpacts", "municipalities", "unreportedQuantities")} for axis, value in all_groups.items()}
source_groups = {axis: summary([{**item, "repeatedAudience": None, "enrollment": None, "thirdPartyAudience": None, "repeatedEvent": None} for item in source_records if item["axis"] == axis]) for axis in all_groups}
audit["sourceSummary"] = {axis: {key: value[key] for key in ("actions", "directImpacts", "municipalities", "unreportedQuantities")} for axis, value in source_groups.items()}
audit["excludedQuantitiesMatchTotals"] = [{"axis": axis, "declared": int(row["quantity"]), "computed": source_groups[axis]["directImpacts"], "matches": int(row["quantity"]) == source_groups[axis]["directImpacts"]} for row in audit["excludedRows"] if (axis := row["axis"]) and row["quantity"].isdigit()]
assert sum(group["actions"] for group in all_groups.values()) == len(records)
assert sum(item["value"] for item in overall["actionTypes"]) == overall["actions"]
assert all(sum(row["actions"] for row in group["annual"]) + group.get("undatedActions", 0) == group["actions"] for group in [overall, *all_groups.values()])
assert all(item["matches"] for item in audit["excludedQuantitiesMatchTotals"])
(ROOT / "src/content/datasecti.json").write_text(json.dumps(output, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
(ARCHIVE / "audit.json").write_text(json.dumps(audit, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
(ARCHIVE / "records.json").write_text(json.dumps(records, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(json.dumps({"axes": audit["summary"], "overall": {key: overall[key] for key in ("actions", "directImpacts", "municipalities", "trainingActions", "actionTypes", "annual")}, "excluded": len(audit["excludedRows"]), "dateIssues": audit["dateIssues"], "sameEventsMissing": [event for event in audit["sameEvents"] if event["missing"]], "unmatchedLocations": audit["unmatchedLocations"]}, ensure_ascii=True, indent=2))
