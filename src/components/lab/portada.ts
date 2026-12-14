// @ts-nocheck — port directo de la maqueta del rediseño (JS sin librerías, sin tipar).
/* Animación de la portada: el problema (hilo enredado) -> la IA (red) -> la solución (una aplicación).
   Sin librerías. El cursor aparta los puntos, arrastrar gira y pulsar los hace estallar. Se detiene fuera de pantalla y respeta "reducir movimiento". */
(() => {
  const fig = document.querySelector('[data-morf]');
  if (!fig) return;
  const cv = fig.querySelector('canvas'), cx = cv.getContext('2d');
  const pasos = [...fig.querySelectorAll('button')];
  const N = 1300, HOLD = 2600, MORF = 1900, F = 4.2;
  let sem = 7; const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647;

  // 1. Hilo enredado
  const A = Array.from({ length: N }, (_, i) => {
    const t = i / N * Math.PI * 2, r = .48 + .28 * Math.cos(5 * t);
    return [r * Math.sin(9 * t) * 1.15 + .18 * Math.sin(17 * t), r * Math.cos(11 * t + .6) * .9, r * Math.sin(8 * t) * .9 + .15 * Math.cos(19 * t)];
  });
  // 2. Red de la IA: esfera con núcleo
  const B = Array.from({ length: N }, (_, i) => {
    const dentro = i % 5 === 0, R = dentro ? .42 : 1, y = 1 - 2 * (i + .5) / N, q = Math.sqrt(1 - y * y), f = i * 2.399963;
    return [R * q * Math.cos(f), R * y, R * q * Math.sin(f)];
  });
  // 3. Aplicación: ventana con menú, indicadores y gráficos
  const C = [], K = [];
  const pon = (x, y, c, z = 0) => { C.push([x, -y, z]); K.push(c); };
  const linea = (x1, y1, x2, y2, n, c, z) => { for (let i = 0; i < n; i++) pon(x1 + (x2 - x1) * i / (n - 1), y1 + (y2 - y1) * i / (n - 1), c, z); };
  const caja = (x, y, w, h, n, c, z) => { const p = 2 * (w + h); linea(x, y, x + w, y, Math.round(n * w / p), c, z); linea(x + w, y, x + w, y - h, Math.round(n * h / p), c, z); linea(x + w, y - h, x, y - h, Math.round(n * w / p), c, z); linea(x, y - h, x, y, Math.round(n * h / p), c, z); };
  const BL = '220,231,255', AZ = '106,146,255', VE = '95,211,165';
  caja(-1.15, .8, 2.3, 1.6, 230, BL, 0); linea(-1.15, .6, 1.15, .6, 70, BL, 0); linea(-.72, .6, -.72, -.8, 42, BL, 0);
  for (let i = 0; i < 3; i++) pon(-1.06 + i * .07, .7, AZ, 0);
  for (let i = 0; i < 5; i++) linea(-1.05, .42 - i * .2, -.83, .42 - i * .2, 9, i ? BL : AZ, 0);
  for (let i = 0; i < 3; i++) { caja(-.6 + i * .58, .47, .48, .3, 46, i === 2 ? VE : AZ, .18); linea(-.53 + i * .58, .32, -.33 + i * .58, .32, 8, BL, .18); }
  const ALT = [.25, .42, .34, .58, .5, .72];
  ALT.forEach((h, k) => { for (let c = 0; c < 4; c++) linea(-.58 + k * .17 + c * .03, -.7, -.58 + k * .17 + c * .03, -.7 + h * 1.05, Math.round(h * 34), AZ, .3); });
  for (let i = 0; i < 110; i++) { const u = i / 109; pon(.52 + u * .52, -.55 + u * .45 + .1 * Math.sin(u * 11), VE, .3); }
  linea(.52, -.7, 1.04, -.7, 30, BL, .18);
  while (C.length < N) { const i = C.length % 330; pon(C[i][0], -C[i][1], K[i], C[i][2]); }
  C.length = N;

  // Planos rellenos de la aplicación: x, y, ancho, alto, z, color
  const PL = [[-1.15, .8, 2.3, 1.6, 0, 'rgba(40,70,150,.30)'], [-1.15, .8, 2.3, .2, 0, 'rgba(120,150,230,.22)'], [-1.15, .6, .43, 1.4, 0, 'rgba(90,120,210,.16)'],
    ...[0, 1, 2].map(i => [-.6 + i * .58, .47, .48, .3, .18, i === 2 ? 'rgba(95,211,165,.28)' : 'rgba(77,124,255,.34)']),
    ...ALT.map((h, k) => [-.595 + k * .17, -.7 + h * 1.05, .12, h * 1.05, .3, 'rgba(77,124,255,.62)'])];
  const formas = [A, B, C], color = [() => BL, i => i % 5 ? AZ : BL, i => K[i]], giro = [.35, .45, 0];
  const ret = Array.from({ length: N }, rnd);
  // Enlaces propios de cada forma
  const cerca = (P, d) => { const L = []; for (let i = 1; i < N; i++) if (Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]) < d) L.push([i - 1, i]); return L; };
  const red = []; for (let i = 0; i < N; i += 7) for (const s of [34, 55, 89]) if (i + s < N && (i % 5 === 0) === ((i + s) % 5 === 0)) red.push([i, i + s]);
  const enl = [cerca(A, .3), red, cerca(C, .09)], alfa = [.34, .3, .5];
  // En móvil: menos píxeles y 30 fps (la figura es la misma, gasta la mitad de batería)
  const movil = matchMedia('(max-width: 879px)').matches;
  let W = 0, H = 0, vivo = false, raf = 0, ult = 0, salto = 0;
  const med = () => { const d = Math.min(devicePixelRatio || 1, movil ? 1.5 : 2), r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); };
  const P = Array.from({ length: N }, () => [0, 0, 1]);            // posición en pantalla
  const X = A.map(p => [...p]), V = A.map(() => [0, 0, 0]);        // posición y velocidad en 3D
  const O = A.map(() => [0, 0]);                                   // empuje del cursor
  let act = 0, ant = 0, desde = 9, reloj = 0, espera = HOLD / 1000; // forma actual, anterior y tiempos
  let mx = 0, my = 0, sx = 0, sy = 0, cur = null, yaw = 0, vy = 0, arr = null;

  function cambia(i, pausa) {
    if (i === act) { espera = pausa; desde = Math.max(desde, 2); reloj = 0; return; }
    ant = act; act = i; desde = 0; reloj = 0; espera = pausa;
    pasos.forEach((b, j) => { b.classList.toggle('is-on', j === i); b.setAttribute('aria-pressed', j === i); });
    for (const v of V) for (let j = 0; j < 3; j++) v[j] += (rnd() - .5) * 3;
  }
  const estalla = () => { for (let i = 0; i < N; i++) for (let j = 0; j < 3; j++) V[i][j] += X[i][j] * (3 + rnd() * 5) + (rnd() - .5) * 4; desde = Math.min(desde, .6); reloj = 0; };

  function pinta(dt, quieto) {
    desde += dt; reloj += dt;
    const seg = performance.now() / 1000;
    if (!quieto && !arr && reloj > espera + MORF / 1000) cambia((act + 1) % 3, HOLD / 1000);
    sx += (mx - sx) * .06; sy += (my - sy) * .06;
    if (!arr) { yaw += vy; vy *= .94; yaw *= .992; }
    const ya = (quieto ? .3 : Math.sin(seg * .55) * .34) + sx * .45 + yaw, xa = -.12 + (quieto ? 0 : Math.sin(seg * .4) * .08) + sy * .25;
    const cy = Math.cos(ya), sY = Math.sin(ya), cX = Math.cos(xa), sX = Math.sin(xa), S = Math.min(W / 2.75, H / 2.35);
    const ga = giro[act] * (quieto ? 0 : seg), gc = Math.cos(ga), gs = Math.sin(ga), forma = formas[act];
    const proy = (x, y, z) => { const x2 = x * cy + z * sY, z2 = z * cy - x * sY, f = F / (F - (y * sX + z2 * cX)); return [W / 2 + x2 * S * f, H / 2 + (y * cX - z2 * sX) * S * f, f]; };
    const freno = Math.exp(-5.6 * dt), R = Math.min(120, W * .24);
    for (let i = 0; i < N; i++) {
      const t = forma[i], x = X[i], v = V[i], k = 12 + ret[i] * 16;
      const tx = t[0] * gc + t[2] * gs, ty = t[1], tz = t[2] * gc - t[0] * gs;
      if (quieto) { x[0] = tx; x[1] = ty; x[2] = tz; }
      else {
        v[0] = (v[0] + (tx - x[0]) * k * dt) * freno; v[1] = (v[1] + (ty - x[1]) * k * dt) * freno; v[2] = (v[2] + (tz - x[2]) * k * dt) * freno;
        x[0] += v[0] * dt; x[1] += v[1] * dt; x[2] += v[2] * dt;
      }
      const q = proy(x[0], x[1], x[2]), o = O[i];
      o[0] *= .9; o[1] *= .9;
      if (cur && !arr) { const dx = q[0] + o[0] - cur[0], dy = q[1] + o[1] - cur[1], d = Math.hypot(dx, dy) || 1; if (d < R) { const e = (1 - d / R) ** 2 * 13; o[0] += dx / d * e; o[1] += dy / d * e; } }
      const p = P[i]; p[0] = q[0] + o[0]; p[1] = q[1] + o[1]; p[2] = q[2];
    }
    cx.clearRect(0, 0, W, H);
    const llega = quieto ? 1 : Math.min(1, Math.max(0, (desde - 1) / .6));
    if (act === 2 && llega > 0) { cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = llega; for (const [x, y, w, h, z, c] of PL) { cx.fillStyle = c; cx.beginPath(); [[x, y], [x + w, y], [x + w, y - h], [x, y - h]].forEach(([a, b], i) => { const q = proy(a, -b, z); cx[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); cx.fill(); } cx.globalAlpha = 1; }
    cx.globalCompositeOperation = 'lighter';
    if (llega > 0) { cx.strokeStyle = `rgba(${act === 1 ? AZ : BL},${alfa[act] * llega})`; cx.lineWidth = act === 0 ? 1.6 : 1; cx.beginPath(); for (const [i, j] of enl[act]) { cx.moveTo(P[i][0], P[i][1]); cx.lineTo(P[j][0], P[j][1]); } cx.stroke(); }
    for (let i = 0; i < N; i++) { const p = P[i], q = quieto || desde > .3 + ret[i] * .6 ? act : ant, r = (q === 0 ? 1 : 1.35) * Math.pow(p[2], 2.2); cx.fillStyle = `rgba(${color[q](i)},${Math.min(1, .25 + .6 * Math.pow(p[2], 3))})`; cx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); }
  }
  const bucle = t => { if (!vivo) return; raf = requestAnimationFrame(bucle); if (movil && salto++ % 2) return; pinta(Math.min(.04, (t - ult) / 1000 || .016)); ult = t; };
  const anda = v => { if (v === vivo) return; vivo = v; if (v) { ult = performance.now(); raf = requestAnimationFrame(bucle); } else cancelAnimationFrame(raf); };
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Pulsar una etapa la enseña y la deja un rato
  pasos.forEach((b, i) => b.addEventListener('click', () => { cambia(i, 9); if (quieto) pinta(0, true); }));
  med(); new ResizeObserver(() => { med(); if (quieto) pinta(0, true); }).observe(cv);
  if (quieto) { cambia(2, 9); return pinta(0, true); }

  // Cursor: aparta los puntos. Arrastrar: gira la figura. Pulsar: la hace estallar y se recompone
  const lugar = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1;
  }, { passive: true });
  cv.addEventListener('pointermove', e => { cur = lugar(e); if (arr) { vy = (e.clientX - arr.x) * .006; yaw += vy; arr.x = e.clientX; } });
  cv.addEventListener('pointerleave', () => cur = null);
  cv.addEventListener('pointerdown', e => { arr = { x: e.clientX, x0: e.clientX, y0: e.clientY }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointerup', e => { if (arr && Math.hypot(e.clientX - arr.x0, e.clientY - arr.y0) < 6) estalla(); arr = null; if (e.pointerType !== 'mouse') cur = null; });
  cv.addEventListener('pointercancel', () => { arr = null; cur = null; });
  new IntersectionObserver(([e]) => anda(e.isIntersecting)).observe(cv);
})();
