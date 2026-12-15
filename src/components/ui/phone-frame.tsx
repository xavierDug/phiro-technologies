import Image from "next/image";

import { cn } from "@/lib/utils";

interface PhoneFrameProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** `ink` on paper, `soft` on the dark band so the frame still reads. */
  tone?: "ink" | "soft";
  /** The camera pill. Off when it would cover the capture's own header. */
  notch?: boolean;
  /** Hint for `next/image`: the frame's rendered width. */
  sizes: string;
  className?: string;
}

/**
 * A phone around a real mobile screenshot. Pure CSS (no device image) so it
 * costs one `<Image>` and scales with its width. The screenshot is cropped to
 * the frame from the top, so captures can be any height.
 */
export function PhoneFrame({ src, alt, width, height, tone = "ink", notch = true, sizes, className }: PhoneFrameProps) {
  return (
    <div
      className={cn(
        "aspect-[9/19] rounded-[clamp(1.5rem,2.8vw,2.5rem)] p-[clamp(0.375rem,0.55vw,0.5rem)]",
        tone === "ink"
          ? "bg-night shadow-[0_1px_2px_rgb(11_11_13/0.08),0_24px_48px_-24px_rgb(11_11_13/0.28)]"
          : // On the dark band a shadow can't read; a hairline rim separates the frame instead.
            "bg-night-high shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08),0_1px_2px_rgb(11_11_13/0.1),0_24px_48px_-24px_rgb(11_11_13/0.3)]",
        className
      )}
    >
      <div className="relative h-full overflow-hidden rounded-[clamp(1.125rem,2.2vw,2rem)] bg-panel">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          className="block h-full w-full object-cover object-top"
        />
        {notch && (
          <span
            aria-hidden="true"
            className="absolute top-[2.2%] left-1/2 h-[3.6%] w-[30%] -translate-x-1/2 rounded-full bg-night"
          />
        )}
      </div>
    </div>
  );
}
