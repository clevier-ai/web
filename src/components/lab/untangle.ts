// La línea que se desenreda (el atasco → un hilo limpio). Geometría fija, semilla determinista.
// La usan la home de /lab (casos), la 404 y la imagen para redes.
export type Pt = [number, number];
export type Part = ["line", number, number, number] | ["knot", number, number, number, number, number];
export const untangle = (y0: number, parts: Part[], seed = 5): Pt[] => {
  const rnd = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const pts: Pt[] = [];
  for (const f of parts) {
    if (f[0] === "line") {
      const [, x0, x1, wave] = f;
      const n = Math.max(2, Math.round((x1 - x0) / 14));
      for (let i = 0; i <= n; i++) {
        const q = i / n;
        pts.push([x0 + (x1 - x0) * q, y0 + wave * Math.sin(Math.PI * 2 * q) * Math.sin(Math.PI * q)]);
      }
      continue;
    }
    // Bucle cursivo (trocoide): entra y sale de la línea en horizontal, sin picos.
    // Muchas vueltas + 'mess' alto = lío; una vuelta + mess 0 = bucle limpio.
    const [, x0, x1, turns, R, mess] = f;
    const n = Math.round(turns * 56);
    const ph = [rnd(), rnd(), rnd(), rnd()].map((v) => v * Math.PI * 2);
    const radii = Array.from({ length: turns + 2 }, () => 0.5 + 0.5 * rnd());
    const tangle = mess > 0.3;
    for (let i = 1; i <= n; i++) {
      const q = i / n;
      const tau = Math.PI * 2 * turns * q;
      const env = Math.pow(Math.sin(Math.PI * q), 0.5);
      const k = turns * q;
      const k0 = Math.min(Math.floor(k), turns);
      const ri = tangle ? radii[k0] + (radii[k0 + 1] - radii[k0]) * (k - k0) : 1;
      const r = R * ri * (tangle ? Math.pow(env, 0.8) : 1);
      const xc =
        x0 + (x1 - x0) * q + env * mess * R * (0.55 * Math.sin(Math.PI * 2 * 1.3 * q + ph[0]) + 0.3 * Math.sin(Math.PI * 2 * 3.1 * q + ph[3]));
      const yc = y0 + env * mess * R * 0.38 * Math.sin(Math.PI * 2 * 1.9 * q + ph[1]);
      const ell = 1 + mess * 0.18 * Math.sin(Math.PI * 2 * 0.8 * q + ph[2]);
      pts.push([xc + r * ell * Math.sin(tau), yc - r * (1 - Math.cos(tau)) + (tangle ? r * env : 0)]);
    }
  }
  return pts;
};
// Curva suave (Catmull-Rom → Bézier). Coordenadas relativas sobre valores ya redondeados a 0,1:
// la forma es idéntica a la absoluta y el atributo d pesa menos de la mitad.
export const smooth = (p: Pt[]) => {
  const q = (n: number) => Math.round(n * 10);
  const f = (n: number) => {
    const s = (n / 10).toFixed(1).replace(/\.0$/, "").replace(/^(-?)0\./, "$1.");
    return s === "-0" ? "0" : s;
  };
  const join = (ns: number[]) => ns.map(f).reduce((acc, v) => acc + (v.startsWith("-") || acc === "" ? "" : " ") + v, "");
  let [cx, cy] = [q(p[0][0]), q(p[0][1])];
  let d = `M${join([cx, cy])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, e] = [p[Math.max(0, i - 1)], p[i], p[i + 1], p[Math.min(p.length - 1, i + 2)]];
    const abs = [
      b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6,
      c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6,
      c[0], c[1],
    ].map(q);
    d += "c" + join(abs.map((v, k) => v - (k % 2 ? cy : cx)));
    [cx, cy] = [abs[4], abs[5]];
  }
  return d;
};
