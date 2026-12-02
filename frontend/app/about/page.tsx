"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Code2, Cpu, Layers, Rocket } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="max-w-350 mx-auto py-8 px-4 md:px-8 space-y-10">
      <div className="space-y-2">
        <Badge
          variant="secondary"
          className="bg-indigo-100 text-indigo-800 hover:bg-indigo-100 whitespace-normal text-left leading-snug h-auto py-1 px-3 max-w-full"
        >
          Ch. Ranbir Singh State Institute of Engineering & Technology (CRSSIET)
        </Badge>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 flex items-start sm:items-center gap-2.5">
          <Users className="h-6 w-6 sm:h-7 sm:w-7 text-indigo-600 shrink-0 mt-1 sm:mt-0" />
          <span>About ResuMate AI & Project Team</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-500">
          B.Tech Computer Science Engineering (7th Semester Project) • Guided by
          Dr. Prachi Dhankhar
        </p>
      </div>

      {/* Team Role Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="shadow-sm border-slate-200">
          <CardHeader className="bg-indigo-50/50 border-b">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Khyati Deep</CardTitle>
                <CardDescription>
                  Roll No: 231901229 • UI/UX Designer
                </CardDescription>
              </div>
              <div className="h-10 w-10 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-label="Figma Icon"
                >
                  <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
                  <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
                  <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
                  <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
                  <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
                </svg>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-5 space-y-2 text-sm text-slate-600">
            <p>
              Led complete user research, wireframing, design system creation,
              and interactive prototyping exclusively in <strong>Figma</strong>.
            </p>
            <ul className="list-disc ml-5 space-y-1 text-xs pt-1">
              <li>
                Designed the Indigo & Slate visual language and typography
                scale.
              </li>
              <li>
                Conceptualized the Split-Screen Smart Editor + Live A4 Preview
                UX.
              </li>
              <li>
                Structured responsive desktop and mobile flows across all 6
                pages.
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-slate-200">
          <CardHeader className="bg-slate-50 border-b">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Jaya Singh</CardTitle>
                <CardDescription>
                  Roll No: 231901225 • Full-Stack Developer
                </CardDescription>
              </div>
              <div className="h-10 w-10 rounded-lg bg-slate-900 text-white flex items-center justify-center">
                <Code2 className="h-5 w-5" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-5 space-y-2 text-sm text-slate-600">
            <p>
              Engineered the end-to-end <strong>Next.js frontend</strong>,{" "}
              <strong>Python FastAPI backend</strong>, AI integration, and cloud
              deployment.
            </p>
            <ul className="list-disc ml-5 space-y-1 text-xs pt-1">
              <li>
                Converted Figma screens into responsive Next.js & Tailwind CSS
                pages.
              </li>
              <li>
                Built FastAPI REST routes, <strong>pypdf</strong> extraction, Groq LLM
                prompting, and SHA-256 caching.
              </li>
              <li>
                Implemented client-side A4 PDF export, <strong>localStorage</strong> analytics,
                and Vercel/Render hosting.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* System Stack & 8th Sem Roadmap */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-sm border-slate-200">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Layers className="h-4 w-4 text-indigo-600" /> Presentation Layer
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-slate-600 space-y-1.5">
            <p>
              <strong>Framework:</strong> Next.js (App Router) & TypeScript
            </p>
            <p>
              <strong>Styling:</strong> Tailwind CSS & shadcn/ui
            </p>
            <p>
              <strong>Persistence:</strong> Browser localStorage (Zero-login
              MVP)
            </p>
            <p>
              <strong>Hosting:</strong> Vercel Global Edge Network
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-slate-200">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Cpu className="h-4 w-4 text-indigo-600" /> Computation & AI Layer
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-slate-600 space-y-1.5">
            <p>
              <strong>Backend:</strong> Python 3.11.11 + FastAPI
            </p>
            <p>
              <strong>PDF Parser:</strong> pypdf (PdfReader)
            </p>
            <p>
              <strong>LLM Engine:</strong> Groq LPU Cloud API
            </p>
            <p>
              <strong>Caching:</strong> Deterministic SHA-256 Hash Store
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-slate-200">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Rocket className="h-4 w-4 text-indigo-600" /> 8th Semester
              Roadmap
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-slate-600 space-y-1.5">
            <p>
              • <strong>Database:</strong> PostgreSQL + Prisma ORM
            </p>
            <p>
              • <strong>Authentication:</strong> Clerk / JWT OAuth2 Login
            </p>
            <p>
              • <strong>Visual Engine:</strong> Multi-Template Resume Switcher
            </p>
            <p>
              • <strong>Cloud Storage:</strong> Persistent Multi-Device Resume
              Vault
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
