import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jeffrae A. Sapla — Full-Stack Web Developer",
  description:
    "Full-stack web developer building cooperative management, payroll, and inventory systems with Laravel, React, and Inertia.js.",
  metadataBase: new URL("https://jeffraesapla.dev"),
  openGraph: {
    title: "Jeffrae A. Sapla — Full-Stack Web Developer",
    description:
      "Full-stack web developer building cooperative management, payroll, and inventory systems with Laravel, React, and Inertia.js.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${space.variable} ${inter.variable} ${jetbrains.variable} font-body bg-bg text-text antialiased`}
      >
        {children}
      </body>
    </html>
  );
}