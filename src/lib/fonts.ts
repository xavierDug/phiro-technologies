import { Geist, Geist_Mono, Inter_Tight, Instrument_Serif } from "next/font/google";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

/** Display face: a tight grotesk set at medium weight. Carries every headline. */
const displaySans = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display-sans",
  display: "swap",
});

/** Used for the single italic accent word inside a headline, and pull quotes. */
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic", "normal"],
  variable: "--font-instrument-serif",
  display: "swap",
});

/** Every font's CSS variable, for the `<html>` element of each root layout. */
export const fontVariables = [
  geist.variable,
  geistMono.variable,
  displaySans.variable,
  instrumentSerif.variable,
].join(" ");
