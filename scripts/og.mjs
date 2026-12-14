// Genera las imágenes para redes (public/og.png, og-ca.png, og-en.png) con el navegador.
// Uso: node scripts/og.mjs   (necesita Chromium: PLAYWRIGHT_CHROMIUM=/ruta/al/binario o el de ms-playwright)
import { chromium } from "playwright-core";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { join } from "node:path";
import { untangle, smooth } from "../src/components/lab/untangle.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
// Fuentes en base64: about:blank no puede cargar file://
const font = (p) => "data:font/woff2;base64," + readFileSync(join(root, "node_modules", p)).toString("base64");

export const chromiumPath = () => {
  if (process.env.PLAYWRIGHT_CHROMIUM) return process.env.PLAYWRIGHT_CHROMIUM;
  const base = join(process.env.HOME, "Library/Caches/ms-playwright");
  const dir = readdirSync(base).find((d) => d.startsWith("chromium-"));
  const mac = join(base, dir, "chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing");
  return existsSync(mac) ? mac : undefined;
};

const copy = {
  es: ["Creamos soluciones tecnológicas a medida con IA.", "La plataforma y el código son 100 % tuyos · Precio cerrado", "og.png"],
  ca: ["Creem solucions tecnològiques a mida amb IA.", "La plataforma i el codi són 100 % teus · Preu tancat", "og-ca.png"],
  en: ["We build custom technology solutions with AI.", "The platform and the code are 100% yours · Fixed price", "og-en.png"],
};

// La línea de la home: del lío a un hilo limpio.
const d = smooth(
  untangle(92, [
    ["line", 10, 160, 4],
    ["knot", 160, 330, 12, 44, 1.3],
    ["line", 330, 430, 5],
    ["knot", 430, 462, 1, 13, 0],
    ["line", 462, 560, 3],
    ["knot", 560, 650, 5, 26, 1.1],
    ["line", 650, 820, 4],
    ["knot", 820, 850, 1, 12, 0],
    ["line", 850, 1136, 2],
  ]),
);
const logo = readFileSync(join(root, "public/brand/cl-angle-67deg-ink.svg"), "utf8");
const logoUri = "data:image/svg+xml;base64," + Buffer.from(logo).toString("base64");

const html = ([h, sub]) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:F;src:url(${font("@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2")});font-weight:100 900}
@font-face{font-family:G;src:url(${font("@fontsource-variable/geist/files/geist-latin-wght-normal.woff2")});font-weight:100 900}
@font-face{font-family:S;src:url(${font("@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2")})}
@font-face{font-family:M;src:url(${font("@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2")})}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;position:relative;overflow:hidden;background:#0b1120;color:#eef2ff;font-family:G}
.bg{position:absolute;inset:0;background:radial-gradient(70% 60% at 85% 110%,#1d49c9aa,transparent 70%),radial-gradient(circle,#ffffff14 1px,transparent 1.5px) 0 0/24px 24px}
.top{position:absolute;left:80px;right:80px;top:68px;display:flex;justify-content:space-between;align-items:center}
.lock{display:flex;align-items:flex-end;font:700 50px/1 F;font-variation-settings:"SOFT" 35,"opsz" 28,"wght" 700;letter-spacing:-.03em}
.lock img{height:1.15em;filter:brightness(0) invert(1);margin-right:-.09em}
.url{font:400 20px M;color:#adb5c6;letter-spacing:.04em}
h1{position:absolute;left:80px;top:160px;width:1040px;text-wrap:balance;font:400 80px/1.02 S;letter-spacing:-.012em;word-spacing:.07em}
p{position:absolute;left:80px;top:396px;font-size:26px;color:#b9c1d3}
svg{position:absolute;left:80px;bottom:56px;width:1040px;height:140px}
</style><div class="bg"></div>
<div class="top"><div class="lock"><img src="${logoUri}"><span>evier</span></div><span class="url">clevier.ai</span></div>
<h1>${h.replace(/ (\S+)$/, "&nbsp;$1")}</h1><p>${sub}</p>
<svg viewBox="0 20 1160 156" fill="none"><circle cx="10" cy="92" r="3.5" fill="#cfd8f5"/><path d="${d}" stroke="#cfd8f5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M1122 85 L1136 92 L1122 99" stroke="#cfd8f5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

async function main() {
const b = await chromium.launch({ executablePath: chromiumPath() });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
for (const c of Object.values(copy)) {
  await p.setContent(html(c));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  await p.screenshot({ path: join(root, "public", c[2]) });
  console.log("public/" + c[2]);
}
await b.close();
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) await main();
