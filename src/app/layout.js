import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "PDF Tools",
  description: "Modern browser-based PDF utilities platform",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen w-full overflow-x-hidden bg-[var(--background)] text-[var(--text)] font-sans">
        <div className="relative min-h-screen w-full overflow-x-hidden">
          <Navbar />
          <main className="w-full overflow-x-hidden">{children}</main>
        </div>
      </body>
    </html>
  );
}
