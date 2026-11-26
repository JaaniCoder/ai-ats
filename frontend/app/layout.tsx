import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ResuMate AI | 7th Sem Project",
  description: "AI-Powered ATS Resume Analyzer & Builder. Developed as a B.Tech 7th Semester Major Project Prototype by Khyati Deep.",
  authors: [{ name: "Khyati Deep" }, { name: "Jaya Singh"}],
  keywords: ["AI Resume", "Next.js", "UI/UX", "College Project", "CRSSIET"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}