// Prueba de humo de la home en es/ca/en: errores de JS, ejemplos de Casos, pestañas con teclado,
// tarjetas → formulario y selector de idioma. Uso: con el servidor en marcha (astro dev), `node scripts/smoke.mjs [url-base]`.
import { chromium } from "playwright-core";
import { chromiumPath } from "./og.mjs";

const base = process.argv[2] ?? "http://localhost:4321";
const b = await chromium.launch({ executablePath: chromiumPath(), args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
let fail = 0;
const ok = (c, msg) => (c ? console.log("  ✓", msg) : (fail++, console.log("  ✗", msg)));

for (const [lang, url] of [["es", "/?lang=es"], ["ca", "/ca"], ["en", "/en"]]) {
  console.log(lang);
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(base + url, { waitUntil: "load" });
  await p.waitForTimeout(600);
  await p.click("[data-consent-choice=rejected]").catch(() => {});

  await p.click("[data-pedir]");
  await p.waitForTimeout(1200);
  ok((await p.textContent("[data-avisos]")) === "1", "ERP: pedir baja los avisos a 1");

  await p.focus("[role=tab][aria-selected=true]");
  await p.keyboard.press("ArrowRight");
  ok((await p.getAttribute("[role=tab] >> nth=1", "aria-selected")) === "true", "pestañas: flecha derecha cambia de caso");
  await p.click("[data-msg='1']");
  await p.waitForTimeout(3000);
  ok((await p.textContent("[data-estado]")).length > 0 && /#4821/.test(await p.textContent("[data-num]")), "pedidos: la IA crea el pedido #4821");

  await p.click("[data-topic] >> nth=0");
  ok((await p.inputValue("textarea[name=message]")).length > 3, "tarjeta → formulario con el tema escrito");

  ok((await p.locator(".foot__lang a[hreflang]").count()) === 3, "selector de idioma (pie): 3 enlaces");
  await p.context().grantPermissions(["clipboard-read", "clipboard-write"]).catch(() => {});
  await p.click("[data-copy]");
  await p.waitForTimeout(300);
  ok((await p.locator(".foot__copy.is-done").count()) === 1, "copiar correo: estado is-done");
  ok(errs.length === 0, "sin errores de JS" + (errs.length ? ": " + errs.join(" | ") : ""));
  await p.close();
}
await b.close();
process.exit(fail ? 1 : 0);
