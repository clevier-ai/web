// @ts-nocheck — port directo de la maqueta del rediseño (JS sin librerías, sin tipar).
// Efectos de la home: hilos del Método, telas de luz (un único WebGL), marca del pie hecha de puntos,
// paralaje de las fotos y reproducción de los vídeos solo cuando se ven.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 4. Método: el hilo se dibuja al llegar y al pasar por encima */
  if (!quieto) $$('.pasos li').forEach((li, i) => {
    const p = $('path', li), L = p.getTotalLength();
    const dibuja = (d = 0) => p.animate([{ strokeDasharray: `${L} ${L}`, strokeDashoffset: L }, { strokeDasharray: `${L} ${L}`, strokeDashoffset: 0 }], { duration: 1100, delay: d, easing: 'ease-in-out', fill: 'backwards' });
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); dibuja(i * 250); } }, { threshold: .4 }); io.observe(li);
    li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { p.getAnimations().forEach(a => a.cancel()); dibuja(); } });
  });

  /* 5. Telas de luz que siguen al cursor. Un solo WebGL dibuja todas; si no hay, queda el color liso.
        Colores: oscuro, medio y claro de cada tela. data-tela="nombre" en el contenedor. */
  const TONOS = {
    portada: ['060a18', '10287a', '3f6df0'], azul: ['081233', '1d49c9', '7ea6ff'], hielo: ['06182b', '1f6f9e', 'b4e6ff'],
    verde: ['04201d', '0f7560', '7be3ba'], tinta: ['0c0f16', '4a5468', 'd5dced'], oscura: ['080f24', '17338c', '3a6bf5'], clara: ['ffffff', 'dde7fd', 'b9ceff']
  };
  const fs = `precision highp float;uniform vec2 r,m;uniform float t,g,s;uniform vec3 A,B,C;
float h(vec2 p){p=mod(p,289.);return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float q(vec2 p){return n(p)*.6+n(p*2.1+7.)*.28+n(p*4.3+3.)*.12;}
void main(){vec2 p=(gl_FragCoord.xy-.5*r)/max(r.x,r.y)*1.5;vec2 c=(m-.5)*r/max(r.x,r.y)*1.5;
float d=length(p-c);p+=(p-c)*.55*exp(-d*d*9.)*sin(d*8.-t*1.3);
vec2 u=mat2(.82,.57,-.57,.82)*p*vec2(1.2,3.1)+g*11.;
vec2 w=vec2(q(u+vec2(t*.10,0.)),q(u*.9+vec2(4.,-t*.08)));float v=q(u+w*2.4+vec2(0.,t*.07));
float z=smoothstep(.26,.8,v),f=pow(smoothstep(.45,.95,v+.2*w.x),1.8),l=exp(-d*d*6.);
vec3 o=mix(mix(A,B,z),C,f*.72);o+=(C-o)*l*.22*s;o+=(h(gl_FragCoord.xy)-.5)*.022;gl_FragColor=vec4(o,1.);}`;
  const G = document.createElement('canvas'), gl = G.getContext('webgl', { antialias: false });
  if (gl) {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(pr)); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
    const U = Object.fromEntries([...'rmtgsABC'].map(n => [n, gl.getUniformLocation(pr, n)]));
    const rgb = x => [0, 2, 4].map(i => parseInt(x.slice(i, i + 2), 16) / 255);
    const telas = $$('[data-tela]').map((caja, i) => {
      const cv = document.createElement('canvas'); cv.className = 'tela'; cv.setAttribute('aria-hidden', 'true'); caja.prepend(cv); caja.classList.add('con-tela');
      const o = { caja, cv, cx: cv.getContext('2d'), m: [.7, .6], s: [.7, .6], g: i * 1.7 + .6, col: TONOS[caja.dataset.tela].map(rgb), ve: false, sucia: true };
      caja.addEventListener('pointermove', e => { const r = caja.getBoundingClientRect(); o.m = [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height]; });
      caja.addEventListener('pointerleave', () => o.m = [.7, .6]);
      new ResizeObserver(() => { const k = Math.min(.8, 900 / Math.max(caja.clientWidth, caja.clientHeight, 1)); cv.width = Math.max(2, caja.clientWidth * k | 0); cv.height = Math.max(2, caja.clientHeight * k | 0); pinta(o, performance.now()); }).observe(caja);
      new IntersectionObserver(([e]) => { o.ve = e.isIntersecting; }, { rootMargin: '80px' }).observe(caja);
      if (quieto) new MutationObserver(() => { o.col = TONOS[caja.dataset.tela].map(rgb); pinta(o, 4000); }).observe(caja, { attributeFilter: ['data-tela'] });
      return o;
    });
    function pinta(o, t) {
      const { cv } = o, w = cv.width, al = cv.height;
      if (G.width < w) G.width = w; if (G.height < al) G.height = al;
      gl.viewport(0, 0, w, al);
      const meta = TONOS[o.caja.dataset.tela].map(rgb);
      for (let i = 0; i < 2; i++) o.s[i] += (o.m[i] - o.s[i]) * .06;
      o.col.forEach((c, i) => { for (let k = 0; k < 3; k++) c[k] += (meta[i][k] - c[k]) * .05; });
      gl.uniform2f(U.r, w, al); gl.uniform2f(U.m, o.s[0], o.s[1]); gl.uniform1f(U.t, t / 1000); gl.uniform1f(U.g, o.g); gl.uniform1f(U.s, 1);
      gl.uniform3fv(U.A, o.col[0]); gl.uniform3fv(U.B, o.col[1]); gl.uniform3fv(U.C, o.col[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      o.cx.drawImage(G, 0, G.height - al, w, al, 0, 0, w, al);
    }
    if (!quieto) { let par = 0; const bucle = t => { if (par++ % 2 === 0) for (const o of telas) if (o.ve) pinta(o, t); requestAnimationFrame(bucle); }; requestAnimationFrame(bucle); }
  }

  /* 6. Pie: la marca hecha de puntos, que el cursor aparta */
  const hu = $('[data-huella]');
  if (hu) (async () => {
    const img = $('.foot .lockup img'), cx = hu.getContext('2d'); let pts = [], W = 0, H = 0, cur = null, ve = false, raf = 0;
    try { await img.decode(); await document.fonts.load('700 100px "Fraunces Variable"'); } catch {}
    const monta = () => {
      const d = Math.min(devicePixelRatio || 1, 2); W = hu.clientWidth; H = hu.clientHeight; hu.width = W * d; hu.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
      const o = document.createElement('canvas'); o.width = W; o.height = H; const c = o.getContext('2d', { willReadFrequently: true }), letra = px => `700 ${px}px "Fraunces Variable", Fraunces, Georgia, serif`;
      c.font = letra(100); const an = c.measureText('evier').width * .96, im = 115 * img.naturalWidth / img.naturalHeight, k = Math.min(W / (an + im - 6), H / 118);
      const x0 = (W - (an + im - 6) * k) / 2, base = H * .5 + 40 * k;
      c.drawImage(img, x0, base - 108 * k, im * k, 115 * k); c.font = letra(100 * k); c.letterSpacing = `${-3 * k}px`; c.fillStyle = '#fff'; c.fillText('evier', x0 + (im - 8) * k, base);
      const px = c.getImageData(0, 0, W, H).data, paso = Math.max(4, Math.round(W / 190)); pts = [];
      for (let y = paso / 2 | 0; y < H; y += paso) for (let x = paso / 2 | 0; x < W; x += paso) if (px[(y * W + x) * 4 + 3] > 120) pts.push([x, y, 0, 0, Math.random(), paso]);
    };
    const pinta = t => {
      cx.clearRect(0, 0, W, H);
      for (const p of pts) {
        let l = 0;
        if (cur) { const dx = p[0] + p[2] - cur[0], dy = p[1] + p[3] - cur[1], d = Math.hypot(dx, dy) || 1; if (d < 130) { l = (1 - d / 130); const e = l * l * 7; p[2] += dx / d * e; p[3] += dy / d * e; } }
        p[2] *= .88; p[3] *= .88;
        const b = .32 + .3 * Math.abs(Math.sin(t / 1400 + p[4] * 6.3)), r = p[5] * (.2 + .13 * p[4] + .16 * l);
        cx.fillStyle = l ? `rgba(125,165,255,${Math.min(1, b + l)})` : `rgba(160,182,235,${b})`;
        cx.fillRect(p[0] + p[2] - r, p[1] + p[3] - r, r * 2, r * 2);
      }
    };
    const bucle = t => { if (!ve) return; pinta(t); raf = requestAnimationFrame(bucle); };
    monta(); pinta(0); new ResizeObserver(() => { monta(); pinta(0); }).observe(hu);
    if (quieto) return;
    hu.addEventListener('pointermove', e => { const r = hu.getBoundingClientRect(); cur = [e.clientX - r.left, e.clientY - r.top]; });
    hu.addEventListener('pointerleave', () => cur = null);
    new IntersectionObserver(([e]) => { if (e.isIntersecting === ve) return; ve = e.isIntersecting; if (ve) raf = requestAnimationFrame(bucle); }).observe(hu);
  })();
})();

/* 7. Fotos: se desplazan un poco hacia el cursor (paralaje) */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.con-foto').forEach(c => {
    c.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.setProperty('--px', `${(-x * 2.4).toFixed(2)}%`); c.style.setProperty('--py', `${(-y * 2.4).toFixed(2)}%`);
    });
    c.addEventListener('pointerleave', () => { c.style.removeProperty('--px'); c.style.removeProperty('--py'); });
  });
})();

/* 8. Vídeos: solo se reproducen los que se ven (en Casos, el de la pestaña abierta). Con "reducir movimiento" queda la foto */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const vs = [...document.querySelectorAll('video[data-video]')], ve = new Set();
  const decide = v => { const ok = ve.has(v) && !document.hidden && (!v.closest('.caso') || v.closest('.caso.is-on')); if (ok) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); };
  const io = new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? ve.add(e.target) : ve.delete(e.target); decide(e.target); }), { rootMargin: '200px' });
  vs.forEach(v => io.observe(v));
  document.addEventListener('visibilitychange', () => vs.forEach(decide));
  ['click', 'keydown'].forEach(ev => document.querySelector('.casos__tabs')?.addEventListener(ev, () => setTimeout(() => vs.forEach(decide))));
})();
