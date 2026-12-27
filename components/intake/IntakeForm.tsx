"use client";

import { useState, useRef } from "react";
import { LocaleLink as Link } from "@/components/LocaleLink";
import { useForm } from "react-hook-form";
import type { Path } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  CalendarClock,
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Lock,
} from "lucide-react";
import { BUSINESS } from "@/lib/utils";
import { CallLink } from "@/components/analytics/CallLink";
import { daysUntil } from "@/lib/urgency";
import {
  SERVICE_CHECKLISTS,
  checklistTitle,
  checklistIntro,
  checklistItems,
  checklistNote,
} from "@/lib/checklists";
import { sendGAEvent } from "@next/third-parties/google";
import { useLanguage } from "@/lib/language-context";
import {
  optionLabel,
  translations,
  type Language,
  type TranslationKey,
} from "@/lib/translations";

// ---------------------------------------------------------------------------
// Options
// ---------------------------------------------------------------------------

const COUNTIES = [
  "Sonoma",
  "Napa",
  "Marin",
  "Alameda",
  "Contra Costa",
  "San Francisco",
  "Sacramento",
  "Solano",
  "Other",
] as const;

const REFERRAL_SOURCES = [
  "Google Search",
  "Social Media",
  "Referral",
  "Nextdoor",
  "Other",
] as const;

const EVICTION_REASONS = [
  "Non-payment of rent",
  "Lease violation",
  "End of lease",
  "Owner move-in",
  "Other",
] as const;

const NOTICE_TYPES = [
  "3-Day Notice to Pay or Quit",
  "3-Day Notice to Cure",
  "30-Day Notice",
  "60-Day Notice",
  "Other",
] as const;

const RENT_RANGES = [
  "Under $1,000",
  "$1,000-$2,000",
  "$2,000-$3,000",
  "$3,000+",
  "Prefer not to say",
] as const;

// Service label injected into the lead payload (email subject / analytics),
// derived from the chosen side. Keeps the two audiences distinguishable in the
// CRM without a separate service picker.
const SERVICE_LANDLORD = "Landlord Eviction (Unlawful Detainer)";
const SERVICE_TENANT = "Tenant Eviction Response";

// Success-screen checklist keys — must match lib/checklists.ts.
const CHECKLIST_LANDLORD = "Landlord Eviction (Unlawful Detainer) Paperwork";
const CHECKLIST_TENANT = "Tenant Eviction Response Paperwork";

// ---------------------------------------------------------------------------
// Error message helper
// ---------------------------------------------------------------------------

// Schema messages are translation-key strings (e.g. "err_first_name"); this
// resolves them through t() at render time. Unknown strings pass through.
function tErr(
  msg: string | undefined,
  t: (k: TranslationKey) => string,
): string | undefined {
  if (!msg) return undefined;
  if (msg in (translations.en as Record<string, string>)) {
    return t(msg as TranslationKey);
  }
  return msg;
}

// ---------------------------------------------------------------------------
// Schema — eviction only, with a required Landlord/Tenant toggle
// ---------------------------------------------------------------------------

const requiredEnum = <T extends readonly [string, ...string[]]>(
  values: T,
  msg: string,
) => z.enum(values, { message: msg });

const optStr = z.string().max(2000).optional().or(z.literal(""));
const optDate = z.string().optional().or(z.literal(""));

const intakeSchema = z.object({
  // Step 1. Only first name + phone are required to capture a reachable lead —
  // last name and email are optional so the critical first step stays short.
  firstName: z.string().min(1, "err_first_name").max(100),
  lastName: z.string().max(100).optional().or(z.literal("")),
  phone: z
    .string()
    .min(7, "err_phone_invalid")
    .max(30, "err_phone_long")
    .regex(/^[0-9+()\-.\s]+$/, "err_phone_invalid"),
  email: z.email("err_email_invalid").or(z.literal("")).optional(),
  contactMethod: z.enum(["Phone", "Email", "Text"]).or(z.literal("")).optional(),
  bestTime: z
    .enum(["Morning", "Afternoon", "LateAfternoon"])
    .or(z.literal(""))
    .optional(),

  // Step 2 — which side of the eviction are you on? (required)
  evictionParty: z.enum(["Landlord", "Tenant"], { message: "err_choose_party" }),

  // Landlord-side detail fields
  evictionPropertyType: z.enum(["Residential", "Commercial"]).optional(),
  evictionReason: z.enum(EVICTION_REASONS).optional(),
  evictionNoticeServed: z.enum(["Yes", "No"]).optional(),
  evictionNoticeType: z.enum(NOTICE_TYPES).optional(),
  evictionNoticeDate: optDate,
  evictionTenantVacated: z.enum(["Yes", "No", "Partially"]).optional(),
  evictionRent: z.enum(RENT_RANGES).optional(),

  // Tenant-side detail fields
  evictionServed: z.enum(["Yes", "No"]).optional(),
  evictionResponseDeadline: optDate,
  evictionTenantNoticeType: z.enum(NOTICE_TYPES).optional(),

  // Shared
  evictionCounty: z.enum(COUNTIES).optional(),

  // Step 3 — general
  clientCounty: requiredEnum(COUNTIES, "err_choose_county"),
  referralSource: z.enum(REFERRAL_SOURCES).or(z.literal("")).optional(),
  referralName: optStr,
  additionalNotes: z.string().max(4000).optional().or(z.literal("")),

  // Step 4 — confirm
  consentLDA: z.literal(true, { message: "err_consent_lda" }),
  consentContact: z.literal(true, { message: "err_consent_contact" }),
});

export type IntakeData = z.infer<typeof intakeSchema>;
type FieldName = Path<IntakeData>;

const STEPS = ["Contact", "Eviction", "General", "Confirm"] as const;

const STEP_1_FIELDS: FieldName[] = [
  "firstName",
  "lastName",
  "phone",
  "email",
  "contactMethod",
  "bestTime",
];

const STEP_2_FIELDS: FieldName[] = [
  "evictionParty",
  "evictionPropertyType",
  "evictionReason",
  "evictionNoticeServed",
  "evictionNoticeType",
  "evictionNoticeDate",
  "evictionTenantVacated",
  "evictionRent",
  "evictionServed",
  "evictionResponseDeadline",
  "evictionTenantNoticeType",
  "evictionCounty",
];

const STEP_3_FIELDS: FieldName[] = [
  "clientCounty",
  "referralSource",
  "referralName",
  "additionalNotes",
];

// Strip the fields for the side the client is NOT on (and any conditional
// sub-fields that no longer apply) so a stale answer from a flipped toggle
// never reaches the CRM.
function prunePayload(data: IntakeData): Record<string, unknown> {
  const out: Record<string, unknown> = { ...data };
  if (data.evictionParty === "Tenant") {
    delete out.evictionPropertyType;
    delete out.evictionReason;
    delete out.evictionNoticeServed;
    delete out.evictionNoticeType;
    delete out.evictionNoticeDate;
    delete out.evictionTenantVacated;
    delete out.evictionRent;
  } else {
    delete out.evictionServed;
    delete out.evictionResponseDeadline;
    delete out.evictionTenantNoticeType;
  }
  if (out.evictionNoticeServed !== "Yes") {
    delete out.evictionNoticeType;
    delete out.evictionNoticeDate;
  }
  return out;
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const inputBase =
  "w-full bg-white border border-[var(--color-border-light)] rounded-sm px-4 py-3 text-[var(--color-body-dark)] focus:border-[var(--color-gold)] focus:outline-none transition-colors";
const labelBase = "block text-sm font-medium text-[var(--color-navy)] mb-2";
const errorBase = "mt-1.5 text-xs text-red-600";
const optionCard =
  "inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--color-border-light)] rounded-sm cursor-pointer hover:border-[var(--color-gold)] transition-colors has-checked:border-[var(--color-gold)] has-checked:bg-[var(--color-gold)]/5";

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export function IntakeForm() {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{
    firstName: string;
    service: string;
  } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  // Spam mitigation: a honeypot field real users never see, plus the render
  // time so the server can reject near-instant, bot-like submissions.
  const [honeypot, setHoneypot] = useState("");
  const [loadedAt] = useState(() => Date.now());
  // Stable id so an early "contact captured" ping and the final full
  // submission can be matched up on the receiving end.
  const [leadId] = useState(() =>
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : String(Date.now()),
  );
  const partialSent = useRef(false);
  const { lang, t } = useLanguage();

  const stepLabels = [
    t("intake_step_1"),
    t("intake_step_2"),
    t("intake_step_4"),
    t("intake_step_5"),
  ];

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    getValues,
    setFocus,
    getFieldState,
    formState: { errors, isSubmitted, touchedFields },
  } = useForm<IntakeData>({
    resolver: zodResolver(intakeSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    shouldFocusError: true,
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      evictionNoticeDate: "",
      evictionResponseDeadline: "",
      referralName: "",
      additionalNotes: "",
    },
  });

  const party = watch("evictionParty");
  const noticeServed = watch("evictionNoticeServed");
  const referralSource = watch("referralSource");

  // Tenant response deadline drives the urgency banner (10 court days under
  // CA AB 2347). Landlords aren't on the same statutory clock.
  const responseDeadline = watch("evictionResponseDeadline");
  const daysToDeadline = daysUntil(responseDeadline || null);

  const goNext = async () => {
    let fields: FieldName[];
    if (step === 0) fields = STEP_1_FIELDS;
    else if (step === 1) fields = STEP_2_FIELDS;
    else if (step === 2) fields = STEP_3_FIELDS;
    else fields = [];

    const valid = await trigger(fields);
    if (valid) {
      // Once contact details pass on step 1, capture them immediately — a
      // visitor who abandons later is still a reachable lead (important for
      // paid traffic). Fire-and-forget; never block navigation on it.
      if (step === 0) void sendPartialLead();
      setStep((s) => Math.min(s + 1, STEPS.length - 1));
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const firstInvalid = fields.find((f) => getFieldState(f).invalid);
      if (firstInvalid) setFocus(firstInvalid);
    }
  };

  const goBack = () => {
    setStep((s) => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Best-effort early capture of contact info after step 1. Sent once; if it
  // fails we reset the flag so the next step-advance can retry.
  const sendPartialLead = async () => {
    if (partialSent.current) return;
    partialSent.current = true;
    const v = getValues();
    try {
      await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          partial: true,
          leadId,
          firstName: v.firstName,
          lastName: v.lastName,
          phone: v.phone,
          email: v.email,
          contactMethod: v.contactMethod,
          bestTime: v.bestTime,
          website: honeypot,
          elapsedMs: Date.now() - loadedAt,
        }),
      });
    } catch {
      partialSent.current = false;
    }
  };

  const onSubmit = async (data: IntakeData) => {
    if (submitting) return; // guard against a fast double-click
    setSubmitting(true);
    setSubmitError(null);
    const serviceLabel =
      data.evictionParty === "Tenant" ? SERVICE_TENANT : SERVICE_LANDLORD;
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...prunePayload(data),
          primaryService: serviceLabel,
          leadId,
          lang,
          website: honeypot,
          elapsedMs: Date.now() - loadedAt,
        }),
      });
      if (!res.ok) throw new Error("Submission failed");
      // A spam-filtered submission gets a success-shaped response (mode
      // "ignored") so bots get no signal to adapt — but nothing was delivered,
      // so it must not count as a conversion anywhere. The visitor still sees
      // the thank-you screen either way.
      const result = await res.json().catch(() => null);
      const delivered = result?.mode !== "ignored";
      if (delivered && process.env.NEXT_PUBLIC_GA_ID) {
        sendGAEvent("event", "generate_lead", { service: serviceLabel });
      }
      if (delivered && process.env.NEXT_PUBLIC_FB_PIXEL_ID) {
        window.fbq?.(
          "track",
          "Lead",
          { content_name: serviceLabel },
          { eventID: leadId },
        );
      }
      if (delivered && process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL) {
        window.gtag?.("event", "conversion", {
          send_to: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL,
        });
      }
      setSubmitted({
        firstName: data.firstName,
        service:
          data.evictionParty === "Tenant" ? CHECKLIST_TENANT : CHECKLIST_LANDLORD,
      });
    } catch {
      setSubmitError("network");
    } finally {
      setSubmitting(false);
    }
  };

  // Called when a submit attempt fails validation. Jump the user to the step
  // holding the first error and scroll it into view so the reason is visible.
  const onInvalid = (formErrors: typeof errors) => {
    const errored = Object.keys(formErrors) as FieldName[];
    if (errored.length === 0) return;
    const stepForField = (field: FieldName): number => {
      if (STEP_1_FIELDS.includes(field)) return 0;
      if (STEP_2_FIELDS.includes(field)) return 1;
      if (STEP_3_FIELDS.includes(field)) return 2;
      return 3; // consent / confirm step
    };
    const targetStep = Math.min(...errored.map(stepForField));
    setStep(targetStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submitted) {
    const checklist =
      SERVICE_CHECKLISTS[submitted.service] ?? SERVICE_CHECKLISTS["default"];
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="bg-white border border-[var(--color-border-light)] rounded-sm p-8 md:p-12 text-center">
          <div className="mx-auto w-20 h-20 rounded-full bg-[var(--color-gold)] flex items-center justify-center mb-6">
            <Check
              className="h-10 w-10 text-[var(--color-navy)]"
              aria-hidden
              strokeWidth={2.5}
            />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-[var(--color-navy)] mb-4">
            {t("success_thank_you_lead")} {submitted.firstName}.{" "}
            {t("success_thank_you_tail")}
          </h2>
          <p className="text-[var(--color-body-dark)] text-lg leading-relaxed max-w-2xl mx-auto mb-6">
            {t("success_body")}
          </p>
          <p className="text-[var(--color-body-dark)] opacity-80">
            {t("success_contact_lead")}{" "}
            <CallLink
              source="intake_success"
              className="text-[var(--color-navy)] font-medium underline decoration-[var(--color-gold)] underline-offset-4"
            >
              {BUSINESS.phone}
            </CallLink>{" "}
            {t("success_contact_mid")}{" "}
            <a
              href={`mailto:${BUSINESS.email}`}
              className="text-[var(--color-navy)] font-medium underline decoration-[var(--color-gold)] underline-offset-4 break-all"
            >
              {BUSINESS.email}
            </a>
            .
          </p>
        </div>

        <div className="mt-6 border border-[var(--color-gold)]/40 rounded-sm bg-[var(--color-navy-mid)] p-6 md:p-8">
          <h3 className="font-serif text-xl md:text-2xl text-[var(--color-gold)] mb-2">
            {checklistTitle(checklist, lang)}
          </h3>
          <p className="text-sm text-[var(--color-body-light)] mb-5">
            {checklistIntro(checklist, lang)}
          </p>
          <ul className="space-y-2.5">
            {checklistItems(checklist, lang).map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-[var(--color-body-light)]"
              >
                <Check
                  className="h-4 w-4 text-[var(--color-gold)] mt-0.5 shrink-0"
                  aria-hidden
                  strokeWidth={2.5}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-[var(--color-muted-light)] mt-5 italic leading-relaxed">
            {checklistNote(checklist, lang)}
          </p>
        </div>
      </motion.div>
    );
  }

  const progressPct = ((step + 1) / STEPS.length) * 100;

  return (
    <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate>
      {/* Honeypot — visually hidden and skipped by keyboard/screen readers. */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
      >
        <label htmlFor="website-url">Website</label>
        <input
          id="website-url"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-navy)] opacity-70">
            {t("intake_step_label")} {step + 1} {t("intake_step_of")}{" "}
            {STEPS.length} — {stepLabels[step]}
          </p>
          <p className="text-xs text-[var(--color-navy)] opacity-70">
            {Math.round(progressPct)}%
          </p>
        </div>
        <div className="h-1.5 bg-[var(--color-border-light)] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[var(--color-gold)]"
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      <div className="bg-white border border-[var(--color-border-light)] rounded-sm p-6 md:p-10">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <StepWrap key="step-0">
              <StepHeader
                title={t("intake_h_contact")}
                subtitle={t("intake_sub_contact")}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field
                  id="firstName"
                  label={t("intake_f_first")}
                  required
                  error={tErr(errors.firstName?.message, t)}
                >
                  <input
                    id="firstName"
                    autoComplete="given-name"
                    {...register("firstName")}
                    className={inputBase}
                  />
                </Field>
                <Field
                  id="lastName"
                  label={`${t("intake_f_last")} (${lang === "es" ? "opcional" : "optional"})`}
                  error={tErr(errors.lastName?.message, t)}
                >
                  <input
                    id="lastName"
                    autoComplete="family-name"
                    {...register("lastName")}
                    className={inputBase}
                  />
                </Field>
                <Field
                  id="phone"
                  label={t("intake_f_phone")}
                  required
                  error={tErr(errors.phone?.message, t)}
                >
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    {...register("phone")}
                    className={inputBase}
                  />
                </Field>
                <Field
                  id="email"
                  label={`${t("intake_f_email")} (${lang === "es" ? "opcional" : "optional"})`}
                  error={tErr(errors.email?.message, t)}
                >
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    {...register("email")}
                    className={inputBase}
                  />
                </Field>
              </div>

              <fieldset className="mt-7">
                <legend className={labelBase}>
                  {t("intake_f_contact_method")}
                </legend>
                <div className="flex flex-wrap gap-3 mt-1">
                  {(
                    [
                      ["Phone", t("intake_opt_phone")],
                      ["Email", t("intake_opt_email")],
                      ["Text", t("intake_opt_text")],
                    ] as const
                  ).map(([value, label]) => (
                    <label key={value} className={optionCard}>
                      <input
                        type="radio"
                        value={value}
                        {...register("contactMethod")}
                        className="accent-[var(--color-gold)]"
                      />
                      <span className="text-sm">{label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-7">
                <label htmlFor="bestTime" className={labelBase}>
                  {t("intake_f_best_time")}
                </label>
                <select
                  id="bestTime"
                  {...register("bestTime")}
                  className={inputBase}
                  defaultValue=""
                >
                  <option value="" disabled>
                    {t("intake_select_time")}
                  </option>
                  <option value="Morning">{t("intake_opt_morning")}</option>
                  <option value="Afternoon">{t("intake_opt_afternoon")}</option>
                  <option value="LateAfternoon">{t("intake_opt_late")}</option>
                </select>
              </div>

              <p className="mt-7 flex items-center gap-2 text-xs text-[var(--color-body-dark)] opacity-70">
                <Lock
                  className="h-3.5 w-3.5 shrink-0 text-[var(--color-gold)]"
                  aria-hidden
                />
                {lang === "es"
                  ? "Su información es privada y confidencial. Solo la usamos para ayudarle con sus documentos."
                  : "Your information is private and confidential — we only use it to help with your documents."}
              </p>
            </StepWrap>
          )}

          {step === 1 && (
            <StepWrap key="step-1">
              <StepHeader
                title={t("intake_h_details")}
                subtitle={t("intake_sub_details")}
              />
              <p className="-mt-4 mb-8 text-sm text-[var(--color-body-dark)] bg-[var(--color-offwhite)] border-l-2 border-[var(--color-gold)] px-4 py-3">
                {t("intake_details_optional")}
              </p>

              {/* Which side are you on? (required) */}
              <fieldset>
                <legend className={labelBase}>
                  {t("evi_q_party")} <Req />
                </legend>
                <p className="-mt-1 mb-3 text-xs text-[var(--color-body-dark)] opacity-75">
                  {t("evi_q_which_side_help")}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(
                    [
                      ["Landlord", t("evi_q_landlord_label")],
                      ["Tenant", t("evi_q_tenant_label")],
                    ] as const
                  ).map(([value, label]) => (
                    <label
                      key={value}
                      className="flex items-center gap-3 px-4 py-3 border border-[var(--color-border-light)] rounded-sm cursor-pointer hover:border-[var(--color-gold)] transition-colors has-checked:border-[var(--color-gold)] has-checked:bg-[var(--color-gold)]/5"
                    >
                      <input
                        type="radio"
                        value={value}
                        {...register("evictionParty")}
                        className="accent-[var(--color-gold)] h-4 w-4"
                      />
                      <span className="text-sm font-medium">{label}</span>
                    </label>
                  ))}
                </div>
                {errors.evictionParty && (
                  <p className={errorBase}>
                    {tErr(errors.evictionParty.message, t)}
                  </p>
                )}
              </fieldset>

              {party && (
                <div className="mt-8">
                  <UrgencyBanner days={daysToDeadline} t={t} />

                  {party === "Landlord" ? (
                    <div className="space-y-6">
                      <RadioGroup
                        legend={t("evi_q_property_type")}
                        options={["Residential", "Commercial"]}
                        name="evictionPropertyType"
                        register={register}
                        error={tErr(errors.evictionPropertyType?.message, t)}
                        lang={lang}
                      />
                      <Select
                        id="evictionReason"
                        label={t("evi_q_reason")}
                        options={EVICTION_REASONS}
                        register={register}
                        name="evictionReason"
                        placeholder={t("evi_q_reason_placeholder")}
                        error={tErr(errors.evictionReason?.message, t)}
                        lang={lang}
                      />
                      <RadioGroup
                        legend={t("evi_q_notice_served")}
                        options={["Yes", "No"]}
                        name="evictionNoticeServed"
                        register={register}
                        error={tErr(errors.evictionNoticeServed?.message, t)}
                        lang={lang}
                      />
                      {noticeServed === "Yes" && (
                        <>
                          <Select
                            id="evictionNoticeType"
                            label={t("evi_q_notice_type")}
                            options={NOTICE_TYPES}
                            register={register}
                            name="evictionNoticeType"
                            placeholder={t("evi_q_notice_type_placeholder")}
                            error={tErr(errors.evictionNoticeType?.message, t)}
                            lang={lang}
                          />
                          <Field
                            id="evictionNoticeDate"
                            label={t("evi_q_notice_date")}
                            error={tErr(errors.evictionNoticeDate?.message, t)}
                          >
                            <input
                              id="evictionNoticeDate"
                              type="date"
                              {...register("evictionNoticeDate")}
                              className={inputBase}
                            />
                          </Field>
                        </>
                      )}
                      <Select
                        id="evictionCounty"
                        label={t("evi_q_county")}
                        options={COUNTIES}
                        register={register}
                        name="evictionCounty"
                        placeholder={t("evi_q_county_placeholder")}
                        error={tErr(errors.evictionCounty?.message, t)}
                        lang={lang}
                      />
                      <RadioGroup
                        legend={t("evi_q_tenant_vacated")}
                        options={["Yes", "No", "Partially"]}
                        name="evictionTenantVacated"
                        register={register}
                        error={tErr(errors.evictionTenantVacated?.message, t)}
                        lang={lang}
                      />
                      <Select
                        id="evictionRent"
                        label={t("evi_q_rent")}
                        options={RENT_RANGES}
                        register={register}
                        name="evictionRent"
                        placeholder={t("evi_q_rent_placeholder")}
                        error={tErr(errors.evictionRent?.message, t)}
                        lang={lang}
                      />
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <RadioGroup
                        legend={t("evi_q_served")}
                        options={["Yes", "No"]}
                        name="evictionServed"
                        register={register}
                        error={tErr(errors.evictionServed?.message, t)}
                        lang={lang}
                      />
                      <Field
                        id="evictionResponseDeadline"
                        label={t("evi_q_response_deadline")}
                        error={tErr(errors.evictionResponseDeadline?.message, t)}
                      >
                        <input
                          id="evictionResponseDeadline"
                          type="date"
                          {...register("evictionResponseDeadline")}
                          className={inputBase}
                        />
                      </Field>
                      <Select
                        id="evictionTenantNoticeType"
                        label={t("evi_q_tenant_notice")}
                        options={NOTICE_TYPES}
                        register={register}
                        name="evictionTenantNoticeType"
                        placeholder={t("evi_q_notice_type_placeholder")}
                        error={tErr(errors.evictionTenantNoticeType?.message, t)}
                        lang={lang}
                      />
                      <Select
                        id="evictionCounty"
                        label={t("evi_q_county")}
                        options={COUNTIES}
                        register={register}
                        name="evictionCounty"
                        placeholder={t("evi_q_county_placeholder")}
                        error={tErr(errors.evictionCounty?.message, t)}
                        lang={lang}
                      />
                    </div>
                  )}
                </div>
              )}
            </StepWrap>
          )}

          {step === 2 && (
            <StepWrap key="step-2">
              <StepHeader
                title={t("intake_h_general")}
                subtitle={t("intake_sub_general")}
              />

              <div>
                <label htmlFor="clientCounty" className={labelBase}>
                  {t("intake_f_client_county")} <Req />
                </label>
                <select
                  id="clientCounty"
                  {...register("clientCounty")}
                  className={inputBase}
                  defaultValue=""
                >
                  <option value="" disabled>
                    {t("intake_select_county")}
                  </option>
                  {COUNTIES.map((c) => (
                    <option key={c} value={c}>
                      {optionLabel(c, lang)}
                    </option>
                  ))}
                </select>
                {errors.clientCounty && (
                  <p className={errorBase}>{tErr(errors.clientCounty.message, t)}</p>
                )}
              </div>

              <div className="mt-6">
                <label htmlFor="referralSource" className={labelBase}>
                  {t("intake_f_referral_source")}
                </label>
                <select
                  id="referralSource"
                  {...register("referralSource")}
                  className={inputBase}
                  defaultValue=""
                >
                  <option value="" disabled>
                    {t("intake_select_source")}
                  </option>
                  {REFERRAL_SOURCES.map((s) => (
                    <option key={s} value={s}>
                      {optionLabel(s, lang)}
                    </option>
                  ))}
                </select>
              </div>

              {referralSource === "Referral" && (
                <div className="mt-6">
                  <label htmlFor="referralName" className={labelBase}>
                    {t("intake_f_referral_name")} <Req />
                  </label>
                  <input
                    id="referralName"
                    {...register("referralName")}
                    className={inputBase}
                  />
                </div>
              )}

              <div className="mt-6">
                <label htmlFor="additionalNotes" className={labelBase}>
                  {t("intake_f_additional_notes")}
                </label>
                <textarea
                  id="additionalNotes"
                  rows={5}
                  {...register("additionalNotes")}
                  className={inputBase}
                />
              </div>
            </StepWrap>
          )}

          {step === 3 && (
            <StepWrap key="step-3">
              <StepHeader
                title={t("intake_h_confirm")}
                subtitle={t("intake_sub_confirm")}
              />

              <ReviewSummary
                data={prunePayload(getValues()) as Partial<IntakeData>}
                t={t}
                lang={lang}
              />

              <div className="mt-8 space-y-4">
                <label className="flex items-start gap-3 p-4 border border-[var(--color-border-light)] rounded-sm cursor-pointer hover:border-[var(--color-gold)] transition-colors has-checked:border-[var(--color-gold)] has-checked:bg-[var(--color-gold)]/5">
                  <input
                    type="checkbox"
                    {...register("consentLDA")}
                    className="accent-[var(--color-gold)] h-4 w-4 mt-1 shrink-0"
                  />
                  <span className="text-sm text-[var(--color-body-dark)] leading-relaxed">
                    {t("intake_consent_lda")} <Req />
                  </span>
                </label>
                {errors.consentLDA && (isSubmitted || touchedFields.consentLDA) && (
                  <p className={errorBase}>{t("err_consent_lda")}</p>
                )}

                <label className="flex items-start gap-3 p-4 border border-[var(--color-border-light)] rounded-sm cursor-pointer hover:border-[var(--color-gold)] transition-colors has-checked:border-[var(--color-gold)] has-checked:bg-[var(--color-gold)]/5">
                  <input
                    type="checkbox"
                    {...register("consentContact")}
                    className="accent-[var(--color-gold)] h-4 w-4 mt-1 shrink-0"
                  />
                  <span className="text-sm text-[var(--color-body-dark)] leading-relaxed">
                    {t("intake_consent_contact")} <Req />
                  </span>
                </label>
                {errors.consentContact && (isSubmitted || touchedFields.consentContact) && (
                  <p className={errorBase}>{t("err_consent_contact")}</p>
                )}
              </div>

              {submitError && (
                <div className="mt-6 border-l-2 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-900">
                  {t("intake_submit_error_lead")}{" "}
                  <CallLink
                    source="intake_error"
                    className="font-medium underline underline-offset-2"
                  >
                    {BUSINESS.phone}
                  </CallLink>{" "}
                  {t("intake_submit_error_mid")}{" "}
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="font-medium underline underline-offset-2 break-all"
                  >
                    {BUSINESS.email}
                  </a>{" "}
                  {t("intake_submit_error_tail")}
                </div>
              )}
            </StepWrap>
          )}
        </AnimatePresence>
      </div>

      {/* Nav buttons */}
      <div className="mt-6 flex items-center justify-between gap-3">
        {step === 0 ? (
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 text-[var(--color-navy)] hover:text-[var(--color-gold)] transition-colors text-sm font-medium"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden />
            {t("intake_btn_back_home")}
          </Link>
        ) : (
          <button
            type="button"
            onClick={goBack}
            disabled={submitting}
            className="inline-flex items-center gap-2 px-5 py-3 text-[var(--color-navy)] hover:text-[var(--color-gold)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-sm font-medium"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden />
            {t("intake_btn_back")}
          </button>
        )}

        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={goNext}
            className="inline-flex items-center gap-2 bg-[var(--color-navy)] hover:bg-[var(--color-navy-mid)] text-white px-6 py-3 rounded-sm text-sm font-medium tracking-wide transition-colors"
          >
            {t("intake_btn_continue")}
            <ChevronRight className="h-4 w-4" aria-hidden />
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-[var(--color-navy)] px-7 py-3.5 rounded-sm font-medium tracking-wide transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                {t("intake_btn_submitting")}
              </>
            ) : (
              t("intake_btn_submit")
            )}
          </button>
        )}
      </div>
    </form>
  );
}

// ---------------------------------------------------------------------------
// Small UI helpers
// ---------------------------------------------------------------------------

function Req() {
  return <span className="text-red-600">*</span>;
}

function UrgencyBanner({
  days,
  t,
}: {
  days: number | null;
  t: (key: TranslationKey) => string;
}) {
  if (days === null || days < 0) return null;
  if (days <= 7) {
    return (
      <div className="mb-6 flex items-start gap-3 border-l-4 border-red-600 bg-red-50 p-4 rounded-sm">
        <AlertTriangle
          className="h-5 w-5 text-red-600 shrink-0 mt-0.5"
          aria-hidden
        />
        <div className="text-sm text-red-900 leading-relaxed">
          <strong>{t("urgency_red_strong")}</strong> {t("urgency_red_body_1")}{" "}
          <CallLink
            source="intake_urgency"
            className="font-semibold underline underline-offset-2"
          >
            {BUSINESS.phone}
          </CallLink>{" "}
          {t("urgency_red_body_2")}
        </div>
      </div>
    );
  }
  if (days <= 14) {
    return (
      <div className="mb-6 flex items-start gap-3 border-l-4 border-amber-500 bg-amber-50 p-4 rounded-sm">
        <CalendarClock
          className="h-5 w-5 text-amber-700 shrink-0 mt-0.5"
          aria-hidden
        />
        <div className="text-sm text-amber-900 leading-relaxed">
          <strong>{t("urgency_amber_strong")}</strong> {t("urgency_amber_body")}
        </div>
      </div>
    );
  }
  return null;
}

function StepWrap({
  children,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}: { children: React.ReactNode } & Record<string, any>) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  );
}

function StepHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <>
      <h2 className="font-serif text-2xl md:text-3xl text-[var(--color-navy)] mb-1">
        {title}
      </h2>
      <p className="text-[var(--color-body-dark)] opacity-80 mb-8">{subtitle}</p>
    </>
  );
}

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelBase}>
        {label} {required && <Req />}
      </label>
      {children}
      {error && <p className={errorBase}>{error}</p>}
    </div>
  );
}

type RegisterFn = ReturnType<typeof useForm<IntakeData>>["register"];

function RadioGroup({
  legend,
  options,
  name,
  register,
  required,
  error,
  className,
  lang,
}: {
  legend: string;
  options: readonly string[];
  name: FieldName;
  register: RegisterFn;
  required?: boolean;
  error?: string;
  className?: string;
  lang: Language;
}) {
  return (
    <fieldset className={className}>
      <legend className={labelBase}>
        {legend} {required && <Req />}
      </legend>
      <div className="flex flex-wrap gap-3 mt-1">
        {options.map((opt) => (
          <label key={opt} className={optionCard}>
            <input
              type="radio"
              value={opt}
              {...register(name)}
              className="accent-[var(--color-gold)]"
            />
            <span className="text-sm">{optionLabel(opt, lang)}</span>
          </label>
        ))}
      </div>
      {error && <p className={errorBase}>{error}</p>}
    </fieldset>
  );
}

function Select({
  id,
  label,
  required,
  error,
  options,
  register,
  name,
  placeholder,
  className,
  lang,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  options: readonly string[];
  register: RegisterFn;
  name: FieldName;
  placeholder?: string;
  className?: string;
  lang: Language;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelBase}>
        {label} {required && <Req />}
      </label>
      <select
        id={id}
        {...register(name)}
        className={inputBase}
        defaultValue=""
      >
        <option value="" disabled>
          {placeholder ?? (lang === "es" ? "Seleccione…" : "Select…")}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {optionLabel(o, lang)}
          </option>
        ))}
      </select>
      {error && <p className={errorBase}>{error}</p>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Review summary
// ---------------------------------------------------------------------------

function ReviewSummary({
  data,
  t,
  lang,
}: {
  data: Partial<IntakeData>;
  t: (key: TranslationKey) => string;
  lang: Language;
}) {
  const opt = (v: string | undefined) => (v ? optionLabel(v, lang) : undefined);

  const rows: Array<[string, string | undefined]> = [
    [t("rs_name"), [data.firstName, data.lastName].filter(Boolean).join(" ")],
    [t("rs_phone"), data.phone],
    [t("rs_email"), data.email],
    [t("rs_preferred_contact"), opt(data.contactMethod)],
    [
      t("rs_best_time"),
      data.bestTime === "LateAfternoon"
        ? t("rs_late_afternoon_display")
        : opt(data.bestTime),
    ],

    // Eviction — party + shared
    [t("rs_party"), opt(data.evictionParty)],
    [t("rs_property_county"), opt(data.evictionCounty)],

    // Eviction — landlord side
    [t("rs_property_type"), opt(data.evictionPropertyType)],
    [t("rs_eviction_reason"), opt(data.evictionReason)],
    [t("rs_notice_served"), opt(data.evictionNoticeServed)],
    [t("rs_notice_type"), opt(data.evictionNoticeType)],
    [t("rs_notice_date"), data.evictionNoticeDate],
    [t("rs_tenant_vacated"), opt(data.evictionTenantVacated)],
    [t("rs_monthly_rent"), opt(data.evictionRent)],

    // Eviction — tenant side
    [t("rs_served"), opt(data.evictionServed)],
    [t("rs_response_deadline"), data.evictionResponseDeadline],
    [t("rs_notice_type"), opt(data.evictionTenantNoticeType)],

    // General
    [t("rs_your_county"), opt(data.clientCounty)],
    [t("rs_heard_via"), opt(data.referralSource)],
    [t("rs_referred_by"), data.referralName],
    [t("rs_additional_notes"), data.additionalNotes],
  ];

  return (
    <dl className="border border-[var(--color-border-light)] rounded-sm divide-y divide-[var(--color-border-light)]">
      {rows
        .filter(([, v]) => v && v.length > 0)
        .map(([label, value]) => (
          <div
            key={`${label}-${value}`}
            className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3 text-sm"
          >
            <dt className="text-[var(--color-navy)] opacity-70 font-medium">
              {label}
            </dt>
            <dd className="sm:col-span-2 text-[var(--color-body-dark)] break-words">
              {value}
            </dd>
          </div>
        ))}
    </dl>
  );
}
