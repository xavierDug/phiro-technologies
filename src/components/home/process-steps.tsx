"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { useLiteMotion } from "@/components/motion/motion-provider";
import { cn } from "@/lib/utils";

export interface ProcessStepItem {
  index: string;
  title: string;
  description: string;
  deliverable: string;
  image: { src: string; width: number; height: number; alt: string; position: string };
}

/** How long each step stays open while autoplaying. */
const STEP_MS = 6000;

/**
 * Vertical step list beside one image panel, after the 21st.dev
 * "Feature Section" by ayushmxxn: steps advance on their own, the open one
 * fills its rail as a timer, and the panel cross-fades to that step's image.
 *
 * Adapted rather than pasted: CSS keyframe for the timer (no 100ms state
 * ticks), CSS opacity for the cross-fade (no motion bundle), clickable steps,
 * and autoplay only while in view, not hovered, and not in lite motion.
 */
export function ProcessSteps({ steps, youGet }: { steps: ProcessStepItem[]; youGet: string }) {
  const lite = useLiteMotion();
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const autoplay = !lite;
  const paused = hovered || !inView;
  const next = () => setActive((i) => (i + 1) % steps.length);

  return (
    <div
      ref={rootRef}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16"
    >
      <ol className="order-2 lg:order-1 lg:self-center">
        {steps.map((step, i) => {
          const open = i === active;
          return (
            <li key={step.index} className="relative pl-8 sm:pl-10">
              {/* Rail: hairline for every step; the open one fills in gold. */}
              <span aria-hidden="true" className="absolute top-0 bottom-0 left-0 w-px bg-line-strong">
                {open && (
                  <span
                    key={active}
                    data-paused={paused}
                    onAnimationEnd={next}
                    style={{ "--step-ms": `${STEP_MS}ms` } as React.CSSProperties}
                    className={cn(
                      "absolute inset-0 -left-px w-[3px] bg-gold",
                      autoplay ? "step-fill" : ""
                    )}
                  />
                )}
              </span>

              <button
                type="button"
                onClick={() => setActive(i)}
                aria-expanded={open}
                aria-controls={`process-step-${step.index}`}
                className={cn(
                  "group flex w-full items-baseline gap-4 py-5 text-left transition-colors duration-300",
                  open ? "text-ink" : "text-faint hover:text-muted"
                )}
              >
                <span className="font-mono text-xs tracking-[0.1em]">{step.index}</span>
                <span className="text-[clamp(1.375rem,2.2vw,1.75rem)] tracking-[-0.02em]">{step.title}</span>
              </button>

              {/* grid-rows 0fr → 1fr animates height without measuring it. */}
              <div
                id={`process-step-${step.index}`}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-500 ease-out",
                  open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <div className="pb-7 pl-[calc(0.75rem+1.5ch)]">
                    <p className="max-w-md leading-relaxed text-muted">{step.description}</p>
                    <p className="mt-5 flex items-baseline gap-3 text-sm">
                      <span className="font-mono text-[0.625rem] tracking-[0.14em] text-faint uppercase">
                        {youGet}
                      </span>
                      <span className="font-medium">{step.deliverable}</span>
                    </p>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="relative order-1 aspect-[4/3] overflow-hidden rounded-2xl bg-panel lg:order-2 lg:aspect-[4/5]">
        {steps.map((step, i) => (
          <Image
            key={step.image.src}
            src={step.image.src}
            alt={step.image.alt}
            width={step.image.width}
            height={step.image.height}
            sizes="(max-width: 1024px) 92vw, 640px"
            aria-hidden={i !== active}
            style={{ objectPosition: step.image.position }}
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out",
              i === active ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
            )}
          />
        ))}
        <span
          aria-hidden="true"
          className="absolute bottom-4 left-4 rounded-full bg-paper/90 px-3 py-1.5 font-mono text-[0.6875rem] tracking-[0.1em] text-ink backdrop-blur-sm"
        >
          {steps[active].index} / {String(steps.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
