import Image from "next/image";

import { cn } from "@/lib/utils";

/** Height of the browser bar, kept in step with the `--bar` used in the fit. */
const BAR = "2.25rem";

/**
 * A capture shown whole: a browser window (or a phone) drawn at the
 * picture's own proportions and scaled to fit its parent, never cropped or
 * enlarged past the box. The parent must be positioned and sized; the fit
 * uses container query units on the wrapper, so it costs no JavaScript.
 */
export function ScreenFit({
  src,
  alt,
  width,
  height,
  phone = false,
  sizes,
  priority = false,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Draw a phone around a mobile capture instead of browser chrome. */
  phone?: boolean;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const ratio = width / height;

  return (
    <div className={cn("absolute inset-0 grid place-items-center [container-type:size]", className)}>
      {phone ? (
        <div
          className="rounded-[clamp(1.5rem,7cqh,2.75rem)] bg-night p-[clamp(0.3rem,1.2cqh,0.55rem)] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1),0_40px_80px_-40px_rgb(0_0_0/0.9)]"
          style={{ height: "100cqh", aspectRatio: `${ratio}` }}
        >
          <div className="relative h-full overflow-hidden rounded-[clamp(1.2rem,5.8cqh,2.3rem)] bg-panel">
            <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={90} className="object-cover object-top" />
          </div>
        </div>
      ) : (
        <div
          className="overflow-hidden rounded-[14px] border border-white/10 bg-night-raised shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)]"
          style={{ width: `min(100cqw, (100cqh - ${BAR}) * ${ratio})` }}
        >
          <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-white/10 px-3.5" style={{ height: BAR }}>
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </div>
          <div className="relative" style={{ aspectRatio: `${ratio}` }}>
            <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={90} className="object-cover" />
          </div>
        </div>
      )}
    </div>
  );
}
