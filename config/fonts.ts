import {
  Geist,
  Geist_Mono,
  Lora,
  Space_Grotesk,
} from "next/font/google";

export const fontDisplay = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const fontSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const fontMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

// Preload false so non-blog routes (like `/`) don't spend bandwidth preloading serif glyphs
export const fontSerif = Lora({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

export const fontVariablesClassName = [
  fontDisplay.variable,
  fontSans.variable,
  fontMono.variable,
  fontSerif.variable,
].join(" ");
