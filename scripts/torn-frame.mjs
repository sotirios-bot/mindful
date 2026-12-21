// Generates the hand-drawn "torn" frame used by .torn-frame (a 9-slice border-image).
// 120x120 tile, slice 24. Edge jitter is periodic over the 72-unit middle so edges tile seamlessly.
const S = 120, SL = 24, P = S - 2 * SL;
const noise = (t, seed) => {
  const w = (2 * Math.PI) / P;
  return Math.sin(w * t + seed) * 1.6 + Math.sin(3 * w * t + seed * 2.3) * 1.1 + Math.sin(7 * w * t + seed * 0.7) * 0.7 + Math.sin(13 * w * t + seed * 4.1) * 0.2;
};
function ring(inset, amp, seed) {
  const pts = [];
  const step = 2;
  const edge = (fn) => { for (let t = 0; t <= S; t += step) pts.push(fn(t)); };
  edge((t) => [t, inset + amp * noise(t - SL, seed)]);
  edge((t) => [S - inset - amp * noise(t - SL, seed + 1), t]);
  edge((t) => [S - t, S - inset - amp * noise(S - t - SL, seed + 2)]);
  edge((t) => [inset + amp * noise(S - t - SL, seed + 3), S - t]);
  return 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${Math.min(S, Math.max(0, y)).toFixed(1)}`).join('L') + 'Z';
}
const outer = ring(6, 0.9, 0.4), inner = ring(12, 1.0, 2.1);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}"><path fill="#111" fill-rule="evenodd" d="${outer}${inner}"/></svg>`;
process.stdout.write(svg);
