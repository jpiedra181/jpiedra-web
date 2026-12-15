// Eventos de negocio para Umami. Un solo listener delegado en el documento
// cubre todos los enlaces de la web, así las páginas no necesitan atributos
// data-umami-event uno a uno y los eventos sobreviven a los rediseños.
//
// Nombres de eventos (los usan los objetivos y embudos del panel de Umami):
//   cta_presupuesto   clic en un enlace que lleva al formulario de contacto
//   cta_servicio      clic hacia una de las dos landings (3D o accesibilidad)
//   proyecto_abierto  clic en una demo externa (configurador, VETA, Inside the Frame…)
//   contacto_directo  clic en email, teléfono o WhatsApp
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
// Umami ya guarda referrer y UTM por visita, pero no los une a los eventos ni
// a los formularios. Se guarda el primer origen de la sesión (la página de
// entrada manda) para que cada evento y cada contacto lleven su canal.
//
// Convención de UTM para los enlaces que publique Javier:
//   Instagram:  ?utm_source=instagram&utm_medium=social&utm_campaign=<pieza>
//   LinkedIn:   ?utm_source=linkedin&utm_medium=social&utm_campaign=<pieza>
//   Emails:     ?utm_source=email&utm_medium=outreach&utm_campaign=<sector>-<mes>

export interface Attribution {
  canal: string;
  campana: string;
  referente: string;
  pagina_entrada: string;
}

const ATTRIBUTION_KEY = 'jp:attribution';

const REFERRER_CHANNELS: Array<[RegExp, string]> = [
  [/instagram\.com$/, 'instagram'],
  [/linkedin\.com$|lnkd\.in$/, 'linkedin'],
  [/facebook\.com$|fb\.me$/, 'facebook'],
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

function readAttribution(): Attribution | null {
  try {
    const raw = sessionStorage.getItem(ATTRIBUTION_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : null;
  } catch {
    return null;
  }
}

function captureAttribution(): Attribution {
  const stored = readAttribution();
  if (stored) return stored;

  const params = new URLSearchParams(window.location.search);
  let referrerHost = '';
  try {
    referrerHost = document.referrer ? new URL(document.referrer).hostname : '';
  } catch {
    referrerHost = '';
  }
  // Un referrer de la propia web no es un origen: es navegación interna.
  if (referrerHost === window.location.hostname) referrerHost = '';

  const attribution: Attribution = {
    canal: (params.get('utm_source') || channelFromReferrer(referrerHost)).toLowerCase().slice(0, 40),
    campana: (params.get('utm_campaign') || '').toLowerCase().slice(0, 60),
    referente: referrerHost.slice(0, 80),
    pagina_entrada: window.location.pathname.slice(0, 120),
  };
  try {
    sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(attribution));
  } catch {
    // Sin sessionStorage (modo privado estricto) la atribución vive solo en esta página.
  }
  return attribution;
}

export function getAttribution(): Attribution {
  return readAttribution() ?? captureAttribution();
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
  const payload: EventData = {
    page,
    servicio: serviceFromPath(page),
    idioma: document.documentElement.lang || 'es',
    canal: getAttribution().canal,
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
  captureAttribution();
  document.addEventListener('click', handleLinkClick, { capture: true });
  watchScrollDepth();
  watchSections();
  watchInteractions();
  watchFormStarts();
}
