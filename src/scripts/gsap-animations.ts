import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

// Único contexto matchMedia para toda la web: las animaciones solo se registran
// cuando el usuario NO ha pedido movimiento reducido (WCAG 2.3.3). Bajo
// `prefers-reduced-motion: reduce` no se ejecuta ningún tween, así que el
// contenido queda en su estado natural del DOM (visible, sin desplazamiento).
const mm = gsap.matchMedia();
const NO_REDUCED_MOTION = '(prefers-reduced-motion: no-preference)';

const SCROLL_TRIGGER_START = 'top 85%';
const STAGGER_FAST = 0.05;
const STAGGER_MEDIUM = 0.12;
const EASE_OUT = 'power3.out';
const EASE_IN_OUT = 'power2.inOut';
const EASE_REVEAL = 'power4.out';
// Perfil de "Sobre mí": se dibuja mientras su gráfica cruza la pantalla. Acaba
// con la gráfica aún centrada: la ficha del último hito va encima de la cumbre
// y, si terminara más tarde, se encendería ya escondida bajo la cabecera.
const PROFILE_SCROLL_START = 'top 75%';
const PROFILE_SCROLL_END = 'center 60%';
const PROFILE_SCRUB = 0.6;
const ALTIMETER_MEDIA = '(prefers-reduced-motion: no-preference) and (min-width: 95rem)';

function scrollReveal(
  targets: gsap.TweenTarget,
  trigger: string,
  fromVars: gsap.TweenVars,
  toVars: gsap.TweenVars,
) {
  // Cada página monta solo algunas secciones (y algunos elementos están
  // comentados): sin ellos no hay nada que animar, y GSAP llenaría la consola
  // de avisos de "target not found".
  if (!document.querySelector(trigger)) return;
  if (typeof targets === 'string' && !document.querySelector(targets)) return;

  return gsap.fromTo(targets, fromVars, {
    ...toVars,
    scrollTrigger: {
      trigger,
      start: SCROLL_TRIGGER_START,
      toggleActions: 'play none none none',
    },
  });
}

// Las animaciones de entrada se montan cuando su elemento está a pantalla y
// media de aparecer, no todas al cargar: crear todos los ScrollTriggers y
// partir los títulos en líneas de golpe bloqueaba la carga en móvil (unos
// 260 ms con la CPU a 4x en /accesibilidad-web, 13-12-2026). Lo que ya está a
// la vista cuando llega su turno (entrada por un #ancla, o subiendo) se queda
// como está: animarlo sería esconder algo que ya se ve.
const BUILD_AHEAD = '0px 0px 150% 0px';

function whenNear(
  context: gsap.Context,
  elements: Element[],
  build: (element: HTMLElement) => void,
): () => void {
  if (!elements.length) return () => {};
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        if (entry.boundingClientRect.top < window.innerHeight) return;
        // Dentro del contexto de matchMedia, para que revert() también deshaga
        // lo que se monta más tarde.
        context.add(() => build(entry.target as HTMLElement));
      });
    },
    { rootMargin: BUILD_AHEAD },
  );
  elements.forEach((element) => observer.observe(element));
  return () => observer.disconnect();
}

// Proyectos: cada uno es una hoja de plano que se descubre de abajo arriba,
// con sus marcas de corte y el número de hoja.
function buildProjectCard(card: HTMLElement): void {
  const timeline = gsap.timeline({
    scrollTrigger: { trigger: card, start: 'top 80%', toggleActions: 'play none none none' },
  });

  const image = card.querySelector('.project-image');
  if (image) {
    timeline.fromTo(image,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.inOut' },
      0,
    );
    const picture = image.querySelector('img');
    if (picture) timeline.fromTo(picture, { scale: 1.2 }, { scale: 1, duration: 1.6, ease: EASE_OUT }, 0);
  }

  const corners = card.querySelectorAll('.project-corner');
  if (corners.length) {
    timeline.fromTo(corners,
      { opacity: 0, scale: 0.3 },
      { opacity: 0.7, scale: 1, duration: 0.6, stagger: 0.06, ease: EASE_OUT },
      0.55,
    );
  }

  const sheetMeta = card.querySelector('.project-sheet-meta');
  if (sheetMeta) {
    timeline.fromTo(sheetMeta,
      { clipPath: 'inset(0 100% 0 0)' },
      { clipPath: 'inset(0 0% 0 0)', duration: 0.9, ease: EASE_IN_OUT },
      0.15,
    );
  }

  const number = card.querySelector('.project-number');
  if (number) timeline.fromTo(number, { yPercent: 35, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.2, ease: EASE_OUT }, 0.2);

  const copy = card.querySelectorAll('.project-category, .project-title, .project-description, .project-link');
  timeline.fromTo(copy, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: EASE_OUT }, 0.25);

  const tags = card.querySelectorAll('.project-tag');
  if (tags.length) {
    timeline.fromTo(tags, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: STAGGER_FAST, ease: EASE_OUT }, 0.6);
  }

  const waypoint = card.querySelector('.project-waypoint');
  if (waypoint) timeline.fromTo(waypoint, { scale: 0 }, { scale: 1, duration: 0.6, ease: 'back.out(3)' }, 0.5);
}

function buildContactReveal(): void {
  scrollReveal('#contact .contact-eyebrow', '#contact',
    { clipPath: 'inset(0 100% 0 0)' },
    { clipPath: 'inset(0 0% 0 0)', duration: 0.6, ease: EASE_IN_OUT },
  );

  scrollReveal('.contact-title', '#contact',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, delay: 0.15, ease: EASE_OUT },
  );

  scrollReveal('.contact-subtitle', '#contact',
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, delay: 0.25, ease: EASE_OUT },
  );

  scrollReveal('.contact-form', '#contact',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, delay: 0.35, ease: EASE_OUT },
  );
}

export function initScrollAnimations(): void {
  mm.add(NO_REDUCED_MOTION, (context) => {
    const cards = gsap.utils.toArray<HTMLElement>('.project-card');
    cards.forEach((card) => {
      // Parallax solo en capturas a sangre: una imagen "contain" se movería
      // dentro de su marco y dejaría a la vista el fondo.
      const img = card.querySelector('.project-parallax');
      if (img) {
        gsap.to(img, {
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
          y: -30,
          ease: 'none',
        });
      }
    });

    // La ruta que une los proyectos se descubre al ritmo del scroll.
    document.querySelectorAll<HTMLElement>('.project-list').forEach((list) => {
      const trail = list.querySelector('.project-trail');
      if (!trail) return;
      gsap.fromTo(trail, { clipPath: 'inset(0% 0% 100% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)',
        ease: 'none',
        scrollTrigger: { trigger: list, start: 'top 60%', end: 'bottom 60%', scrub: 0.5 },
      });
    });

    const stops = [
      whenNear(context, cards, buildProjectCard),
      whenNear(context, gsap.utils.toArray<HTMLElement>('#contact'), buildContactReveal),
    ];
    return () => stops.forEach((stop) => stop());
  });
}

// SplitText, por defecto, pone el texto del título en un aria-label y oculta
// todo su contenido con aria-hidden; NVDA + Chrome lee entonces a veces solo la
// primera letra del encabezado (auditoría 2026-12-12, H01). El lector lee una
// copia sr-only con el texto tal cual y la animación parte otra copia oculta
// al lector. Idempotente: la navegación entre páginas puede volver a llamarla.
function prepareSplitHeading(heading: HTMLElement): HTMLElement {
  const prepared = heading.querySelector<HTMLElement>(':scope > [data-split-visual]');
  if (prepared) return prepared;

  const spoken = document.createElement('span');
  spoken.className = 'sr-only';
  spoken.textContent = heading.textContent?.trim().replace(/\s+/g, ' ') ?? '';

  const visual = document.createElement('span');
  visual.className = 'block';
  visual.dataset.splitVisual = '';
  visual.setAttribute('aria-hidden', 'true');
  visual.append(...heading.childNodes);

  heading.replaceChildren(spoken, visual);
  return visual;
}

// Animación genérica para secciones nuevas, sin selectores por sección:
// `data-reveal` sube y aparece al entrar en pantalla; `data-reveal-stagger`
// hace lo mismo con sus hijos directos, uno detrás de otro; `data-wipe` se
// descubre de izquierda a derecha; `data-split` sube línea a línea desde una
// máscara.
export function initRevealAnimations(): void {
  mm.add(NO_REDUCED_MOTION, (context) => {
    const wipes = whenNear(context, gsap.utils.toArray<HTMLElement>('[data-wipe]'), (element) => {
      gsap.fromTo(element, { clipPath: 'inset(0 100% 0 0)' }, {
        clipPath: 'inset(0 0% 0 0)', duration: 0.8, ease: EASE_IN_OUT,
        scrollTrigger: { trigger: element, start: SCROLL_TRIGGER_START, toggleActions: 'play none none none' },
      });
    });

    const splits = whenNear(context, gsap.utils.toArray<HTMLElement>('[data-split]'), (heading) => {
      // autoSplit vuelve a partir las líneas si cambian el ancho o las
      // fuentes; la animación devuelta en onSplit se sincroniza sola.
      SplitText.create(prepareSplitHeading(heading), {
        type: 'lines',
        mask: 'lines',
        linesClass: 'split-line',
        aria: 'none',
        autoSplit: true,
        onSplit: (split) => gsap.from(split.lines, {
          yPercent: 110,
          duration: 1.1,
          stagger: 0.1,
          ease: EASE_REVEAL,
          scrollTrigger: { trigger: heading, start: SCROLL_TRIGGER_START, toggleActions: 'play none none none' },
        }),
      });
    });

    const reveals = whenNear(context, gsap.utils.toArray<HTMLElement>('[data-reveal]'), (element) => {
      gsap.fromTo(element, { y: 30, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, ease: EASE_OUT,
        scrollTrigger: { trigger: element, start: SCROLL_TRIGGER_START, toggleActions: 'play none none none' },
      });
    });

    const staggers = whenNear(context, gsap.utils.toArray<HTMLElement>('[data-reveal-stagger]'), (group) => {
      gsap.fromTo(group.children, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: STAGGER_MEDIUM, ease: EASE_OUT,
        scrollTrigger: { trigger: group, start: SCROLL_TRIGGER_START, toggleActions: 'play none none none' },
      });
    });

    return () => [wipes, splits, reveals, staggers].forEach((stop) => stop());
  });
}

// Perfil de "Sobre mí": la línea avanza con el scroll, un punto marca por
// dónde va la subida con su cota y los hitos aparecen al alcanzarlos.
export function initElevationProfile(): void {
  mm.add(NO_REDUCED_MOTION, () => {
    const cleanups: (() => void)[] = [];

    document.querySelectorAll<HTMLElement>('[data-profile]').forEach((figure) => {
      const canvas = figure.querySelector<HTMLElement>('.profile-canvas');
      const terrain = figure.querySelector<SVGSVGElement>('.profile-terrain');
      const walker = figure.querySelector<HTMLElement>('.profile-walker');
      const readout = figure.querySelector<HTMLElement>('.profile-walker-readout');
      if (!canvas || !terrain || !walker || !readout) return;

      const heights = (figure.dataset.heights ?? '').split(' ').map(Number);
      const [axisLow, axisHigh, plotTop, plotBottom] = (figure.dataset.axis ?? '').split(' ').map(Number);
      const milestones = figure.querySelectorAll<HTMLElement>('[data-at]');
      const walkerStyle = walker.getAttribute('style');
      const readoutText = readout.textContent;
      const state = { progress: 0 };

      const render = () => {
        const progress = state.progress;
        const metres = heights[Math.round(progress * (heights.length - 1))];
        const y = plotTop + (1 - (metres - axisLow) / (axisHigh - axisLow)) * (plotBottom - plotTop);
        terrain.style.clipPath = `inset(0 ${((1 - progress) * 100).toFixed(2)}% 0 0)`;
        walker.style.setProperty('--x', progress.toFixed(4));
        walker.style.setProperty('--y', y.toFixed(4));
        readout.textContent = `${formatCount(Math.round(metres), 0)} m`;
        milestones.forEach((milestone) => {
          milestone.classList.toggle('is-pending', progress + 0.005 < Number(milestone.dataset.at));
        });
      };

      render();
      gsap.to(state, {
        progress: 1,
        ease: 'none',
        onUpdate: render,
        scrollTrigger: { trigger: canvas, start: PROFILE_SCROLL_START, end: PROFILE_SCROLL_END, scrub: PROFILE_SCRUB },
      });

      cleanups.push(() => {
        terrain.style.clipPath = '';
        if (walkerStyle !== null) walker.setAttribute('style', walkerStyle);
        readout.textContent = readoutText;
        milestones.forEach((milestone) => milestone.classList.remove('is-pending'));
      });
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  });
}

// Rutas de pasos (RouteSteps.astro): el perfil se dibuja con el scroll y cada
// hito se enciende al alcanzarlo.
export function initRouteSteps(): void {
  mm.add(NO_REDUCED_MOTION, () => {
    const cleanups: (() => void)[] = [];

    document.querySelectorAll<HTMLElement>('[data-route]').forEach((route) => {
      const canvas = route.querySelector<HTMLElement>('.route-canvas');
      const terrain = route.querySelector<SVGSVGElement>('.route-terrain');
      if (!canvas || !terrain) return;
      const waypoints = route.querySelectorAll<HTMLElement>('[data-at]');
      const state = { progress: 0 };

      const render = () => {
        terrain.style.clipPath = `inset(0 ${((1 - state.progress) * 100).toFixed(2)}% 0 0)`;
        waypoints.forEach((waypoint) => {
          waypoint.classList.toggle('is-pending', state.progress + 0.02 < Number(waypoint.dataset.at));
        });
      };

      render();
      gsap.to(state, {
        progress: 1,
        ease: 'none',
        onUpdate: render,
        scrollTrigger: { trigger: canvas, start: 'top 80%', end: 'top 25%', scrub: PROFILE_SCRUB },
      });

      cleanups.push(() => {
        terrain.style.clipPath = '';
        waypoints.forEach((waypoint) => waypoint.classList.remove('is-pending'));
      });
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  });
}

// Visualizaciones de datos de las landings: cifras que cuentan, la rejilla de
// personas que se van en silencio, barras y el marcador del caso de estudio. En el HTML está siempre el estado final: sin
// JavaScript o con movimiento reducido se ve tal cual.
const COUNT_DURATION = 1.6;
const DATA_VISUAL_START = 'top 80%';

const pageLocale = () => (document.documentElement.lang === 'en' ? 'en-GB' : 'es-ES');

const formatCount = (value: number, decimals: number, locale = pageLocale()) =>
  value.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

export function initDataVisuals(): void {
  mm.add(NO_REDUCED_MOTION, (context) => {
    const cleanups: (() => void)[] = [];
    const once = (trigger: Element) => ({ trigger, start: DATA_VISUAL_START, toggleActions: 'play none none none' });

    cleanups.push(whenNear(context, gsap.utils.toArray<HTMLElement>('[data-count]'), (element) => {
      const to = Number(element.dataset.count);
      const decimals = Number(element.dataset.countDecimals ?? 0);
      const suffix = element.dataset.countSuffix ?? '';
      const original = element.textContent;
      const state = { value: 0 };
      const render = () => {
        element.textContent = `${formatCount(state.value, decimals, element.dataset.countLocale)}${suffix}`;
      };
      render();
      gsap.to(state, { value: to, duration: COUNT_DURATION, ease: 'power2.out', onUpdate: render, scrollTrigger: once(element) });
      cleanups.push(() => {
        element.textContent = original;
      });
    }));

    // De 100 personas que encuentran una barrera, 92 se van sin decir nada.
    cleanups.push(whenNear(context, gsap.utils.toArray<HTMLElement>('[data-people]'), (grid) => {
      const silent = grid.querySelectorAll('.stat-person:not(.is-teller)');
      const tellers = grid.querySelectorAll('.stat-person.is-teller');
      gsap.set(grid.children, { opacity: 0.8 });
      gsap.set(tellers, { backgroundColor: '#E2E4E7', boxShadow: '0 0 0 rgba(232, 200, 114, 0)' });
      gsap.timeline({ scrollTrigger: once(grid), delay: 0.3 })
        .to(silent, { opacity: 0.14, duration: 0.5, ease: 'power1.out', stagger: { each: 0.014, from: 'random' } })
        .to(tellers, {
          backgroundColor: '#E8C872',
          boxShadow: '0 0 10px rgba(232, 200, 114, 0.6)',
          duration: 0.5,
          stagger: 0.06,
        }, '-=0.3');
    }));

    cleanups.push(whenNear(context, gsap.utils.toArray<HTMLElement>('[data-bar] > span'), (fill) => {
      gsap.from(fill, { scaleX: 0, duration: 1.4, ease: EASE_OUT, scrollTrigger: once(fill) });
    }));

    cleanups.push(whenNear(context, gsap.utils.toArray<HTMLElement>('[data-scores]'), (scores) => {
      const ring = scores.querySelector<SVGCircleElement>('[data-ring]');
      const marks = scores.querySelector('[data-marks]');
      const timeline = gsap.timeline({ scrollTrigger: once(scores) });
      if (ring) {
        const length = parseFloat(ring.style.getPropertyValue('--ring')) || 0;
        timeline.fromTo(ring, { strokeDashoffset: length }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.out' });
      }
      if (marks) {
        timeline.from(marks.children, { scaleY: 0, transformOrigin: '50% 100%', duration: 0.4, stagger: 0.07, ease: 'back.out(2)' }, 0.9);
      }
    }));

    return () => cleanups.forEach((cleanup) => cleanup());
  });
}

// Altímetro lateral: el scroll de toda la página es la subida de La Granja a
// Peñalara por el perfil real del terreno.
export function initAltimeter(): void {
  mm.add(ALTIMETER_MEDIA, () => {
    const altimeter = document.querySelector<HTMLElement>('[data-altimeter]');
    if (!altimeter) return;
    const scale = altimeter.querySelector<HTMLElement>('.altimeter-scale');
    const needle = altimeter.querySelector<HTMLElement>('.altimeter-needle');
    const elevation = altimeter.querySelector<HTMLElement>('.altimeter-elevation');
    const distance = altimeter.querySelector<HTMLElement>('.altimeter-distance');
    if (!scale || !needle || !elevation || !distance) return;

    const heights = (altimeter.dataset.heights ?? '').split(' ').map(Number);
    const [scaleLow, scaleHigh] = (altimeter.dataset.scale ?? '').split(' ').map(Number);
    const totalKm = Number(altimeter.dataset.distance);
    let scaleHeight = scale.clientHeight;

    const render = (progress: number) => {
      const metres = heights[Math.round(progress * (heights.length - 1))];
      const y = ((scaleHigh - metres) / (scaleHigh - scaleLow)) * scaleHeight;
      needle.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      elevation.textContent = `${formatCount(metres, 0)} m`;
      distance.textContent = `km ${formatCount(progress * totalKm, 1)}`;
    };

    // Dentro del hero ya hay un marco con coordenadas: el altímetro aparece
    // cuando se empieza a bajar por la página.
    const hero = document.querySelector('#hero');
    const show = () => document.documentElement.classList.add('altimeter-ready');
    const hide = () => document.documentElement.classList.remove('altimeter-ready');
    if (hero) {
      ScrollTrigger.create({ trigger: hero, start: 'bottom 70%', onEnter: show, onLeaveBack: hide });
    } else {
      show();
    }

    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => render(self.progress),
      onRefresh: (self) => {
        scaleHeight = scale.clientHeight;
        render(self.progress);
      },
    });

    return () => {
      hide();
      needle.style.transform = '';
    };
  });
}

export function destroyAnimations(): void {
  // revert() mata los tweens y ScrollTriggers creados dentro de los contextos
  // matchMedia y restaura los valores originales de las propiedades animadas.
  mm.revert();
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  gsap.killTweensOf('*');
}
