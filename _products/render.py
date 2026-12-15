"""Render the static product pages from their shared template and content."""
import json
from html import escape
from pathlib import Path
from string import Template
from textwrap import indent

source = Path(__file__).resolve().parent
template = Template((source / "page.html").read_text())
products = json.loads((source / "content.json").read_text())


def escaped(fields):
    return {key: escape(value) for key, value in fields.items()}


diagram_template = Template((source / "architecture.html").read_text())
architectures = "\n".join(indent(diagram_template.substitute(escaped(product)), "        ")
                          for product in products.values())

for slug, product in products.items():
    other = products[product["other_slug"]]
    fields = dict(product, other_name=other["name"], other_rate_8=other["rate_8"],
                  other_rate_32=other["rate_32"])
    html = template.substitute(escaped(fields), architectures=architectures)
    (source.parent / slug / "index.html").write_text(html)
