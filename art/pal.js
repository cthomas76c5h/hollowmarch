// Hollowmarch art benchmark: the palette and the pixel-grid renderer.
// Every picture in the benchmark is drawn at the native 240×160 and scaled by a whole number.
// Grids are strings, one character per pixel; '.' and ' ' are transparent.
(function () {
  const HM = (window.HM = window.HM || {});

  // The six signature colours, each with its own short ramp. Shadows lean toward Dusk, highlights toward Ivory.
  // Accents (ember, gold, lapis, verdigris) are reserved for focal points, the fire, and the older ages.
  const P = {
    // Dusk: outlines and the deepest shade
    K: '#1f1c2a', k: '#2e2a3d', I: '#454259', i: '#5f5a75',
    // Lilac
    l: '#776b88', L: '#9B8CA8', m: '#c4b9cc',
    // Mist
    u: '#3f565b', t: '#5d777b', T: '#819C9F', U: '#b3c7c3',
    // Sage
    h: '#566754', g: '#7b8e74', G: '#A5B59B', H: '#cbd5b9',
    // Ivory
    x: '#857865', v: '#b5a78e', V: '#DDD1B6', w: '#f3ebd7',
    // Clay
    s: '#5e3a3a', r: '#8a5a4e', R: '#B77E6D', S: '#d8a58b',
    // skin (inside the clay and ivory families)
    P: '#ecc9a8', p: '#c99476', q: '#93624f', Q: '#6d4639',
    // accents
    E: '#e59a55', F: '#f8dc9c', D: '#b9473a', // fire: ember, flame light, flame core
    Y: '#d9b768', y: '#a5844a', // imperial gold
    B: '#3c4f8a', b: '#6a7fb8', // lapis (the Well-Cities)
    N: '#5f9a88', n: '#3f6f63', // verdigris (old bronze)
    A: '#7e5b9f', a: '#b08fd0', Z: '#4b3866', // wisteria violet: the signature flower, the one saturated living colour
    W: '#ffffff',
  };
  HM.P = P;
  HM.rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];

  // Each colour's shadow and light, inside the palette, so shading never invents a new colour.
  const SHADE = {
    w: 'V', V: 'v', v: 'x', x: 'k', m: 'L', L: 'l', l: 'I', I: 'k', i: 'I', k: 'K', K: 'K',
    U: 'T', T: 't', t: 'u', u: 'k', H: 'G', G: 'g', g: 'h', h: 'k',
    S: 'R', R: 'r', r: 's', s: 'K', P: 'p', p: 'q', q: 'Q', Q: 's',
    F: 'E', E: 'r', D: 's', a: 'A', A: 'Z', Z: 'K', Y: 'y', y: 'x', b: 'B', B: 'k', N: 'n', n: 'u', W: 'w',
  };
  const LIGHT = {
    K: 'k', k: 'I', I: 'i', i: 'l', l: 'L', L: 'm', m: 'w', u: 't', t: 'T', T: 'U', U: 'w',
    h: 'g', g: 'G', G: 'H', H: 'w', x: 'v', v: 'V', V: 'w', w: 'W', s: 'r', r: 'R', R: 'S', S: 'P',
    Q: 'q', q: 'p', p: 'P', P: 'w', E: 'F', F: 'W', D: 'E', Z: 'A', A: 'a', a: 'm', y: 'Y', Y: 'F', B: 'b', b: 'U', n: 'N', N: 'U', W: 'W',
  };
  // Firelight: what each colour becomes in the glow of the burning town.
  const WARM = {
    K: 's', k: 's', I: 'r', i: 'r', l: 'R', L: 'S', m: 'F', u: 'r', t: 'R', T: 'S', U: 'F',
    h: 'r', g: 'R', G: 'S', H: 'F', x: 'r', v: 'S', V: 'F', w: 'F', s: 'r', r: 'R', R: 'E', S: 'F',
    Q: 'q', q: 'R', p: 'S', P: 'F', E: 'F', F: 'W', D: 'E', y: 'Y', Y: 'F', B: 'l', b: 'S', n: 'r', N: 'S', W: 'W',
  };
  // Dusk: the sun is down behind the town and the sky lights everything from above in Lilac. Ivory stone
  // goes to Lilac at the same value; greens cool toward Mist; Clay deepens a step.
  const DUSK = {
    w: 'm', V: 'm', v: 'L', x: 'l', H: 'U', G: 'T', g: 't', h: 'u', S: 'R', R: 'r', r: 's',
    m: 'L', L: 'l', l: 'I', U: 'T', T: 't', Y: 'y', P: 'p', p: 'q',
  };
  HM.DUSK = DUSK;
  HM.SHADE = SHADE; HM.LIGHT = LIGHT; HM.WARM = WARM;

  // A canvas whose pixels are palette keys, so shading, light and recolouring stay inside the palette.
  class Pix {
    constructor(w, h, fill = null) { this.w = w; this.h = h; this.a = new Array(w * h).fill(fill); }
    get(x, y) { return x < 0 || y < 0 || x >= this.w || y >= this.h ? null : this.a[y * this.w + x]; }
    set(x, y, c) { x |= 0; y |= 0; if (c && x >= 0 && y >= 0 && x < this.w && y < this.h) this.a[y * this.w + x] = c; }
    rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c); }
    hline(x0, x1, y, c) { for (let x = x0; x <= x1; x++) this.set(x, y, c); }
    vline(x, y0, y1, c) { for (let y = y0; y <= y1; y++) this.set(x, y, c); }
    line(x0, y0, x1, y1, c) {
      const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
      let e = dx + dy;
      for (;;) { this.set(x0, y0, c); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
    }
    /** Fill a polygon given as [[x,y],...] (pixel centres). */
    poly(pts, c) {
      let y0 = Infinity, y1 = -Infinity;
      for (const [, y] of pts) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) {
        const xs = [];
        for (let i = 0; i < pts.length; i++) {
          const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
          if ((ay <= y + 0.5 && by > y + 0.5) || (by <= y + 0.5 && ay > y + 0.5)) xs.push(ax + ((y + 0.5 - ay) / (by - ay)) * (bx - ax));
        }
        xs.sort((a, b) => a - b);
        for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, c);
      }
    }
    ellipse(cx, cy, rx, ry, c) {
      for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x * x) / (rx * rx + 0.3) + (y * y) / (ry * ry + 0.3) <= 1) this.set(cx + x, cy + y, c);
    }
    /** Stamp a grid: rows of palette keys. flip mirrors it. map recolours keys. */
    stamp(rows, x, y, { flip = false, map = null } = {}) {
      for (let j = 0; j < rows.length; j++) {
        const row = rows[j];
        for (let i = 0; i < row.length; i++) {
          let c = row[flip ? row.length - 1 - i : i];
          if (c === '.' || c === ' ') continue;
          if (map && map[c]) c = map[c];
          this.set(x + i, y + j, c);
        }
      }
    }
    /** Recolour pixels inside a region through a table (SHADE, LIGHT, WARM...). test(x,y) chooses which. */
    tint(table, test, x0 = 0, y0 = 0, x1 = this.w - 1, y1 = this.h - 1) {
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const c = this.get(x, y);
        if (c && table[c] && test(x, y)) this.a[y * this.w + x] = table[c];
      }
    }
    draw(ctx, ox = 0, oy = 0) {
      const img = ctx.createImageData(this.w, this.h);
      for (let k = 0; k < this.a.length; k++) {
        const c = this.a[k]; if (!c) continue;
        const [r, g, b] = cache(c); img.data[k * 4] = r; img.data[k * 4 + 1] = g; img.data[k * 4 + 2] = b; img.data[k * 4 + 3] = 255;
      }
      const cv = document.createElement('canvas'); cv.width = this.w; cv.height = this.h;
      cv.getContext('2d').putImageData(img, 0, 0);
      ctx.drawImage(cv, ox, oy);
    }
  }
  const rgbCache = {};
  const cache = (c) => rgbCache[c] || (rgbCache[c] = HM.rgb(P[c] || '#ff00ff'));
  HM.Pix = Pix;

  /** Check a grid for ragged rows and unknown keys while authoring. */
  HM.check = (name, rows) => {
    const w = rows[0].length;
    rows.forEach((r, j) => {
      if (r.length !== w) console.warn(`${name}: row ${j} is ${r.length} wide, expected ${w}`);
      for (const ch of r) if (ch !== '.' && ch !== ' ' && !P[ch]) console.warn(`${name}: unknown key "${ch}" in row ${j}`);
    });
    return rows;
  };

  /** Draw a grid straight to a 2d context, for sprites that move. */
  HM.blit = (ctx, rows, x, y, { flip = false, map = null, alpha = 1 } = {}) => {
    const h = rows.length, w = rows[0].length;
    const key = rows.__key || (rows.__key = Math.random().toString(36));
    const ck = key + (flip ? 'f' : '') + (map ? JSON.stringify(map) : '');
    HM._sprites = HM._sprites || {};
    let cv = HM._sprites[ck];
    if (!cv) {
      const p = new Pix(w, h); p.stamp(rows, 0, 0, { flip, map });
      cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      const c2 = cv.getContext('2d'); const img = c2.createImageData(w, h);
      p.a.forEach((c, k) => { if (!c) return; const [r, g, b] = cache(c); img.data.set([r, g, b, 255], k * 4); });
      c2.putImageData(img, 0, 0); HM._sprites[ck] = cv;
    }
    ctx.globalAlpha = alpha; ctx.drawImage(cv, Math.round(x), Math.round(y)); ctx.globalAlpha = 1;
  };
})();
