import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "La Correspondencia de Santa | Oficina Postal del Polo Norte",
  description:
    "Envía tu carta navideña al Polo Norte y recibe una postal mágica de Santa Claus con estética cálida Borahae.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${fraunces.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-screen antialiased bg-[radial-gradient(circle_at_top_left,#ede9fe_0%,#faf7ff_45%,#fffaf0_100%)] text-[#1e1035] selection:bg-violet-200 selection:text-violet-950">
        {children}
      </body>
    </html>
  );
}
