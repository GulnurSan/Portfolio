import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ToasterProvider from "@/components/ui/ToasterProvider";
import { ThemeProvider } from "@/components/theme-provider";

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
  title: "Gülnur Şan | Sistem ve Dönüşüm Mimarı",
  description: "Geleceğin sistem mühendisi ve dijital dönüşüm mimarı olarak modern web teknolojileri, sistem mimarisi ve kullanıcı deneyimi odaklı projelerim.",
  keywords: ["Gülnur Şan", "Bilgisayar Mühendisi", "Sistem Mimarı", "Dijital Dönüşüm", "Next.js Portfolio", "React Developer"],
  authors: [{ name: 'Gülnur Şan' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`antialiased min-h-screen flex flex-col px-4 md:px-0 pt-4 bg-background text-foreground`}
        style={{ backgroundColor: 'var(--background)', color: 'var(--foreground)' }}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <ToasterProvider />
        </ThemeProvider>
      </body>
    </html>
  );
}
