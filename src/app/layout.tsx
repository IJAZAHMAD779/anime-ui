import type { Metadata } from "next";
import {
  Archivo_Black,
  Inter_Tight,
  JetBrains_Mono,
  Kaushan_Script,
  Michroma,
  Syncopate,
  Unbounded,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import counts from "@/data/counts.json";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const kaushanScript = Kaushan_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-unbounded",
  display: "swap",
});

const syncopate = Syncopate({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-syncopate",
  display: "swap",
});

const michroma = Michroma({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-michroma",
  display: "swap",
});

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo",
  display: "swap",
});

const fontVars = [
  interTight.variable,
  jetbrainsMono.variable,
  kaushanScript.variable,
  unbounded.variable,
  syncopate.variable,
  michroma.variable,
  archivoBlack.variable,
].join(" ");

export const metadata: Metadata = {
  metadataBase: new URL("https://anime-ui.ijazahmad.dev"),
  title: {
    default: "Anime UI — Crafted for Motion",
    template: "%s — Anime UI",
  },
  description:
    `${counts.components} zero-dependency Web Components powered by damped harmonic springs and a single shared 2D canvas effects engine. Created by Ijaz Ahmad.`,
  keywords: [
    "Anime UI",
    "Web Components",
    "UI Library",
    "Spring Physics",
    "Custom Elements",
    "Next.js",
    "Tailwind CSS",
    "Ijaz Ahmad",
  ],
  authors: [{ name: "Ijaz Ahmad", url: "https://ijazahmad.dev" }],
  creator: "Ijaz Ahmad",
  openGraph: {
    type: "website",
    siteName: "Anime UI",
    title: "Anime UI — Crafted for Motion",
    description:
      `${counts.components} zero-dependency Web Components powered by damped harmonic springs and a single 2D canvas effects engine.`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Anime UI — Crafted for Motion",
    description:
      `${counts.components} zero-dependency Web Components powered by damped harmonic springs and a single 2D canvas effects engine.`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fontVars} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased">
        <ThemeProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
