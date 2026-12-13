import type { Metadata, Viewport } from "next";
import { Archivo, Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "../components/smooth-scroll";
import { Cursor } from "../components/cursor";
import { Preloader } from "../components/preloader";
import { ScrollProgress } from "../components/scroll-progress";

const display = Archivo({ variable: "--font-display", subsets: ["latin"], weight: ["700", "800", "900"] });
const body = Inter({ variable: "--font-body", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["italic"] });

export const metadata: Metadata = {
  title: "Tadiwos · Graphic Designer & Photographer",
  description:
    "Creative portfolio of Tadiwos — graphic designer and photographer with 3+ years of experience in posters, social media design, portraits, events and photo editing.",
};

export const viewport: Viewport = {
  themeColor: "#111827",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${serif.variable} is-loading`}>
      <body>
        <Preloader />
        <SmoothScroll />
        <ScrollProgress />
        <Cursor />
        {children}
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
