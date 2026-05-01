import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Inventaris Toko Asyajj Abdul Qais",
  description: "Sistem Manajemen Inventaris untuk Toko Asyajj Abdul Qais",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
    >
      <body className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>{children}</body>
    </html>
  );
}
