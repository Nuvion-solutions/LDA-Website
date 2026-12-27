// County / service-area landing pages. Each county carries genuinely distinct
// content — its own superior court, county seat, cities served, the services
// most relevant locally, and county-specific FAQs — so these read as useful
// local pages rather than near-duplicate "doorway" pages. Bilingual to match
// the rest of the site.

import type { Language } from "./translations";

export type CountyFaq = {
  q: string;
  a: string;
  qEs: string;
  aEs: string;
};

export type County = {
  slug: string; // e.g. "sonoma"
  name: string; // e.g. "Sonoma" — rendered as "{name} County"
  nameEs: string;
  seat: string; // county seat / court city
  court: string; // superior court name (same in both languages)
  cities: string[]; // main cities served (proper nouns; unchanged in ES)
  // Featured services for this county, by service id (see lib/services.ts).
  topServiceIds: string[];
  intro: string;
  introEs: string;
  local: string; // county-specific context (court, filings, local angle)
  localEs: string;
  faqs: CountyFaq[];
};

export const COUNTIES: County[] = [
  {
    slug: "sonoma",
    name: "Sonoma",
    nameEs: "Sonoma",
    seat: "Santa Rosa",
    court: "Superior Court of California, County of Sonoma",
    cities: [
      "Santa Rosa",
      "Petaluma",
      "Rohnert Park",
      "Windsor",
      "Healdsburg",
      "Sonoma",
      "Sebastopol",
      "Cloverdale",
    ],
    topServiceIds: ["eviction-landlord", "eviction-tenant"],
    intro:
      "Sonoma County is our home. As a Registered Legal Document Assistant (LDA #87) based here, we prepare California eviction (unlawful detainer) paperwork for both landlords and tenants across Santa Rosa, Petaluma, and communities countywide — accurately, affordably, and at your direction.",
    introEs:
      "El Condado de Sonoma es nuestra sede. Como Asistente Legal Registrado (LDA #87) con base aquí, preparamos trámites de desalojo (unlawful detainer) en California tanto para propietarios como para inquilinos en Santa Rosa, Petaluma y comunidades de todo el condado — con precisión, a precio accesible y según sus instrucciones.",
    local:
      "Unlawful detainer (eviction) cases for Sonoma County are filed at the Superior Court of California, County of Sonoma, in Santa Rosa. For landlords, we prepare the required notices, the UD-100 complaint, and the summons; for tenants who've been served, we prepare the Answer (UD-105) and fee-waiver forms — all formatted correctly for that court. Eviction deadlines are strict on both sides, so getting the paperwork right the first time is what keeps your case from stalling or restarting.",
    localEs:
      "Los casos de desalojo (unlawful detainer) del Condado de Sonoma se presentan ante el Tribunal Superior de California, Condado de Sonoma, en Santa Rosa. Para propietarios, preparamos los avisos requeridos, la demanda UD-100 y la citación; para inquilinos que han sido notificados, preparamos la Respuesta (UD-105) y los formularios de exención de tarifas — todo con el formato correcto para ese tribunal. Los plazos de desalojo son estrictos para ambas partes, así que preparar los trámites bien desde el principio es lo que evita que su caso se detenga o se reinicie.",
    faqs: [
      {
        q: "Where do I file an eviction case in Sonoma County?",
        qEs: "¿Dónde presento un caso de desalojo en el Condado de Sonoma?",
        a: "Unlawful detainer cases are filed at the Superior Court of California, County of Sonoma, in Santa Rosa. We prepare your documents correctly for that court; you review, sign, and file them (or file online where the court allows it).",
        aEs: "Los casos de desalojo (unlawful detainer) se presentan en el Tribunal Superior de California, Condado de Sonoma, en Santa Rosa. Preparamos sus documentos correctamente para ese tribunal; usted los revisa, firma y presenta (o los presenta en línea donde el tribunal lo permita).",
      },
      {
        q: "Do you help both landlords and tenants in Sonoma County?",
        qEs: "¿Ayudan tanto a propietarios como a inquilinos en el Condado de Sonoma?",
        a: "Yes — we prepare eviction paperwork for landlords filing a case and for tenants who've been served and need to respond on time, anywhere from Santa Rosa to Cloverdale. We prepare documents at your direction; we are not attorneys and don't represent either side. Remote service is available, so you don't have to come to us.",
        aEs: "Sí — preparamos trámites de desalojo para propietarios que presentan un caso y para inquilinos que han sido notificados y necesitan responder a tiempo, desde Santa Rosa hasta Cloverdale. Preparamos los documentos según sus instrucciones; no somos abogados y no representamos a ninguna de las partes. El servicio remoto está disponible, así que no tiene que venir a nuestra oficina.",
      },
    ],
  },
  {
    slug: "marin",
    name: "Marin",
    nameEs: "Marin",
    seat: "San Rafael",
    court: "Superior Court of California, County of Marin",
    cities: [
      "San Rafael",
      "Novato",
      "Mill Valley",
      "San Anselmo",
      "Larkspur",
      "Corte Madera",
      "Sausalito",
      "Tiburon",
    ],
    topServiceIds: ["eviction-landlord", "eviction-tenant"],
    intro:
      "We prepare California eviction (unlawful detainer) paperwork for Marin County — from San Rafael and Novato to Mill Valley and Tiburon — for landlords bringing a case and for tenants who've been served and need to respond. Accurate, court-ready documents at a fraction of law-firm cost.",
    introEs:
      "Preparamos trámites de desalojo (unlawful detainer) en California para el Condado de Marin — desde San Rafael y Novato hasta Mill Valley y Tiburon — para propietarios que presentan un caso y para inquilinos que han sido notificados y necesitan responder. Documentos listos para el tribunal por una fracción del costo de un bufete.",
    local:
      "Marin County unlawful detainer cases are filed at the Superior Court of California, County of Marin, at the Civic Center in San Rafael. For landlords, we prepare the required notices and the unlawful detainer complaint; for tenants, we prepare the Answer (UD-105) and a fee-waiver request if you qualify. A single error in an eviction notice or a missed tenant response deadline can change the outcome, so we make sure the paperwork is complete and correctly formatted the first time.",
    localEs:
      "Los casos de desalojo (unlawful detainer) del Condado de Marin se presentan ante el Tribunal Superior de California, Condado de Marin, en el Civic Center de San Rafael. Para propietarios, preparamos los avisos requeridos y la demanda de desalojo; para inquilinos, preparamos la Respuesta (UD-105) y una solicitud de exención de tarifas si califica. Un solo error en un aviso de desalojo o un plazo de respuesta vencido puede cambiar el resultado, así que nos aseguramos de que los trámites estén completos y con el formato correcto desde el principio.",
    faqs: [
      {
        q: "Where are Marin County eviction cases heard?",
        qEs: "¿Dónde se atienden los casos de desalojo del Condado de Marin?",
        a: "At the Superior Court of California, County of Marin, at the Civic Center in San Rafael. We prepare the landlord or tenant paperwork correctly for that court; you review, sign, and file it.",
        aEs: "En el Tribunal Superior de California, Condado de Marin, en el Civic Center de San Rafael. Preparamos los trámites del propietario o del inquilino correctamente para ese tribunal; usted los revisa, firma y presenta.",
      },
      {
        q: "I'm a Marin tenant who was just served — how fast do I need to act?",
        qEs: "Soy inquilino en Marin y me acaban de notificar — ¿qué tan rápido debo actuar?",
        a: "Quickly. Under California law a tenant generally has 10 court days to respond after being personally served with an unlawful detainer — weekends and court holidays don't count, and missing the deadline can let the landlord win by default. Contact us as soon as you're served and we'll prepare your response at your direction.",
        aEs: "Rápido. Bajo la ley de California, un inquilino generalmente tiene 10 días hábiles judiciales para responder después de ser notificado en persona con un desalojo — los fines de semana y días festivos del tribunal no cuentan, y perder el plazo puede permitir que el propietario gane por rebeldía. Contáctenos tan pronto como le notifiquen y prepararemos su respuesta según sus instrucciones.",
      },
    ],
  },
  {
    slug: "napa",
    name: "Napa",
    nameEs: "Napa",
    seat: "Napa",
    court: "Superior Court of California, County of Napa",
    cities: [
      "Napa",
      "American Canyon",
      "St. Helena",
      "Calistoga",
      "Yountville",
    ],
    topServiceIds: ["eviction-landlord", "eviction-tenant"],
    intro:
      "We prepare California eviction (unlawful detainer) paperwork for Napa County — the city of Napa, American Canyon, St. Helena, Calistoga, and Yountville — for both landlords and tenants. We serve the county's English- and Spanish-speaking communities alike, in the language you're most comfortable with.",
    introEs:
      "Preparamos trámites de desalojo (unlawful detainer) en California para el Condado de Napa — la ciudad de Napa, American Canyon, St. Helena, Calistoga y Yountville — tanto para propietarios como para inquilinos. Servimos por igual a las comunidades de habla inglesa y española del condado, en el idioma con el que se sienta más cómodo.",
    local:
      "Napa County unlawful detainer cases are filed at the Superior Court of California, County of Napa, in the city of Napa. The county's active rental market means eviction paperwork comes up often on both sides — we prepare the landlord's notices and complaint as well as the tenant's Answer (UD-105) and fee-waiver forms, and everything is available in Spanish.",
    localEs:
      "Los casos de desalojo (unlawful detainer) del Condado de Napa se presentan ante el Tribunal Superior de California, Condado de Napa, en la ciudad de Napa. El activo mercado de alquiler del condado hace que los trámites de desalojo surjan a menudo en ambas partes — preparamos los avisos y la demanda del propietario, así como la Respuesta (UD-105) y los formularios de exención de tarifas del inquilino, y todo está disponible en español.",
    faqs: [
      {
        q: "¿Ofrecen servicio en español en el Condado de Napa?",
        qEs: "¿Ofrecen servicio en español en el Condado de Napa?",
        a: "Yes — we prepare eviction documents and communicate in both English and Spanish. Our full intake, service pages, and follow-up are available in Spanish for Napa County clients.",
        aEs: "Sí — preparamos documentos de desalojo y nos comunicamos en inglés y español. Nuestro formulario completo, las páginas de servicios y el seguimiento están disponibles en español para clientes del Condado de Napa.",
      },
      {
        q: "Can you help with a Napa County eviction — landlord or tenant?",
        qEs: "¿Pueden ayudar con un desalojo en el Condado de Napa — propietario o inquilino?",
        a: "Yes, either side. For landlords, we prepare the required notices and the unlawful detainer court forms for filing at the Napa County court; for tenants who've been served, we prepare the Answer and fee-waiver forms so you can respond before the deadline. We prepare documents at your direction — we are not attorneys.",
        aEs: "Sí, cualquiera de las partes. Para propietarios, preparamos los avisos requeridos y los formularios judiciales de desalojo para presentar en el tribunal del Condado de Napa; para inquilinos que han sido notificados, preparamos la Respuesta y los formularios de exención de tarifas para que pueda responder antes del plazo. Preparamos los documentos según sus instrucciones — no somos abogados.",
      },
    ],
  },
  {
    slug: "solano",
    name: "Solano",
    nameEs: "Solano",
    seat: "Fairfield",
    court: "Superior Court of California, County of Solano",
    cities: [
      "Fairfield",
      "Vallejo",
      "Vacaville",
      "Benicia",
      "Suisun City",
      "Dixon",
      "Rio Vista",
    ],
    topServiceIds: ["eviction-landlord", "eviction-tenant"],
    intro:
      "We prepare California eviction (unlawful detainer) paperwork for Solano County — Vallejo, Fairfield, Vacaville, Benicia, and the surrounding communities — for both landlords and tenants. We help you file correctly and on time, without the cost of a law firm.",
    introEs:
      "Preparamos trámites de desalojo (unlawful detainer) en California para el Condado de Solano — Vallejo, Fairfield, Vacaville, Benicia y las comunidades cercanas — tanto para propietarios como para inquilinos. Le ayudamos a presentar correctamente y a tiempo, sin el costo de un bufete de abogados.",
    local:
      "Solano County unlawful detainer cases are filed at the Superior Court of California, County of Solano, in Fairfield, with a branch in Vallejo. The county's active rental market makes eviction paperwork common on both sides — we prepare the landlord's notices and complaint and the tenant's Answer (UD-105) and fee-waiver forms, all at your direction.",
    localEs:
      "Los casos de desalojo (unlawful detainer) del Condado de Solano se presentan ante el Tribunal Superior de California, Condado de Solano, en Fairfield, con una sucursal en Vallejo. El activo mercado de alquiler del condado hace comunes los trámites de desalojo en ambas partes — preparamos los avisos y la demanda del propietario y la Respuesta (UD-105) y los formularios de exención de tarifas del inquilino, todo según sus instrucciones.",
    faqs: [
      {
        q: "Where are Solano County eviction cases heard?",
        qEs: "¿Dónde se atienden los casos de desalojo del Condado de Solano?",
        a: "At the Superior Court of California, County of Solano, in Fairfield, with a branch courthouse in Vallejo. We prepare your landlord or tenant eviction documents for the correct location; you review, sign, and file them.",
        aEs: "En el Tribunal Superior de California, Condado de Solano, en Fairfield, con un tribunal sucursal en Vallejo. Preparamos sus documentos de desalojo de propietario o inquilino para la ubicación correcta; usted los revisa, firma y presenta.",
      },
      {
        q: "Do you help Solano County tenants respond to an eviction?",
        qEs: "¿Ayudan a los inquilinos del Condado de Solano a responder a un desalojo?",
        a: "Yes. If you've been served with an unlawful detainer in Solano County, we prepare your Answer (UD-105) and a fee-waiver request if you qualify, so you can respond within the court's deadline. We prepare documents at your direction — we're not attorneys and don't give legal advice.",
        aEs: "Sí. Si le han notificado un desalojo (unlawful detainer) en el Condado de Solano, preparamos su Respuesta (UD-105) y una solicitud de exención de tarifas si califica, para que pueda responder dentro del plazo del tribunal. Preparamos los documentos según sus instrucciones — no somos abogados y no damos asesoría legal.",
      },
    ],
  },
];

export function getCounty(slug: string): County | undefined {
  return COUNTIES.find((c) => c.slug === slug);
}

// Localized text accessor, falling back to English if a Spanish field is empty.
export function localizedCounty<
  K extends "name" | "intro" | "local",
>(county: County, field: K, lang: Language): string {
  if (lang === "es") {
    const es = county[`${field}Es` as keyof County];
    if (typeof es === "string" && es.length > 0) return es;
  }
  return county[field] as string;
}
