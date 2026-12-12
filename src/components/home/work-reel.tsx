"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight } from "lucide-react";

import { useLiteMotion } from "@/components/motion/motion-provider";
import { cn } from "@/lib/utils";

export interface ReelItem {
  href: string;
  name: string;
  meta: string;
  cover: string;
  alt: string;
}

interface WorkReelProps {
  items: ReelItem[];
  label: string;
  drag: string;
  view: string;
}

/** How far a card leans at the edge of the screen, and how far it drops there. */
const MAX_TILT = 7;
const MAX_DROP = 70;
/** The set is rendered three times so the reel can wrap with no visible seam. */
const COPIES = 3;
/** The drift, in pixels per second. */
const DRIFT = 34;

/**
 * The projects as big cards on a shallow arc, bleeding off both sides of the
 * hero, in an endless loop with no first or last card. A real horizontal
 * scroller underneath (touch, trackpad, keyboard and
 * Tab all work); a mouse can also drag it. While the pointer is over the reel
 * a gold disc follows it and says what a press does: drag, or view the card.
 *
 * The arc is set from each card's place on screen as the reel scrolls, and the
 * disc follows the pointer: both are skipped in the lite tier, where the cards
 * keep a fixed alternating lean instead. Only transforms change.
 */
export function WorkReel({ items, label, drag, view }: WorkReelProps) {
  const lite = useLiteMotion();
  const track = useRef<HTMLUListElement>(null);
  const disc = useRef<HTMLDivElement>(null);
  const [overReel, setOverReel] = useState(false);
  const [overCard, setOverCard] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const dragState = useRef({
    down: false,
    startX: 0,
    startScroll: 0,
    moved: false,
  });
  const held = useRef(false);
  held.current = overReel || dragging || focusInside;

  // The loop. The middle copy is the real one; whenever the scroll drifts half
  // a set past either end it jumps back by exactly one set, which lands on an
  // identical frame. The first card of the first copy is pulled left by CSS,
  // so the server render already opens on a cut card, and the first jump (to
  // the middle copy) is invisible. Outside the lite tier the reel also drifts
  // slowly, held while the pointer is over it, while it is dragged, while a
  // card has focus and while it is off screen.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const kids = el.children as HTMLCollectionOf<HTMLElement>;
    const n = kids.length / COPIES;
    let pos = 0;
    const shift = (by: number) => {
      el.scrollLeft += by;
      pos += by;
      dragState.current.startScroll += by;
    };
    const wrap = () => {
      const set = kids[n].offsetLeft - kids[0].offsetLeft;
      if (el.scrollLeft < set * 0.5) shift(set);
      else if (el.scrollLeft > set * 1.5) shift(-set);
    };
    wrap();
    pos = el.scrollLeft;
    el.addEventListener("scroll", wrap, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(el);

    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (held.current || !visible || document.hidden) {
        pos = el.scrollLeft;
      } else {
        // Someone scrolled it (wheel, trackpad, keyboard): carry on from there.
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
        pos += (DRIFT * dt) / 1000;
        el.scrollLeft = pos;
      }
      frame = window.requestAnimationFrame(tick);
    };
    if (!lite) frame = window.requestAnimationFrame(tick);

    return () => {
      el.removeEventListener("scroll", wrap);
      io.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [lite]);

  // The arc: each card leans and drops by its distance from the screen's centre.
  useEffect(() => {
    const el = track.current;
    if (!el || lite) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = window.innerWidth / 2;
      for (const card of Array.from(el.children) as HTMLElement[]) {
        const box = card.getBoundingClientRect();
        const d = Math.max(-1.4, Math.min(1.4, (box.left + box.width / 2 - mid) / mid));
        card.style.transform = `translate3d(0, ${(d * d * MAX_DROP).toFixed(1)}px, 0) rotate(${(d * MAX_TILT).toFixed(2)}deg)`;
      }
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      el.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
      for (const card of Array.from(el.children) as HTMLElement[]) card.style.transform = "";
    };
  }, [lite]);

  // The disc trails the pointer with a little lag.
  useEffect(() => {
    const el = disc.current;
    if (!el || lite || !overReel) return;
    const target = { x: -200, y: -200 };
    const pos = { x: -200, y: -200 };
    let first = true;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (first) {
        pos.x = e.clientX;
        pos.y = e.clientY;
        first = false;
      }
    };
    const tick = () => {
      pos.x += (target.x - pos.x) * 0.22;
      pos.y += (target.y - pos.y) * 0.22;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      frame = window.requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    frame = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.cancelAnimationFrame(frame);
    };
  }, [lite, overReel]);

  // Mouse drag. Touch and pens scroll natively.
  const onPointerDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !track.current) return;
    dragState.current = {
      down: true,
      startX: e.clientX,
      startScroll: track.current.scrollLeft,
      moved: false,
    };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    const s = dragState.current;
    if (!s.down || !track.current) return;
    const dx = e.clientX - s.startX;
    if (!s.moved && Math.abs(dx) > 5) {
      s.moved = true;
      setDragging(true);
    }
    if (s.moved) track.current.scrollLeft = s.startScroll - dx;
  };
  const endDrag = () => {
    dragState.current.down = false;
    setDragging(false);
  };
  // A drag that ends on a card must not open it.
  const onClickCapture = (e: React.MouseEvent) => {
    if (dragState.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragState.current.moved = false;
    }
  };

  const discOn = !lite && overReel;

  return (
    <div
      className={cn("relative", discOn && "cursor-none [&_a]:cursor-none")}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOverReel(true)}
      onPointerLeave={() => {
        setOverReel(false);
        setOverCard(false);
        endDrag();
      }}
    >
      <ul
        ref={track}
        aria-label={label}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        onFocus={() => setFocusInside(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocusInside(false)}
        className="reel flex gap-5 overflow-x-auto overflow-y-hidden overscroll-x-contain pt-8 pb-28 select-none sm:gap-8 sm:pb-36"
      >
        {Array.from({ length: COPIES }, (_, copy) =>
          items.map((item, i) => {
            const real = copy === 1;
            return (
              <li
                key={`${copy}-${item.href}`}
                aria-hidden={real ? undefined : true}
                className={cn(
                  "reel-card w-[80vw] shrink-0 sm:w-[54vw] lg:w-[34rem]",
                  // Opens on a card cut by the screen's left edge (about 60% hidden).
                  copy === 0 && i === 0 && "-ml-[48vw] sm:-ml-[32vw] lg:-ml-[20rem]"
                )}
              >
                <Link
                  href={item.href}
                  tabIndex={real ? undefined : -1}
                  draggable={false}
                  onPointerEnter={() => setOverCard(true)}
                  onPointerLeave={() => setOverCard(false)}
                  className="group relative block aspect-[16/10] overflow-hidden rounded-[26px] bg-night-high shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)] outline-offset-4"
                >
                  <Image
                    src={item.cover}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 80vw, (max-width: 1024px) 54vw, 544px"
                    draggable={false}
                    className="object-cover object-top transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.04]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgb(11_11_13/0.92)_0%,rgb(11_11_13/0.55)_32%,transparent_62%)]"
                  />
                  <span className="absolute inset-x-6 bottom-5 flex items-end justify-between gap-4 sm:inset-x-8 sm:bottom-7">
                    <span>
                      <span className="eyebrow block">{item.meta}</span>
                      <span className="mt-2 block font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-none font-medium tracking-[-0.04em] text-on-ink">
                        {item.name}
                      </span>
                    </span>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line-on-ink text-on-ink transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-on-gold">
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })
        )}
      </ul>

      {/* Portalled to <body>: the CSS entrances leave a transform on the hero's
          ancestors, which would make `fixed` relative to them instead of the screen. */}
      {!lite &&
        createPortal(
          <div ref={disc} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-40">
            <span
              className={cn(
                "absolute -top-12 -left-12 grid size-24 place-items-center rounded-full bg-gold text-center font-display text-[0.9375rem] leading-tight font-medium text-on-gold transition-transform duration-300 ease-[var(--ease-expo)]",
                discOn ? (dragging ? "scale-75" : "scale-100") : "scale-0"
              )}
            >
              {overCard && !dragging ? view : drag}
            </span>
          </div>,
          document.body
        )}
    </div>
  );
}
