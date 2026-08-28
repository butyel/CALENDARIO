import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Radar de Datas — Encontre sua próxima oportunidade de conteúdo",
    template: "%s | Radar de Datas",
  },
  description:
    "Descubra datas comemorativas, comerciais e sazonais que realmente fazem sentido para o seu negócio e transforme cada oportunidade em conteúdo, campanha e vendas.",
  keywords: [
    "calendário de datas",
    "datas comemorativas",
    "marketing",
    "conteúdo",
    "planejamento",
    "oportunidades",
  ],
  openGraph: {
    title: "Radar de Datas",
    description:
      "Encontre sua próxima oportunidade de conteúdo. Descubra datas relevantes para o seu negócio.",
    type: "website",
    locale: "pt_BR",
    siteName: "Radar de Datas",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
