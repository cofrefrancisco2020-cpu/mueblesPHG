import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Muebles PHG | Muebles de madera sólida en Puerto Montt",
  description: "Fabricación local de muebles de madera sólida, cocinas, clósets, comedores y tapicería en Puerto Montt. Cotiza directamente por WhatsApp.",
  applicationName: "Muebles PHG",
  keywords: ["muebles Puerto Montt", "muebles de madera", "cocinas a medida", "clósets de madera", "tapicería Puerto Montt", "comedores de madera"],
  authors: [{ name: "Muebles PHG" }],
  creator: "Muebles PHG",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.png", shortcut: "/favicon.png", apple: "/favicon.png" },
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: "Muebles PHG",
    url: "/",
    title: "Muebles PHG | Madera sólida & tapicería",
    description: "Muebles con oficio, hechos en Puerto Montt. Cocinas, clósets, comedores, vanitorios y tapicería.",
    images: [{ url: "/og.png", width: 1708, height: 910, alt: "Muebles PHG — Madera sólida y tapicería en Puerto Montt" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muebles PHG | Madera sólida & tapicería",
    description: "Muebles con oficio, hechos en Puerto Montt.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#233e34",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CL">
      <body>{children}</body>
    </html>
  );
}
