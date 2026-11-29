import localFont from "next/font/local";
import { Lato } from "next/font/google";

/** Display face — headings, card titles, founder names. Files live in /public. */
export const sfizia = localFont({
  src: [
    { path: "../public/Sfizia-Regular.otf", weight: "400", style: "normal" },
    { path: "../public/Sfizia-RegularItalic.otf", weight: "400", style: "italic" },
    { path: "../public/Sfizia-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-sfizia",
  display: "swap",
});

/**
 * Body face. Figma uses Lato Medium/ExtraBold, which Google Fonts does not ship;
 * Medium maps to 400 and ExtraBold to 700 (the nearest available weights).
 */
export const lato = Lato({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
});
