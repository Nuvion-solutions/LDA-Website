import type { LucideIcon } from "lucide-react";
import { Home, ShieldCheck } from "lucide-react";

// "Starting at" anchors shown on each service page hero + the pricing page.
// Keyed by Service.id. Values are the honest category floor — the lowest
// standard package a client would actually buy, so the anchor is attractive
// without being misleading.
//
// ⚠️ TENANT PRICING IS A PLACEHOLDER pending the client's confirmed fee
// schedule for tenant-side work. Verify "eviction-tenant" numbers (here and in
// the Tenant Eviction Response category below) with the client before relying
// on them.
export const STARTING_AT: Record<string, number> = {
  "eviction-landlord": 750,
  "eviction-tenant": 500,
};

export type PricingPackage = {
  name: string;
  nameEs: string;
  price: number;
  from?: boolean; // render "From $X" / "Desde $X" when the price is a floor
  desc: string;
  descEs: string;
  vs?: string; // conservative attorney comparison, e.g. "$1,500–$5,000+"
  note?: string; // scope caveat
  noteEs?: string;
  featured?: boolean; // flagship "complete" package — highlighted
};

export type PricingCategory = {
  id: string;
  title: string;
  titleEs: string;
  blurb: string;
  blurbEs: string;
  icon: LucideIcon;
  packages: PricingPackage[];
  disclosure?: string; // extra category-level disclosure
  disclosureEs?: string;
};

// Eviction-only pricing — one category per side of an unlawful detainer.
// Attorney comparisons are conservative and only shown where the gap is real.
export const PRICING_CATEGORIES: PricingCategory[] = [
  {
    id: "landlord-eviction",
    title: "Landlord Eviction (Unlawful Detainer)",
    titleEs: "Desalojo para Propietarios (Unlawful Detainer)",
    blurb:
      "From the first notice through the writ of possession — the full landlord paperwork, prepared and court-ready.",
    blurbEs:
      "Desde el primer aviso hasta la orden de posesión — los documentos completos del propietario, preparados y listos para la corte.",
    icon: Home,
    packages: [
      {
        name: "Complete Routine Eviction (Notice → Writ)",
        nameEs: "Desalojo Rutinario Completo (Aviso → Orden)",
        price: 3000,
        featured: true,
        desc: "The full unlawful-detainer paperwork, from the notice through the writ of possession.",
        descEs:
          "Los documentos completos de desalojo, desde el aviso hasta la orden de posesión.",
        vs: "$3,500–$10,000+",
      },
      {
        name: "3-Day, 30-Day, or 60-Day Notice",
        nameEs: "Aviso de 3, 30 o 60 Días",
        price: 750,
        desc: "The proper notice prepared and ready to serve — the right first step.",
        descEs:
          "El aviso correcto preparado y listo para entregar — el primer paso adecuado.",
      },
      {
        name: "Unlawful Detainer Complaint (UD-100)",
        nameEs: "Demanda de Desalojo (UD-100)",
        price: 1500,
        desc: "The complaint and summons package to open your eviction case after the notice expires.",
        descEs:
          "El paquete de demanda y citación para abrir su caso de desalojo después de que venza el aviso.",
      },
      {
        name: "Default Judgment & Writ of Possession",
        nameEs: "Fallo en Rebeldía y Orden de Posesión",
        price: 900,
        desc: "If the tenant doesn't respond, the paperwork to request a default judgment and the writ.",
        descEs:
          "Si el inquilino no responde, los documentos para solicitar un fallo en rebeldía y la orden de posesión.",
      },
    ],
  },
  {
    id: "tenant-eviction",
    title: "Tenant Eviction Response",
    titleEs: "Respuesta al Desalojo para Inquilinos",
    blurb:
      "Served with an eviction? We prepare your response forms fast, so you can answer before the court's deadline.",
    blurbEs:
      "¿Le notificaron un desalojo? Preparamos sus formularios de respuesta rápido, para que pueda responder antes del plazo de la corte.",
    icon: ShieldCheck,
    disclosure:
      "Prices below are a starting guide. We prepare your response documents at your direction — we are not attorneys, do not give legal advice, and do not represent you in court.",
    disclosureEs:
      "Los precios a continuación son una guía inicial. Preparamos sus documentos de respuesta según sus instrucciones — no somos abogados, no damos asesoría legal y no le representamos en la corte.",
    packages: [
      {
        name: "Answer to Eviction (UD-105)",
        nameEs: "Respuesta al Desalojo (UD-105)",
        price: 500,
        from: true,
        featured: true,
        desc: "Your Answer and proof of service prepared so you can respond on time and keep your right to a hearing.",
        descEs:
          "Su Respuesta y prueba de notificación preparadas para que pueda responder a tiempo y conservar su derecho a una audiencia.",
        vs: "$1,500–$5,000+",
      },
      {
        name: "Request to Waive Court Fees (FW-001)",
        nameEs: "Solicitud de Exención de Tarifas (FW-001)",
        price: 150,
        desc: "The fee-waiver request prepared so the filing fee doesn't keep you from answering in time.",
        descEs:
          "La solicitud de exención de tarifas preparada para que la tarifa de presentación no le impida responder a tiempo.",
      },
      {
        name: "Request to Set Aside Default",
        nameEs: "Solicitud para Anular un Fallo en Rebeldía",
        price: 600,
        desc: "If a default was already entered against you, the paperwork to ask the court to set it aside.",
        descEs:
          "Si ya se dictó un fallo en rebeldía en su contra, los documentos para pedir a la corte que lo anule.",
      },
    ],
  },
];
