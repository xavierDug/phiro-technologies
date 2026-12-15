"use client";

import { Check, Phone } from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";

import type { OchOfferContent } from "@/content/och-offer";
import { cn } from "@/lib/utils";

type Process = OchOfferContent["process"];
type Visual = Process["visual"];

interface Shot {
  src: string;
  width: number;
  height: number;
}

interface OchStepsProps {
  steps: Process["steps"];
  visual: Visual;
  /** The demo homepage, shown as the draft. */
  draftShot: Shot;
  /** The demo on a phone, shown live. */
  phoneShot: Shot;
}

/** Card surfaces inside the drawings: the page ground, a hairline, a layered shadow. */
const SURFACE = "border border-white/10 bg-paper shadow-[0_40px_80px_-30px_rgb(0_0_0/0.85)]";
const META = "font-mono text-[0.786em] tracking-[0.18em] text-faint uppercase";

/**
 * Four steps, one open at a time; the drawing beside them shows that step's
 * real artefact. Opened by click or keyboard, never on a timer. Only opacity
 * and transform move, and under reduced motion the swap is instant
 * (MotionConfig does not reach CSS, so the transitions carry `motion-reduce:`).
 *
 * The drawings are sized in `em` off a font size tied to the panel's width
 * (container query units), so each scales as one piece; the floor keeps text
 * readable on phones, where the panel is taller to make room.
 */
export function OchSteps({ steps, visual, draftShot, phoneShot }: OchStepsProps) {
  const [open, setOpen] = useState(0);
  const base = useId();

  return (
    <div className="mt-14 grid items-start gap-10 sm:mt-18 lg:grid-cols-[1fr_1.05fr] lg:gap-18">
      <ol className="border-t border-line">
        {steps.map((step, i) => {
          const active = open === i;
          return (
            <li key={step.title} className="border-b border-line">
              <h3>
                <button
                  type="button"
                  aria-expanded={active}
                  aria-controls={`${base}-${i}`}
                  onClick={() => setOpen(i)}
                  className={cn(
                    "flex w-full items-baseline gap-5 py-6 text-left transition-colors duration-300 sm:gap-6 sm:py-7",
                    active ? "text-ink" : "text-faint hover:text-ink"
                  )}
                >
                  <span className={cn("w-7 shrink-0 font-mono text-[0.8125rem]", active && "text-gold")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[clamp(1.375rem,2.4vw,1.75rem)] leading-tight font-medium tracking-[-0.03em]">
                    {step.title}
                  </span>
                </button>
              </h3>
              <div id={`${base}-${i}`} hidden={!active}>
                <p className="och-fade -mt-2 max-w-[30rem] pb-7 pl-12 leading-relaxed text-muted sm:pl-[3.25rem]">
                  {step.body}
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      <div
        aria-hidden="true"
        className="@container relative aspect-[1/1.1] overflow-hidden rounded-3xl border border-line bg-card sm:aspect-[1/0.9] lg:sticky lg:top-28"
      >
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={cn(
              "absolute inset-0 text-[clamp(9.5px,2.42cqw,14px)] transition-[opacity,transform] duration-500 ease-[var(--ease-expo)] motion-reduce:transition-none",
              open === i ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
            )}
          >
            {i === 0 && <FormDrawing form={visual.form} />}
            {i === 1 && <DraftDrawing draft={visual.draft} shot={draftShot} />}
            {i === 2 && <ReviewDrawing review={visual.review} shop={visual.form.shop} />}
            {i === 3 && <LiveDrawing live={visual.live} shot={phoneShot} />}
          </div>
        ))}
      </div>
    </div>
  );
}

function Pill({ children, blue }: { children: React.ReactNode; blue?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-[1.714em] items-center rounded-full border px-[0.714em] font-mono text-[0.786em] whitespace-nowrap",
        blue
          ? "border-[#4d8dff]/30 bg-[#4d8dff]/14 text-[var(--och-sky)]"
          : "border-white/10 bg-white/[0.06] text-muted"
      )}
    >
      {children}
    </span>
  );
}

/** Step 1: the intake form, half filled, the hours field in focus. */
function FormDrawing({ form }: { form: Visual["form"] }) {
  const label = "mt-[1em] block text-[0.857em] text-faint";
  const field = "mt-[0.43em] flex h-[3.143em] items-center overflow-hidden rounded-[0.714em] border px-[1em] whitespace-nowrap";

  return (
    <>
      <div
        className={cn(
          SURFACE,
          "absolute inset-x-[8%] top-[12%] -bottom-[1.714em] rounded-t-[1.714em] border-b-0 px-[1.714em] pt-[1.714em] sm:inset-x-[14%]"
        )}
      >
        <div className="mb-[1.286em] flex items-center justify-between gap-[1em]">
          <span className={META}>{form.title}</span>
          <Pill>{form.step}</Pill>
        </div>
        <span className={label}>{form.shopLabel}</span>
        <div className={cn(field, "border-white/14")}>{form.shop}</div>
        <span className={label}>{form.servicesLabel}</span>
        <div className="mt-[0.43em] flex flex-wrap gap-[0.43em]">
          {form.services.map((service, i) => (
            <span
              key={service}
              className={cn(
                "inline-flex h-[2.14em] items-center rounded-full border px-[0.857em] text-[0.93em]",
                i < 3 ? "border-[#4d8dff]/45 bg-[#4d8dff]/16 text-[#dbe6ff]" : "border-white/14 text-muted"
              )}
            >
              {service}
            </span>
          ))}
          <span className="inline-flex h-[2.14em] items-center rounded-full border border-dashed border-white/14 px-[0.857em] text-[0.93em] text-muted">
            {form.add}
          </span>
        </div>
        <span className={label}>{form.hoursLabel}</span>
        <div className={cn(field, "border-gold shadow-[0_0_0_1px_var(--gold)]")}>
          {form.hours}
          <i className="och-caret ml-0.5 inline-block h-[1.21em] w-[1.5px] bg-gold" />
        </div>
        <div className="mt-[1.43em] grid h-[3.143em] place-items-center rounded-full bg-gold font-medium text-on-gold">
          {form.next}
        </div>
      </div>
      <span className="absolute top-[6%] right-[5%] rounded-full border border-white/12 bg-[#1a2234] px-[1em] py-[0.57em] text-[0.93em] shadow-[0_20px_40px_-20px_rgb(0_0_0/0.8)] sm:right-[7%]">
        {form.time}
      </span>
    </>
  );
}

/** Step 2: the draft in a browser, with its checks on top. */
function DraftDrawing({ draft, shot }: { draft: Visual["draft"]; shot: Shot }) {
  return (
    <>
      <div className="absolute top-[12%] -right-[12%] left-[10%] overflow-hidden rounded-[1em] border border-white/10 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
        <div className="flex h-[2.29em] items-center gap-[0.43em] bg-[#141b2a] px-[0.857em]">
          <i className="size-[0.57em] rounded-full bg-white/15" />
          <i className="size-[0.57em] rounded-full bg-white/15" />
          <i className="size-[0.57em] rounded-full bg-white/15" />
          <span className="ml-[0.857em] font-mono text-[0.786em] text-faint">{draft.url}</span>
        </div>
        <Image
          src={shot.src}
          alt=""
          width={shot.width}
          height={shot.height}
          sizes="(max-width: 1024px) 90vw, 640px"
          className="block h-auto w-full"
        />
      </div>
      <div className={cn(SURFACE, "absolute bottom-[9%] left-[6%] w-[64%] rounded-[1.14em] px-[1.43em] py-[1.29em] sm:w-[58%]")}>
        <div className="mb-[0.3em] flex items-center justify-between gap-[1em]">
          <span className={META}>{draft.title}</span>
          <Pill blue>{draft.tag}</Pill>
        </div>
        {draft.checks.map((check) => (
          <p key={check} className="mt-[0.71em] flex items-center gap-[0.71em] text-[#d9dce3]">
            <span className="grid size-[1.43em] shrink-0 place-items-center rounded-full bg-[var(--och-sky)]/18 text-[var(--och-sky)]">
              <Check className="size-[0.857em]" strokeWidth={3} />
            </span>
            {check}
          </p>
        ))}
      </div>
    </>
  );
}

/** Step 3: the change request and the reply, as a message thread. */
function ReviewDrawing({ review, shop }: { review: Visual["review"]; shop: string }) {
  return (
    <div
      className={cn(
        SURFACE,
        "absolute inset-x-[7%] top-1/2 -translate-y-[52%] rounded-[1.43em] p-[1.43em] sm:inset-x-[12%]"
      )}
    >
      <div className="mb-[0.43em] flex items-center gap-[0.857em] border-b border-white/8 pb-[1.14em]">
        <span className="grid size-[2.43em] shrink-0 place-items-center rounded-full bg-[#ff7a1a]/16 font-mono text-[0.857em] text-[#ffb27a]">
          {review.initials}
        </span>
        <span>
          <span className="block font-display text-[1.07em] leading-tight font-medium">{shop}</span>
          <span className="mt-0.5 block text-[0.857em] text-faint">{review.sub}</span>
        </span>
      </div>
      {review.messages.map((message) => (
        <div key={message.time} className={cn("mt-[0.857em] flex flex-col", message.from === "us" && "items-end")}>
          <p
            className={cn(
              "max-w-[82%] rounded-[1.29em] px-[1.14em] py-[0.857em] leading-[1.45]",
              message.from === "us" ? "rounded-br-[0.43em] bg-[var(--och-blue)] text-white" : "rounded-bl-[0.43em] bg-[#1a2234]"
            )}
          >
            {message.text}
          </p>
          <span className="mt-1 font-mono text-[0.786em] text-faint">{message.time}</span>
        </div>
      ))}
    </div>
  );
}

/** Step 4: the site live on a phone, and the first call coming in. */
function LiveDrawing({ live, shot }: { live: Visual["live"]; shot: Shot }) {
  return (
    <>
      <span className="absolute top-[8%] left-1/2 flex h-[2.43em] -translate-x-1/2 items-center gap-[0.57em] rounded-full border border-white/12 bg-paper pr-[0.43em] pl-[0.857em] font-mono text-[0.857em] whitespace-nowrap text-[#7ee2a0]">
        <i className="size-[0.5em] rounded-full bg-[#34c759]" />
        {live.label}
        <span className="inline-flex h-[1.714em] items-center rounded-full bg-white/[0.06] px-[0.714em] text-ink">{live.url}</span>
      </span>
      <div className="absolute top-[20%] left-1/2 w-[48%] -translate-x-1/2 rounded-[2.43em] bg-[#0a0f1a] p-[0.5em] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08),0_40px_80px_-30px_rgb(0_0_0/0.9)] sm:w-[44%]">
        <Image
          src={shot.src}
          alt=""
          width={shot.width}
          height={shot.height}
          sizes="(max-width: 1024px) 45vw, 260px"
          className="block aspect-[438/955] w-full rounded-[2em] object-cover object-top"
        />
      </div>
      <div className="absolute bottom-[16%] left-[6%] flex items-center gap-[0.857em] rounded-[1.29em] border border-white/12 bg-[#0e1524]/96 py-[0.857em] pr-[1.29em] pl-[0.857em] shadow-[0_30px_60px_-24px_rgb(0_0_0/0.9)] sm:left-[9%]">
        <span className="grid size-[2.57em] shrink-0 place-items-center rounded-full bg-[#34c759] text-[#062b12]">
          <Phone className="size-[1.14em]" />
        </span>
        <span>
          <span className="block font-display text-[1.07em] leading-tight font-medium">{live.call}</span>
          <span className="mt-0.5 block text-[0.857em] text-faint">{live.callFrom}</span>
        </span>
      </div>
    </>
  );
}
