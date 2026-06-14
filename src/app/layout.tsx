import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NeuroMind AI — A IA Mais Avançada do Planeta",
  description:
    "Transforme sua empresa com inteligência artificial de última geração. Automação inteligente, analytics em tempo real e ROI comprovado de 340%. Teste grátis por 14 dias.",
  keywords: ["inteligência artificial", "IA", "automação", "SaaS", "NeuroMind"],
  openGraph: {
    title: "NeuroMind AI — Revolucione Sua Empresa com IA",
    description: "A plataforma de IA escolhida por 2.400+ empresas em 47 países.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
