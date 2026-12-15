"""Static, labelled datapaths for the accelerator page. Coordinates are in diagram units."""
from html import escape


def block(x, y, width, label):
    lines = label.split("|")
    center = x + width / 2
    text = "".join(
        f'<tspan x="{center}" dy="{0 if i == 0 else 14}">{escape(line)}</tspan>'
        for i, line in enumerate(lines)
    )
    baseline = y + 22 - 7 * (len(lines) - 1)
    return (f'<g><rect x="{x}" y="{y}" width="{width}" height="36" rx="4"/>'
            f'<text x="{center}" y="{baseline}">{text}</text></g>')


def panel(key, title, spec, nodes, wires, description):
    arrow = f"arrow-{key}"
    paths = "".join(f'<path d="{path}" marker-end="url(#{arrow})"/>' for path in wires)
    boxes = "".join(block(*node) for node in nodes)
    return f'''<section class="circuit">
  <h4>{escape(title)}</h4><p>{escape(spec)}</p>
  <svg viewBox="0 0 368 132" role="img" aria-labelledby="label-{key} desc-{key}">
    <title id="label-{key}">{escape(title)}</title>
    <desc id="desc-{key}">{escape(description)}</desc>
    <defs><marker id="{arrow}" viewBox="0 0 8 8" refX="7.5" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path class="arrow-tip" d="M0 0 L8 4 L0 8 z"/>
    </marker></defs>
    <g class="wires">{paths}</g>{boxes}
  </svg>
</section>'''


def circuits(p):
    # Separate operand ports remain visible where two buses feed one arithmetic block.
    projection = panel("projection", "Projection engine", p["projection_spec"], [
        (2, 8, 94, p["weight_input"]), (119, 8, 104, p["weight_pipe"]),
        (2, 80, 94, p["act_input"]), (119, 80, 104, p["act_pipe"]),
        (257, 24, 108, p["dot_unit"]), (257, 80, 108, p["accumulator"]),
    ], ["M96 26 H117", "M96 98 H117", "M223 26 H238 V35 H255",
        "M223 98 H245 V48 H255", "M311 60 V78"], p["projection_alt"])

    attention = panel("attention", "Attention engine", p["attention_spec"], [
        (2, 8, 102, "Q, K|RoPE"), (130, 8, 100, "QKᵀ|dot product"),
        (255, 8, 110, p["softmax_unit"]), (2, 80, 102, p["kv_unit"]),
        (130, 80, 100, "V vectors"), (255, 80, 110, "Weighted V|accumulator"),
    ], ["M104 26 H128", "M230 26 H253", "M310 44 V78", "M104 98 H128",
        "M230 98 H253", "M55 80 V61 H179 V46"], p["attention_alt"])

    feed = panel("ffn", "Feed-forward datapath", p["ffn_spec"], [
        (15, 44, 70, "RMSNorm"), (103, 8, 67, "Gate"), (103, 80, 67, "Up"),
        (190, 8, 75, p["gate_fn"]), (210, 80, 55, "×"),
        (284, 80, 81, p["ffn_output"]), (284, 8, 81, "Residual|add"),
    ], ["M1 62 H13", "M7 62 V3 H324 V6", "M85 62 H92 V26 H101", "M85 62 H92 V98 H101", "M170 26 H188",
        "M227 44 V78", "M170 98 H208", "M265 98 H282", "M324 80 V46"],
        p["ffn_alt"])

    head = panel("head", "Vocabulary head", p["head_spec"], [
        (2, 8, 102, p["head_input"]), (2, 80, 102, p["head_table"]),
        (134, 44, 101, p["head_compute"]), (263, 44, 102, "Argmax|token ID"),
    ], ["M104 26 H117 V55 H132", "M104 98 H122 V69 H132", "M235 62 H261"],
        p["head_alt"])
    return "\n".join((projection, attention, feed, head))
