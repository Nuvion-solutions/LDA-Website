// Shared FAQ data — used by both the visible FAQ component and the
// FAQPage JSON-LD schema so they stay in sync (Google requires matching
// visible content for rich-snippet eligibility).

export type FaqEntry = {
  question: string;
  answer: string;
  // Spanish translation — surfaced via the language toggle.
  questionEs: string;
  answerEs: string;
};

export const FAQS: FaqEntry[] = [
  {
    question: "Are you attorneys?",
    answer:
      "No. California Legal Document Excellence, LLC is not a law firm and does not provide legal advice or legal representation. We are Registered Legal Document Assistants who prepare documents at the client's direction.",
    questionEs: "¿Son abogados?",
    answerEs:
      "No. California Legal Document Excellence, LLC no es un bufete de abogados y no brinda asesoramiento legal ni representación legal. Somos Asistentes Legales Registrados que preparan documentos según las instrucciones del cliente.",
  },
  {
    question: "Can you tell me what I should file?",
    answer:
      "No. We cannot choose forms, give legal strategy, or advise you on your legal rights. You direct us on what documents you want prepared.",
    questionEs: "¿Pueden decirme qué debo presentar?",
    answerEs:
      "No. No podemos elegir formularios, dar estrategia legal ni asesorarle sobre sus derechos legales. Usted nos indica qué documentos desea preparar.",
  },
  {
    question: "What eviction documents do you prepare?",
    answer:
      "We focus exclusively on California eviction (unlawful detainer) paperwork. For landlords: 3-day and 30/60-day notices, the UD-100 complaint and UD-105 summons, proof of service, requests for default, and the writ of possession. For tenants who've been served: the Answer (UD-105), a Request to Waive Court Fees (FW-001), and related response forms. We prepare every form at your direction.",
    questionEs: "¿Qué documentos de desalojo preparan?",
    answerEs:
      "Nos enfocamos exclusivamente en trámites de desalojo (unlawful detainer) en California. Para propietarios: avisos de 3 días y de 30/60 días, la demanda UD-100 y la citación UD-105, prueba de notificación, solicitudes de fallo en rebeldía y la orden de posesión. Para inquilinos que han sido notificados: la Respuesta (UD-105), una Solicitud de Exención de Tarifas Judiciales (FW-001) y formularios relacionados. Preparamos cada formulario según sus instrucciones.",
  },
  {
    question: "Do you help both landlords and tenants?",
    answer:
      "Yes. We prepare eviction paperwork for landlords bringing an unlawful detainer and for tenants who have been served and need to respond on time. We prepare documents at each client's direction — we are not attorneys and do not give legal advice or represent either side in court.",
    questionEs: "¿Ayudan tanto a propietarios como a inquilinos?",
    answerEs:
      "Sí. Preparamos trámites de desalojo para propietarios que presentan un unlawful detainer y para inquilinos que han sido notificados y necesitan responder a tiempo. Preparamos los documentos según las instrucciones de cada cliente — no somos abogados y no damos asesoría legal ni representamos a ninguna de las partes en el tribunal.",
  },
  {
    question: "Do you submit the documents for me?",
    answer:
      "No. You review, sign, and submit your own documents. We prepare them at your direction.",
    questionEs: "¿Presentan los documentos por mí?",
    answerEs:
      "No. Usted revisa, firma y presenta sus propios documentos. Nosotros los preparamos según sus instrucciones.",
  },
  {
    question: "How much does document preparation cost?",
    answer:
      "Pricing depends on the type and complexity of the documents. After intake, we provide pricing before beginning any work. Your initial consultation is free.",
    questionEs: "¿Cuánto cuesta la preparación de documentos?",
    answerEs:
      "El precio depende del tipo y la complejidad de los documentos. Después de la solicitud inicial, le proporcionamos el precio antes de comenzar cualquier trabajo. Su consulta inicial es gratuita.",
  },
  {
    question: "How is this different from doing it myself?",
    answer:
      "We help organize the information and prepare the paperwork in a clean, professional, and complete format so you do not have to struggle through confusing forms alone.",
    questionEs: "¿En qué se diferencia esto de hacerlo yo mismo?",
    answerEs:
      "Le ayudamos a organizar la información y preparar los documentos de forma limpia, profesional y completa para que no tenga que lidiar solo con formularios confusos.",
  },
];
