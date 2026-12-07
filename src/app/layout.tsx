import type { Metadata } from "next";
import "@fontsource/inter-tight/latin-300.css";
import "@fontsource/inter-tight/latin-400.css";
import "@fontsource/inter-tight/latin-500.css";
import "@fontsource/inter-tight/latin-600.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-600.css";
import "@fontsource/kaushan-script/latin-400.css";
import "@fontsource/unbounded/latin-700.css";
import "@fontsource/syncopate/latin-700.css";
import "@fontsource/michroma/latin-400.css";
import "@fontsource/archivo-black/latin-400.css";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import counts from "@/data/counts.json";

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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="/cursors/goku.css" />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <ThemeProvider>
          <div className="flex-1">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
