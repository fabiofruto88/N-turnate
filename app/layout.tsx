import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "PortGate — Acceso inteligente a puertos para tu flota",
  description:
    "Software B2B que pre-verifica documentos y turnos de tractomulas antes de llegar al puerto. Elimina devoluciones y horas muertas en la Costa Caribe colombiana.",
  generator: "v0.app",
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: "#0A2540",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CO" className={`${inter.variable} scroll-smooth`}>
      <body className="bg-navy font-sans antialiased">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
