"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, FileSearch, FileEdit, Wand2, BarChart3, ArrowRight, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { getScanHistory, getResumeDrafts } from "@/lib/storage";

export default function HomePage() {
  const [scanCount, setScanCount] = useState(0);
  const [avgScore, setAvgScore] = useState<number | null>(null);
  const [draftCount, setDraftCount] = useState(0);

  useEffect(() => {
    const scans = getScanHistory();
    const drafts = getResumeDrafts();
    setScanCount(scans.length);
    setDraftCount(drafts.length);
    if (scans.length > 0) {
      const avg = Math.round(scans.reduce((acc, s) => acc + s.atsScore, 0) / scans.length);
      setAvgScore(avg);
    }
  }, []);

  const modules = [
    {
      title: "ATS Resume Analyzer",
      desc: "Upload any PDF resume against a Job Description for deterministic SHA-256 cached scoring, matched/missing keywords, and improvement tips.",
      href: "/analyzer",
      icon: FileSearch,
      cta: "Launch Analyzer",
    },
    {
      title: "AI Resume Builder",
      desc: "Split-screen Smart Editor with live A4 preview, section-level AI rewriting (Summary, Experience, Skills, Education), local drafts, and 1-click PDF export.",
      href: "/builder",
      icon: FileEdit,
      cta: "Open Builder",
    },
    {
      title: "AI Career Toolkit",
      desc: "Generate role-tailored A4 Cover Letters ready for PDF export and predict technical + behavioral interview questions with answering strategies.",
      href: "/toolkit",
      icon: Wand2,
      cta: "Explore Toolkit",
    },
    {
      title: "History & Analytics",
      desc: "Track your ATS score progress over time, compare scans visually, review missing skills, and reopen saved browser drafts anytime.",
      href: "/history",
      icon: BarChart3,
      cta: "View Dashboard",
    },
  ];

  return (
    <main className="max-w-350 mx-auto py-10 px-4 md:px-8 space-y-12">
      {/* Hero Banner */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 md:p-12 text-center">
        <Badge variant="secondary" className="mb-4 bg-indigo-100 text-indigo-800 hover:bg-indigo-100">
          7th Semester B.Tech CSE Project • CRSSIET
        </Badge>
        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 max-w-3xl mx-auto leading-tight">
          Beat Applicant Tracking Systems with <span className="text-indigo-600">ResuMate AI</span>
        </h1>
        <p className="text-slate-500 mt-4 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
          An all-in-one AI career platform combining deterministic ATS resume scoring, a real-time split-screen A4 resume builder, cover letter generation, interview preparation, and local progress analytics.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/analyzer">
            <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-md">
              <FileSearch className="mr-2 h-4 w-4" /> Scan Your Resume
            </Button>
          </Link>
          <Link href="/builder">
            <Button size="lg" variant="outline" className="border-slate-300 text-slate-800 hover:bg-slate-50">
              <FileEdit className="mr-2 h-4 w-4" /> Build A4 Resume
            </Button>
          </Link>
        </div>

        {/* Live Session Stats Strip */}
        <div className="mt-10 pt-8 border-t border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
            <p className="text-2xl font-black text-indigo-600">75%</p>
            <p className="text-xs text-slate-500 mt-0.5">Resumes Filtered by ATS</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
            <p className="text-2xl font-black text-slate-900">{scanCount}</p>
            <p className="text-xs text-slate-500 mt-0.5">Your Saved ATS Scans</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
            <p className="text-2xl font-black text-emerald-600">{avgScore !== null ? `${avgScore}%` : "—"}</p>
            <p className="text-xs text-slate-500 mt-0.5">Your Avg Match Score</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
            <p className="text-2xl font-black text-slate-900">{draftCount}</p>
            <p className="text-xs text-slate-500 mt-0.5">Saved Resume Drafts</p>
          </div>
        </div>
      </section>

      {/* Core Modules Grid */}
      <section>
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-900">Platform Modules</h2>
          <p className="text-sm text-slate-500">Everything required to analyze, craft, and prepare for technical interviews.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map(({ title, desc, href, icon: Icon, cta }) => (
            <Card key={href} className="shadow-sm border-slate-200 hover:border-indigo-200 transition-colors flex flex-col justify-between">
              <CardHeader>
                <div className="h-10 w-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg">{title}</CardTitle>
                <CardDescription className="text-slate-600 leading-relaxed">{desc}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href={href}>
                  <Button variant="outline" className="border-indigo-200 text-indigo-700 hover:bg-indigo-50">
                    {cta} <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Architecture Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="pt-6 flex items-start gap-3">
            <Zap className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-sm text-slate-900">Sub-Second Groq LPU Inference</h3>
              <p className="text-xs text-slate-500 mt-1">Structured JSON responses with deterministic SHA-256 caching so repeat scans return in under 70ms.</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="pt-6 flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-sm text-slate-900">Zero-Dependency A4 PDF Export</h3>
              <p className="text-xs text-slate-500 mt-1">Browser-native `@media print` stylesheets export pixel-exact A4 PDFs with dynamic candidate filenames.</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="pt-6 flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-slate-700 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-sm text-slate-900">Privacy-First Local Storage</h3>
              <p className="text-xs text-slate-500 mt-1">Scan history and resume drafts persist securely in your browser with zero login friction during evaluation.</p>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}