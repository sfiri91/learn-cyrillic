export const SZ = 300;
export function glyph(l, col) {
  const c = document.createElement("canvas"); c.width = c.height = SZ;
  const x = c.getContext("2d"); x.fillStyle = col || "#000";
  x.font = "700 230px system-ui,sans-serif"; x.textAlign = "center"; x.fillText(l, SZ / 2, SZ * 0.74);
  return c;
}
function mask(src, n) {
  const c = document.createElement("canvas"); c.width = c.height = n;
  const x = c.getContext("2d"); x.drawImage(src, 0, 0, n, n);
  const d = x.getImageData(0, 0, n, n).data; const m = new Uint8Array(n * n);
  for (let i = 0; i < n * n; i++) m[i] = d[i * 4 + 3] > 60 ? 1 : 0;
  return m;
}
function dilate(m, n, r) {
  const o = new Uint8Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (m[y * n + x])
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
      const a = x + i, b = y + j;
      if (a >= 0 && b >= 0 && a < n && b < n) o[b * n + a] = 1;
    }
  return o;
}
export function score(draw, l) {
  const n = 64, t = mask(glyph(l), n), u = mask(draw, n), td = dilate(t, n, 4), ud = dilate(u, n, 4);
  let tn = 0, tc = 0, un = 0, uc = 0;
  for (let i = 0; i < n * n; i++) {
    if (t[i]) { tn++; if (ud[i]) tc++; }
    if (u[i]) { un++; if (td[i]) uc++; }
  }
  return un && tn ? Math.min(tc / tn, uc / un) : 0;
}
