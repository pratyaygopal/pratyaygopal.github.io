"use strict";

const captures = {
  bonsai: {
    checkpoint: "Ternary Bonsai 1.7B · 185 MHz",
    8: { rate: 15.6070, ids: [24, 24, 15, 82, 198, 785, 220, 16] },
    32: { rate: 13.2930, ids: [13, 220, 16, 13, 220, 17, 13, 220] }
  },
  bitnet: {
    checkpoint: "BitNet b1.58 2B-4T · 245 MHz",
    8: { rate: 9.47851, ids: [0, 2650, 649, 358, 7945, 499, 3432, 30] },
    32: { rate: 8.47245, ids: [0, 2650, 649, 358, 7945, 499, 3432, 30] }
  }
};

const byId = id => document.getElementById(id);
const tokens = byId("tokens");
let capture;
let shown = 0;
let timer;

function pause() {
  clearInterval(timer);
  timer = undefined;
}

function render() {
  const total = capture.ids.length;
  tokens.replaceChildren(...capture.ids.map((id, idx) => {
    const token = document.createElement("li");
    token.textContent = idx < shown ? String(id) : "·";
    token.setAttribute("aria-label", idx < shown ? "Token " + (idx + 1) + ", ID " + id : "Pending token " + (idx + 1));
    token.classList.toggle("filled", idx < shown);
    return token;
  }));
  byId("count").textContent = shown + " / " + total;
  byId("play").textContent = timer ? "Pause" : shown === total ? "Replay" : shown ? "Resume" : "Play trace";
  byId("step").disabled = Boolean(timer) || shown === total;
  byId("reset").disabled = !shown && !timer;
}

function advance() {
  if (shown < capture.ids.length) shown++;
  if (shown === capture.ids.length) {
    pause();
    byId("status").textContent = "Trace complete. Output IDs " + capture.ids.join(", ") + ".";
  }
  render();
}

function choose() {
  pause();
  const model = document.querySelector("[data-design]")?.dataset.design
    ?? document.querySelector('[name="design"]:checked').value;
  const design = captures[model];
  const length = document.querySelector('[name="length"]:checked').value;
  capture = design[length];
  shown = 0;
  byId("checkpoint").textContent = design.checkpoint;
  byId("rate").textContent = capture.rate.toFixed(2);
  byId("status").textContent = "Ready to replay " + design.checkpoint + " with a " + length + "-token prompt.";
  render();
}

byId("play").addEventListener("click", () => {
  if (timer) {
    pause();
    byId("status").textContent = "Playback paused after " + shown + " decisions.";
    render();
    return;
  }
  if (shown === capture.ids.length) shown = 0;
  timer = setInterval(advance, 480);
  byId("status").textContent = "Playing recorded decisions.";
  advance();
});
byId("step").addEventListener("click", () => {
  byId("status").textContent = "Next token ID " + capture.ids[shown] + ".";
  advance();
});
byId("reset").addEventListener("click", choose);
document.querySelectorAll("input[type=radio]").forEach(input => input.addEventListener("change", choose));
choose();
