import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/layout/Footer"; 

// Font configurations
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

// Metadata
export const metadata: Metadata = {
  title: "TheOnlyDecore - Luxury Wedding & Event Decor",
  description: "Turning your dream events into reality with luxury wedding decorations",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-luxury-cream text-luxury-charcoal antialiased">
        {/* Navigation stays at the top of every page */}
        <Navbar />
        
        {/* Main content grows to push the footer down */}
        <main className="flex-grow">
          {children}
        </main>
        
        {/* Your custom Instagram-enabled footer now appears on all pages */}
        <Footer />
      </body>
    </html>
  );
}