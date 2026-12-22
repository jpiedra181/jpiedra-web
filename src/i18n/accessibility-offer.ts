import type { Lang } from '../types';

// Copy de la landing de accesibilidad desde el replanteamiento de dic-2026:
// un solo objetivo (vender el diagnóstico exprés, 290 € + IVA) y dos públicos
// (administración pública y empresa) que eligen su caso al principio. El resto
// de textos de la página (prueba, coste de dejar fuera, caso real, agentes de
// IA) sigue en es.json / en.json.

export type Sector = 'publico' | 'empresa';

interface Fact {
  value: string;
  label: string;
}

interface SectorCopy {
  id: Sector;
  tab: string;
  rule: string;
  intro: string;
  facts: Fact[];
  journeysLabel: string;
  journeys: string[];
  documentNote: string;
  sources: string;
  topic: string;
}

export interface AccessibilityOfferCopy {
  meta: { title: string; description: string };
  hero: {
    label: string;
    titleAccent: string;
    title: string;
    subtitle: string;
    cta: string;
    ctaSecondary: string;
    priceLine: string;
  };
  sector: {
    label: string;
    title: string;
    tablistLabel: string;
    items: SectorCopy[];
  };
  diagnostic: {
    label: string;
    title: string;
    name: string;
    price: string;
    priceAriaLabel: string;
    deadline: string;
    summary: string;
    includesLabel: string;
    includes: string[];
    discount: string;
    note: string;
    cta: string;
    // El ejemplo: enseñar el informe vende más que describirlo.
    exampleLead: string;
    exampleLink: string;
    nextLabel: string;
    nextTitle: string;
    nextText: string;
    next: { name: string; text: string }[];
    nextPrice: string;
  };
  faq: {
    label: string;
    title: string;
    items: { question: string; answer: string }[];
  };
  contact: { title: string; subtitle: string; submit: string };
}

const es: AccessibilityOfferCopy = {
  meta: {
    title: 'Diagnóstico de accesibilidad web en 48 h · Javier Piedra',
    description:
      '¿Tu web cumple la ley de accesibilidad? Diagnóstico exprés para administraciones y empresas: tu home y tres recorridos clave revisados a mano en 48 horas laborables. 290 € + IVA.',
  },
  hero: {
    label: 'Accesibilidad web · Administraciones y empresas',
    titleAccent: '¿Tu web cumple',
    title: 'la ley de accesibilidad?',
    subtitle:
      'Te lo digo en 48 horas laborables: qué está roto, a quién deja fuera y por dónde empezar. Revisado a mano, con teclado y lector de pantalla.',
    cta: 'Pedir el diagnóstico',
    ctaSecondary: 'Qué incluye',
    priceLine: '290 € + IVA · Informe en 48 horas laborables',
  },
  sector: {
    label: '¿Te obliga la ley?',
    title: 'Depende de quién seas.',
    tablistLabel: 'Elige tu caso',
    items: [
      {
        id: 'publico',
        tab: 'Administración pública',
        rule: 'Real Decreto 1112/2018',
        intro:
          'Ayuntamientos, diputaciones, consejerías, universidades, museos y cualquier entidad del sector público.',
        facts: [
          {
            value: 'Desde 2020',
            label:
              'Todas las webs del sector público deben cumplir la norma UNE-EN 301 549, que remite a WCAG 2.1 AA. Las apps, desde 2021.',
          },
          {
            value: 'Declaración',
            label:
              'Cada web debe publicar su declaración de accesibilidad, enlazada desde todas sus páginas, y decir en ella qué no cumple.',
          },
          {
            value: '20 días',
            label:
              'Hábiles: el plazo que fija el decreto para responder a quien comunica un problema de accesibilidad. Tu comunidad autónoma puede fijar otro. Sin respuesta, la persona puede reclamar.',
          },
        ],
        journeysLabel: 'Lo que reviso en tu web',
        journeys: [
          'La home',
          'Hacer un trámite en la sede electrónica',
          'Pedir cita previa',
          'Encontrar y abrir un documento: una ordenanza, una convocatoria, un PDF',
        ],
        documentNote:
          'Con el diagnóstico sabrás si tu declaración de accesibilidad dice la verdad.',
        sources: 'Real Decreto 1112/2018 y norma UNE-EN 301 549:2022. Texto consolidado del BOE.',
        topic: 'Me interesa el diagnóstico exprés para una administración pública.',
      },
      {
        id: 'empresa',
        tab: 'Empresa',
        rule: 'Ley 11/2023',
        intro:
          'Tiendas online, reservas, banca, transporte y otros servicios al consumidor. Las microempresas que solo prestan servicios quedan fuera.',
        facts: [
          {
            value: 'Desde 2025',
            label:
              'La Ley 11/2023 se aplica desde el 28 de junio de 2025 a las webs de comercio electrónico, banca, transporte y otros servicios al consumidor.',
          },
          {
            value: '90.000 €',
            label:
              'Multa máxima por una infracción grave. Si se repite tras un requerimiento, pasa a muy grave: hasta 1.000.000 €.',
          },
          {
            value: '1 año',
            label: 'Sin poder optar a ayudas y subvenciones públicas tras una infracción grave, además de la multa.',
          },
        ],
        journeysLabel: 'Lo que reviso en tu web',
        journeys: ['La home', 'Comprar', 'Reservar o pedir cita', 'Rellenar el formulario de contacto'],
        documentNote: 'Con el diagnóstico sabrás qué clientes se te están yendo sin decírtelo.',
        sources:
          'Ley 11/2023, artículo 30, que remite al Real Decreto Legislativo 1/2013 (artículos 81, 83 y 85). Texto consolidado del BOE.',
        topic: 'Me interesa el diagnóstico exprés para mi empresa.',
      },
    ],
  },
  diagnostic: {
    label: 'Diagnóstico exprés',
    title: 'Saber dónde estás, en 48 horas.',
    name: 'Diagnóstico exprés',
    price: '290 € + IVA',
    priceAriaLabel: 'doscientos noventa euros más IVA',
    deadline: '48 horas laborables',
    summary:
      'Recorro tu home y tus tres recorridos clave como lo haría alguien con teclado o con lector de pantalla, y te digo qué está roto y a quién deja fuera.',
    includesLabel: 'Qué recibes',
    includes: [
      'Si en tu web se puede comprar, reservar o escribirte con teclado, con lector de pantalla y desde el móvil',
      'Tu home y hasta 3 recorridos clave, revisados a mano',
      'Los 10 problemas con más impacto, por orden, con cómo comprobar cada uno',
      'Informe corto en PDF, sin jerga, que entiende cualquiera de tu equipo',
      '20 minutos de videollamada para repasarlo',
    ],
    discount: 'Si después contratas la auditoría completa en los 30 días siguientes, te descuento los 290 €.',
    note: 'El diagnóstico localiza lo que más te está costando. No evalúa todos los criterios WCAG ni sustituye a una auditoría completa.',
    cta: 'Pedir el diagnóstico',
    exampleLead: '¿Quieres verlo antes de pedirlo?',
    exampleLink: 'Lee un diagnóstico completo, el de la web de un hotel',
    nextLabel: 'Después',
    nextTitle: 'Si hace falta ir más allá.',
    nextText: 'El diagnóstico te dice si tienes un problema y de qué tamaño. Si lo tienes, esto es lo que viene:',
    next: [
      {
        name: 'Auditoría completa',
        text: 'Todos los criterios de WCAG 2.2 AA, plan de corrección priorizado y declaración o documento de cumplimiento listo para publicar.',
      },
      { name: 'Corrección', text: 'Arreglo yo lo que encontró la auditoría y lo compruebo con teclado y lector de pantalla.' },
      { name: 'Seguimiento', text: 'Reviso tu web cada mes para que lo que se arregló siga arreglado.' },
    ],
    nextPrice: 'Presupuesto a medida, después del diagnóstico.',
  },
  faq: {
    label: 'Antes de pedirlo',
    title: 'Lo que se pregunta todo el mundo.',
    items: [
      {
        question: '¿Qué necesito darte para empezar?',
        answer:
          'Solo la dirección de tu web y, si quieres, qué recorridos te preocupan más. No necesito acceso a tu servidor ni a tu gestor de contenidos: reviso la web como la usa cualquier persona.',
      },
      {
        question: '¿Sirve para cumplir la ley?',
        answer:
          'Te dice dónde estás, que es el primer paso. Para el cumplimiento formal (la declaración de accesibilidad si eres administración, o la información del artículo 13.2 de la Ley 11/2023 si eres empresa) hace falta la auditoría completa, y el diagnóstico te descuenta los 290 € si la contratas en 30 días.',
      },
      {
        question: '¿Por qué no basta con una herramienta automática o un plugin?',
        answer:
          'Porque detectan solo una parte de los problemas. Mi propia web sacaba 100 sobre 100 en las herramientas automáticas y aun así tenía 12 problemas reales. Los plugins que prometen arreglarlo todo con un clic no lo arreglan: tapan el síntoma y a veces empeoran la experiencia con lector de pantalla.',
      },
      {
        question: '¿Trabajas con administraciones públicas?',
        answer:
          'Sí. Te envío un presupuesto formal para que puedas tramitarlo por la vía que uses, y factura con IVA a la entrega.',
      },
      {
        question: '¿Va a cambiar el diseño de mi web?',
        answer:
          'El diagnóstico no toca tu web: solo la revisa. Y si después la corriges, casi todos los arreglos van en el código. Cuando algo se ve, como un color sin contraste, te lo enseño antes y buscamos la versión que respete tu marca.',
      },
    ],
  },
  contact: {
    title: 'Pide tu diagnóstico.',
    submit: 'Pedir el diagnóstico',
    subtitle:
      'Dime qué web quieres que revise y si eres administración o empresa. Te respondo en menos de 24 horas laborables con los siguientes pasos.',
  },
};

const en: AccessibilityOfferCopy = {
  meta: {
    title: 'Web accessibility check in 48 hours · Javier Piedra',
    description:
      'Does your website meet accessibility law? Express check for public bodies and companies: your home page and three key journeys reviewed by hand in 48 working hours. €290 + VAT.',
  },
  hero: {
    label: 'Web accessibility · Public bodies and companies',
    titleAccent: 'Does your website',
    title: 'meet accessibility law?',
    subtitle:
      "I'll tell you in 48 working hours: what's broken, who it leaves out and where to start. Checked by hand, with a keyboard and a screen reader.",
    cta: 'Request the check',
    ctaSecondary: "What's included",
    priceLine: '€290 + VAT · Report in 48 working hours',
  },
  sector: {
    label: 'Does the law apply to you?',
    title: 'It depends on who you are.',
    tablistLabel: 'Choose your case',
    items: [
      {
        id: 'publico',
        tab: 'Public body',
        rule: 'Spanish Royal Decree 1112/2018',
        intro: 'Councils, regional governments, universities, museums and any other public sector body.',
        facts: [
          {
            value: 'Since 2020',
            label:
              'Every public sector website must meet the EN 301 549 standard, which points to WCAG 2.1 AA. Apps, since 2021.',
          },
          {
            value: 'Statement',
            label:
              'Every website must publish its accessibility statement, linked from every page, saying what does not comply.',
          },
          {
            value: '20 days',
            label:
              'Working days: the deadline the decree sets for answering anyone who reports an accessibility problem. Your autonomous community may set a different one. With no answer, they can file a complaint.',
          },
        ],
        journeysLabel: 'What I check on your website',
        journeys: [
          'The home page',
          'Completing a procedure on the e-office',
          'Booking an appointment',
          'Finding and opening a document: a bylaw, a call for applications, a PDF',
        ],
        documentNote: "With the check you'll know whether your accessibility statement tells the truth.",
        sources: 'Royal Decree 1112/2018 and EN 301 549:2022. Consolidated text, Spanish Official Gazette (BOE).',
        topic: "I'm interested in the express check for a public body.",
      },
      {
        id: 'empresa',
        tab: 'Company',
        rule: 'European Accessibility Act (Spanish Law 11/2023)',
        intro:
          'Online shops, bookings, banking, transport and other consumer services. Micro-enterprises that only provide services are exempt.',
        facts: [
          {
            value: 'Since 2025',
            label:
              'Since 28 June 2025, the European Accessibility Act applies to e-commerce, banking, transport and other consumer service websites.',
          },
          {
            value: '€90,000',
            label:
              'Maximum fine in Spain for a serious infringement. If repeated after a formal request, it becomes very serious: up to €1,000,000.',
          },
          {
            value: '1 year',
            label: 'Barred from public grants and subsidies after a serious infringement, on top of the fine.',
          },
        ],
        journeysLabel: 'What I check on your website',
        journeys: ['The home page', 'Buying', 'Booking or making an appointment', 'Filling in the contact form'],
        documentNote: "With the check you'll know which customers are leaving without telling you.",
        sources:
          'Spanish Law 11/2023, article 30, referring to Royal Legislative Decree 1/2013 (articles 81, 83 and 85). Consolidated text, BOE.',
        topic: "I'm interested in the express check for my company.",
      },
    ],
  },
  diagnostic: {
    label: 'Express check',
    title: 'Know where you stand, in 48 hours.',
    name: 'Express accessibility check',
    price: '€290 + VAT',
    priceAriaLabel: 'two hundred and ninety euros plus VAT',
    deadline: '48 working hours',
    summary:
      "I go through your home page and three key journeys the way someone with a keyboard or a screen reader would, and tell you what's broken and who it leaves out.",
    includesLabel: 'What you get',
    includes: [
      'Whether people can buy, book or contact you on your website with a keyboard, a screen reader and a phone',
      'Your home page and up to 3 key journeys, checked by hand',
      'The 10 problems with the most impact, in order, with how to check each one',
      'A short PDF report, no jargon, that anyone on your team can follow',
      'A 20-minute video call to go through it',
    ],
    discount: 'If you then book the full audit within 30 days, the €290 comes off its price.',
    note: "The check finds what is costing you most. It doesn't assess every WCAG criterion and doesn't replace a full audit.",
    cta: 'Request the check',
    exampleLead: 'Want to see one first?',
    exampleLink: 'Read a full one, on a hotel website',
    nextLabel: 'Next',
    nextTitle: 'If you need to go further.',
    nextText: "The check tells you whether you have a problem and how big it is. If you do, here's what comes next:",
    next: [
      {
        name: 'Full audit',
        text: 'Every WCAG 2.2 AA criterion, a prioritised fix plan and a statement or compliance document ready to publish.',
      },
      { name: 'Fixing', text: 'I fix what the audit found and test it with a keyboard and a screen reader.' },
      { name: 'Monitoring', text: 'I check your website every month so that what was fixed stays fixed.' },
    ],
    nextPrice: 'Quoted to measure, after the check.',
  },
  faq: {
    label: 'Before you ask',
    title: 'What everyone asks.',
    items: [
      {
        question: 'What do you need from me to start?',
        answer:
          "Just your website address and, if you like, which journeys worry you most. I don't need access to your server or your CMS: I check the site the way anyone uses it.",
      },
      {
        question: 'Does it make me compliant?',
        answer:
          "It tells you where you stand, which is the first step. Formal compliance (the accessibility statement for public bodies, or the information companies must publish) needs the full audit, and the €290 comes off it if you book within 30 days.",
      },
      {
        question: "Why isn't an automated tool or a plugin enough?",
        answer:
          'Because they only catch part of the problems. My own website scored 100 out of 100 on automated tools and still had 12 real problems. Plugins that promise to fix everything in one click don\'t: they hide the symptom and sometimes make the screen reader experience worse.',
      },
      {
        question: 'Do you work with public bodies?',
        answer: 'Yes. I send you a formal quote so you can process it through your usual procedure, and invoice with VAT on delivery.',
      },
      {
        question: 'Will my website design change?',
        answer:
          "The check doesn't touch your website: it only reviews it. And if you fix it afterwards, almost every fix is in the code. When something visible changes, such as a colour without enough contrast, I show you first and we find a version that respects your brand.",
      },
    ],
  },
  contact: {
    title: 'Request your check.',
    submit: 'Request the check',
    subtitle:
      "Tell me which website you'd like me to review and whether you're a public body or a company. I'll get back to you within 24 working hours with the next steps.",
  },
};

const COPY: Record<Lang, AccessibilityOfferCopy> = { es, en };

export function accessibilityOffer(lang: Lang): AccessibilityOfferCopy {
  return COPY[lang];
}
