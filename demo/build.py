#!/usr/bin/env python3
"""Inline dist/zapny-alarm-card.js into demo/template.html -> demo/index.html"""
import pathlib
d = pathlib.Path(__file__).resolve().parent
card = (d.parent / "dist" / "zapny-alarm-card.js").read_text().replace("</script>", "<\\/script>")
import base64
logo = "data:image/svg+xml;base64," + base64.b64encode((d.parent / "brand" / "zapny-alarm-card-transparent.svg").read_bytes()).decode()
(d / "index.html").write_text((d / "template.html").read_text().replace("/*CARD*/", card).replace("{{LOGO}}", logo))
print("built demo/index.html")
