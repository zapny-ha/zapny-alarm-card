#!/usr/bin/env python3
"""Inline dist/zapny-alarm-card.js into demo/template.html -> demo/index.html"""
import pathlib
d = pathlib.Path(__file__).resolve().parent
card = (d.parent / "dist" / "zapny-alarm-card.js").read_text().replace("</script>", "<\\/script>")
(d / "index.html").write_text((d / "template.html").read_text().replace("/*CARD*/", card))
print("built demo/index.html")
