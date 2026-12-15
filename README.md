# Goonix project directory

The homepage links to [Bonsai Hachi](./bonsai-hachi/) and [BitNest](./bitnest/). Both projects include a replay of their recorded KV260 output.

GitHub Pages publishes this repository from the root of `main`. To preview it locally, run `python3 -m http.server 8000` from the repository root and open `http://localhost:8000/`.

DevRaQ is unlisted and remains publicly reachable by direct link. Its former page URLs forward to their counterparts under `/devraq/`. DevRaQ’s generator and editing notes are in [its README](./devraq/README.md).

Edit accelerator copy in `_products/content.json` and layout in `_products/page.html`. Each project page renders its own decoder diagram using `_products/architecture.html`, the datapaths in `_products/circuits.py`, and that project’s hardware labels. Run `python3 _products/render.py` and commit the two rendered pages with the source changes.
