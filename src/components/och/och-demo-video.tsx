"use client";

import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

interface OchDemoVideoProps {
  src: string;
  poster: string;
  width: number;
  height: number;
  /** [start, end] in seconds, one per note. */
  chapters: readonly (readonly [number, number])[];
  notes: { title: string; body: string }[];
  label: string;
  chaptersLabel: string;
  play: string;
  pause: string;
}

type NavigatorWithHints = Navigator & { connection?: { saveData?: boolean } };

/**
 * The demo recording with its chapters as the timeline: each chapter's bar
 * fills while its part plays, and clicking one jumps there. Plays muted on a
 * loop only while on screen, with a pause button (it runs past 5 s).
 *
 * Gated on reduced motion and data saver, not on `useLiteMotion()`: the lite
 * tier also covers every touch device, and the recording is the page's proof,
 * not decoration. Video decoding is hardware work, unlike the scroll and
 * cursor effects the lite tier exists for. Under reduced motion or data saver
 * it rests on the poster until the visitor presses play.
 *
 * Progress bars are written straight to the DOM each frame (transform only);
 * React state changes only when the chapter or play state does.
 */
export function OchDemoVideo({
  src,
  poster,
  width,
  height,
  chapters,
  notes,
  label,
  chaptersLabel,
  play,
  pause,
}: OchDemoVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const barsRef = useRef<(HTMLSpanElement | null)[]>([]);
  /** Whether the visitor wants it playing; off screen it pauses either way. */
  const wantRef = useRef(false);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  const paint = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const t = video.currentTime;
    let current = 0;
    chapters.forEach(([start, end], i) => {
      const k = Math.min(1, Math.max(0, (t - start) / (end - start)));
      const bar = barsRef.current[i];
      if (bar) bar.style.transform = `scaleX(${k})`;
      if (t >= start) current = i;
    });
    setActive((prev) => (prev === current ? prev : current));
  }, [chapters]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as NavigatorWithHints).connection?.saveData === true;
    wantRef.current = !reduced && !saveData;
    if (wantRef.current) video.preload = "auto";

    let raf = 0;
    const loop = () => {
      paint();
      raf = requestAnimationFrame(loop);
    };
    const onPlay = () => {
      setPlaying(true);
      cancelAnimationFrame(raf);
      loop();
    };
    const onPause = () => {
      setPlaying(false);
      cancelAnimationFrame(raf);
      paint();
    };
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && wantRef.current) video.play().catch(() => {});
        else if (!entry.isIntersecting) video.pause();
      },
      { threshold: 0.15 }
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, [paint]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    wantRef.current = video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const seek = (i: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = chapters[i][0];
    paint();
    if (wantRef.current) video.play().catch(() => {});
  };

  return (
    <>
      <div className="overflow-hidden rounded-2xl bg-[#111827] shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_50px_140px_-40px_rgb(0_0_0/0.9)] sm:rounded-[20px]">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          width={width}
          height={height}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          aria-label={label}
          className="block h-auto w-full"
        />
      </div>

      <div className="mt-5 flex items-start gap-4 sm:gap-6">
        <ol aria-label={chaptersLabel} className="grid flex-1 grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4">
          {notes.map((note, i) => {
            const on = active === i;
            return (
              <li key={note.title}>
                <button
                  type="button"
                  onClick={() => seek(i)}
                  aria-current={on ? "step" : undefined}
                  className={cn(
                    "group block w-full text-left transition-colors duration-300",
                    on ? "text-ink" : "text-faint hover:text-ink"
                  )}
                >
                  <span className="block h-0.5 overflow-hidden rounded-full bg-white/12">
                    <span
                      ref={(el) => {
                        barsRef.current[i] = el;
                      }}
                      className="block h-full w-full origin-left bg-gold [transform:scaleX(0)]"
                    />
                  </span>
                  <span className={cn("mt-4 block font-mono text-xs", on ? "text-gold" : "text-faint")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-2.5 block font-display text-[1.0625rem] leading-snug font-medium tracking-[-0.02em]">
                    {note.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{note.body}</span>
                </button>
              </li>
            );
          })}
        </ol>

        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? pause : play}
          className="grid size-11 shrink-0 place-items-center rounded-full border border-white/18 bg-white/[0.04] text-ink transition-colors duration-300 hover:border-ink"
        >
          {playing ? (
            <Pause aria-hidden="true" className="size-4" />
          ) : (
            <Play aria-hidden="true" className="size-4 translate-x-px fill-current" />
          )}
        </button>
      </div>
    </>
  );
}
