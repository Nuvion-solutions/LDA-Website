// Personalized document checklists shown on the intake success page and the
// service pages — one per eviction side, plus a generic fallback.

import type { Language } from "./translations";

export type ServiceChecklist = {
  title: string;
  intro: string;
  items: string[];
  note: string;
  titleEs: string;
  introEs: string;
  itemsEs: string[];
  noteEs: string;
};

export const SERVICE_CHECKLISTS: Record<string, ServiceChecklist> = {
  "Landlord Eviction (Unlawful Detainer) Paperwork": {
    title: "Documents to Gather for Your Eviction Paperwork",
    intro: "Please have the following available when we follow up:",
    items: [
      "Copy of the current lease or rental agreement",
      "Tenant's full legal name(s) as they appear on the lease",
      "Full address of the rental property",
      "Record of rent payments (or non-payments)",
      "Copy of any notice(s) already served to the tenant",
      "Date(s) the notice(s) were served and how they were served",
      "Any written communications with the tenant about the issue",
    ],
    note:
      "If you've already served a notice, bring a copy — the date and method of service are important for the paperwork.",
    titleEs: "Documentos a Reunir para Sus Trámites de Desalojo",
    introEs:
      "Por favor tenga disponible lo siguiente cuando le contactemos:",
    itemsEs: [
      "Copia del contrato de arrendamiento actual",
      "Nombre(s) legal(es) completo(s) del inquilino tal como aparecen en el contrato",
      "Dirección completa de la propiedad en alquiler",
      "Registro de pagos de alquiler (o impagos)",
      "Copia de cualquier aviso ya entregado al inquilino",
      "Fecha(s) en que se entregaron los avisos y cómo se entregaron",
      "Cualquier comunicación escrita con el inquilino sobre el problema",
    ],
    noteEs:
      "Si ya entregó un aviso, traiga una copia — la fecha y el método de entrega son importantes para los trámites.",
  },
  "Tenant Eviction Response Paperwork": {
    title: "What to Gather to Respond to Your Eviction",
    intro:
      "Time matters — have these ready so we can prepare your response right away:",
    items: [
      "The Summons and Complaint you were served (every page)",
      "The date you were served and how (in person, mail, or posted)",
      "Any notice you received before the lawsuit (e.g. a 3-day notice)",
      "Your lease or rental agreement, if you have one",
      "Records of rent payments or communications with your landlord",
      "The court name and case number from the paperwork",
    ],
    note:
      "In California you generally have only 10 court days to respond after being served — contact us as soon as possible so we can prepare your Answer before the deadline. We prepare the documents at your direction; we are not attorneys.",
    titleEs: "Qué Reunir para Responder a Su Desalojo",
    introEs:
      "El tiempo importa — tenga esto listo para que podamos preparar su respuesta de inmediato:",
    itemsEs: [
      "La Citación y Demanda que le entregaron (todas las páginas)",
      "La fecha en que le notificaron y cómo (en persona, correo o fijación)",
      "Cualquier aviso que recibió antes de la demanda (p. ej. un aviso de 3 días)",
      "Su contrato de arrendamiento, si lo tiene",
      "Registros de pagos de alquiler o comunicaciones con su arrendador",
      "El nombre de la corte y el número de caso que aparecen en los documentos",
    ],
    noteEs:
      "En California generalmente tiene solo 10 días hábiles judiciales para responder después de ser notificado — contáctenos lo antes posible para preparar su Respuesta antes del plazo. Preparamos los documentos según sus instrucciones; no somos abogados.",
  },
  default: {
    title: "Documents to Gather",
    intro: "While we review your intake, start gathering:",
    items: [
      "Valid government-issued photo ID",
      "Any existing documents related to your matter",
      "Dates and details relevant to your situation",
      "Contact information for any other parties involved",
    ],
    note:
      "We'll follow up within 1 business day with specific requirements for your documents.",
    titleEs: "Documentos a Reunir",
    introEs: "Mientras revisamos su solicitud, comience a reunir:",
    itemsEs: [
      "Identificación con foto válida emitida por el gobierno",
      "Cualquier documento existente relacionado con su asunto",
      "Fechas y detalles relevantes a su situación",
      "Información de contacto de otras partes involucradas",
    ],
    noteEs:
      "Le contactaremos dentro de 1 día hábil con los requisitos específicos para sus documentos.",
  },
};

// Localized checklist accessors — fall back to English if Spanish missing.
export function checklistTitle(
  c: ServiceChecklist,
  lang: Language,
): string {
  return lang === "es" ? c.titleEs || c.title : c.title;
}

export function checklistIntro(
  c: ServiceChecklist,
  lang: Language,
): string {
  return lang === "es" ? c.introEs || c.intro : c.intro;
}

export function checklistItems(
  c: ServiceChecklist,
  lang: Language,
): string[] {
  return lang === "es" ? c.itemsEs || c.items : c.items;
}

export function checklistNote(
  c: ServiceChecklist,
  lang: Language,
): string {
  return lang === "es" ? c.noteEs || c.note : c.note;
}
