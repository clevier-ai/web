import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";

export const prerender = false;

const TO = ["mfernandez@clevier.ai", "jrosell@clevier.ai"];
// Remitente: debe ser un dominio verificado en Resend.
const FROM = "Clevier Web <web@clevier.ai>";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Límite de envíos desde la propia app: ventana deslizante por IP y tope global.
// Vive en la memoria del isolate del Worker: frena ráfagas y bots simples; el antispam fuerte es Turnstile.
const WINDOW_MS = 10 * 60_000;
const MAX_PER_IP = 4;
const MAX_GLOBAL = 60; // por ventana
const hits = new Map<string, number[]>();
let global: number[] = [];

function limited(ip: string, now = Date.now()): boolean {
  const recent = (a: number[]) => a.filter((t) => now - t < WINDOW_MS);
  global = recent(global);
  const mine = recent(hits.get(ip) ?? []);
  if (mine.length >= MAX_PER_IP || global.length >= MAX_GLOBAL) {
    hits.set(ip, mine);
    return true;
  }
  mine.push(now);
  global.push(now);
  hits.set(ip, mine);
  if (hits.size > 5000) for (const [k, v] of hits) if (!recent(v).length) hits.delete(k);
  return false;
}

export const POST: APIRoute = async ({ request }) => {
  const ip = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) {
    return new Response("Too many requests", { status: 429, headers: { "Retry-After": "600" } });
  }

  // Solo desde nuestras propias páginas.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) return new Response("Forbidden", { status: 403 });

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return new Response("Invalid", { status: 400 });
  }
  const get = (k: string) => String(data.get(k) ?? "").trim();

  // Honeypot: los bots lo rellenan; fingimos éxito.
  if (get("website")) return new Response(null, { status: 204 });

  const name = get("name").slice(0, 120);
  const email = get("email").slice(0, 200);
  const company = get("company").slice(0, 160);
  const message = get("message").slice(0, 5000);

  // Antispam opcional: si hay secreto de Turnstile configurado, se exige un token válido.
  const secret = (env as unknown as Record<string, string | undefined>).TURNSTILE_SECRET;
  if (secret) {
    const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: get("cf-turnstile-response") }),
    }).catch(() => null);
    const verdict = ((await check?.json().catch(() => ({}))) ?? {}) as { success?: boolean };
    if (!verdict.success) return new Response("Invalid", { status: 400 });
  }

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return new Response("Invalid", { status: 400 });
  }

  if (!env.RESEND_API_KEY) {
    console.error("Falta RESEND_API_KEY");
    return new Response("Error", { status: 500 });
  }
  const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM,
      to: TO,
      reply_to: email,
      subject: oneLine(`Contacto web: ${name}${company ? ` (${company})` : ""}`),
      text: `Nombre: ${name}\nCorreo: ${email}\n${company ? `Empresa: ${company}\n` : ""}\n${message}`,
      html: `<p><b>Nombre:</b> ${esc(name)}<br><b>Correo:</b> ${esc(email)}${company ? `<br><b>Empresa:</b> ${esc(company)}` : ""}</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return new Response("Error", { status: 502 });
  }
  return new Response(null, { status: 204 });
};
