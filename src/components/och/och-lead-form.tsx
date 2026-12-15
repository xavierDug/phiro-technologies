"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";

import { buttonStyles } from "@/components/ui/button-link";
import type { OchOfferContent } from "@/content/och-offer";
import type { Locale } from "@/lib/seo";
import { cn } from "@/lib/utils";
import type { FixedTierId } from "@/server/leads/lead.dto";

type Copy = OchOfferContent["start"]["form"];
type ErrorKey = keyof Copy["errors"] | "form";

/** Summary handed down by the server so this island never bundles page copy. */
export interface TierOption {
  id: FixedTierId;
  name: string;
  price: string;
  blurb: string;
}

const ENDPOINT = "/api/leads/och-planner";
/** Keys the API may return per field; anything else is shown as a form error. */
const FIELD_KEYS = ["businessName", "contactName", "email", "phone", "tier", "note"] as const;

const LABEL = "mb-2.5 block text-sm font-medium";
const FIELD =
  "block h-13 w-full rounded-[12px] border border-line-strong bg-paper px-4 text-base text-ink transition-colors placeholder:text-faint hover:border-white/40 focus:border-gold focus:shadow-[0_0_0_1px_var(--gold)] focus:outline-none aria-[invalid=true]:border-error";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm text-error">
      {message}
    </p>
  );
}

/**
 * Lead capture for the two fixed tiers. Short on purpose: cold traffic, and
 * every extra field is drop-off. Server errors come back keyed by field and are
 * shown in the page's language, never in the API's wording. UTM parameters
 * from the landing URL travel with the lead so the campaign can be measured.
 */
export function OchLeadForm({
  copy,
  tiers,
  locale,
  defaultTier,
}: {
  copy: Copy;
  tiers: TierOption[];
  locale: Locale;
  defaultTier: FixedTierId;
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [errors, setErrors] = useState<Partial<Record<ErrorKey, string>>>({});
  const [tier, setTier] = useState<FixedTierId>(defaultTier);
  const source = useRef({ utmSource: "", utmMedium: "", utmCampaign: "" });
  const success = useRef<HTMLDivElement>(null);
  /** When the form appeared, so the server can tell a person from a script. */
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = performance.now();
    const params = new URLSearchParams(window.location.search);
    source.current = {
      utmSource: params.get("utm_source") ?? "",
      utmMedium: params.get("utm_medium") ?? "",
      utmCampaign: params.get("utm_campaign") ?? "",
    };
  }, []);

  // Move focus to the confirmation so screen readers announce it.
  useEffect(() => {
    if (status === "success") success.current?.focus();
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setErrors({});

    const data = new FormData(event.currentTarget);
    const payload = {
      businessName: data.get("businessName"),
      contactName: data.get("contactName"),
      email: data.get("email"),
      phone: data.get("phone"),
      tier,
      note: data.get("note"),
      company: data.get("company"), // honeypot
      elapsedMs: Math.round(performance.now() - openedAt.current),
      locale,
      ...source.current,
    };

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => ({ ok: false }))) as {
        ok: boolean;
        errors?: Record<string, string>;
      };

      if (response.ok && result.ok) {
        setStatus("success");
        return;
      }

      const next: Partial<Record<ErrorKey, string>> = {};
      for (const key of Object.keys(result.errors ?? {})) {
        if ((FIELD_KEYS as readonly string[]).includes(key)) {
          next[key as keyof Copy["errors"]] = copy.errors[key as keyof Copy["errors"]];
        }
      }
      if (Object.keys(next).length === 0) next.form = copy.errors.server;
      setErrors(next);
      setStatus("idle");
    } catch {
      setErrors({ form: copy.errors.network });
      setStatus("idle");
    }
  }

  if (status === "success") {
    return (
      <div
        ref={success}
        tabIndex={-1}
        role="status"
        className="p-10 text-center focus:outline-none sm:p-14"
      >
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-[var(--och-blue)] text-white">
          <Check className="size-5" aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-3xl tracking-[-0.03em]">{copy.successTitle}</h3>
        <p className="mx-auto mt-3 max-w-sm leading-relaxed text-muted">{copy.successBody}</p>
      </div>
    );
  }

  const field = (key: "businessName" | "contactName" | "email" | "phone") => ({
    id: `och-${key}`,
    name: key,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `och-${key}-error` : undefined,
    className: FIELD,
  });

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2"
    >
      {/* Honeypot: hidden from people, irresistible to bots. */}
      <div aria-hidden="true" className="absolute size-0 overflow-hidden">
        <label htmlFor="och-company">Company</label>
        <input id="och-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset className="min-w-0 sm:col-span-2">
        <legend className={LABEL}>{copy.packageLegend}</legend>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
          {tiers.map((option) => (
            <label
              key={option.id}
              className={cn(
                "flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-gold",
                tier === option.id
                  ? "border-[var(--och-sky)] bg-[var(--och-blue)]/25 shadow-[inset_0_0_0_1px_var(--och-sky)]"
                  : "border-line-strong bg-paper hover:border-white/40"
              )}
            >
              <input
                type="radio"
                name="tier"
                value={option.id}
                checked={tier === option.id}
                onChange={() => setTier(option.id)}
                className="mt-1 size-4 accent-[var(--och-sky)] focus:outline-none"
              />
              <span>
                <span className="block font-medium">
                  {option.name} · {option.price}
                </span>
                <span className="mt-0.5 block text-[0.8125rem] text-muted">{option.blurb}</span>
              </span>
            </label>
          ))}
        </div>
        <FieldError id="och-tier-error" message={errors.tier} />
      </fieldset>

      <div>
        <label htmlFor="och-businessName" className={LABEL}>
          {copy.business}
        </label>
        <input {...field("businessName")} type="text" autoComplete="organization" placeholder={copy.businessPlaceholder} />
        <FieldError id="och-businessName-error" message={errors.businessName} />
      </div>
      <div>
        <label htmlFor="och-contactName" className={LABEL}>
          {copy.name}
        </label>
        <input {...field("contactName")} type="text" autoComplete="name" />
        <FieldError id="och-contactName-error" message={errors.contactName} />
      </div>
      <div>
        <label htmlFor="och-phone" className={LABEL}>
          {copy.phone}
        </label>
        <input {...field("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder={copy.phonePlaceholder} />
        <FieldError id="och-phone-error" message={errors.phone} />
      </div>
      <div>
        <label htmlFor="och-email" className={LABEL}>
          {copy.email}
        </label>
        <input {...field("email")} type="email" inputMode="email" autoComplete="email" placeholder={copy.emailPlaceholder} />
        <FieldError id="och-email-error" message={errors.email} />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="och-note" className={LABEL}>
          {copy.note} <span className="font-normal text-faint">({copy.optional})</span>
        </label>
        <textarea
          id="och-note"
          name="note"
          rows={3}
          maxLength={1000}
          placeholder={copy.notePlaceholder}
          aria-invalid={errors.note ? true : undefined}
          className={cn(FIELD, "h-auto resize-y py-3.5")}
        />
        <FieldError id="och-note-error" message={errors.note} />
      </div>

      {errors.form && (
        <p role="alert" className="rounded-xl border border-error/40 bg-error/5 px-4 py-3 text-sm text-error sm:col-span-2">
          {errors.form}
        </p>
      )}

      <div className="flex flex-col-reverse items-start gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs text-faint">{copy.footnote}</p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className={cn(buttonStyles({ variant: "gold" }), "w-full sm:w-auto")}
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="animate-spin" aria-hidden="true" />
              {copy.sending}
            </>
          ) : (
            <>
              {copy.submit}
              <ArrowUpRight
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
