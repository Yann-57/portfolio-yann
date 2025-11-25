import type React from "react";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-secondary",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yann Berlingeri | Développeur Fullstack PHP JavaScript & Next.js",
  description: "Développeur fullstack basé au Laos, spécialisé en PHP, JavaScript et Next.js. Création d'applications web modernes et performantes. Portfolio et services de développement web.",
  keywords: ["développeur fullstack", "PHP", "JavaScript", "Next.js", "React", "Laos", "application web", "développement sur-mesure"],
  authors: [{ name: "Yann Berlingeri" }],
  creator: "Yann Berlingeri",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://yannberlingeri.com",
    title: "Yann Berlingeri | Développeur Fullstack PHP JavaScript & Next.js",
    description: "Développeur fullstack basé au Laos, spécialisé en PHP, JavaScript et Next.js. Création d'applications web modernes et performantes.",
    siteName: "Yann Berlingeri Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yann Berlingeri | Développeur Fullstack",
    description: "Développeur fullstack spécialisé en PHP, JavaScript et Next.js",
    creator: "@yannberlingeri",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`scroll-smooth ${plusJakartaSans.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <body className={`${plusJakartaSans.className} antialiased`} suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
