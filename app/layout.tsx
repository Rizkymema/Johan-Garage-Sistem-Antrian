import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const titleFont = Bebas_Neue({
  variable: "--font-title",
  subsets: ["latin"],
  weight: ["400"],
});

const bodyFont = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "JOHAN GARAGE | Monitoring Servis Pintar",
  description:
    "Sistem monitoring servis bengkel real-time untuk tampilan LCD satu halaman.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${titleFont.variable} ${bodyFont.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
