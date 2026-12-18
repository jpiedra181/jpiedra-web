import type { Lang } from '../types';
import pagePairsData from './page-pairs.json';

export const siteConfig = {
  name: 'Javier Piedra',
  url: 'https://jpiedra.com',
  email: 'contacto@jpiedra.com',
  socials: {
    github: 'https://github.com/jpiedra181',
    linkedin: 'https://www.linkedin.com/in/javier-piedra/',
    upwork: 'https://www.upwork.com/freelancers/~01dcc642cf0821cc43',
  },
  defaultLang: 'es' as const,
};

// Rutas en español. La home es el recorrido por los proyectos y reparte a las
// dos landings, que llevan cada una su formulario. Todas con barra final, que es la
// URL canónica: sin ella, Netlify responde con una redirección 301 a cada clic.
export const routes = {
  home: '/',
  immersive: '/experiencias-3d/',
  accessibility: '/accesibilidad-web/',
  blog: '/blog/',
  // «Hablemos» desde una página sin formulario: los dos caminos del final de
  // la home. En las landings, el menú lo cambia por su propio formulario.
  contact: '/#caminos',
  pricing: '/accesibilidad-web/#precios',
  caseStudy: '/caso-auditoria-accesibilidad/',
  configuratorCase: '/caso-configurador-cocina-3d/',
  // El ejemplo del diagnóstico exprés (en inglés, su informe traducido).
  diagnosticExample: '/ejemplo-diagnostico-accesibilidad/',
};

export type SiteRoutes = typeof routes;

// Las mismas páginas en inglés. El blog solo existe en español (trata la ley
// española): en inglés enlaza a la versión española.
export const routesEn: SiteRoutes = {
  home: '/en/',
  immersive: '/en/3d-experiences/',
  accessibility: '/en/web-accessibility/',
  blog: '/blog/',
  contact: '/en/#paths',
  pricing: '/en/web-accessibility/#pricing',
  caseStudy: '/en/accessibility-audit-case/',
  configuratorCase: '/en/3d-kitchen-configurator-case/',
  diagnosticExample: '/en/accessibility-check-example/',
};

// Ancla de la sección de precios de accesibilidad en cada idioma.
export const pricingId = (lang: Lang) => (lang === 'en' ? 'pricing' : 'precios');

// Ancla de las dudas comunes («Tus dudas») en la versión clásica. A ella enlaza
// la cumbre «Tus dudas» de la home 3D.
export const questionsId = (lang: Lang) => (lang === 'en' ? 'questions' : 'dudas');

export const routesFor = (lang: Lang): SiteRoutes => (lang === 'en' ? routesEn : routes);

// Pares de páginas equivalentes en los dos idiomas (src/config/page-pairs.json,
// que también lee astro.config.mjs para el sitemap). Dan las etiquetas
// hreflang y el destino del selector de idioma.
export interface PagePair {
  es: string;
  en: string;
}

export const pagePairs: PagePair[] = pagePairsData;

// "/blog/" y "/blog" son la misma página.
export const normalizePath = (path: string) => (path.length > 1 ? path.replace(/\/+$/, '') : path);

export function pairFor(path: string): PagePair | undefined {
  const normalized = normalizePath(path);
  return pagePairs.find((pair) => normalizePath(pair.es) === normalized || normalizePath(pair.en) === normalized);
}

// Forma canónica de una ruta: con barra final, como la sirve el build
// (cada página es una carpeta con su index.html). Así coinciden canonical,
// hreflang y sitemap.
export const canonicalPath = (path: string) => {
  const normalized = normalizePath(path);
  return normalized === '/' ? '/' : `${normalized}/`;
};
