import type { Lang } from '../types';

// Ejemplo público del diagnóstico exprés (dic-2026): la web del Hotel
// Vientoclaro. Todo sale del informe publicado en public/casos/ejemplo-diagnostico/
// (expediente en jpiedra-clientes, _muestras/hotel-vientoclaro/diagnosticos/2026-12-18).
// Si cambia el informe, se cambia aquí: la página no puede decir nada que el PDF
// no diga. En castellano y en inglés (el informe inglés es una traducción; la
// web del hotel está en español, así que sus botones llevan el texto original).

export type Verdict = 'no' | 'dificultad' | 'sin-bloqueos' | 'sin-revisar';

export interface VerdictRow {
  journey: string;
  keyboard: { verdict: Verdict; text: string };
  screenReader: { verdict: Verdict; text: string };
  mobile: { verdict: Verdict; text: string };
}

export interface FeaturedFinding {
  number: number;
  title: string;
  what: string;
  cost: string;
  check: string;
  fix: string;
  image: 'tarifas' | 'privacidad' | 'calendario';
  imageAlt: string;
  reference: string;
}

export interface ShortFinding {
  number: number;
  title: string;
  cost: string;
}

const es = {
  pdfHref: '/casos/ejemplo-diagnostico/diagnostico-expres-ejemplo-hotel.pdf',
  // Título y descripción buscan otra intención que /accesibilidad-web/: quien
  // quiere VER un informe («ejemplo de informe de accesibilidad»), no quien busca
  // contratar («diagnóstico de accesibilidad web»). Sin precio aquí: si las dos
  // páginas prometen lo mismo en Google, compiten por la misma búsqueda.
  meta: {
    title: 'Ejemplo de informe de accesibilidad: la web de un hotel · Javier Piedra',
    description:
      'Así es por dentro un diagnóstico exprés: el informe completo sobre la web de un hotel. Su veredicto, sus 10 problemas y cómo comprobar cada uno.',
    ogAlt: 'Ejemplo de diagnóstico exprés de accesibilidad sobre la web de un hotel.',
    breadcrumb: 'Ejemplo de diagnóstico',
  },
  hero: {
    eyebrow: 'Diagnóstico exprés · Ejemplo',
    titleStart: 'En esta web de hotel, quien no usa ratón',
    titleHighlight: 'no puede reservar',
    titleEnd: '.',
    subtitle:
      'Es un diagnóstico exprés completo sobre la web de un hotel. Lo que ves aquí es lo que recibes: si se puede reservar, los 10 problemas que más le cuestan y cómo comprobar cada uno sin fiarte de mí.',
    note:
      'Es un ejemplo: el Hotel Vientoclaro no existe. Su web la he construido yo, con fallos que encuentro a menudo en webs de hoteles. El informe es exactamente el que recibirías.',
    cta: 'Quiero el de mi web',
    pdf: 'Leer el informe completo',
    pdfMeta: 'PDF, 10 páginas',
    priceLine: '290 € + IVA · Informe en 48 horas laborables',
    coverAlt:
      'Portada del informe: «Diagnóstico exprés de accesibilidad», Hotel Vientoclaro, 18 de diciembre de 2026.',
  },
  verdict: {
    eyebrow: 'Lo primero que lees',
    title: '¿Se puede reservar en esta web?',
    intro:
      'El informe no empieza por la norma. Empieza por la pregunta que le importa a quien lleva el hotel, recorrido a recorrido y según cómo navega cada persona.',
    caption: 'Veredicto por recorrido, tal y como aparece en la primera página del informe.',
    headers: {
      journey: 'Recorrido',
      keyboard: 'Si solo usa el teclado',
      screenReader: 'Si usa lector de pantalla',
      mobile: 'Desde el móvil',
    },
    labels: {
      no: 'No puede',
      dificultad: 'Con dificultad',
      'sin-bloqueos': 'No he encontrado bloqueos',
      'sin-revisar': 'No revisado',
    } as Record<Verdict, string>,
    rows: [
      {
        journey: 'Reservar una habitación',
        keyboard: { verdict: 'no', text: 'hallazgo 1' },
        screenReader: { verdict: 'no', text: 'hallazgo 3' },
        mobile: { verdict: 'sin-bloqueos', text: '' },
      },
      {
        journey: 'Escribir al hotel por el formulario',
        keyboard: { verdict: 'no', text: 'hallazgo 2' },
        screenReader: { verdict: 'no', text: 'hallazgo 2' },
        mobile: { verdict: 'sin-revisar', text: '' },
      },
    ] as VerdictRow[],
    quote:
      'Elige las fechas sin problema, ve las habitaciones y los precios, y ahí se queda: las tarifas no se pueden marcar con el teclado y «Continuar» no se enciende nunca.',
    moneyLabel: 'Sin cifras inventadas',
    moneyTitle: 'No te digo cuánto pierdes. Te pongo delante la cuenta.',
    moneyText:
      'No conozco los números de este hotel, así que el informe no se los inventa. Le dice adónde va la reserva que no entra: con suerte, a una agencia online, con su habitación y la comisión de la agencia. Si no, al hotel de al lado. Y le deja las dos preguntas que solo él puede contestar:',
    moneyQuestions: [
      '¿Cuántas reservas directas te entran al mes?',
      '¿Y cuántas de las que te llegan por agencia podrían haber sido tuyas?',
    ],
  },
  findings: {
    eyebrow: 'Los 10 hallazgos',
    title: '13 problemas en 5 páginas. Estos son los 10 que más le cuestan.',
    intro:
      'Cada hallazgo dice qué pasa, a quién deja fuera, qué le cuesta al negocio, cómo comprobarlo tú y quién lo arregla. Los tres primeros, tal y como salen en el informe:',
    labels: {
      finding: 'Hallazgo',
      of: 'de 10',
      what: 'Qué pasa',
      cost: 'A quién deja fuera y qué te cuesta',
      check: 'Compruébalo tú',
      fix: 'El arreglo, en una línea',
      reference: 'Ref. técnica',
    },
    featured: [
      {
        number: 1,
        title: 'Con el teclado no se puede elegir tarifa',
        what:
          'Cada tarifa se elige con una casilla escondida de una forma que también la saca del alcance del teclado. Con el ratón se pincha en la tarjeta y «Continuar» se enciende; el teclado salta por encima de las seis tarifas y «Continuar» se queda gris.',
        cost:
          'A quien navega solo con teclado: temblor, poca movilidad en las manos, un brazo escayolado. Ha elegido fechas, ha visto la habitación y el precio, ha decidido quedarse. Es el punto más caro en el que se puede perder a un cliente.',
        check:
          'Elige fechas y pulsa «Ver disponibilidad». Pulsa Tab desde arriba: el foco pasa por «Cambiar fechas», «Condiciones y privacidad» y el chat, y vuelve a empezar. Ninguna tarifa se marca.',
        fix: 'Que las tarifas sean opciones que el teclado pueda marcar. Es el motor de reservas: lo arregla su proveedor, y hay que pedírselo.',
        image: 'tarifas',
        imageAlt:
          'Paso «Elige tu habitación» con las tarifas sin marcar, la barra inferior diciendo «Elige una habitación y una tarifa» y el botón «Continuar» en gris.',
        reference: 'WCAG 2.1.1 y 4.1.2',
      },
      {
        number: 2,
        title: 'El formulario de contacto no se puede enviar con teclado',
        what:
          'Para enviar hay que marcar la casilla de privacidad. La que se ve es un dibujo; la de verdad está escondida de una forma que la deja fuera del teclado y del lector de pantalla.',
        cost:
          'A quien usa teclado y a quien usa lector, que oye que tiene que aceptar algo que no encuentra. Y quien escribe para preguntar si se admiten perros o si hay ascensor está a punto de reservar.',
        check:
          'En «Contacto», pulsa Tab hasta el campo del mensaje y una vez más: el foco salta al enlace «Política de privacidad» sin pasar por la casilla.',
        fix: 'Esconder la casilla original sin sacarla del teclado, o usar la casilla normal con otro aspecto. La agencia web.',
        image: 'privacidad',
        imageAlt:
          'Formulario «Escríbenos» con la casilla de privacidad sin marcar y el foco recuadrando el enlace «Política de privacidad».',
        reference: 'WCAG 2.1.1 y 4.1.2',
      },
      {
        number: 3,
        title: 'El calendario no dice qué día estás eligiendo',
        what:
          'El calendario se maneja bien con las flechas, pero para el lector de pantalla cada día se llama igual: una frase en inglés a medio rellenar, "Pick {{date}} as your {{field}} date". El número que se ve queda tapado.',
        cost:
          'A quien usa lector de pantalla, que no puede saber qué fecha marca. O reserva a ciegas, o se va. Y se va antes de ver ninguna habitación.',
        check:
          'Con un lector de pantalla gratuito como NVDA, pulsa Tab hasta «Llegada», pulsa Enter y muévete con las flechas: en cada día oirás la misma frase y ningún número.',
        fix: 'Que cada día se anuncie en español con su fecha y su campo. Lo arregla el proveedor del motor de reservas.',
        image: 'calendario',
        imageAlt: 'Calendario de diciembre de 2026 abierto bajo el campo «Llegada», con el día 19 rodeado por el foco.',
        reference: 'WCAG 4.1.2 y 2.5.3',
      },
    ] as FeaturedFinding[],
    restTitle: 'Y los otros siete',
    rest: [
      {
        number: 4,
        title: 'En el último paso no se ve en qué campo estás',
        cost: 'Se da el nombre, el email y el teléfono con el cursor escondido.',
      },
      {
        number: 5,
        title: 'Los campos del último paso tienen nombres internos',
        cost: 'El lector no dice «Nombre»: dice el identificador del programa, en inglés.',
      },
      {
        number: 6,
        title: 'Los botones para reservar se leen con esfuerzo',
        cost: 'Contraste de 3,2 a 1 donde la norma pide 4,5. Son los botones que llevan a la reserva.',
      },
      {
        number: 7,
        title: 'Los botones de menos y más no dicen qué cambian',
        cost: 'Quien viaja con niños, o solo, reserva para el número equivocado de personas.',
      },
      {
        number: 8,
        title: 'El botón del menú no tiene nombre',
        cost: 'Es lo primero que encuentra el lector en cada página, y no sabe que es el menú.',
      },
      {
        number: 9,
        title: 'Al cerrar la oferta, el teclado vuelve al principio',
        cost: 'Una oferta para reservar directo que estorba a quien quiere reservar directo.',
      },
      {
        number: 10,
        title: 'El último paso no deja rellenar los datos solo',
        cost: 'A quien le cuesta escribir le ahorraría tiempo; a algunos, el abandono.',
      },
    ] as ShortFinding[],
  },
  story: {
    eyebrow: 'Cómo acaba el informe',
    title: 'Dos noches junto al faro.',
    paragraphs: [
      'Luis tiene 63 años y lleva el brazo derecho en cabestrillo desde que se operó del hombro. Con la izquierda el ratón no le obedece, así que estos días lo hace todo con el teclado. Quiere llevar a su mujer dos noches a la costa a mediados de enero.',
      'Elige las fechas con las flechas y pulsa «Ver disponibilidad». Hasta aquí, todo responde. Le gusta la Doble Superior: «Tarifa flexible», 118 € la noche. Pulsa Tab para marcarla. El foco se va a «Cambiar fechas», al chat, otra vez arriba. Abajo, «Continuar» sigue gris. Prueba a escribir al hotel para que le reserven desde recepción: la casilla de privacidad está a la vista, y el teclado no llega.',
      'Luis cierra la pestaña y busca el hotel en una agencia online. Si allí consigue reservar, la habitación sigue siendo del hotel, pero la comisión no. Si no, reserva donde le dejen.',
    ],
    closing: 'El hotel nunca sabrá que estuvo a una pulsación de reservar con él.',
    note: 'Luis es un personaje. Cada paso que da está comprobado en la web, con el teclado.',
  },
  honesty: {
    eyebrow: 'Sin letra pequeña',
    title: 'Lo que está bien y lo que no he mirado.',
    intro:
      'Un informe que solo trae malas noticias no es más riguroso: es más incompleto. Y uno que no dice dónde se para, tampoco.',
    worksTitle: 'Lo que ya funciona',
    works: [
      'El calendario se maneja entero con el teclado; solo le falta decir qué día es.',
      'El paso de extras está bien hecho: cada opción dice lo que es y lo que cuesta, y se marca con el teclado.',
      'En el móvil, la reserva se completa a toques de principio a fin.',
      'La casilla de condiciones del último paso dice lo que aceptas y se marca con el teclado: justo lo que le falta a la de Contacto.',
    ],
    limitsTitle: 'Lo que este diagnóstico no te dice',
    limits: [
      'Los 13 problemas salen de 5 páginas: la portada, los tres pasos de la reserva y contacto. El resto de la web no se ha mirado.',
      'Ni siquiera son todos los de esas 5 páginas. El diagnóstico recorre el camino principal, una vez, buscando lo que más cuesta.',
      'No comprueba uno a uno los criterios de WCAG ni entrega el documento de cumplimiento. Eso es la auditoría completa.',
      'Arreglar estos 13 no deja la web accesible ni conforme. Arregla lo que más cuesta ahora mismo.',
    ],
  },
  offer: {
    eyebrow: 'Qué recibes',
    title: 'Lo mismo, sobre tu web, en 48 horas.',
    intro: 'Un informe corto, sin jerga, que entiende cualquiera de tu equipo. Con estas partes:',
    parts: [
      {
        title: 'El veredicto',
        text: 'Si en tu web se puede comprar, reservar o escribirte con teclado, con lector de pantalla y desde el móvil.',
      },
      {
        title: 'Lo que he revisado',
        text: 'Tu home y hasta 3 recorridos clave, revisados a mano, y el principal, también en el móvil.',
      },
      {
        title: 'Los 10 hallazgos con más impacto',
        text: 'Por orden, cada uno con qué te cuesta, cómo comprobarlo tú y quién lo arregla.',
      },
      {
        title: 'Lo que ya funciona',
        text: 'Para que nadie toque lo que está bien.',
      },
      {
        title: 'Lo que no te dice',
        text: 'Qué queda fuera, dicho claro.',
      },
      {
        title: '20 minutos de videollamada',
        text: 'Para repasarlo juntos y resolver tus dudas.',
      },
    ],
    pageAlt:
      'Primera página del informe: el veredicto en una tabla, «¿Se puede reservar en tu web?», y los dos párrafos que lo explican.',
    price: '290 € + IVA',
    priceAriaLabel: 'doscientos noventa euros más IVA',
    deadline: '48 horas laborables',
    discount: 'Si después contratas la auditoría completa en los 30 días siguientes, te descuento los 290 €.',
    cta: 'Pedir el diagnóstico',
    landingLead: '¿Te obliga la ley y qué reviso en tu caso?',
    landingLink: 'Míralo en la página de accesibilidad',
  },
  contact: {
    title: 'Pide el diagnóstico de tu web.',
    subtitle:
      'Dime qué web quieres que revise y si eres administración o empresa. Te respondo en menos de 24 horas laborables con los siguientes pasos.',
    submit: 'Pedir el diagnóstico',
  },
};

export type DiagnosticExampleCopy = typeof es;

const en: DiagnosticExampleCopy = {
  pdfHref: '/casos/ejemplo-diagnostico/express-accessibility-check-example-hotel.pdf',
  meta: {
    title: 'Accessibility report example: a hotel website · Javier Piedra',
    description:
      "What an express accessibility check looks like inside: the full report on a hotel's website. Its verdict, its 10 problems and how to check each one.",
    ogAlt: "Example of an express accessibility check on a hotel's website.",
    breadcrumb: 'Check example',
  },
  hero: {
    eyebrow: 'Express check · Example',
    titleStart: "On this hotel's website, anyone who doesn't use a mouse",
    titleHighlight: "can't book",
    titleEnd: '.',
    subtitle:
      "It's a full express check on a hotel's website. What you see here is what you get: whether people can book, the 10 problems costing it most and how to check each one without taking my word for it.",
    note:
      "It's a sample: Hotel Vientoclaro doesn't exist. I built its website myself, with failures I often find on hotel websites. The report is exactly the one you would get.",
    cta: 'I want one for my website',
    pdf: 'Read the full report',
    pdfMeta: 'PDF, 11 pages',
    priceLine: '€290 + VAT · Report in 48 working hours',
    coverAlt: 'Report cover: "Express accessibility check", Hotel Vientoclaro, 18 December 2026.',
  },
  verdict: {
    eyebrow: 'The first thing you read',
    title: 'Can people book on this website?',
    intro:
      "The report doesn't start with the standard. It starts with the question that matters to whoever runs the hotel, journey by journey and depending on how each person browses.",
    caption: 'Verdict by journey, as it appears on the first page of the report.',
    headers: {
      journey: 'Journey',
      keyboard: 'If they only use a keyboard',
      screenReader: 'If they use a screen reader',
      mobile: 'On a phone',
    },
    labels: {
      no: "They can't",
      dificultad: 'With difficulty',
      'sin-bloqueos': 'I found no blockers',
      'sin-revisar': 'Not checked',
    } as Record<Verdict, string>,
    rows: [
      {
        journey: 'Book a room',
        keyboard: { verdict: 'no', text: 'finding 1' },
        screenReader: { verdict: 'no', text: 'finding 3' },
        mobile: { verdict: 'sin-bloqueos', text: '' },
      },
      {
        journey: 'Write to the hotel through the form',
        keyboard: { verdict: 'no', text: 'finding 2' },
        screenReader: { verdict: 'no', text: 'finding 2' },
        mobile: { verdict: 'sin-revisar', text: '' },
      },
    ] as VerdictRow[],
    quote:
      'They pick the dates without any trouble, see the rooms and the prices, and that\'s as far as they get: the rates can\'t be selected with the keyboard and "Continue" never lights up.',
    moneyLabel: 'No made-up figures',
    moneyTitle: "I don't tell you how much you lose. I put the sum in front of you.",
    moneyText:
      "I don't know this hotel's numbers, so the report doesn't make them up. It says where the booking that doesn't come in goes: if they're lucky, to an online travel agency, with their room and the agency's commission. If not, to the hotel next door. And it leaves the two questions only the owner can answer:",
    moneyQuestions: [
      'How many direct bookings come in each month?',
      'And how many of the ones that reach you through agencies could have been yours?',
    ],
  },
  findings: {
    eyebrow: 'The 10 findings',
    title: '13 problems on 5 pages. These are the 10 costing it most.',
    intro:
      "Each finding says what happens, who it shuts out, what it costs the business, how to check it yourself and who fixes it. The first three, just as they appear in the report (the hotel's website is in Spanish, so the screenshots are too):",
    labels: {
      finding: 'Finding',
      of: 'of 10',
      what: 'What happens',
      cost: 'Who it shuts out and what it costs you',
      check: 'Check it yourself',
      fix: 'The fix, in one line',
      reference: 'Technical ref.',
    },
    featured: [
      {
        number: 1,
        title: "With a keyboard you can't choose a rate",
        what:
          'Each rate is chosen with a checkbox hidden in a way that also takes it out of reach of the keyboard. With a mouse you click the card and "Continue" lights up; the keyboard jumps over all six rates and "Continue" stays grey.',
        cost:
          "People who browse with a keyboard only: a tremor, little movement in their hands, an arm in a cast. They've chosen dates, seen the room and the price, and decided to stay. It's the most expensive point at which to lose a customer.",
        check:
          'Choose dates and press "See availability". Press Tab from the top: the focus goes through "Change dates", "Terms and privacy" and the chat, and starts again. No rate gets selected.',
        fix: "Make the rates options the keyboard can select. It's the booking engine: its provider fixes it, and has to be asked to.",
        image: 'tarifas',
        imageAlt:
          'The "Choose your room" step with the rates unselected, the bottom bar asking to choose a room and a rate, and the "Continue" button in grey. The website is in Spanish.',
        reference: 'WCAG 2.1.1 and 4.1.2',
      },
      {
        number: 2,
        title: "The contact form can't be sent with a keyboard",
        what:
          'To send it you have to tick the privacy box. The one you see is a drawing; the real one is hidden in a way that leaves it out of reach of the keyboard and the screen reader.',
        cost:
          "People who use a keyboard and people who use a screen reader, who hear that they have to accept something they can't find. And someone writing to ask whether dogs are allowed or whether there's a lift is about to book.",
        check:
          'On "Contact", press Tab to the message field and once more: the focus jumps to the "Privacy policy" link without going through the box.',
        fix: "Hide the original box without taking it away from the keyboard, or use the normal box with a different look. The web agency.",
        image: 'privacidad',
        imageAlt:
          'The "Write to us" form with the privacy box unticked and the focus framing the "Privacy policy" link. The website is in Spanish.',
        reference: 'WCAG 2.1.1 and 4.1.2',
      },
      {
        number: 3,
        title: "The calendar doesn't say which day you're choosing",
        what:
          'The calendar works well with the arrow keys, but for the screen reader every day has the same name: a half-filled English sentence, "Pick {{date}} as your {{field}} date". The visible number is overridden.',
        cost:
          "People who use a screen reader, who can't know which date they're selecting. They either book blind or leave. And they leave before seeing a single room.",
        check:
          'With a free screen reader such as NVDA, press Tab to "Arrival", press Enter and move with the arrows: on every day you\'ll hear the same sentence and no number.',
        fix: 'Have each day announced in Spanish with its date and its field. The booking engine provider fixes it.',
        image: 'calendario',
        imageAlt: 'December 2026 calendar open under the "Arrival" field, with the 19th circled by the focus. The website is in Spanish.',
        reference: 'WCAG 4.1.2 and 2.5.3',
      },
    ] as FeaturedFinding[],
    restTitle: 'And the other seven',
    rest: [
      {
        number: 4,
        title: "On the last step you can't see which field you're in",
        cost: 'Name, email and phone get typed with the cursor hidden.',
      },
      {
        number: 5,
        title: 'The fields on the last step have internal names',
        cost: 'The screen reader doesn\'t say "Name": it says the program\'s identifier, in English.',
      },
      {
        number: 6,
        title: 'The booking buttons are hard to read',
        cost: 'A contrast of 3.2 to 1 where the standard asks for 4.5. They are the buttons that lead to the booking.',
      },
      {
        number: 7,
        title: "The minus and plus buttons don't say what they change",
        cost: 'People travelling with children, or alone, book for the wrong number of people.',
      },
      {
        number: 8,
        title: 'The menu button has no name',
        cost: "It's the first thing the screen reader finds on every page, and it doesn't know it's the menu.",
      },
      {
        number: 9,
        title: 'When you close the offer, the keyboard goes back to the start',
        cost: 'An offer to book direct that gets in the way of people who want to book direct.',
      },
      {
        number: 10,
        title: "The last step doesn't let the details fill themselves in",
        cost: 'For people who find typing hard it would save time; for some, it would save them giving up.',
      },
    ] as ShortFinding[],
  },
  story: {
    eyebrow: 'How the report ends',
    title: 'Two nights by the lighthouse.',
    paragraphs: [
      'Luis is 63 and has had his right arm in a sling since his shoulder operation. With his left hand the mouse won\'t do what he wants, so these days he does everything with the keyboard. He wants to take his wife to the coast for two nights in mid-January.',
      'He picks the dates with the arrows and presses "See availability". Up to here, everything responds. He likes the Doble Superior: flexible rate, €118 a night. He presses Tab to select it. The focus goes to "Change dates", to the chat, back to the top. Down below, "Continue" is still grey. He tries writing to the hotel so reception can book it for him: the privacy box is in plain sight, and the keyboard can\'t reach it.',
      "Luis closes the tab and looks up the hotel on an online travel agency. If he manages to book there, the room is still the hotel's, but the commission isn't. If not, he books wherever lets him.",
    ],
    closing: 'The hotel will never know he was one key press away from booking with it.',
    note: 'Luis is a character. Every step he takes has been checked on the website, with the keyboard.',
  },
  honesty: {
    eyebrow: 'No small print',
    title: "What works, and what I didn't look at.",
    intro:
      "A report that only brings bad news isn't more rigorous: it's less complete. And one that doesn't say where it stops isn't either.",
    worksTitle: 'What already works',
    works: [
      'The calendar can be used entirely with the keyboard; all it lacks is saying which day it is.',
      'The extras step is well built: each option says what it is and what it costs, and is ticked with the keyboard.',
      'On a phone, the booking can be completed by tapping from start to finish.',
      "The terms checkbox on the last step says what you're accepting and is ticked with the keyboard: exactly what the one on Contact is missing.",
    ],
    limitsTitle: "What this check doesn't tell you",
    limits: [
      "The 13 problems come from 5 pages: the home page, the three booking steps and contact. The rest of the website wasn't looked at.",
      "They aren't even all the ones on those 5 pages. The check goes along the main path, once, looking for what costs most.",
      "It doesn't check the WCAG criteria one by one or deliver the compliance document. That's the full audit.",
      "Fixing these 13 doesn't make the website accessible or compliant. It fixes what costs most right now.",
    ],
  },
  offer: {
    eyebrow: 'What you get',
    title: 'The same, on your website, in 48 hours.',
    intro: 'A short report, no jargon, that anyone on your team can follow. With these parts:',
    parts: [
      {
        title: 'The verdict',
        text: 'Whether people can buy, book or contact you on your website with a keyboard, a screen reader and a phone.',
      },
      {
        title: 'What I checked',
        text: 'Your home page and up to 3 key journeys, checked by hand, and the main one on a phone too.',
      },
      {
        title: 'The 10 findings with the most impact',
        text: 'In order, each with what it costs you, how to check it yourself and who fixes it.',
      },
      {
        title: 'What already works',
        text: "So nobody touches what's right.",
      },
      {
        title: "What it doesn't tell you",
        text: "What's left out, said plainly.",
      },
      {
        title: 'A 20-minute video call',
        text: 'To go through it together and answer your questions.',
      },
    ],
    pageAlt:
      'First page of the report: the verdict in a table, "Can people book on your website?", and the two paragraphs that explain it.',
    price: '€290 + VAT',
    priceAriaLabel: 'two hundred and ninety euros plus VAT',
    deadline: '48 working hours',
    discount: 'If you then book the full audit within 30 days, the €290 comes off its price.',
    cta: 'Request the check',
    landingLead: 'Does the law apply to you, and what would I check in your case?',
    landingLink: 'See the web accessibility page',
  },
  contact: {
    title: 'Request the check for your website.',
    subtitle:
      "Tell me which website you'd like me to review and whether you're a public body or a company. I'll get back to you within 24 working hours with the next steps.",
    submit: 'Request the check',
  },
};

const COPY: Record<Lang, DiagnosticExampleCopy> = { es, en };

export function diagnosticExample(lang: Lang): DiagnosticExampleCopy {
  return COPY[lang];
}
