import type { Metadata } from "next";
import { Bricolage_Grotesque, Newsreader, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Stang's — Hot Dogs & Sausages · Corte Madera, CA",
  description:
    "Stang's is a neighborhood hot-dog counter inside The Village at Corte Madera. Snappy links, all-beef dogs, griddled onions, and a line that moves fast.",
  metadataBase: new URL("https://stangshotdogs.com"),
  openGraph: {
    title: "Stang's — Hot Dogs & Sausages",
    description:
      "The Corte Madera lunch counter for a real hot dog. The Village, Marin County.",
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
      className={`${bricolage.variable} ${newsreader.variable} ${jetbrains.variable}`}
    >
      <body className="bg-[var(--color-butcher)] text-[var(--color-charred)] antialiased">
        {children}
      </body>
    </html>
  );
}
