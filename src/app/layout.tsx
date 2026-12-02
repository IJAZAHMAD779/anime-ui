import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://anime-ui.ijazahmad.dev"),
  title: {
    default: "Anime UI — Crafted for Motion",
    template: "%s — Anime UI",
  },
  description:
    "100 zero-dependency Web Components powered by damped harmonic springs and a single shared 2D canvas effects engine. Created by Ijaz Ahmad.",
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
      "100 zero-dependency Web Components powered by damped harmonic springs and a single 2D canvas effects engine.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anime UI — Crafted for Motion",
    description:
      "100 zero-dependency Web Components powered by damped harmonic springs and a single 2D canvas effects engine.",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter+Tight:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Kaushan+Script&family=Michroma&family=Syncopate:wght@700&family=Unbounded:wght@700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <ThemeProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </ThemeProvider>
        <Script src="/anime-ui/core.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
