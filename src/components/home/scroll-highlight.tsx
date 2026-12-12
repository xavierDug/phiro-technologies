"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";

interface ScrollHighlightProps {
  lead: string;
  /** The words that get the gold highlighter when they turn on. */
  strong: string;
  end: string;
  className?: string;
}

interface Word {
  text: string;
  strong: boolean;
}

const split = (text: string, strong: boolean): Word[] =>
  text.split(/\s+/).filter(Boolean).map((t) => ({ text: t, strong }));

/**
 * The home page's statement moment: the words rest at half ink and turn to
 * ink one by one as the paragraph crosses the screen (from its top at 85% of
 * the viewport to its bottom at 45%), and back when scrolling up. Each word
 * switches colour instantly (no transition), and the highlighter under the
 * strong words draws with a transform, so nothing animates but transform.
 *
 * Server HTML and reduced motion show the finished statement, all in ink.
 */
export function ScrollHighlight({ lead, strong, end, className }: ScrollHighlightProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const words = useMemo(() => [...split(lead, false), ...split(strong, true), ...split(end, false)], [lead, strong, end]);
  const [lit, setLit] = useState(words.length);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });

  const sync = (p: number) => setLit(reduce ? words.length : Math.round(p * words.length));
  useMotionValueEvent(scrollYProgress, "change", sync);
  // eslint-disable-next-line react-hooks/exhaustive-deps -- set the starting state once mounted
  useEffect(() => sync(scrollYProgress.get()), [reduce]);

  const firstStrong = words.findIndex((w) => w.strong);
  const strongCount = words.filter((w) => w.strong).length;
  const render = (w: Word, i: number) => (
    <span key={i}>
      <span className={i < lit ? "wh-word is-on" : "wh-word"}>{w.text}</span>{" "}
    </span>
  );

  return (
    <p ref={ref} className={className}>
      {words.slice(0, firstStrong).map((w, i) => render(w, i))}
      <strong className="wh-strong font-[inherit]">
        {words.slice(firstStrong, firstStrong + strongCount).map((w, j) => render(w, firstStrong + j))}
      </strong>
      {words.slice(firstStrong + strongCount).map((w, j) => render(w, firstStrong + strongCount + j))}
    </p>
  );
}
