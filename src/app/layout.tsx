import type { Metadata } from "next";
import { Inter, Fraunces, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Taus Overseas",
    default: "Taus Overseas | Premium Dehydrated Garlic & Onion Exports",
  },
  description: "Taus Overseas is an India-based export house specializing in premium dehydrated garlic and onion, sourced direct from contracted farms and processed to global food-safety standards.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${ibmPlexMono.variable} antialiased`}
    >
      <body className="font-sans antialiased">
        <Navbar />
        <main className="w-full">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
