// Textos de la web (home, footer, aviso de cookies) en es, ca y en.
// Los textos legales, los de la 404 y las rutas siguen en src/i18n/ui.ts.
// faq[].ph = respuesta pendiente de validar: NO se publica hasta quitar el ph.
import { routes, type Lang, type PageId } from "./ui";

/** Inicio de cada idioma (las mismas rutas que ui.ts). */
export const labPaths: Record<Lang, string> = { es: routes.es.home, ca: routes.ca.home, en: routes.en.home };

/** Enlaces del selector de idioma para una página. "/" redirige según el navegador,
 *  así que el castellano se fuerza con "/?lang=es" (lo limpia la propia home). */
export const langLinks = (page: PageId) =>
  (Object.keys(routes) as Lang[]).map((l) => ({
    lang: l,
    href: l === "es" && page === "home" ? "/?lang=es" : routes[l][page],
  }));

export const langNames: Record<Lang, string> = { es: "Español", ca: "Català", en: "English" };

type Pair = { b: string; r: string };
type Item = { tag: string; title: string; line: string };

export type LabCopy = {
  meta: { title: string; description: string };
  nav: {
    sections: [string, string, string, string];
    menu: string;
    skip: string;
    navAria: string;
    close: string;
    cta: string;
    contact: string;
    home: string;
  };
  hero: { title: string; cta: string; factsLabel: string; facts: [Pair, Pair, Pair] };
  cases: { title: string; lede: string; today: string; weeks: string; items: [Item, Item, Item] };
  live: { title: string; lede: string; bar: string; tag: string; ok: string; human: string; feed: string[] };
  nos: { poster: string; line: string };
  method: { title: string; lede: string; steps: { t: string; d: string }[] };
  offer: {
    title: string;
    lede: string;
    items: { name: string; meta: string; line: string }[];
    dia: { chips: [string, string, string]; if: string; then: string; active: string; ifText: string; thenText: string; plus: string };
  };
  faq: { title: string; lede: string; items: { q: string; a: string; ph?: boolean }[] };
  contact: {
    poster: string;
    lede: string;
    alt: string;
    subject: string;
    form: {
      name: string;
      email: string;
      company: string;
      optional: string;
      message: string;
      placeholder: string;
      send: string;
      sending: string;
      error: string;
      legal: string;
      privacy: string;
    };
    done: { title: string; text: string; again: string };
  };
  foot: {
    tagline: string;
    top: string;
    topAria: string;
    legalAria: string;
    langLabel: string;
    legal: [string, string, string];
    navTitle: string;
    contactTitle: string;
    copy: string;
    copied: string;
    newTab: string;
    cookiePrefs: string;
  };
  consent: { title: string; more: string };
  legalPage: { eyebrow: string; toc: string; updated: string };
  legalHrefs: [string, string, string];
};

const legal = (l: Lang): [string, string, string] => [routes[l].notice, routes[l].privacy, routes[l].cookies];

export const labCopy: Record<Lang, LabCopy> = {
  es: {
    meta: {
      title: "Clevier · Automatización que se queda en tu empresa",
      description: "Automatización que se queda en tu empresa. Precio cerrado antes de construir. En marcha en semanas.",
    },
    nav: {
      sections: ["Casos", "Método", "Oferta", "Preguntas"],
      menu: "Menú",
      close: "Cerrar",
      cta: "Hablemos",
      contact: "Contacto",
      home: "Clevier, inicio",
      skip: "Saltar al contenido",
      navAria: "Secciones",
    },
    hero: {
      title: "Automatización que se queda en tu empresa.",
      cta: "Cuéntanos qué se repite",
      factsLabel: "Compromisos",
      facts: [
        { b: "Precio cerrado", r: "antes de construir." },
        { b: "En semanas,", r: "con un caso vuestro." },
        { b: "Sin dependencia:", r: "la herramienta se queda." },
      ],
    },
    cases: {
      title: "Empezamos por un atasco.",
      lede: "Una tarea que se repite cada semana. Si no encaja, te lo decimos.",
      today: "Hoy",
      weeks: "En semanas",
      items: [
        { tag: "Administración", title: "El correo que se come la mañana", line: "Clasifica y deja solo lo que pide una persona." },
        { tag: "Operaciones", title: "Pedidos que no se pierden", line: "Del mensaje al sistema, con el estado a la vista." },
        { tag: "Dirección", title: "Informes sin copiar y pegar", line: "Los datos ya están. El informe, listo cuando toca." },
      ],
    },
    live: {
      title: "Así se ve cuando ya está montado.",
      lede: "Lo repetitivo pasa solo. Lo que necesita criterio llega a una persona, con el contexto ya preparado.",
      bar: "Registro de hoy",
      tag: "Ejemplo ilustrativo",
      ok: "Hecho",
      human: "A persona",
      feed: [
        "Factura de proveedor registrada en el ERP",
        "Pedido #4821 de WhatsApp pasado a la hoja",
        "3 adjuntos clasificados. Bandeja limpia",
        "Informe semanal listo en Drive",
        "2 correos urgentes derivados a una persona",
        "Cliente avisado del estado de su pedido",
      ],
    },
    nos: {
      poster: "Ni un chatbot genérico, ni un PowerPoint, ni una suscripción eterna.",
      line: "Una pieza sobre vuestro proceso, en marcha y con precio cerrado. Se queda con vosotros.",
    },
    method: {
      title: "De la primera llamada a producción.",
      lede: "Cuatro pasos. Sabes el precio antes de que construyamos nada.",
      steps: [
        { t: "El atasco", d: "Nos cuentas la tarea que se repite. Con una basta." },
        { t: "El precio", d: "Lo cerramos antes de construir. Sin bolsa de horas." },
        { t: "La prueba", d: "Lo ves funcionar con un caso vuestro. En semanas, no en trimestres." },
        { t: "El día a día", d: "Se queda en casa. Quien ejecuta lo usa sin pedirnos permiso." },
      ],
    },
    offer: {
      title: "Qué puedes encargarnos.",
      lede: "Precio cerrado por pieza. Empieza por cualquiera.",
      items: [
        { name: "Rayos X", meta: "Una sesión", line: "Qué automatizar primero y qué no tocar." },
        { name: "Implantación", meta: "En semanas", line: "Sobre el correo, la hoja o el ERP que ya usáis." },
        { name: "Formación", meta: "Para el equipo", line: "Quien decide sabe qué hace la máquina." },
        { name: "Seguimiento", meta: "Después", line: "Corregimos fallos y añadimos casos." },
      ],
      dia: {
        chips: ["Correo", "Hoja", "ERP"],
        if: "SI",
        then: "ENTONCES",
        active: "ACTIVA",
        ifText: "llega un pedido",
        thenText: "crear en el ERP",
        plus: "+ caso",
      },
    },
    faq: {
      title: "Lo que suele preguntarse antes de empezar.",
      lede: "¿Falta la tuya? Escríbenos y te respondemos tal cual.",
      items: [
        {
          q: "¿Cuánto cuesta?",
          a: "Lo cerramos antes de construir nada, por el alcance del trabajo y no por las horas. Si el alcance cambia, se vuelve a acordar antes de continuar.",
        },
        {
          q: "¿Cuánto se tarda?",
          a: "Semanas, no trimestres. Lo probáis con un caso real vuestro y lo que no encaja se corrige en esa fase.",
        },
        {
          q: "¿Tenemos que cambiar de herramientas?",
          a: "No. Se monta sobre el correo, una hoja o el programa de gestión que ya usáis. No hay un sistema nuevo que aprender.",
        },
        {
          q: "¿Qué necesitáis para empezar?",
          a: "Con una tarea basta para valorar si tiene sentido. No hace falta un dossier ni reunir a todo el equipo en la primera llamada.",
        },
        {
          q: "¿Qué pasa con nuestros datos?",
          a: "[Dónde se alojan los datos que trata la automatización, quién accede a ellos y cómo se cumple el RGPD.]",
          ph: true,
        },
        {
          q: "¿Y cuando terminéis?",
          a: "La herramienta se queda en vuestra empresa. Si queréis, seguimos: corregimos fallos y añadimos casos, también con precio cerrado.",
        },
      ],
    },
    contact: {
      poster: "Cuéntanos el proceso.",
      lede: "Te diremos si encaja y a qué precio, antes de construir nada.",
      alt: "¿Prefieres correo?",
      subject: "Consulta sobre un proceso",
      form: {
        name: "Nombre",
        email: "Correo",
        company: "Empresa",
        optional: "opcional",
        message: "Qué tarea se repite",
        placeholder: "Quién la hace, cada cuánto y con qué herramientas.",
        send: "Enviar",
        sending: "Enviando…",
        error: "No se ha podido enviar. Escríbenos a hola@clevier.ai.",
        legal: "Usamos tus datos para responderte y, si encaja, preparar una propuesta.",
        privacy: "Política de privacidad",
      },
      done: {
        title: "Recibido.",
        text: "Te respondemos en breve y te decimos si encaja y a qué precio.",
        again: "Enviar otra consulta",
      },
    },
    foot: {
      tagline: "Automatización que se queda en tu empresa. Desde Barcelona.",
      top: "Volver arriba",
      topAria: "Clevier, volver arriba",
      legalAria: "Legal",
      langLabel: "Idioma",
      legal: ["Aviso legal", "Privacidad", "Cookies"],
      navTitle: "Secciones",
      contactTitle: "Contacto",
      copy: "Copiar",
      copied: "Copiado",
      newTab: "se abre en una pestaña nueva",
      cookiePrefs: "Preferencias de cookies",
    },
    consent: { title: "Cookies", more: "Más información" },
    legalHrefs: legal("es"),
    legalPage: { eyebrow: "Legal", toc: "En esta página", updated: "Actualizado" },
  },

  ca: {
    meta: {
      title: "Clevier · Automatització que es queda a la teva empresa",
      description: "Automatització que es queda a la teva empresa. Preu tancat abans de construir. En marxa en setmanes.",
    },
    nav: {
      sections: ["Casos", "Mètode", "Oferta", "Preguntes"],
      menu: "Menú",
      close: "Tanca",
      cta: "Parlem",
      contact: "Contacte",
      home: "Clevier, inici",
      skip: "Salta al contingut",
      navAria: "Seccions",
    },
    hero: {
      title: "Automatització que es queda a la teva empresa.",
      cta: "Explica'ns què es repeteix",
      factsLabel: "Compromisos",
      facts: [
        { b: "Preu tancat", r: "abans de construir." },
        { b: "En setmanes,", r: "amb un cas vostre." },
        { b: "Sense dependència:", r: "l'eina es queda." },
      ],
    },
    cases: {
      title: "Comencem per un embús.",
      lede: "Una tasca que es repeteix cada setmana. Si no encaixa, t'ho diem.",
      today: "Avui",
      weeks: "En setmanes",
      items: [
        { tag: "Administració", title: "El correu que es menja el matí", line: "Classifica i deixa només el que demana una persona." },
        { tag: "Operacions", title: "Comandes que no es perden", line: "Del missatge al sistema, amb l'estat a la vista." },
        { tag: "Direcció", title: "Informes sense copiar i enganxar", line: "Les dades ja hi són. L'informe, a punt quan toca." },
      ],
    },
    live: {
      title: "Així es veu quan ja està muntat.",
      lede: "El que és repetitiu passa sol. El que necessita criteri arriba a una persona, amb el context ja preparat.",
      bar: "Registre d'avui",
      tag: "Exemple il·lustratiu",
      ok: "Fet",
      human: "A persona",
      feed: [
        "Factura de proveïdor registrada a l'ERP",
        "Comanda #4821 de WhatsApp passada al full",
        "3 adjunts classificats. Safata neta",
        "Informe setmanal a punt a Drive",
        "2 correus urgents derivats a una persona",
        "Client avisat de l'estat de la seva comanda",
      ],
    },
    nos: {
      poster: "Ni un xatbot genèric, ni un PowerPoint, ni una subscripció eterna.",
      line: "Una peça sobre el vostre procés, en marxa i amb preu tancat. Es queda amb vosaltres.",
    },
    method: {
      title: "De la primera trucada a producció.",
      lede: "Quatre passos. Saps el preu abans que construïm res.",
      steps: [
        { t: "L'embús", d: "Ens expliques la tasca que es repeteix. Amb una n'hi ha prou." },
        { t: "El preu", d: "El tanquem abans de construir. Sense bossa d'hores." },
        { t: "La prova", d: "El veus funcionar amb un cas vostre. En setmanes, no en trimestres." },
        { t: "El dia a dia", d: "Es queda a casa. Qui l'executa el fa servir sense demanar-nos permís." },
      ],
    },
    offer: {
      title: "Què ens pots encarregar.",
      lede: "Preu tancat per peça. Comença per la que vulguis.",
      items: [
        { name: "Raigs X", meta: "Una sessió", line: "Què automatitzar primer i què no tocar." },
        { name: "Implantació", meta: "En setmanes", line: "Sobre el correu, el full o l'ERP que ja feu servir." },
        { name: "Formació", meta: "Per a l'equip", line: "Qui decideix sap què fa la màquina." },
        { name: "Seguiment", meta: "Després", line: "Corregim errors i afegim casos." },
      ],
      dia: {
        chips: ["Correu", "Full", "ERP"],
        if: "SI",
        then: "LLAVORS",
        active: "ACTIVA",
        ifText: "arriba una comanda",
        thenText: "crear-la a l'ERP",
        plus: "+ cas",
      },
    },
    faq: {
      title: "El que se sol preguntar abans de començar.",
      lede: "No hi és la teva? Escriu-nos i et responem tal qual.",
      items: [
        {
          q: "Quant costa?",
          a: "El tanquem abans de construir res, per l'abast de la feina i no per les hores. Si l'abast canvia, es torna a acordar abans de continuar.",
        },
        {
          q: "Quant es triga?",
          a: "Setmanes, no trimestres. Ho proveu amb un cas real vostre i el que no encaixa es corregeix en aquella fase.",
        },
        {
          q: "Hem de canviar d'eines?",
          a: "No. Es munta sobre el correu, un full o el programa de gestió que ja feu servir. No hi ha un sistema nou per aprendre.",
        },
        {
          q: "Què necessiteu per començar?",
          a: "Amb una tasca n'hi ha prou per valorar si té sentit. No cal un dossier ni reunir tot l'equip a la primera trucada.",
        },
        {
          q: "Què passa amb les nostres dades?",
          a: "[On s'allotgen les dades que tracta l'automatització, qui hi accedeix i com es compleix el RGPD.]",
          ph: true,
        },
        {
          q: "I quan acabeu?",
          a: "L'eina es queda a la vostra empresa. Si voleu, continuem: corregim errors i afegim casos, també amb preu tancat.",
        },
      ],
    },
    contact: {
      poster: "Explica'ns el procés.",
      lede: "Et direm si encaixa i a quin preu, abans de construir res.",
      alt: "Prefereixes el correu?",
      subject: "Consulta sobre un procés",
      form: {
        name: "Nom",
        email: "Correu",
        company: "Empresa",
        optional: "opcional",
        message: "Quina tasca es repeteix",
        placeholder: "Qui la fa, cada quan i amb quines eines.",
        send: "Enviar",
        sending: "Enviant…",
        error: "No s'ha pogut enviar. Escriu-nos a hola@clevier.ai.",
        legal: "Fem servir les teves dades per respondre't i, si encaixa, preparar una proposta.",
        privacy: "Política de privacitat",
      },
      done: {
        title: "Rebut.",
        text: "Et responem aviat i et diem si encaixa i a quin preu.",
        again: "Enviar una altra consulta",
      },
    },
    foot: {
      tagline: "Automatització que es queda a la teva empresa. Des de Barcelona.",
      top: "Tornar a dalt",
      topAria: "Clevier, tornar a dalt",
      legalAria: "Legal",
      langLabel: "Idioma",
      legal: ["Avís legal", "Privacitat", "Cookies"],
      navTitle: "Seccions",
      contactTitle: "Contacte",
      copy: "Copiar",
      copied: "Copiat",
      newTab: "s'obre en una pestanya nova",
      cookiePrefs: "Preferències de cookies",
    },
    consent: { title: "Cookies", more: "Més informació" },
    legalHrefs: legal("ca"),
    legalPage: { eyebrow: "Legal", toc: "En aquesta pàgina", updated: "Actualitzat" },
  },

  en: {
    meta: {
      title: "Clevier · Automation that stays in your company",
      description: "Automation that stays in your company. Fixed price before we build. Up and running in weeks.",
    },
    nav: {
      sections: ["Cases", "Method", "Services", "FAQ"],
      menu: "Menu",
      close: "Close",
      cta: "Let's talk",
      contact: "Contact",
      home: "Clevier, home",
      skip: "Skip to content",
      navAria: "Sections",
    },
    hero: {
      title: "Automation that stays in your company.",
      cta: "Tell us what repeats",
      factsLabel: "Commitments",
      facts: [
        { b: "Fixed price", r: "before we build." },
        { b: "In weeks,", r: "with a case of yours." },
        { b: "No lock-in:", r: "the tool stays." },
      ],
    },
    cases: {
      title: "We start with a bottleneck.",
      lede: "A task that repeats every week. If it doesn't fit, we'll tell you.",
      today: "Today",
      weeks: "In weeks",
      items: [
        { tag: "Administration", title: "The inbox that eats the morning", line: "Sorts it and leaves only what needs a person." },
        { tag: "Operations", title: "Orders that don't get lost", line: "From the message to the system, with the status in view." },
        { tag: "Management", title: "Reports without copy and paste", line: "The data is already there. The report, ready when it's due." },
      ],
    },
    live: {
      title: "This is what it looks like once it's running.",
      lede: "The repetitive part runs on its own. What needs judgement reaches a person, with the context ready.",
      bar: "Today's log",
      tag: "Illustrative example",
      ok: "Done",
      human: "To a person",
      feed: [
        "Supplier invoice logged in the ERP",
        "WhatsApp order #4821 added to the sheet",
        "3 attachments filed. Inbox clear",
        "Weekly report ready in Drive",
        "2 urgent emails passed to a person",
        "Customer told the status of their order",
      ],
    },
    nos: {
      poster: "Not a generic chatbot, not a PowerPoint, not an endless subscription.",
      line: "A piece built on your process, running and at a fixed price. It stays with you.",
    },
    method: {
      title: "From the first call to production.",
      lede: "Four steps. You know the price before we build anything.",
      steps: [
        { t: "The bottleneck", d: "You tell us the task that repeats. One is enough." },
        { t: "The price", d: "We fix it before building. No bank of hours." },
        { t: "The trial", d: "You see it working with a case of yours. In weeks, not quarters." },
        { t: "Day to day", d: "It stays in-house. Whoever runs it uses it without asking us." },
      ],
    },
    offer: {
      title: "What you can hire us for.",
      lede: "Fixed price per piece. Start with any of them.",
      items: [
        { name: "X-ray", meta: "One session", line: "What to automate first and what to leave alone." },
        { name: "Implementation", meta: "In weeks", line: "On the email, sheet or ERP you already use." },
        { name: "Training", meta: "For the team", line: "Whoever decides knows what the machine does." },
        { name: "Follow-up", meta: "Afterwards", line: "We fix faults and add cases." },
      ],
      dia: {
        chips: ["Email", "Sheet", "ERP"],
        if: "IF",
        then: "THEN",
        active: "ACTIVE",
        ifText: "an order arrives",
        thenText: "create it in the ERP",
        plus: "+ case",
      },
    },
    faq: {
      title: "What people usually ask before starting.",
      lede: "Yours isn't here? Write to us and we'll answer it straight.",
      items: [
        {
          q: "How much does it cost?",
          a: "We fix it before building anything, by the scope of the work, not by the hour. If the scope changes, we agree it again before going on.",
        },
        {
          q: "How long does it take?",
          a: "Weeks, not quarters. You try it with a real case of yours, and what doesn't fit is fixed in that phase.",
        },
        {
          q: "Do we have to change our tools?",
          a: "No. It's built on the email, spreadsheet or management software you already use. There's no new system to learn.",
        },
        {
          q: "What do you need to get started?",
          a: "One task is enough to judge whether it makes sense. No dossier, and no need to gather the whole team for the first call.",
        },
        {
          q: "What happens to our data?",
          a: "[Where the data the automation handles is hosted, who can access it and how GDPR is met.]",
          ph: true,
        },
        {
          q: "And when you're done?",
          a: "The tool stays in your company. If you like, we carry on: we fix faults and add cases, also at a fixed price.",
        },
      ],
    },
    contact: {
      poster: "Tell us about the process.",
      lede: "We'll tell you whether it fits, and at what price, before building anything.",
      alt: "Prefer email?",
      subject: "Question about a process",
      form: {
        name: "Name",
        email: "Email",
        company: "Company",
        optional: "optional",
        message: "Which task repeats",
        placeholder: "Who does it, how often and with which tools.",
        send: "Send",
        sending: "Sending…",
        error: "It could not be sent. Write to us at hola@clevier.ai.",
        legal: "We use your details to reply and, if it fits, prepare a proposal.",
        privacy: "Privacy policy",
      },
      done: {
        title: "Received.",
        text: "We'll reply shortly and tell you whether it fits, and at what price.",
        again: "Send another enquiry",
      },
    },
    foot: {
      tagline: "Automation that stays in your company. From Barcelona.",
      top: "Back to top",
      topAria: "Clevier, back to top",
      legalAria: "Legal",
      langLabel: "Language",
      legal: ["Legal notice", "Privacy", "Cookies"],
      navTitle: "Sections",
      contactTitle: "Contact",
      copy: "Copy",
      copied: "Copied",
      newTab: "opens in a new tab",
      cookiePrefs: "Cookie preferences",
    },
    consent: { title: "Cookies", more: "Learn more" },
    legalHrefs: legal("en"),
    legalPage: { eyebrow: "Legal", toc: "On this page", updated: "Updated" },
  },
};
