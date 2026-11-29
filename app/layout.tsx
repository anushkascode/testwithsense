import type { Metadata } from "next";
import { lato, sfizia } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sense AI — AI for humans, built with humans",
  description:
    "Sense AI runs user tests for AI products with real people. Request a test in Slack and get human-reviewed findings back in your thread.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sfizia.variable} ${lato.variable} antialiased`}>
      <body className="min-h-full bg-cream font-body text-navy">{children}</body>
    </html>
  );
}
