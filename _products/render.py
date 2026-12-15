"""Render the static product pages from their shared template and content."""
import json
from html import escape
from pathlib import Path
from string import Template

source = Path(__file__).resolve().parent
template = Template((source / "page.html").read_text())
products = json.loads((source / "content.json").read_text())

for slug, product in products.items():
    other = products[product["other_slug"]]
    fields = dict(product, other_name=other["name"], other_rate_8=other["rate_8"],
                  other_rate_32=other["rate_32"])
    html = template.substitute({key: escape(value) for key, value in fields.items()})
    (source.parent / slug / "index.html").write_text(html)
