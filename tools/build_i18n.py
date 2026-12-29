#!/usr/bin/env python3
"""Regenerate the I18N block of dist/zapny-alarm-card.js from tools/i18n_source.py."""
import json, pathlib, re, sys
here = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(here))
from i18n_source import LANGS  # noqa: E402
en = set(LANGS["en"])
for code, d in LANGS.items():
    missing, extra = en - set(d), set(d) - en
    if missing or extra:
        sys.exit(f"{code}: missing {sorted(missing)} extra {sorted(extra)}")
lines = ["const I18N = {"]
for code, d in LANGS.items():
    lines.append(f"  {code}: {json.dumps(d, ensure_ascii=False, indent=2).replace(chr(10), chr(10) + '  ')},")
lines.append("};")
block = "\n".join(lines)
p = here.parent / "dist" / "zapny-alarm-card.js"
s = p.read_text()
s2, n = re.subn(r"const I18N = \{.*?\n\};", lambda m: block, s, count=1, flags=re.S)
assert n == 1
p.write_text(s2)
print("I18N regenerated:", ", ".join(LANGS))
