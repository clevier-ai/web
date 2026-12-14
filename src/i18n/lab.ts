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

/** Textos de los tres ejemplos interactivos de Casos (los usa el script de LabCasos). */
export type CasesDemo = {
  note: string;
  erp: {
    bar: string;
    kpis: [string, string, string];
    head: [string, string, string];
    model: string;
    ok: string;
    order: string;
    ordering: string;
    hint: string;
    left: string;
    none: string;
    again: string;
  };
  orders: {
    bar: string;
    pick: string;
    picks: [string, string, string];
    channel: string;
    /** Las partes entre [corchetes] son las que la IA "lee" y coloca en la ficha, en este orden: cantidad, producto, entrega. */
    msgs: [string, string, string];
    step: string;
    reading: string;
    stateReading: string;
    created: string;
    order: string;
    fields: [string, string, string];
  };
  crm: {
    bar: string;
    /** {c} = nombre del cliente. */
    call: string;
    callDetail: string;
    next: string;
    nextDetail: string;
    none: string;
    noneDetail: string;
    again: string;
    cols: [string, string, string];
    client: string;
    hint: string;
  };
};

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
  hero: {
    title: string;
    lead: string;
    leadStrong: string;
    cta: string;
    ctaAlt: string;
    morfAlt: string;
    stagesLabel: string;
    stages: [string, string, string];
    factsLabel: string;
    facts: [Pair, Pair, Pair];
  };
  create: {
    title: string;
    items: [{ name: string; line: string }, { name: string; line: string }, { name: string; line: string }, { name: string; line: string }];
    /** Textos de las maquetas animadas de cada tarjeta (ilustrativos). */
    mock: { erp: [string, string, string]; chat: { q: string; a: string }; flow: [string, string, string]; nodes: [string, string, string]; hub: string };
  };
  cases: {
    title: [string, string];
    lede: string;
    tabsLabel: string;
    items: [Item, Item, Item];
    demo: CasesDemo;
  };
  nos: { poster: string; line: string };
  method: { title: string; lede: string; takes: string; steps: { t: string; d: string; r: string }[] };
  offer: {
    title: string;
    lede: string;
    dev: { title: string; line: string; chips: [string, string, string, string, string]; other: string; cta: string };
    impl: { title: string; line: string; items: { t: string; d: string }[] };
    services: { name: string; meta: string; line: string }[];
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
      title: "Clevier · Creamos soluciones tecnológicas a medida con IA",
      description: "Creamos soluciones tecnológicas a medida con IA. La plataforma y el código son 100 % tuyos. Precio cerrado antes de construir. En marcha en semanas.",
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
      title: "Creamos soluciones tecnológicas a\u00a0medida con\u00a0IA.",
      lead: "Tú nos cuentas el problema y nosotros creamos la solución y la implantamos en tu empresa.",
      leadStrong: "La plataforma y el código son 100\u00a0% tuyos.",
      cta: "Ver cómo trabajamos",
      ctaAlt: "Cuéntanos tu problema",
      morfAlt: "Un hilo enredado se convierte, con ayuda de la IA, en una herramienta a medida",
      stagesLabel: "Etapas",
      stages: ["Tu problema", "La IA", "Tu solución"],
      factsLabel: "Compromisos",
      facts: [
        { b: "Precio cerrado", r: "antes de construir." },
        { b: "En semanas,", r: "con un caso tuyo." },
        { b: "Sin dependencia:", r: "el código es tuyo." },
      ],
    },
    create: {
      title: "Qué podemos crear para ti.",
      items: [
        { name: "Plataformas a medida", line: "Creamos ERP, CRM u otras herramientas a medida para cada cliente." },
        { name: "Asistentes con IA", line: "Responden con la información de tu empresa." },
        { name: "Automatizaciones", line: "Correos, pedidos e informes que avanzan solos." },
        { name: "Integraciones", line: "Conectamos tu correo, tus hojas y tu ERP." },
      ],
      mock: {
        erp: ["Pedidos", "Stock", "Facturas"],
        chat: { q: "¿Cuál es el plazo de entrega del modelo A?", a: "3 días laborables. Hay 140 unidades en stock." },
        flow: ["Correo", "Pedido", "ERP"],
        nodes: ["Correo", "Hojas", "ERP"],
        hub: "Tu empresa",
      },
    },
    cases: {
      title: ["Tú traes el problema.", "Nosotros, la solución."],
      lede: "Cada empresa tiene su lío. Por ejemplo, estos.",
      tabsLabel: "Elige un problema",
      items: [
        { tag: "Gestión", title: "Un Excel para cada cosa", line: "Lo juntamos todo en un ERP hecho para ti." },
        { tag: "Operaciones", title: "Pedidos que se pierden", line: "Pasan del mensaje al sistema sin que nadie los copie." },
        { tag: "Comercial", title: "Clientes que se enfrían", line: "Te creamos un CRM que avisa de a quién toca llamar." },
      ],
      demo: {
        note: "Ejemplo ilustrativo",
        erp: {
          bar: "ERP a medida",
          kpis: ["Pedidos", "Facturas", "Avisos de stock"],
          head: ["Producto", "Unidades", "Estado"],
          model: "Modelo",
          ok: "Correcto",
          order: "Pedir más",
          ordering: "Pidiendo…",
          hint: "Pruébalo: pide lo que falta.",
          left: "Pedido hecho. Queda un aviso.",
          none: "Todo en orden.",
          again: "Volver a empezar",
        },
        orders: {
          bar: "Pedidos automáticos",
          pick: "Elige un mensaje:",
          picks: ["Cajas", "Palés", "Unidades"],
          channel: "WhatsApp",
          msgs: [
            "Hola, necesito [20 cajas] del [modelo A] para el [jueves]. ¡Gracias!",
            "Buenas, ponme [8 palés] del [modelo C] para el [lunes], por favor.",
            "¿Me podéis enviar [150 unidades] del [modelo B] para [mañana]?",
          ],
          step: "La IA lo lee y crea el pedido",
          reading: "La IA lo está leyendo",
          stateReading: "Leyendo…",
          created: "Creado",
          order: "Pedido #",
          fields: ["Producto", "Cantidad", "Entrega"],
        },
        crm: {
          bar: "CRM a medida",
          call: "Hoy toca llamar a {c}",
          callDetail: "No habláis desde hace 14 días y tiene una propuesta abierta.",
          next: "Ahora toca llamar a {c}",
          nextDetail: "Tu lista se ordena sola según a quién no puedes dejar escapar.",
          none: "Nadie pendiente de llamar",
          noneDetail: "Ya está todo al día.",
          again: "Volver a empezar",
          cols: ["Por llamar", "Propuesta", "Cerrado"],
          client: "Cliente",
          hint: "Pruébalo: pulsa un cliente para moverlo.",
        },
      },
    },
    nos: {
      poster: "Ni un chatbot genérico, ni un PowerPoint, ni una suscripción eterna.",
      line: "Una solución hecha para ti, en marcha y con precio cerrado. La plataforma y el código son tuyos.",
    },
    method: {
      title: "Así trabajamos contigo.",
      lede: "Cuatro pasos. Sabes el precio antes de que creemos nada.",
      takes: "Te llevas",
      steps: [
        { t: "El problema", d: "Nos cuentas qué no funciona. Con tus palabras, sin tecnicismos.", r: "Un sí o un no, con claridad" },
        { t: "El precio", d: "Lo cerramos antes de empezar. Sin bolsa de horas.", r: "Un precio cerrado" },
        { t: "La prueba", d: "La ves funcionar con un caso tuyo. En semanas, no en trimestres.", r: "Una primera versión para probar" },
        { t: "La implantación", d: "La ponemos en marcha y adaptamos tus procesos y tu organización.", r: "La plataforma y todo el código" },
      ],
    },
    offer: {
      title: "Qué puedes encargarnos.",
      lede: "Todo con precio cerrado. Empieza por donde quieras.",
      dev: {
        title: "Desarrollo a medida",
        line: "Creamos tu solución y la conectamos con lo que ya usas. La plataforma y el código son tuyos.",
        chips: ["ERP", "CRM", "Asistentes con IA", "Automatizaciones", "Integraciones"],
        other: "O lo que necesites",
        cta: "Cuéntanos tu problema",
      },
      impl: {
        title: "Implantación",
        line: "La herramienta sola no basta. Te ayudamos a que tu empresa funcione con ella.",
        items: [
          { t: "Puesta en marcha", d: "Instalamos la solución y la arrancamos con tu equipo." },
          { t: "Procesos", d: "Adaptamos tu forma de trabajar para sacarle partido." },
          { t: "Organización", d: "Dejamos claro quién hace qué." },
          { t: "Modelo de gestión", d: "Definimos cómo se decide y qué se mide." },
        ],
      },
      services: [
        { name: "Rayos X", meta: "Una sesión", line: "Vemos qué problema resolver primero y qué no tocar." },
        { name: "Formación", meta: "Para tu equipo", line: "Aprende a usar la solución sin depender de nosotros." },
        { name: "Seguimiento", meta: "Después de la entrega", line: "Corregimos fallos y añadimos mejoras." },
      ],
    },
    faq: {
      title: "Lo que nos preguntan antes de empezar.",
      lede: "¿Falta la tuya? Escríbenos y te respondemos tal cual.",
      items: [
        {
          q: "¿Cuánto cuesta?",
          a: "Te damos un precio cerrado antes de empezar, por el alcance de lo que hay que crear y no por las horas. Si algo cambia, lo acordamos contigo antes de seguir.",
        },
        {
          q: "¿Cuánto se tarda?",
          a: "Semanas, no trimestres. Lo pruebas con un caso real y corregimos lo que no encaje.",
        },
        {
          q: "¿Tengo que cambiar de herramientas?",
          a: "Solo si te conviene. Podemos trabajar sobre lo que ya usas o crearte una herramienta nueva.",
        },
        {
          q: "¿Qué necesitáis para empezar?",
          a: "Que nos cuentes el problema. No hace falta un dossier ni reunir a todo el equipo en la primera llamada.",
        },
        {
          q: "¿Qué pasa con nuestros datos?",
          a: "[Dónde se alojan los datos que trata la solución, quién accede a ellos y cómo se cumple el RGPD.]",
          ph: true,
        },
        {
          q: "¿De quién es lo que creáis?",
          a: "Tuyo. La plataforma y el código son 100\u00a0% tuyos. Si quieres, seguimos contigo: corregimos fallos y añadimos mejoras, también con precio cerrado.",
        },
      ],
    },
    contact: {
      poster: "Cuéntanos el problema.",
      lede: "Te decimos si podemos resolverlo y a qué precio, antes de crear nada.",
      alt: "¿Prefieres correo?",
      subject: "Tengo un problema que resolver",
      form: {
        name: "Nombre",
        email: "Correo",
        company: "Empresa",
        optional: "opcional",
        message: "Qué problema tienes",
        placeholder: "Qué pasa, a quién afecta y qué herramientas usas.",
        send: "Enviar",
        sending: "Enviando…",
        error: "No se ha podido enviar. Escríbenos a hola@clevier.ai.",
        legal: "Usamos tus datos para responderte y, si encaja, preparar una propuesta.",
        privacy: "Política de privacidad",
      },
      done: {
        title: "Recibido.",
        text: "Te respondemos en breve y te decimos si podemos resolverlo y a qué precio.",
        again: "Enviar otra consulta",
      },
    },
    foot: {
      tagline: "Creamos soluciones tecnológicas a medida con IA. Desde Barcelona.",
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
      title: "Clevier · Creem solucions tecnològiques a mida amb IA",
      description: "Creem solucions tecnològiques a mida amb IA. La plataforma i el codi són 100 % teus. Preu tancat abans de construir. En marxa en setmanes.",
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
      title: "Creem solucions tecnològiques a\u00a0mida amb\u00a0IA.",
      lead: "Tu ens expliques el problema i nosaltres creem la solució i la implantem a la teva empresa.",
      leadStrong: "La plataforma i el codi són 100\u00a0% teus.",
      cta: "Descobreix com treballem",
      ctaAlt: "Explica'ns el teu problema",
      morfAlt: "Un fil embolicat es converteix, amb l'ajuda de la IA, en una eina a mida",
      stagesLabel: "Etapes",
      stages: ["El teu problema", "La IA", "La teva solució"],
      factsLabel: "Compromisos",
      facts: [
        { b: "Preu tancat", r: "abans de construir." },
        { b: "En setmanes,", r: "amb un cas teu." },
        { b: "Sense dependència:", r: "el codi és teu." },
      ],
    },
    create: {
      title: "Què podem crear per a tu.",
      items: [
        { name: "Plataformes a mida", line: "Creem ERP, CRM o altres eines a mida per a cada client." },
        { name: "Assistents amb IA", line: "Responen amb la informació de la teva empresa." },
        { name: "Automatitzacions", line: "Correus, comandes i informes que avancen sols." },
        { name: "Integracions", line: "Connectem el teu correu, els teus fulls i el teu ERP." },
      ],
      mock: {
        erp: ["Comandes", "Estoc", "Factures"],
        chat: { q: "Quin és el termini d'entrega del model A?", a: "3 dies laborables. N'hi ha 140 unitats en estoc." },
        flow: ["Correu", "Comanda", "ERP"],
        nodes: ["Correu", "Fulls", "ERP"],
        hub: "La teva empresa",
      },
    },
    cases: {
      title: ["Tu portes el problema.", "Nosaltres, la solució."],
      lede: "Cada empresa té el seu embolic. Per exemple, aquests.",
      tabsLabel: "Tria un problema",
      items: [
        { tag: "Gestió", title: "Un Excel per a cada cosa", line: "Ho ajuntem tot en un ERP fet per a tu." },
        { tag: "Operacions", title: "Comandes que es perden", line: "Passen del missatge al sistema sense que ningú les copiï." },
        { tag: "Comercial", title: "Clients que es refreden", line: "Et creem un CRM que avisa a qui toca trucar." },
      ],
      demo: {
        note: "Exemple il·lustratiu",
        erp: {
          bar: "ERP a mida",
          kpis: ["Comandes", "Factures", "Avisos d'estoc"],
          head: ["Producte", "Unitats", "Estat"],
          model: "Model",
          ok: "Correcte",
          order: "Demanar-ne més",
          ordering: "Demanant…",
          hint: "Prova-ho: demana el que falta.",
          left: "Comanda feta. Queda un avís.",
          none: "Tot en ordre.",
          again: "Tornar a començar",
        },
        orders: {
          bar: "Comandes automàtiques",
          pick: "Tria un missatge:",
          picks: ["Caixes", "Palets", "Unitats"],
          channel: "WhatsApp",
          msgs: [
            "Hola, necessito [20 caixes] del [model A] per al [dijous]. Gràcies!",
            "Bones, posa'm [8 palets] del [model C] per al [dilluns], si us plau.",
            "Em podeu enviar [150 unitats] del [model B] per [demà]?",
          ],
          step: "La IA ho llegeix i crea la comanda",
          reading: "La IA ho està llegint",
          stateReading: "Llegint…",
          created: "Creada",
          order: "Comanda #",
          fields: ["Producte", "Quantitat", "Lliurament"],
        },
        crm: {
          bar: "CRM a mida",
          call: "Avui toca trucar a {c}",
          callDetail: "No hi parleu des de fa 14 dies i té una proposta oberta.",
          next: "Ara toca trucar a {c}",
          nextDetail: "La teva llista s'ordena sola segons a qui no pots deixar escapar.",
          none: "Ningú pendent de trucar",
          noneDetail: "Ja està tot al dia.",
          again: "Tornar a començar",
          cols: ["Per trucar", "Proposta", "Tancat"],
          client: "Client",
          hint: "Prova-ho: prem un client per moure'l.",
        },
      },
    },
    nos: {
      poster: "Ni un xatbot genèric, ni un PowerPoint, ni una subscripció eterna.",
      line: "Una solució feta per a tu, en marxa i amb preu tancat. La plataforma i el codi són teus.",
    },
    method: {
      title: "Així treballem amb tu.",
      lede: "Quatre passos. Saps el preu abans que creem res.",
      takes: "T'emportes",
      steps: [
        { t: "El problema", d: "Ens expliques què no funciona. Amb les teves paraules, sense tecnicismes.", r: "Un sí o un no, clar" },
        { t: "El preu", d: "El tanquem abans de començar. Sense bossa d'hores.", r: "Un preu tancat" },
        { t: "La prova", d: "La veus funcionar amb un cas teu. En setmanes, no en trimestres.", r: "Una primera versió per provar" },
        { t: "La implantació", d: "La posem en marxa i adaptem els teus processos i la teva organització.", r: "La plataforma i tot el codi" },
      ],
    },
    offer: {
      title: "Què ens pots encarregar.",
      lede: "Tot amb preu tancat. Comença per on vulguis.",
      dev: {
        title: "Desenvolupament a mida",
        line: "Creem la teva solució i la connectem amb el que ja fas servir. La plataforma i el codi són teus.",
        chips: ["ERP", "CRM", "Assistents amb IA", "Automatitzacions", "Integracions"],
        other: "O el que necessitis",
        cta: "Explica'ns el teu problema",
      },
      impl: {
        title: "Implantació",
        line: "Amb l'eina sola no n'hi ha prou. T'ajudem a fer que la teva empresa funcioni amb ella.",
        items: [
          { t: "Posada en marxa", d: "Instal·lem la solució i l'arrenquem amb el teu equip." },
          { t: "Processos", d: "Adaptem la teva manera de treballar per treure-li partit." },
          { t: "Organització", d: "Deixem clar qui fa què." },
          { t: "Model de gestió", d: "Definim com es decideix i què es mesura." },
        ],
      },
      services: [
        { name: "Raigs X", meta: "Una sessió", line: "Veiem quin problema resoldre primer i què no tocar." },
        { name: "Formació", meta: "Per al teu equip", line: "Aprèn a fer servir la solució sense dependre de nosaltres." },
        { name: "Seguiment", meta: "Després del lliurament", line: "Corregim errors i afegim millores." },
      ],
    },
    faq: {
      title: "El que ens pregunten abans de començar.",
      lede: "No hi és la teva? Escriu-nos i et responem sense embuts.",
      items: [
        {
          q: "Quant costa?",
          a: "Et donem un preu tancat abans de començar, pel que cal crear, no per les hores. Si alguna cosa canvia, ho acordem amb tu abans de continuar.",
        },
        {
          q: "Quant de temps es tarda?",
          a: "Setmanes, no trimestres. Ho proves amb un cas real i corregim el que no encaixi.",
        },
        {
          q: "He de canviar d'eines?",
          a: "Només si et convé. Podem treballar sobre el que ja fas servir o crear-te una eina nova.",
        },
        {
          q: "Què necessiteu per començar?",
          a: "Que ens expliquis el problema. No cal un dossier ni reunir tot l'equip a la primera trucada.",
        },
        {
          q: "Què passa amb les nostres dades?",
          a: "[On s'allotgen les dades que tracta la solució, qui hi accedeix i com es compleix el RGPD.]",
          ph: true,
        },
        {
          q: "De qui és el que creeu?",
          a: "Teu. La plataforma i el codi són 100\u00a0% teus. Si vols, continuem amb tu: corregim errors i afegim millores, també amb preu tancat.",
        },
      ],
    },
    contact: {
      poster: "Explica'ns el problema.",
      lede: "Et diem si podem resoldre'l i a quin preu, abans de crear res.",
      alt: "Prefereixes el correu?",
      subject: "Tinc un problema per resoldre",
      form: {
        name: "Nom",
        email: "Correu",
        company: "Empresa",
        optional: "opcional",
        message: "Quin problema tens",
        placeholder: "Què passa, a qui afecta i quines eines fas servir.",
        send: "Enviar",
        sending: "Enviant…",
        error: "No s'ha pogut enviar. Escriu-nos a hola@clevier.ai.",
        legal: "Fem servir les teves dades per respondre't i, si encaixa, preparar una proposta.",
        privacy: "Política de privacitat",
      },
      done: {
        title: "Rebut.",
        text: "Et responem aviat i et diem si podem resoldre'l i a quin preu.",
        again: "Enviar una altra consulta",
      },
    },
    foot: {
      tagline: "Creem solucions tecnològiques a mida amb IA. Des de Barcelona.",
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
      title: "Clevier · We build custom technology solutions with AI",
      description: "We build custom technology solutions with AI. The platform and the code are 100% yours. Fixed price before we build. Up and running in weeks.",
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
      title: "We build custom technology solutions with\u00a0AI.",
      lead: "You tell us the problem; we build the solution and put it to work in your company.",
      leadStrong: "The platform and the code are 100%\u00a0yours.",
      cta: "See how we work",
      ctaAlt: "Tell us your problem",
      morfAlt: "A tangled thread turns, with the help of AI, into a custom tool",
      stagesLabel: "Stages",
      stages: ["Your problem", "The AI", "Your solution"],
      factsLabel: "Commitments",
      facts: [
        { b: "Fixed price", r: "before we build." },
        { b: "In weeks,", r: "with a case of yours." },
        { b: "No lock-in:", r: "the code is yours." },
      ],
    },
    create: {
      title: "What we can build for you.",
      items: [
        { name: "Custom platforms", line: "We build ERPs, CRMs and other tools tailored to each client." },
        { name: "AI assistants", line: "They answer using your company's information." },
        { name: "Automations", line: "Emails, orders and reports that move on their own." },
        { name: "Integrations", line: "We connect your email, your spreadsheets and your ERP." },
      ],
      mock: {
        erp: ["Orders", "Stock", "Invoices"],
        chat: { q: "What is the delivery time for model A?", a: "3 working days. There are 140 units in stock." },
        flow: ["Email", "Order", "ERP"],
        nodes: ["Email", "Sheets", "ERP"],
        hub: "Your company",
      },
    },
    cases: {
      title: ["You bring the problem.", "We bring the solution."],
      lede: "Every company has its own mess. For example, these.",
      tabsLabel: "Choose a problem",
      items: [
        { tag: "Management", title: "A spreadsheet for everything", line: "We pull it all into an ERP built for you." },
        { tag: "Operations", title: "Orders that get lost", line: "They go from message to system with nobody copying them." },
        { tag: "Sales", title: "Customers going cold", line: "We build you a CRM that tells you who to call." },
      ],
      demo: {
        note: "Illustrative example",
        erp: {
          bar: "Custom ERP",
          kpis: ["Orders", "Invoices", "Stock alerts"],
          head: ["Product", "Units", "Status"],
          model: "Model",
          ok: "OK",
          order: "Reorder",
          ordering: "Ordering…",
          hint: "Try it: reorder what's missing.",
          left: "Order placed. One alert left.",
          none: "All in order.",
          again: "Start again",
        },
        orders: {
          bar: "Automatic orders",
          pick: "Choose a message:",
          picks: ["Boxes", "Pallets", "Units"],
          channel: "WhatsApp",
          msgs: [
            "Hi, I need [20 boxes] of [model A] for [Thursday]. Thanks!",
            "Hello, I'd like [8 pallets] of [model C] for [Monday], please.",
            "Could you send me [150 units] of [model B] for [tomorrow]?",
          ],
          step: "The AI reads it and creates the order",
          reading: "The AI is reading it",
          stateReading: "Reading…",
          created: "Created",
          order: "Order #",
          fields: ["Product", "Quantity", "Delivery"],
        },
        crm: {
          bar: "Custom CRM",
          call: "Today, call {c}",
          callDetail: "You haven't spoken in 14 days and they have an open proposal.",
          next: "Next, call {c}",
          nextDetail: "Your list sorts itself by who you can't afford to lose.",
          none: "Nobody left to call",
          noneDetail: "Everything is up to date.",
          again: "Start again",
          cols: ["To call", "Proposal", "Closed"],
          client: "Customer",
          hint: "Try it: tap a customer to move them.",
        },
      },
    },
    nos: {
      poster: "Not a generic chatbot, not a PowerPoint, not an endless subscription.",
      line: "A solution made for you, up and running at a fixed price. The platform and the code are yours.",
    },
    method: {
      title: "How we work with you.",
      lede: "Four steps. You know the price before we build anything.",
      takes: "You get",
      steps: [
        { t: "The problem", d: "You tell us what isn't working. In your own words, no jargon.", r: "A clear yes or no" },
        { t: "The price", d: "We fix it before we start. No hourly billing.", r: "A fixed price" },
        { t: "The trial", d: "You see it working with a case of yours. In weeks, not quarters.", r: "A first version to try" },
        { t: "The rollout", d: "We put it to work and adapt your processes and your organisation.", r: "The platform and all the code" },
      ],
    },
    offer: {
      title: "What you can hire us for.",
      lede: "Everything at a fixed price. Start wherever you like.",
      dev: {
        title: "Custom development",
        line: "We build your solution and connect it to what you already use. The platform and the code are yours.",
        chips: ["ERP", "CRM", "AI assistants", "Automations", "Integrations"],
        other: "Or whatever you need",
        cta: "Tell us your problem",
      },
      impl: {
        title: "Rollout",
        line: "The tool alone isn't enough. We help your company run with it.",
        items: [
          { t: "Go-live", d: "We install the solution and get it started with your team." },
          { t: "Processes", d: "We adapt the way you work to get the most out of it." },
          { t: "Organisation", d: "We make clear who does what." },
          { t: "Management model", d: "We define how decisions are made and what gets measured." },
        ],
      },
      services: [
        { name: "X-ray", meta: "One session", line: "We see which problem to solve first and what to leave alone." },
        { name: "Training", meta: "For your team", line: "Learn to use the solution without depending on us." },
        { name: "Follow-up", meta: "After delivery", line: "We fix faults and add improvements." },
      ],
    },
    faq: {
      title: "What people ask before starting.",
      lede: "Yours isn't here? Write to us and we'll give you a straight answer.",
      items: [
        {
          q: "How much does it cost?",
          a: "We give you a fixed price before starting, for what has to be built and not by the hour. If something changes, we agree it with you before going on.",
        },
        {
          q: "How long does it take?",
          a: "Weeks, not quarters. You try it with a real case and we fix what doesn't fit.",
        },
        {
          q: "Do I have to change tools?",
          a: "Only if it suits you. We can work on what you already use or build you a new tool.",
        },
        {
          q: "What do you need to get started?",
          a: "Just tell us the problem. No dossier, and no need to gather the whole team for the first call.",
        },
        {
          q: "What happens to our data?",
          a: "[Where the data the solution handles is hosted, who can access it and how GDPR is met.]",
          ph: true,
        },
        {
          q: "Who owns what you build?",
          a: "You do. The platform and the code are 100%\u00a0yours. If you like, we carry on with you: we fix faults and add improvements, also at a fixed price.",
        },
      ],
    },
    contact: {
      poster: "Tell us the problem.",
      lede: "We'll tell you whether we can solve it, and at what price, before building anything.",
      alt: "Prefer email?",
      subject: "I have a problem to solve",
      form: {
        name: "Name",
        email: "Email",
        company: "Company",
        optional: "optional",
        message: "What's the problem",
        placeholder: "What's happening, who it affects and which tools you use.",
        send: "Send",
        sending: "Sending…",
        error: "We couldn't send your message. Please write to us at hola@clevier.ai.",
        legal: "We use your details to reply and, if it fits, prepare a proposal.",
        privacy: "Privacy policy",
      },
      done: {
        title: "Received.",
        text: "We'll reply shortly and tell you whether we can solve it, and at what price.",
        again: "Send another enquiry",
      },
    },
    foot: {
      tagline: "We build custom technology solutions with AI. From Barcelona.",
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
