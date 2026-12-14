"use client";

import { Check } from "lucide-react";
import { useId, useState } from "react";

import type { OchOfferContent } from "@/content/och-offer";
import { cn } from "@/lib/utils";

type Process = OchOfferContent["process"];

interface OchStepsProps {
  steps: Process["steps"];
  visual: Process["visual"];
  /** Field labels for the first drawing, taken from the real form. */
  fields: string[];
}

/**
 * Four steps, one open at a time; the drawing beside them shows that step.
 * Opened by click or keyboard, never on a timer. Only opacity and transform
 * move, and under reduced motion the swap is instant (MotionConfig does not
 * reach CSS, so the transition classes carry `motion-reduce:`).
 */
export function OchSteps({ steps, visual, fields }: OchStepsProps) {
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
        className="relative aspect-[1/0.86] overflow-hidden rounded-3xl border border-line bg-card lg:sticky lg:top-28"
      >
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={cn(
              "absolute inset-0 grid place-items-center p-6 transition-[opacity,transform] duration-500 ease-[var(--ease-expo)] motion-reduce:transition-none sm:p-12",
              open === i ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
            )}
          >
            <div className="w-full max-w-[27rem] rounded-2xl border border-white/10 bg-paper p-5 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)] sm:p-6">
              {i === 0 && <FormDrawing title={visual.form} fields={fields} />}
              {i === 1 && <DraftDrawing title={visual.draft} checks={visual.checks} />}
              {i === 2 && <ReviewDrawing title={visual.review} notes={visual.notes} />}
              {i === 3 && <LiveDrawing live={visual.live} url={visual.url} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[0.6875rem] tracking-[0.18em] text-faint uppercase">{children}</p>;
}

function FormDrawing({ title, fields }: { title: string; fields: string[] }) {
  return (
    <>
      <Label>{title}</Label>
      {fields.map((field) => (
        <div key={field} className="mt-3 flex h-11 items-center rounded-[10px] border border-line-strong px-3.5 text-xs text-faint">
          {field}
        </div>
      ))}
      <div className="mt-4 h-10 w-36 rounded-full bg-gold/90" />
    </>
  );
}

function CheckRow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-3 flex items-center gap-2.5 text-sm">
      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[var(--och-sky)]/15 text-[var(--och-sky)]">
        <Check className="size-3" strokeWidth={3} />
      </span>
      {children}
    </p>
  );
}

/** A wireframe of a garage homepage: headline bars and the orange call button the demo uses. */
function PageSketch({ children }: { children?: React.ReactNode }) {
  return (
    <div className="relative mt-4 rounded-xl border border-white/[0.08] bg-[linear-gradient(180deg,#1c2538,#121a2b)] p-4">
      <div className="h-3 w-3/5 rounded-full bg-white/50" />
      <div className="mt-2 h-3 w-2/5 rounded-full bg-white/30" />
      <div className="mt-5 flex gap-2">
        <div className="h-7 w-24 rounded-md bg-[#ff7a1a]" />
        <div className="h-7 w-20 rounded-md border border-white/25" />
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2">
        <div className="h-10 rounded-md bg-white/[0.06]" />
        <div className="h-10 rounded-md bg-white/[0.06]" />
        <div className="h-10 rounded-md bg-white/[0.06]" />
      </div>
      {children}
    </div>
  );
}

function DraftDrawing({ title, checks }: { title: string; checks: [string, string] }) {
  return (
    <>
      <Label>{title}</Label>
      <PageSketch />
      <CheckRow>{checks[0]}</CheckRow>
      <CheckRow>{checks[1]}</CheckRow>
    </>
  );
}

function ReviewDrawing({ title, notes }: { title: string; notes: [string, string] }) {
  return (
    <>
      <Label>{title}</Label>
      <PageSketch>
        <span className="absolute top-3 right-3 max-w-[60%] rounded-lg rounded-tr-sm bg-[var(--och-blue)] px-3 py-2 text-xs leading-snug text-white">
          {notes[0]}
        </span>
        <span className="absolute right-6 bottom-5 max-w-[60%] rounded-lg rounded-br-sm bg-[var(--och-blue)] px-3 py-2 text-xs leading-snug text-white">
          {notes[1]}
        </span>
      </PageSketch>
    </>
  );
}

function LiveDrawing({ live, url }: { live: string; url: string }) {
  return (
    <>
      <span className="inline-flex h-7 items-center gap-2 rounded-full bg-[#34c759]/15 px-3 font-mono text-xs text-[#7ee2a0]">
        <span className="size-1.5 rounded-full bg-[#34c759]" />
        {live}
      </span>
      <p className="mt-5 font-display text-[1.75rem] leading-tight font-medium tracking-[-0.03em]">{url}</p>
      <PageSketch />
    </>
  );
}
