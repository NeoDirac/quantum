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
  title: "Mecánica Cuántica · Griffiths — Caps. 2 · 4 · 5 — Plataforma de estudio",
  description: "Plataforma interactiva para aprender a resolver problemas de mecánica cuántica (Griffiths, capítulos 2, 4 y 5): conceptos en capas, ejercicios guiados, pistas progresivas, Tareas 5 y 6, simulacro del examen oral y modo examen.",
  keywords: ["mecánica cuántica", "Griffiths", "Schrödinger", "átomo de hidrógeno", "partículas idénticas", "espín", "pozo infinito", "oscilador armónico", "tunneling", "estudio interactivo"],
  authors: [{ name: "Plataforma de estudio QM" }],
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
