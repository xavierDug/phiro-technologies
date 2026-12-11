"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

interface DevelopImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
}

/**
 * Stages, read by the `.develop` rules in globals.css:
 * 0 at rest (server HTML, reduced motion, or already on screen at load)
 * 1 armed: a faint grey print over a grey print, picture slightly zoomed
 * 2 the faint print fades (the darks arrive) · 3 the grey print fades (colour)
 * 4 done: the prints are removed.
 */
type Stage = 0 | 1 | 2 | 3 | 4;

/**
 * The featured case study's moment: one large screenshot develops once as it
 * scrolls in, like a print in the tray: faint grey, then its darks, then its
 * colour, settling from a slight zoom (about 1.6 s). The prints are two copies
 * of the same image with a static CSS filter, faded out in turn, so only
 * opacity and transform animate, and the copies share the browser's cached file.
 */
export function DevelopImage({ src, alt, width, height, sizes, className }: DevelopImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [stage, setStage] = useState<Stage>(0);

  // Arm only when the picture starts below the fold, so nothing on screen ever turns grey.
  useEffect(() => {
    const el = ref.current;
    if (reduce || !el || el.getBoundingClientRect().top < window.innerHeight) return;
    setStage(1);
  }, [reduce]);

  useEffect(() => {
    if (stage === 1 && inView) setStage(2);
  }, [stage, inView]);

  useEffect(() => {
    if (stage !== 2 && stage !== 3) return;
    const t = window.setTimeout(() => setStage(stage === 2 ? 3 : 4), 800);
    return () => window.clearTimeout(t);
  }, [stage]);

  const prints = stage >= 1 && stage <= 3;

  return (
    <div ref={ref} data-stage={stage} className={cn("develop relative overflow-hidden", className)}>
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className="w-full" />
      {prints && (
        <>
          <Image src={src} alt="" aria-hidden="true" width={width} height={height} sizes={sizes} className="develop-print develop-print--grey" />
          <Image src={src} alt="" aria-hidden="true" width={width} height={height} sizes={sizes} className="develop-print develop-print--faint" />
        </>
      )}
    </div>
  );
}
