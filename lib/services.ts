import { Home, ShieldCheck, type LucideIcon } from "lucide-react";
import type { Language } from "./translations";

// Per-service FAQs rendered on the service detail page and emitted as FAQPage
// JSON-LD — Google requires the visible content to match the schema, so both
// read from this one source.
export type ServiceFaq = {
  q: string;
  qEs: string;
  a: string;
  aEs: string;
};

export type Service = {
  id: string;
  slug: string;
  title: string;
  titleEs: string;
  short: string;
  shortEs: string;
  icon: LucideIcon;
  what: string;
  whatEs: string;
  documents: string;
  documentsEs: string;
  who: string;
  whoEs: string;
  faqs?: ServiceFaq[];
};

// Eviction-only site: we prepare California unlawful detainer paperwork for
// BOTH sides — landlords bringing an eviction and tenants who have been served
// and must respond on a strict deadline. Two services keep the two very
// different audiences, searches, and ad landing pages cleanly separated.
export const SERVICES: Service[] = [
  {
    id: "eviction-landlord",
    slug: "landlord-eviction",
    title: "Landlord Eviction (Unlawful Detainer) Paperwork",
    titleEs: "Trámites de Desalojo para Propietarios (Unlawful Detainer)",
    short:
      "3-Day Notices, UD-100, UD-105, Proof of Service, and the full unlawful detainer packet.",
    shortEs:
      "Avisos de 3 días, UD-100, UD-105, Prueba de Notificación y el paquete completo de desalojo.",
    icon: Home,
    what:
      "Document preparation for California landlords who need eviction paperwork prepared accurately and on time.",
    whatEs:
      "Preparación de documentos para propietarios en California que necesitan trámites de desalojo preparados con precisión y a tiempo.",
    documents:
      "3-Day Notice to Pay or Quit, 30/60-Day Notices, UD-100 Complaint, UD-105 Summons, Proof of Service, Request for Entry of Default, and Writ of Possession.",
    documentsEs:
      "Aviso de 3 días para Pagar o Desalojar, Avisos de 30/60 días, Demanda UD-100, Citación UD-105, Prueba de Notificación, Solicitud de Fallo en Rebeldía y Orden de Posesión (Writ of Possession).",
    who: "For landlords who need eviction paperwork prepared correctly.",
    whoEs:
      "Para propietarios que necesitan trámites de desalojo preparados correctamente.",
    faqs: [
      {
        q: "How do I start an eviction in California?",
        qEs: "¿Cómo inicio un desalojo en California?",
        a: "It starts with serving the correct written notice (for example, a 3-Day Notice to Pay or Quit), and if the tenant doesn't comply, filing an unlawful detainer case. We prepare the notice and the court forms at your direction — getting them exactly right matters, because a single error can force you to restart the whole process.",
        aEs: "Comienza con la entrega del aviso escrito correcto (por ejemplo, un Aviso de 3 días para Pagar o Desalojar), y si el inquilino no cumple, presentando un caso de desalojo (unlawful detainer). Preparamos el aviso y los formularios judiciales según sus instrucciones — hacerlos exactamente bien es importante, porque un solo error puede obligarle a reiniciar todo el proceso.",
      },
      {
        q: "How long does an eviction take?",
        qEs: "¿Cuánto tarda un desalojo?",
        a: "An uncontested California unlawful detainer often resolves in roughly 30–45 days, but a mistake in the notice or paperwork can add weeks or restart the clock. Correct documents are the single biggest thing you control — which is what we prepare.",
        aEs: "Un desalojo sin oposición en California a menudo se resuelve en aproximadamente 30 a 45 días, pero un error en el aviso o los trámites puede agregar semanas o reiniciar el reloj. Los documentos correctos son lo más importante que usted controla — que es lo que preparamos.",
      },
      {
        q: "Do you serve the tenant or go to court for me?",
        qEs: "¿Notifican al inquilino o van al tribunal por mí?",
        a: "No. We prepare the documents; you file them and arrange service as required. We are not attorneys and don't provide legal representation — but we make sure every form is complete and correctly formatted for the court.",
        aEs: "No. Preparamos los documentos; usted los presenta y coordina la notificación según se requiera. No somos abogados y no brindamos representación legal — pero nos aseguramos de que cada formulario esté completo y con el formato correcto para el tribunal.",
      },
      {
        q: "How much does eviction paperwork cost?",
        qEs: "¿Cuánto cuestan los trámites de desalojo?",
        a: "A flat document-preparation fee, quoted up front after your free intake — a fraction of attorney rates, separate from the court's filing fee. If you have a time-sensitive situation, tell us and we'll prioritize it.",
        aEs: "Una tarifa fija de preparación de documentos, cotizada por adelantado después de su consulta gratuita — una fracción de las tarifas de un abogado, separada de la tarifa de presentación del tribunal. Si tiene una situación urgente, indíquenoslo y le daremos prioridad.",
      },
    ],
  },
  {
    id: "eviction-tenant",
    slug: "tenant-eviction",
    title: "Tenant Eviction Response Paperwork",
    titleEs: "Trámites de Respuesta al Desalojo para Inquilinos",
    short:
      "Served with an eviction? Respond on time — Answer (UD-105), fee waivers, and related response forms.",
    shortEs:
      "¿Le notificaron un desalojo? Responda a tiempo — Respuesta (UD-105), exención de tarifas y formularios relacionados.",
    icon: ShieldCheck,
    what:
      "Document preparation for California tenants who have been served with an unlawful detainer and need to file a timely response.",
    whatEs:
      "Preparación de documentos para inquilinos en California que han sido notificados con un desalojo (unlawful detainer) y necesitan presentar una respuesta a tiempo.",
    documents:
      "Answer — Unlawful Detainer (UD-105), Request to Waive Court Fees (FW-001), Request to Set Aside Default, Prejudgment Claim of Right to Possession response, and related response forms.",
    documentsEs:
      "Respuesta — Desalojo (UD-105), Solicitud de Exención de Tarifas Judiciales (FW-001), Solicitud para Anular un Fallo en Rebeldía, respuesta al Reclamo de Derecho de Posesión y formularios relacionados.",
    who: "For tenants who need to respond to an unlawful detainer on a strict deadline.",
    whoEs:
      "Para inquilinos que necesitan responder a un desalojo (unlawful detainer) en un plazo estricto.",
    faqs: [
      {
        q: "I was served with an eviction lawsuit — how long do I have to respond?",
        qEs: "Me notificaron una demanda de desalojo — ¿cuánto tiempo tengo para responder?",
        a: "Under California law (AB 2347, effective January 1, 2025), a tenant personally served with an unlawful detainer generally has 10 court days to file a response — court days don't count weekends or court holidays, and the clock starts the day after you're served. Being served by mail or posting can add time. The deadline is strict: miss it and the landlord can ask the court to rule against you by default. We prepare your response right away at your direction.",
        aEs: "Bajo la ley de California (AB 2347, vigente el 1 de enero de 2025), un inquilino notificado en persona con un desalojo generalmente tiene 10 días hábiles judiciales para presentar una respuesta — los días hábiles judiciales no cuentan fines de semana ni días festivos del tribunal, y el plazo empieza el día después de la notificación. La notificación por correo o por fijación puede agregar tiempo. El plazo es estricto: si lo pierde, el propietario puede pedir al tribunal que falle en su contra por rebeldía. Preparamos su respuesta de inmediato según sus instrucciones.",
      },
      {
        q: "What is an Answer (UD-105) and why does it matter?",
        qEs: "¿Qué es una Respuesta (UD-105) y por qué importa?",
        a: "The Answer is the official court form that responds to the landlord's complaint and preserves your right to a hearing. Without a timely response on file, the court can enter a default and the case can be decided without you. We prepare the Answer and the forms that go with it from your account of the facts — you decide what it says.",
        aEs: "La Respuesta es el formulario judicial oficial que responde a la demanda del propietario y preserva su derecho a una audiencia. Sin una respuesta presentada a tiempo, el tribunal puede dictar un fallo en rebeldía y el caso puede decidirse sin usted. Preparamos la Respuesta y los formularios que la acompañan según su relato de los hechos — usted decide qué dice.",
      },
      {
        q: "Can you help if I can't afford the court filing fee?",
        qEs: "¿Pueden ayudar si no puedo pagar la tarifa de presentación del tribunal?",
        a: "Yes. California has a fee waiver (Request to Waive Court Fees, form FW-001) for people who qualify based on income. We prepare that request along with your response so the filing fee isn't what keeps you from answering in time.",
        aEs: "Sí. California tiene una exención de tarifas (Solicitud de Exención de Tarifas Judiciales, formulario FW-001) para personas que califican según sus ingresos. Preparamos esa solicitud junto con su respuesta para que la tarifa de presentación no sea lo que le impida responder a tiempo.",
      },
      {
        q: "Do you represent me in court or tell me what to argue?",
        qEs: "¿Me representan en el tribunal o me dicen qué argumentar?",
        a: "No. We are Registered Legal Document Assistants, not attorneys — we don't provide legal advice or representation and we can't tell you what defense to raise. We prepare your response documents at your direction, complete and correctly formatted, and you file them and appear yourself. If your case needs a lawyer, we can point you toward one.",
        aEs: "No. Somos Asistentes Legales Registrados, no abogados — no brindamos asesoría legal ni representación y no podemos decirle qué defensa presentar. Preparamos sus documentos de respuesta según sus instrucciones, completos y con el formato correcto, y usted los presenta y comparece por su cuenta. Si su caso necesita un abogado, podemos orientarle hacia uno.",
      },
    ],
  },
];

// Curated homepage grid — the two eviction audiences lead the page.
const HOMEPAGE_IDS = ["eviction-landlord", "eviction-tenant"];
export const HOMEPAGE_SERVICES = HOMEPAGE_IDS.map(
  (id) => SERVICES.find((s) => s.id === id)!,
);

// The specific document types we prepare on each side of an eviction. Shown on
// the services page below the featured services and surfaced in the site's
// structured data (knowsAbout) — captures long-tail search interest for
// individual forms without implying we do anything beyond eviction paperwork.
export type ServiceCategory = {
  title: string;
  titleEs: string;
  items: string[];
  itemsEs: string[];
};

export const ADDITIONAL_SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    title: "Landlord Eviction Documents",
    titleEs: "Documentos de Desalojo para Propietarios",
    items: [
      "3-Day Notice to Pay or Quit",
      "3-Day Notice to Cure or Quit",
      "30-Day & 60-Day Notices",
      "Unlawful Detainer Complaint (UD-100)",
      "Summons — Unlawful Detainer (UD-105)",
      "Proof of Service",
      "Request for Entry of Default",
      "Writ of Possession",
    ],
    itemsEs: [
      "Aviso de 3 días para Pagar o Desalojar",
      "Aviso de 3 días para Remediar o Desalojar",
      "Avisos de 30 y 60 días",
      "Demanda de Desalojo (UD-100)",
      "Citación — Desalojo (UD-105)",
      "Prueba de Notificación",
      "Solicitud de Fallo en Rebeldía",
      "Orden de Posesión (Writ of Possession)",
    ],
  },
  {
    title: "Tenant Eviction Documents",
    titleEs: "Documentos de Respuesta para Inquilinos",
    items: [
      "Answer — Unlawful Detainer (UD-105)",
      "Request to Waive Court Fees (FW-001)",
      "Request to Set Aside Default",
      "Prejudgment Claim of Right to Possession response",
      "Proof of Service of the response",
      "Stipulation / move-out agreement paperwork",
    ],
    itemsEs: [
      "Respuesta — Desalojo (UD-105)",
      "Solicitud de Exención de Tarifas Judiciales (FW-001)",
      "Solicitud para Anular un Fallo en Rebeldía",
      "Respuesta al Reclamo de Derecho de Posesión",
      "Prueba de Notificación de la respuesta",
      "Documentos de estipulación / acuerdo de desalojo",
    ],
  },
];

// Resolve a localized category (title + items), falling back to English.
export function localizedCategory(
  cat: ServiceCategory,
  lang: Language,
): { title: string; items: string[] } {
  if (lang === "es") {
    return {
      title: cat.titleEs || cat.title,
      items: cat.itemsEs.length > 0 ? cat.itemsEs : cat.items,
    };
  }
  return { title: cat.title, items: cat.items };
}

// Resolve a localized field on a Service. Falls back to the English value
// if the Spanish field is missing.
export function localized<K extends "title" | "short" | "what" | "documents" | "who">(
  service: Service,
  field: K,
  lang: Language,
): string {
  if (lang === "es") {
    const esKey = `${field}Es` as `${K}Es`;
    return (service[esKey] as string) || service[field];
  }
  return service[field];
}
