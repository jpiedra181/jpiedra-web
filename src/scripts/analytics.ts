// Eventos de negocio para Umami. Un solo listener delegado en el documento
// cubre todos los enlaces de la web, así las páginas no necesitan atributos
// data-umami-event uno a uno y los eventos sobreviven a los rediseños.
//
// Nombres de eventos (los usan los objetivos y embudos del panel de Umami):
//   cta_presupuesto   clic en un enlace que lleva al formulario de contacto
//   cta_servicio      clic hacia una de las dos landings (3D o accesibilidad)
//   proyecto_abierto  clic en una demo externa (configurador, VETA, Inside the Frame…)
//   contacto_directo  clic en email, teléfono o WhatsApp
//   descarga          clic en un PDF de la web (el ejemplo del diagnóstico, los recursos), con su `archivo`
//   enlace_externo    cualquier otro enlace que sale de la web
//   cambio_idioma     clic en el selector ES/EN
//   scroll_profundo   el visitante llega al 75 % de la página
//   vista_<sección>   una sección clave llega a media pantalla (data-track-view),
//                     una vez por página. Un nombre por sección para poder usarlas
//                     como pasos de embudo: vista_home_villa, vista_home_cocina,
//                     vista_home_superficies, vista_home_galeria, vista_home_caminos ·
//                     vista_pruebalo, vista_proyectos, vista_pruebas · vista_sector,
//                     vista_precio · vista_contacto. Y vista_landing_3d /
//                     vista_landing_accesibilidad en la portada de cada landing (ES y
//                     EN): la visita de una persona a esa landing, con su `canal`.
//                     Es el primer paso de los embudos (Umami no deja filtrar el
//                     primer paso por propiedad, por eso un nombre por landing).
//   detalles_proyecto abre «Detalles» de un proyecto (landing 3D)
//   prueba_luz        mueve la luz de la pieza «Pruébalo aquí» (landing 3D)
//   formulario_inicio / formulario_envio / formulario_error
//   selector_sector   cambio entre administración y empresa (landing de accesibilidad)
//
// La visita (pageview) no la manda Umami al cargar: la manda SeoHead al primer
// gesto de una persona, para dejar fuera a los bots.

type EventData = Record<string, string | number | boolean>;

declare global {
  interface Window {
    umami?: { track: (event: string, data?: EventData) => void };
  }
}

export type Service = '3d' | 'accesibilidad' | 'general';

const SERVICE_PATHS: Array<[RegExp, Service]> = [
  [/experiencias-3d|3d-experiences|configurador|kitchen-configurator|immersive/i, '3d'],
  [/accesibilidad|accessibility|ley-11-2023|auditoria|audit|fichas-accesibilidad/i, 'accesibilidad'],
];

const PROJECT_HOSTS: Record<string, string> = {
  'artgallery360.art': 'inside-the-frame',
  'vetaatlas.com': 'veta',
  'luxuryvilla.jpiedra.com': 'luxury-villa',
  '3d.jpiedra.com': 'configurador-cocina',
};

const DIRECT_CONTACT = /^(mailto:|tel:|https?:\/\/(wa\.me|api\.whatsapp\.com)\/)/i;
const CONTACT_ANCHOR = /#(contact|contacto)$/i;
const SCROLL_DEPTH = 0.75;

export function serviceFromPath(path: string): Service {
  for (const [pattern, service] of SERVICE_PATHS) {
    if (pattern.test(path)) return service;
  }
  return 'general';
}

// --- Atribución -----------------------------------------------------------
// Umami ya guarda referrer y UTM por visita, pero no los une a los eventos.
// Aquí se guardan dos orígenes, cada uno solo con su canal y su campaña:
//
//   · Primer toque (localStorage, FIRST_TOUCH_DAYS días): el canal que trajo
//     a la persona la primera vez. Lo comparten todas las pestañas: quien
//     llega por LinkedIn, abre una demo en otra pestaña y vuelve por el botón
//     de la demo sigue siendo `canal: linkedin`. Con sessionStorage (una
//     memoria por pestaña) ese contacto quedaba como `canal: demo`.
//   · Toque de la sesión (sessionStorage): por dónde ha entrado esta pestaña.
//     Cuando no coincide con el primero viaja como `ultimo_canal` (en el
//     ejemplo, `demo`): dice qué ayudó, no qué trajo a la persona.
//
// El origen va solo a las estadísticas (los eventos de Umami). No se envía con
// el formulario ni se une al nombre o al correo de quien escribe: la medición
// se queda en estadística anónima, que es la condición de la guía de la AEPD
// sobre medición de audiencia (enero de 2024) para no pedir consentimiento.
//
// Convención de UTM para los enlaces que publique Javier:
//   Instagram:  ?utm_source=instagram&utm_medium=social&utm_campaign=<pieza>
//   LinkedIn:   ?utm_source=linkedin&utm_medium=social&utm_campaign=<pieza>
//   Emails:     ?utm_source=email&utm_medium=outreach&utm_campaign=<sector>-<mes>

export interface Attribution {
  canal: string;
  campana: string;
  ultimo_canal: string;
  ultima_campana: string;
}

interface Touch {
  canal: string;
  campana: string;
}

const FIRST_TOUCH_KEY = 'jp:first-touch';
const SESSION_TOUCH_KEY = 'jp:attribution';
// El plazo figura también en las políticas de cookies (ES y EN, apartado 3):
// si cambia aquí, hay que cambiarlo allí.
const FIRST_TOUCH_DAYS = 30;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

const REFERRER_CHANNELS: Array<[RegExp, string]> = [
  // Las apps de Android mandan como origen su paquete (com.linkedin.android…),
  // no el dominio: sin estas variantes la visita quedaba con canal
  // "com.linkedin.android" y no sumaba en LinkedIn.
  [/instagram\.com$|^com\.instagram\./, 'instagram'],
  [/linkedin\.com$|lnkd\.in$|^com\.linkedin\./, 'linkedin'],
  [/facebook\.com$|fb\.me$|^com\.facebook\./, 'facebook'],
  [/(^|\.)google\.|bing\.com$|duckduckgo\.com$|search\.yahoo\.com$|ecosia\.org$/, 'buscador'],
  [/discourse\.threejs\.org$/, 'foro-threejs'],
  [/upwork\.com$/, 'upwork'],
  [/malt\.(es|com|fr)$/, 'malt'],
  [/mail\.|outlook\.|webmail/, 'email'],
];

function channelFromReferrer(host: string): string {
  if (!host) return 'directo';
  for (const [pattern, channel] of REFERRER_CHANNELS) {
    if (pattern.test(host)) return channel;
  }
  return host;
}

// De lo guardado solo se leen el canal y la campaña, aunque una versión
// anterior hubiera dejado algo más.
function toTouch(value: unknown): Touch | null {
  if (!value || typeof value !== 'object') return null;
  const { canal, campana } = value as Record<string, unknown>;
  return typeof canal === 'string' && typeof campana === 'string' ? { canal, campana } : null;
}

function readSessionTouch(): Touch | null {
  try {
    return toTouch(JSON.parse(sessionStorage.getItem(SESSION_TOUCH_KEY) || 'null'));
  } catch {
    return null;
  }
}

// Pasado el plazo, el primer toque caduca y manda el origen de la visita nueva.
function readFirstTouch(): Touch | null {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(FIRST_TOUCH_KEY) || 'null');
    const touch = toTouch(stored);
    if (!touch) return null;
    const savedAt = (stored as { guardado?: unknown }).guardado;
    if (typeof savedAt !== 'number') return null;
    return Date.now() - savedAt > FIRST_TOUCH_DAYS * MS_PER_DAY ? null : touch;
  } catch {
    return null;
  }
}

function touchOfThisVisit(): Touch {
  const params = new URLSearchParams(window.location.search);
  let referrerHost = '';
  try {
    referrerHost = document.referrer ? new URL(document.referrer).hostname : '';
  } catch {
    referrerHost = '';
  }
  // Un referrer de la propia web no es un origen: es navegación interna.
  if (referrerHost === window.location.hostname) referrerHost = '';

  return {
    canal: (params.get('utm_source') || channelFromReferrer(referrerHost)).toLowerCase().slice(0, 40),
    campana: (params.get('utm_campaign') || '').toLowerCase().slice(0, 60),
  };
}

function captureAttribution(): Attribution {
  let session = readSessionTouch();
  if (!session) {
    session = touchOfThisVisit();
    try {
      sessionStorage.setItem(SESSION_TOUCH_KEY, JSON.stringify(session));
    } catch {
      // Sin sessionStorage (modo privado estricto) el toque de la sesión vive solo en esta página.
    }
  }

  let first = readFirstTouch();
  if (!first) {
    first = session;
    try {
      localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify({ ...session, guardado: Date.now() }));
    } catch {
      // Sin localStorage el primer toque es el de esta pestaña, como antes.
    }
  }

  return {
    canal: first.canal,
    campana: first.campana,
    ultimo_canal: session.canal,
    ultima_campana: session.campana,
  };
}

let attribution: Attribution | null = null;

export function getAttribution(): Attribution {
  if (!attribution) attribution = captureAttribution();
  return attribution;
}

// Hasta el primer gesto de una persona no se manda nada (ni la visita, ver
// SeoHead): lo que pase antes (la primera sección a la vista al cargar) se
// guarda y sale justo después de la visita. Un bot que carga y se va no deja
// ni visita ni eventos.
const pending: Array<[string, EventData]> = [];

function isHuman(): boolean {
  return (window as unknown as { __jpHuman?: boolean }).__jpHuman === true;
}

document.addEventListener('jp:human', () => {
  pending.splice(0).forEach(([event, data]) => window.umami?.track(event, data));
});

// Umami carga con defer: si aún no está (o un bloqueador lo impide), el
// evento se pierde en silencio en vez de romper la página.
export function track(event: string, data: EventData = {}): void {
  const page = window.location.pathname;
  const { canal, ultimo_canal } = getAttribution();
  const payload: EventData = {
    page,
    servicio: serviceFromPath(page),
    idioma: document.documentElement.lang || 'es',
    canal,
    // Solo cuando esta sesión entró por otro sitio que el primer toque (p. ej. `demo`).
    ...(ultimo_canal !== canal ? { ultimo_canal } : {}),
    ...data,
  };
  if (!isHuman()) {
    pending.push([event, payload]);
    return;
  }
  window.umami?.track(event, payload);
}

function linkLabel(link: HTMLAnchorElement): string {
  const text = (link.getAttribute('aria-label') || link.textContent || '').replace(/\s+/g, ' ').trim();
  return text.slice(0, 60);
}

function projectFromLink(url: URL): string | null {
  if (PROJECT_HOSTS[url.hostname]) {
    return PROJECT_HOSTS[url.hostname];
  }
  return null;
}

function handleLinkClick(event: MouseEvent): void {
  const link = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
  if (!link || link.hasAttribute('data-umami-event')) return;

  const href = link.getAttribute('href') || '';
  const label = linkLabel(link);

  if (DIRECT_CONTACT.test(href)) {
    const tipo = href.startsWith('mailto:') ? 'email' : href.startsWith('tel:') ? 'telefono' : 'whatsapp';
    track('contacto_directo', { tipo, label });
    return;
  }

  // Solo el selector de idioma: otros enlaces llevan hreflang porque apuntan a
  // una página en otro idioma (el making-of en inglés, las fichas en español).
  if (link.closest('[data-language-switcher]')) {
    track('cambio_idioma', { destino: link.getAttribute('hreflang') || href });
    return;
  }

  let url: URL;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return;
  }

  const isExternal = url.hostname !== window.location.hostname;
  if (isExternal) {
    const proyecto = projectFromLink(url);
    // El making-of de un proyecto no es abrir la demo: se distingue con «tipo».
    const tipo = /making-of/i.test(url.pathname) ? 'making-of' : 'demo';
    if (proyecto) track('proyecto_abierto', { proyecto, tipo, label });
    else track('enlace_externo', { destino: url.hostname, label });
    return;
  }

  if (/\.pdf$/i.test(url.pathname)) {
    track('descarga', { archivo: url.pathname.split('/').pop() || url.pathname, label });
    return;
  }

  if (CONTACT_ANCHOR.test(url.hash)) {
    track('cta_presupuesto', { label, destino: url.pathname });
    return;
  }

  const destino = serviceFromPath(url.pathname);
  if (destino !== 'general' && serviceFromPath(window.location.pathname) !== destino) {
    track('cta_servicio', { destino, label });
  }
}

function watchScrollDepth(): void {
  let sent = false;
  const check = () => {
    if (sent) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollable <= 0) return;
    if (window.scrollY / scrollable >= SCROLL_DEPTH) {
      sent = true;
      track('scroll_profundo', { profundidad: SCROLL_DEPTH * 100 });
      window.removeEventListener('scroll', check);
    }
  };
  window.addEventListener('scroll', check, { passive: true });
}

// Formularios: "inicio" la primera vez que alguien escribe, para medir cuánta
// gente empieza y no termina. El envío lo marca cada formulario al recibir
// respuesta del servidor (ver Contact.astro).
function watchFormStarts(): void {
  document.querySelectorAll<HTMLFormElement>('form[data-analytics-form]').forEach((form) => {
    form.addEventListener(
      'input',
      () => track('formulario_inicio', { formulario: form.dataset.analyticsForm || form.id }),
      { once: true },
    );
  });
}

// Hasta dónde llega cada visita: una vez por sección y página, cuando su borde
// superior cruza la mitad de la pantalla (vale para secciones más altas que
// la pantalla, donde un umbral de visibilidad no se cumpliría nunca).
function watchSections(): void {
  const sections = document.querySelectorAll<HTMLElement>('[data-track-view]');
  if (!sections.length || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        const name = (element.dataset.trackView || 'seccion').replace(/-/g, '_');
        track(`vista_${name}`);
      });
    },
    { rootMargin: '0px 0px -50% 0px', threshold: 0 },
  );
  sections.forEach((section) => observer.observe(section));
}

// Interés real: abrir «Detalles» de un proyecto y mover la luz de la pieza.
function watchInteractions(): void {
  document.addEventListener(
    'toggle',
    (event) => {
      const details = event.target as HTMLDetailsElement;
      if (details instanceof HTMLDetailsElement && details.open && details.dataset.trackDetails) {
        track('detalles_proyecto', { proyecto: details.dataset.trackDetails });
      }
    },
    true,
  );
  document.querySelectorAll<HTMLElement>('[data-track-interaction]').forEach((element) => {
    const name = element.dataset.trackInteraction || 'interaccion';
    const kinds = ['pointerdown', 'pointermove', 'input', 'keydown'];
    const once = () => {
      kinds.forEach((kind) => element.removeEventListener(kind, once));
      track(name);
    };
    kinds.forEach((kind) => element.addEventListener(kind, once, { passive: true }));
  });
}

let initialized = false;

export function initAnalytics(): void {
  if (initialized) return;
  initialized = true;
  getAttribution();
  document.addEventListener('click', handleLinkClick, { capture: true });
  watchScrollDepth();
  watchSections();
  watchInteractions();
  watchFormStarts();
}
