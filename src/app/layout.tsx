import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AlquiGo | Alquila lo que necesitas. Gana con lo que no usas.",
  description:
    "Plataforma de alquiler temporal de productos entre personas y negocios. Encuentra herramientas, tecnología, equipos y más cerca de ti, o genera ingresos prestando tus productos de forma segura.",
  keywords: [
    "alquiler",
    "alquiler temporal",
    "prestar productos",
    "economía colaborativa",
    "AlquiGo",
    "alquiler de herramientas",
    "alquiler de tecnología",
  ],
  authors: [{ name: "AlquiGo" }],
  openGraph: {
    title: "AlquiGo | Alquila lo que necesitas. Gana con lo que no usas.",
    description:
      "Encuentra productos cerca de ti o genera ingresos alquilando los tuyos de forma segura.",
    type: "website",
    locale: "es_ES",
    siteName: "AlquiGo",
  },
  twitter: {
    card: "summary_large_image",
    title: "AlquiGo | Alquiler temporal de productos",
    description:
      "Alquila lo que necesitas. Gana con lo que no usas.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logo-alquigo.png",
    apple: "/logo-alquigo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
