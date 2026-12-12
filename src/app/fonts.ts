import localFont from "next/font/local";

// Font serviti dal sito stesso (niente richieste a Google Fonts, caricamento più veloce)
export const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin-wght-normal.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-wght-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

export const jost = localFont({
  src: [{ path: "./fonts/jost-latin-wght-normal.woff2", weight: "300 700", style: "normal" }],
  variable: "--font-jost",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});
