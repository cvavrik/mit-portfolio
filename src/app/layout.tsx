import type { Metadata } from "next";
import { Alegreya, Lora, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/AppShell";
import { SITE_CONFIG } from "@/data/portfolio";
import { assetPath } from "@/lib/paths";

const alegreya = Alegreya({
  subsets: ["latin"],
  variable: "--font-alegreya",
  display: "swap",
  style: ["normal", "italic"],
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — MIT Media Lab Portfolio`,
  description: SITE_CONFIG.researchStatement,
  icons: {
    icon: assetPath("/favicon.png"),
    shortcut: assetPath("/favicon.png"),
    apple: assetPath("/apple-touch-icon.png"),
  },
  openGraph: {
    type: "website",
    url: SITE_CONFIG.liveDomain,
    title: `${SITE_CONFIG.name} — MIT Media Lab Portfolio`,
    description: SITE_CONFIG.researchStatement,
    images: [
      {
        url: `${SITE_CONFIG.liveDomain}/assets/physarum_gallery.jpg`,
        width: 1600,
        height: 1067,
        alt: "Charlie Vavrik — MIT Media Lab Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — MIT Media Lab Portfolio`,
    description: SITE_CONFIG.researchStatement,
    images: [`${SITE_CONFIG.liveDomain}/assets/physarum_gallery.jpg`],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${alegreya.variable} ${lora.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-paper font-sans text-ink antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
