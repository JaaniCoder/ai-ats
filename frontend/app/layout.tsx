import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ResuMate AI | AI-Powered ATS Analyzer & Resume Builder",
  description: "B.Tech 7th Semester Project by Khyati Deep & Jaya Singh — CRSSIET, Jhajjar",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-100 text-slate-900 min-h-screen flex flex-col print:bg-white`}>
        <Navbar />
        <div className="grow">{children}</div>
        <footer className="mt-12 py-6 border-t border-slate-200 bg-white text-center text-slate-400 text-xs print:hidden">
          <p className="font-semibold text-slate-600">B.Tech 7th Semester Project Evaluation</p>
          <p className="mt-1">Full-Stack Application Developed by Khyati Deep and Jaya Singh • CRSSIET, Jhajjar</p>
          <p className="mt-0.5">Built with Next.js, FastAPI, & Groq LLM</p>
        </footer>
      </body>
    </html>
  );
}