"""Convert team-bios.md (project files) into src/team.js. Usage: python3 scripts/bios-to-js.py <team-bios.md>"""
import json, re, sys
md = open(sys.argv[1], encoding="utf-8").read()
order = ["Maja", "Jovana", "Gabrielle", "Dzihan", "Ivan Petrov", "Ivaylo", "Strahil", "Predrag"]
photos = {"Gabrielle": "gabrielle-laramee", "Dzihan": "dzihan-abazovic", "Ivaylo": "ivaylo-yanev", "Strahil": "strahil-hadzhiev"}
out = []
for block in re.split(r"^## ", md, flags=re.M)[1:]:
    head, *rest = block.strip().split("\n")
    if "·" not in head:
        continue
    name, role = [s.strip() for s in head.split("·", 1)]
    role = re.sub(r"\s*\*\(.*?\)\*.*$", "", role).strip()
    role = re.sub(r"\s+—.*$", "", role).strip()
    body = "\n".join(rest)
    m = re.search(r"^> (.+)$", body, flags=re.M)
    quote = m.group(1).strip() if m else ""
    paras = [p.strip() for p in re.split(r"\n\s*\n", body) if p.strip() and not p.strip().startswith(">") and not p.strip().startswith("Notes:") and not p.strip().startswith("---")]
    key = next((k for k in order if k in name), None)
    if not key or not paras:
        continue
    pk = next((v for k, v in photos.items() if k in name), None)
    out.append({"key": key, "name": name, "role": role, "quote": quote, "bio": paras, "photo": pk})
out.sort(key=lambda p: order.index(p["key"]))
for p in out: p.pop("key")
open("src/team.js", "w", encoding="utf-8").write("// Generated from team-bios.md by scripts/bios-to-js.py\nexport const TEAM = " + json.dumps(out, ensure_ascii=False, indent=2) + ";\n")
print(len(out), [(p["name"], p["role"], len(p["bio"])) for p in out])
