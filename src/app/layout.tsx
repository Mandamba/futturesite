import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";

const inter = Inter({ 
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "F.IMA Artes Gráficas | Excelência em Impressão e Design",
  description: "Soluções profissionais em impressão offset, digital, design gráfico, packaging e comunicação visual. Qualidade e inovação desde 2003.",
  keywords: "gráfica, impressão, design gráfico, packaging, comunicação visual, offset, digital, FIMA, artes gráficas, Lisboa",
  authors: [{ name: "F.IMA Artes Gráficas" }],
  openGraph: {
    title: "F.IMA Artes Gráficas",
    description: "Excelência em Artes Gráficas desde 2003",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
