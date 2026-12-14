// Casos: pestañas y tres ejemplos que se pueden usar. Sin librerías.
// Los textos llegan del servidor (i18n/lab.ts → cases.demo) en data-demo de [data-casos].
import type { CasesDemo } from "../../i18n/lab";

const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pausa = (ms: number) => new Promise<void>((r) => setTimeout(r, quieto ? 0 : ms));

const root = $("[data-casos]");
if (root) {
  const copy: CasesDemo = JSON.parse(root.dataset.demo ?? "{}");

  /* Pestañas: cada una enseña un problema y su solución */
  const tabs = $$<HTMLButtonElement>(".casos__tabs button", root);
  const casos = $$(".caso", root);
  const abre = (i: number, foco = false) => {
    tabs.forEach((x, j) => {
      x.setAttribute("aria-selected", String(j === i));
      x.tabIndex = j === i ? 0 : -1;
    });
    casos.forEach((x, j) => x.classList.toggle("is-on", j === i));
    tabs[i].scrollIntoView({ block: "nearest", inline: "center" });
    if (foco) tabs[i].focus();
  };
  tabs.forEach((b, i) => {
    b.addEventListener("click", () => abre(i));
    // Patrón WAI-ARIA de pestañas: flechas, Inicio y Fin
    b.addEventListener("keydown", (e) => {
      const k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (k === undefined) return;
      e.preventDefault();
      abre((k + tabs.length) % tabs.length, true);
    });
  });

  /* 1. ERP: pedir lo que falta */
  const erp = $("[data-erp]");
  if (erp) {
    const t = copy.erp;
    const inicio = erp.innerHTML;
    const cuenta = (el: HTMLElement, a: number, b: number) => {
      if (quieto) {
        el.textContent = String(b);
        return;
      }
      const t0 = performance.now();
      const f = (now: number) => {
        const k = Math.min(1, (now - t0) / 700);
        el.textContent = String(Math.round(a + (b - a) * (1 - (1 - k) ** 3)));
        if (k < 1) requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    };
    erp.addEventListener("click", async (e) => {
      const b = (e.target as HTMLElement).closest("button");
      if (!b) return;
      if (b.dataset.otra !== undefined) {
        erp.innerHTML = inicio;
        $("[data-pedir]", erp)?.focus({ preventScroll: true });
        return;
      }
      const fila = b.closest("tr")!;
      const unidades = fila.cells[1];
      const avisos = $("[data-avisos]", erp)!;
      fila.classList.add("is-nueva");
      b.disabled = true;
      b.textContent = t.ordering;
      await pausa(500);
      if (!fila.isConnected) return;
      const antes = Number(unidades.textContent);
      cuenta(unidades, antes, antes + 100);
      fila.cells[2].innerHTML = `<i class="ok">${t.ok}</i>`;
      avisos.textContent = String(Number(avisos.textContent) - 1);
      $("[data-nota]", erp)!.innerHTML =
        Number(avisos.textContent) > 0 ? t.left : `${t.none} <button type="button" data-otra>${t.again}</button>`;
    });
  }

  /* 2. Pedidos: la IA lee el mensaje que elijas */
  const ped = $("[data-pedidos]");
  if (ped) {
    const t = copy.orders;
    // "[20 cajas]" marca lo que la IA lee: se pasa a trozos de texto y trozos marcados.
    const casosMsg = t.msgs.map((m) => m.split(/\[|\]/));
    const texto = $("[data-texto]", ped)!;
    const paso = $("[data-paso]", ped)!;
    const ficha = $(".ficha", ped)!;
    const dd = $$("dd", ped);
    const estado = $("[data-estado]", ped)!;
    const orden = [1, 0, 2]; // cantidad → ficha[1], producto → ficha[0], entrega → ficha[2]
    const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
    let turno = 0;
    let num = 4821;
    ped.addEventListener("click", async (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>("[data-msg]");
      if (!b) return;
      const yo = ++turno;
      const c = casosMsg[Number(b.dataset.msg)];
      $$("[data-msg]", ped).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      dd.forEach((d) => {
        d.textContent = "…";
        d.classList.remove("is-llega");
      });
      estado.className = "av";
      estado.textContent = t.stateReading;
      paso.textContent = t.reading;
      ficha.classList.add("is-leyendo");
      texto.textContent = c.join("");
      await pausa(700);
      if (yo !== turno) return;
      texto.textContent = "";
      const marcas: HTMLElement[] = [];
      c.forEach((x, i) => {
        if (i % 2) {
          const m = document.createElement("mark");
          m.textContent = x;
          texto.append(m);
          marcas.push(m);
        } else texto.append(x);
      });
      for (let i = 0; i < 3; i++) {
        marcas[i].classList.add("is-on");
        await pausa(250);
        if (yo !== turno) return;
        const d = dd[orden[i]];
        d.textContent = cap(marcas[i].textContent ?? "");
        d.classList.add("is-llega");
        await pausa(450);
        if (yo !== turno) return;
      }
      $("[data-num]", ped)!.textContent = t.order + num++;
      estado.className = "ok";
      estado.textContent = t.created;
      paso.textContent = t.step;
      ficha.classList.remove("is-leyendo");
    });
  }

  /* 3. CRM: pulsar o arrastrar un cliente para avanzarlo */
  const crm = $("[data-crm]");
  if (crm) {
    const t = copy.crm;
    const cols = $$("[data-col]", crm);
    const aviso = $(".ui__aviso", crm)!;
    const inicio = cols.map((c) => [...c.children]);
    const primero = crm.dataset.first;
    const dice = () => {
      const q = cols[0].firstElementChild?.textContent;
      aviso.innerHTML =
        q === primero
          ? `<strong>${t.call.replace("{c}", q)}</strong>${t.callDetail}`
          : q
            ? `<strong>${t.next.replace("{c}", q)}</strong>${t.nextDetail}`
            : `<strong>${t.none}</strong>${t.noneDetail} <button type="button" data-otra>${t.again}</button>`;
    };
    // Mueve la tarjeta y la anima desde su sitio anterior (FLIP).
    const mueve = (f: () => void) => {
      const cs = $$(".tj", crm);
      const antes = new Map(cs.map((c) => [c, c.getBoundingClientRect()]));
      f();
      if (!quieto)
        cs.forEach((c) => {
          const o = antes.get(c)!;
          const n = c.getBoundingClientRect();
          if (o.x !== n.x || o.y !== n.y)
            c.animate([{ transform: `translate(${o.x - n.x}px,${o.y - n.y}px)` }, { transform: "none" }], {
              duration: 420,
              easing: "cubic-bezier(.2,.8,.2,1)",
            });
        });
      dice();
    };
    let lleva: HTMLElement | null = null;
    crm.addEventListener("click", (e) => {
      const el = e.target as HTMLElement;
      if (el.closest("[data-otra]")) return mueve(() => cols.forEach((c, i) => c.append(...inicio[i])));
      const tj = el.closest<HTMLElement>(".tj");
      if (!tj) return;
      mueve(() => cols[(cols.indexOf(tj.parentElement!) + 1) % 3].append(tj));
      tj.focus({ preventScroll: true });
    });
    $$(".tj", crm).forEach((tj) => {
      tj.draggable = true;
      tj.addEventListener("dragstart", (e) => {
        lleva = tj;
        e.dataTransfer?.setData("text/plain", tj.textContent ?? "");
        tj.classList.add("is-lleva");
      });
      tj.addEventListener("dragend", () => {
        tj.classList.remove("is-lleva");
        lleva = null;
        cols.forEach((c) => c.classList.remove("is-cae"));
      });
    });
    cols.forEach((c) => {
      c.addEventListener("dragover", (e) => {
        if (!lleva) return;
        e.preventDefault();
        cols.forEach((x) => x.classList.toggle("is-cae", x === c));
      });
      c.addEventListener("drop", (e) => {
        if (!lleva) return;
        e.preventDefault();
        const tj = lleva;
        mueve(() => c.append(tj));
      });
    });
  }
}
