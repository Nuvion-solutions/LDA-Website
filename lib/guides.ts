// Educational guides. These target informational searches ("how to respond to
// an eviction in California") and funnel readers to the relevant service page +
// intake. Content is general process information, NOT legal advice — every
// guide keeps that framing, consistent with our LDA role.
//
// Bilingual, data-driven (same pattern as services/counties) so each guide
// renders EN at /guides/[slug] and ES at /es/guides/[slug].

import type { Language } from "./translations";

export type GuideSection = {
  heading: string;
  headingEs: string;
  body: string[];
  bodyEs: string[];
};

export type GuideFaq = {
  q: string;
  a: string;
  qEs: string;
  aEs: string;
};

export type Guide = {
  slug: string;
  title: string;
  titleEs: string;
  description: string;
  descriptionEs: string;
  // Short label for cards/lists.
  summary: string;
  summaryEs: string;
  // Service this guide funnels to (id from lib/services.ts).
  relatedServiceId: string;
  // ISO date the guide was published (for Article schema).
  published: string;
  intro: string;
  introEs: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
};

export const GUIDES: Guide[] = [
  {
    slug: "california-eviction-process-for-landlords",
    title: "The California Eviction Process for Landlords, Step by Step",
    titleEs: "El Proceso de Desalojo en California para Propietarios, Paso a Paso",
    description:
      "How the unlawful detainer (eviction) process works in California — notices, filing, service, the hearing, and why correct paperwork keeps it on track.",
    descriptionEs:
      "Cómo funciona el proceso de desalojo (unlawful detainer) en California — avisos, presentación, notificación, la audiencia y por qué los trámites correctos lo mantienen en curso.",
    summary:
      "The notice, court forms, and timeline of a California unlawful detainer — and the errors that restart the clock.",
    summaryEs:
      "El aviso, los formularios judiciales y los plazos de un desalojo en California — y los errores que reinician el reloj.",
    relatedServiceId: "eviction-landlord",
    published: "2026-07-08",
    intro:
      "Evicting a tenant in California means following the unlawful detainer process exactly — the rules are strict, and a single mistake in the notice or paperwork can force you to start over. This guide explains the general steps. It's general information, not legal advice; we prepare the notices and court forms at your direction.",
    introEs:
      "Desalojar a un inquilino en California significa seguir el proceso de unlawful detainer exactamente — las reglas son estrictas, y un solo error en el aviso o los trámites puede obligarle a empezar de nuevo. Esta guía explica los pasos generales. Es información general, no asesoría legal; preparamos los avisos y formularios judiciales según sus instrucciones.",
    sections: [
      {
        heading: "1. Serve the correct written notice",
        headingEs: "1. Entregue el aviso escrito correcto",
        body: [
          "Almost every eviction starts with a written notice. The type depends on the reason — for example, a 3-Day Notice to Pay Rent or Quit for unpaid rent, or a 30- or 60-day notice to end certain tenancies.",
          "The notice has to state the right amount, dates, and language, and be served correctly. Getting this wrong is the single most common reason evictions fail.",
        ],
        bodyEs: [
          "Casi todo desalojo comienza con un aviso escrito. El tipo depende de la razón — por ejemplo, un Aviso de 3 días para Pagar la Renta o Desalojar por renta no pagada, o un aviso de 30 o 60 días para terminar ciertos arrendamientos.",
          "El aviso debe indicar la cantidad, las fechas y el lenguaje correctos, y ser entregado correctamente. Hacer esto mal es la razón más común por la que fallan los desalojos.",
        ],
      },
      {
        heading: "2. File the unlawful detainer lawsuit",
        headingEs: "2. Presente la demanda de unlawful detainer",
        body: [
          "If the tenant doesn't comply with the notice, the next step is filing an unlawful detainer complaint (form UD-100) and summons with the superior court, along with a copy of the notice and lease.",
          "This officially begins the court case. Because unlawful detainer moves faster than most lawsuits, accurate, complete forms matter.",
        ],
        bodyEs: [
          "Si el inquilino no cumple con el aviso, el siguiente paso es presentar una demanda de unlawful detainer (formulario UD-100) y citación ante el tribunal superior, junto con una copia del aviso y el contrato de arrendamiento.",
          "Esto comienza oficialmente el caso judicial. Como el unlawful detainer avanza más rápido que la mayoría de las demandas, los formularios correctos y completos importan.",
        ],
      },
      {
        heading: "3. Serve the tenant and await a response",
        headingEs: "3. Notifique al inquilino y espere una respuesta",
        body: [
          "The tenant must be served with the complaint and summons. They then have a limited number of days to respond in writing — 10 court days under current California law.",
          "If the tenant doesn't respond in time, you may be able to request a default judgment. If they do respond, the case proceeds to a hearing.",
        ],
        bodyEs: [
          "El inquilino debe ser notificado con la demanda y la citación. Luego tiene un número limitado de días para responder por escrito — 10 días hábiles judiciales bajo la ley actual de California.",
          "Si el inquilino no responde a tiempo, es posible que pueda solicitar una sentencia en rebeldía. Si responde, el caso avanza a una audiencia.",
        ],
      },
      {
        heading: "4. The hearing and judgment",
        headingEs: "4. La audiencia y la sentencia",
        body: [
          "At the hearing, both sides present their case and the judge decides. If the landlord prevails, the court issues a judgment for possession.",
          "Only the sheriff can carry out a lockout — a landlord may never remove a tenant or their belongings personally.",
        ],
        bodyEs: [
          "En la audiencia, ambas partes presentan su caso y el juez decide. Si el propietario gana, el tribunal emite una sentencia de posesión.",
          "Solo el alguacil (sheriff) puede llevar a cabo un desalojo físico — un propietario nunca puede sacar a un inquilino o sus pertenencias personalmente.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does a California eviction take?",
        qEs: "¿Cuánto tarda un desalojo en California?",
        a: "An uncontested unlawful detainer often resolves in roughly 30–45 days, but a defective notice or paperwork error can add weeks or restart the process. Correct documents are the biggest factor you control.",
        aEs: "Un unlawful detainer sin oposición a menudo se resuelve en aproximadamente 30 a 45 días, pero un aviso defectuoso o un error de papeleo puede agregar semanas o reiniciar el proceso. Los documentos correctos son el factor más importante que usted controla.",
      },
      {
        q: "Can I change the locks or shut off utilities instead?",
        qEs: "¿Puedo cambiar las cerraduras o cortar los servicios en su lugar?",
        a: "No. 'Self-help' evictions — changing locks, removing belongings, or shutting off utilities — are illegal in California and can expose a landlord to penalties. The unlawful detainer court process is the lawful path.",
        aEs: "No. Los desalojos por 'mano propia' — cambiar cerraduras, quitar pertenencias o cortar servicios — son ilegales en California y pueden exponer al propietario a sanciones. El proceso judicial de unlawful detainer es la vía legal.",
      },
    ],
  },
  {
    slug: "how-to-respond-to-an-eviction-california",
    title: "How to Respond to an Eviction in California (Tenants)",
    titleEs: "Cómo Responder a un Desalojo en California (Inquilinos)",
    description:
      "Served with an unlawful detainer in California? Here's the response deadline, the Answer (UD-105), fee waivers, and what happens next — in plain English.",
    descriptionEs:
      "¿Le notificaron un desalojo (unlawful detainer) en California? Aquí está el plazo de respuesta, la Respuesta (UD-105), las exenciones de tarifas y qué sigue — en términos sencillos.",
    summary:
      "The deadline, the Answer form, and the steps to respond to a California eviction before you lose by default.",
    summaryEs:
      "El plazo, el formulario de Respuesta y los pasos para responder a un desalojo en California antes de perder por rebeldía.",
    relatedServiceId: "eviction-tenant",
    published: "2026-12-19",
    intro:
      "If you've been served with an eviction lawsuit (an unlawful detainer) in California, the most important thing to know is that you have a short, strict deadline to respond — and missing it can let the landlord win automatically. This guide explains the general process so you know what to do. It's general information, not legal advice; we prepare your response documents at your direction and are not attorneys.",
    introEs:
      "Si le han notificado una demanda de desalojo (un unlawful detainer) en California, lo más importante que debe saber es que tiene un plazo corto y estricto para responder — y perderlo puede permitir que el propietario gane automáticamente. Esta guía explica el proceso general para que sepa qué hacer. Es información general, no asesoría legal; preparamos sus documentos de respuesta según sus instrucciones y no somos abogados.",
    sections: [
      {
        heading: "1. Act fast — you have a strict deadline",
        headingEs: "1. Actúe rápido — tiene un plazo estricto",
        body: [
          "Under California law (AB 2347, effective January 1, 2025), a tenant who is personally served with an unlawful detainer generally has 10 court days to file a response. Court days don't count weekends or court holidays, and the clock starts the day after you're served.",
          "If you were served by mail or by posting-and-mailing, you may get additional time. Either way, don't wait — if you miss the deadline the landlord can ask the court to rule against you by default.",
        ],
        bodyEs: [
          "Bajo la ley de California (AB 2347, vigente el 1 de enero de 2025), un inquilino notificado en persona con un unlawful detainer generalmente tiene 10 días hábiles judiciales para presentar una respuesta. Los días hábiles judiciales no cuentan fines de semana ni días festivos del tribunal, y el plazo empieza el día después de la notificación.",
          "Si le notificaron por correo o por fijación-y-correo, puede recibir tiempo adicional. De cualquier manera, no espere — si pierde el plazo, el propietario puede pedir al tribunal que falle en su contra por rebeldía.",
        ],
      },
      {
        heading: "2. File the right response — usually an Answer (UD-105)",
        headingEs: "2. Presente la respuesta correcta — normalmente una Respuesta (UD-105)",
        body: [
          "The most common response is the Answer — Unlawful Detainer (form UD-105), which responds to the landlord's complaint and preserves your right to a trial. There are other responses in some situations, such as a motion to quash service.",
          "The Answer is where you state your side and any defenses. We prepare it from the facts you give us — we can't tell you which defenses to raise, but we make sure the form is complete and correctly filed for the court.",
        ],
        bodyEs: [
          "La respuesta más común es la Respuesta — Desalojo (formulario UD-105), que responde a la demanda del propietario y preserva su derecho a un juicio. Hay otras respuestas en algunas situaciones, como una moción para anular la notificación.",
          "La Respuesta es donde usted expone su versión y cualquier defensa. La preparamos con los hechos que nos dé — no podemos decirle qué defensas presentar, pero nos aseguramos de que el formulario esté completo y presentado correctamente para el tribunal.",
        ],
      },
      {
        heading: "3. Ask for a fee waiver if you can't afford the filing fee",
        headingEs: "3. Pida una exención de tarifas si no puede pagar la presentación",
        body: [
          "There's a court filing fee to file your Answer, but California offers a fee waiver (Request to Waive Court Fees, form FW-001) for people who qualify based on income. The filing fee should never be the reason you can't respond in time.",
          "We can prepare the fee-waiver request together with your Answer so you can file everything at once.",
        ],
        bodyEs: [
          "Hay una tarifa de presentación para presentar su Respuesta, pero California ofrece una exención de tarifas (Solicitud de Exención de Tarifas Judiciales, formulario FW-001) para personas que califican según sus ingresos. La tarifa de presentación nunca debería ser la razón por la que no pueda responder a tiempo.",
          "Podemos preparar la solicitud de exención de tarifas junto con su Respuesta para que pueda presentar todo a la vez.",
        ],
      },
      {
        heading: "4. What happens after you file",
        headingEs: "4. Qué sucede después de presentar",
        body: [
          "Once you file an Answer, the case is set for trial quickly — unlawful detainer moves fast. You'll want to gather your lease, payment records, photos, and any written communications with your landlord to bring with you.",
          "We prepare your documents; you file them, appear at any hearing, and present your own case. We're not attorneys and don't represent you in court — if your case is complex, we can point you toward a licensed attorney.",
        ],
        bodyEs: [
          "Una vez que presenta una Respuesta, el caso se programa para juicio rápidamente — el unlawful detainer avanza rápido. Conviene reunir su contrato de arrendamiento, registros de pagos, fotos y cualquier comunicación escrita con su arrendador para llevar consigo.",
          "Preparamos sus documentos; usted los presenta, comparece a cualquier audiencia y presenta su propio caso. No somos abogados y no le representamos en el tribunal — si su caso es complejo, podemos orientarle hacia un abogado con licencia.",
        ],
      },
    ],
    faqs: [
      {
        q: "What happens if I miss the response deadline?",
        qEs: "¿Qué pasa si pierdo el plazo de respuesta?",
        a: "The landlord can ask the court for a default judgment, which can lead to a writ of possession and a sheriff lockout — often without you ever being heard. If a default was already entered, you may be able to ask the court to set it aside, but it's far better to respond on time. Contact us the moment you're served.",
        aEs: "El propietario puede pedir al tribunal un fallo en rebeldía, que puede llevar a una orden de posesión y un desalojo por el alguacil — a menudo sin que usted sea escuchado. Si ya se dictó un fallo en rebeldía, es posible que pueda pedir al tribunal que lo anule, pero es mucho mejor responder a tiempo. Contáctenos en cuanto le notifiquen.",
      },
      {
        q: "Can you tell me what defense to use or represent me in court?",
        qEs: "¿Pueden decirme qué defensa usar o representarme en el tribunal?",
        a: "No. We are Registered Legal Document Assistants, not attorneys — we don't give legal advice, choose your defenses, or appear in court for you. We prepare your response documents accurately at your direction so you can file and appear yourself. If you need legal advice, we can refer you to a licensed attorney.",
        aEs: "No. Somos Asistentes Legales Registrados, no abogados — no damos asesoría legal, no elegimos sus defensas ni comparecemos en el tribunal por usted. Preparamos sus documentos de respuesta con precisión según sus instrucciones para que usted pueda presentar y comparecer por su cuenta. Si necesita asesoría legal, podemos referirle a un abogado con licencia.",
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function localizedGuide<
  K extends "title" | "description" | "summary" | "intro",
>(guide: Guide, field: K, lang: Language): string {
  if (lang === "es") {
    const es = guide[`${field}Es` as keyof Guide];
    if (typeof es === "string" && es.length > 0) return es;
  }
  return guide[field] as string;
}
