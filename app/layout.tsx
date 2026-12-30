import type { Metadata, Viewport } from "next";
import { Arimo, EB_Garamond, JetBrains_Mono, Silkscreen } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";

export const viewport: Viewport = {
  viewportFit: "cover",
};

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const arimo = Arimo({
  variable: "--font-arimo",
  subsets: ["latin"],
  weight: "700",
});

const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const silkscreen = Silkscreen({
  variable: "--font-silkscreen",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const description = `Select a chapter on ${site.name} — ${site.chapters.map(({ title }) => title).join(", ")}.`;

export const metadata: Metadata = {
  title: "THIS NOT MY ID",
  description,
  openGraph: {
    title: "THIS NOT MY ID",
    description,
    url: "https://thisnot.my.id",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "THIS NOT MY ID",
    creator: "@asetdunia",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme={site.chapters[0].theme}
      className={`${jetbrainsMono.variable} ${garamond.variable} ${silkscreen.variable} ${arimo.variable}`}
    >
      <body className="antialiased font-mono">
        {children}
      </body>
    </html>
  );
}
