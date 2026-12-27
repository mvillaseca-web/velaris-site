import type { Metadata, Viewport } from "next";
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

const siteUrl = "https://www.velarisconsulting.cl";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Velaris Consulting | Más oportunidades de venta, mejor tasa de conversión",
    template: "%s | Velaris Consulting",
  },
  description:
    "Consultoría comercial y desarrollo de sistemas digitales: landings, sitios web y funnels diseñados para convertir leads en oportunidades de venta.",
  keywords: [
    "consultoría comercial",
    "landing pages",
    "funnels de conversión",
    "tasa de conversión",
    "desarrollo web",
    "oportunidades de venta",
    "generación de leads",
  ],
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: siteUrl,
    siteName: "Velaris Consulting",
    title: "Velaris Consulting | Más oportunidades de venta, mejor tasa de conversión",
    description:
      "Consultoría comercial y desarrollo web experto: landings y funnels que convierten leads en ventas.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f7f9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} bg-background antialiased`}
    >
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
