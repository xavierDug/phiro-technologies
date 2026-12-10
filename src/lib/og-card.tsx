import { ImageResponse } from "next/og";

/**
 * The 1200×630 social card for blog posts and service pages: eyebrow, the
 * headline (with its serif-italic accent word on a gold highlighter when the
 * page has one) and the site address, on the paper ground.
 *
 * Rendered at build time (the routes are static), so the font fetch below
 * happens once per build, never per visitor. If Google Fonts is unreachable the
 * card falls back to the default sans instead of failing the build.
 */

export const OG_SIZE = { width: 1200, height: 630 } as const;

const PAPER = "#f6f4ef";
const INK = "#0b0b0d";
const MUTED = "#55555b";
const GOLD = "#f5c843";

async function googleFont(family: string, query: string): Promise<ArrayBuffer | null> {
  try {
    // No browser UA, so the CSS API answers with TrueType, which Satori reads.
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}:${query}&display=swap`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

export interface OgCardInput {
  eyebrow: string;
  title: string;
  /** Serif-italic accent word, appended to the title. */
  accent?: string;
  /** Trailing punctuation after the accent. */
  end?: string;
}

export async function renderOgCard({ eyebrow, title, accent, end = "" }: OgCardInput): Promise<ImageResponse> {
  const [sans, serif] = await Promise.all([
    googleFont("Inter+Tight", "wght@600"),
    googleFont("Instrument+Serif", "ital@1"),
  ]);
  const fonts = [
    ...(sans ? [{ name: "Display", data: sans, weight: 600 as const, style: "normal" as const }] : []),
    ...(serif ? [{ name: "Serif", data: serif, weight: 400 as const, style: "italic" as const }] : []),
  ];
  const long = title.length + (accent?.length ?? 0) > 60;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: PAPER,
          color: INK,
          padding: "72px 80px",
          fontFamily: "Display",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, letterSpacing: "0.12em" }}>
          <div style={{ width: 16, height: 16, borderRadius: 999, background: GOLD }} />
          PHIRO
          <span style={{ color: MUTED, marginLeft: 18, fontSize: 22, textTransform: "uppercase" }}>{eyebrow}</span>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "baseline",
            fontSize: long ? 64 : 80,
            lineHeight: 1.05,
            letterSpacing: "-0.04em",
            maxWidth: 1000,
          }}
        >
          {/* One span per word: Satori wraps flex children, not text runs, so
              this is what lets the accent word sit on the title's last line. */}
          {title.split(" ").map((word, i) => (
            <span key={i} style={{ marginRight: "0.24em" }}>
              {word}
            </span>
          ))}
          {accent && (
            <span style={{ display: "flex" }}>
              <span style={{ fontFamily: "Serif", fontStyle: "italic", letterSpacing: "-0.01em", background: GOLD, padding: "0 10px" }}>
                {accent}
              </span>
              {end}
            </span>
          )}
        </div>
        <div style={{ display: "flex", fontSize: 24, color: MUTED }}>phirotechnologies.com</div>
      </div>
    ),
    { ...OG_SIZE, fonts }
  );
}
