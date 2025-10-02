import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import personalData from "@/data/personal.json";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: `${personalData.name} - Portfolio`,
  description: personalData.bio,
  keywords: "fotografia, design, portfolio, arte",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="font-sans antialiased bg-gray-100 text-black min-h-screen">
        <Navbar />
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
