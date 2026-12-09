import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QuantumNeo · Plataforma de estudio de Física",
  description:
    "Plataforma para aprender Física: Mecánica Cuántica basada en el Griffiths (caps. 2, 4 y 5: conceptos en capas, 49 problemas del libro, tareas, simulacro escrito y modo examen) y Mecánica Estadística basada en los apuntes del profesor Eduardo Ludeña (incorporación por lotes).",
  keywords: [
    "física",
    "QuantumNeo",
    "mecánica cuántica",
    "física estadística",
    "mecánica estadística",
    "Griffiths",
    "Schrödinger",
    "átomo de hidrógeno",
    "partículas idénticas",
    "espín",
    "pozo infinito",
    "oscilador armónico",
    "tunneling",
    "Eduardo Ludeña",
    "apuntes de clase",
    "estudio interactivo",
  ],
  authors: [{ name: "QuantumNeo · Plataforma de estudio de Física" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
