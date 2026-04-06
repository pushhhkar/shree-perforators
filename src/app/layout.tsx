import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Kissan Perforators | Precision Perforated Metal Solutions",
  description:
    "India's trusted manufacturer of perforated metal sheets, laser cutting services, wire mesh, expanded metal, cable trays, and demister pads since 1970. Plant in Rewari, Haryana.",
  keywords:
    "perforated metal sheets, laser cutting, wire mesh, expanded metal, cable trays, demister pads, Rewari, Haryana",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`} suppressHydrationWarning>
      <body className="bg-gray-950 text-white antialiased min-h-screen flex flex-col" suppressHydrationWarning>
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
