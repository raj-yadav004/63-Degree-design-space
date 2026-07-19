import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "63degree The Space | Premium Interior Designers & Architects Ahmedabad",
    template: "%s | 63degree The Space"
  },
  description: "63degree The Space is a premium interior design and architecture studio in Chandkheda, Ahmedabad. We specialize in bespoke luxury residential interiors, custom modular kitchens, and high-performance commercial workspaces.",
  keywords: [
    "interior designer Ahmedabad",
    "63degree The Space",
    "63 Degree The Space",
    "interior designer Chandkheda",
    "home interior design Ahmedabad",
    "residential interior designer Gujarat",
    "commercial interior designer Ahmedabad",
    "modular kitchen Ahmedabad",
    "architects Ahmedabad"
  ],
  metadataBase: new URL("https://63degreespace.com"),
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "63degree The Space | Premium Interior Designers & Architects Ahmedabad",
    description: "Premium home and office interior design services in Ahmedabad. Custom modular kitchens, luxury living rooms, and turnkey execution with precision in every degree.",
    url: "https://63degreespace.com",
    siteName: "63degree The Space",
    locale: "en_IN",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-bg-light text-brand-bg-dark text-sans selection:bg-brand-accent selection:text-brand-bg-light relative">
        {/* Tactile Noise/Paper Grain Overlay */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.025] bg-grain z-50 hidden md:block" />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
