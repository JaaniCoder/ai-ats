"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Lightbulb,
  BarChart3,
} from "lucide-react";
import { SAMPLE_JDS, saveScanRecord } from "@/lib/storage";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface AnalysisResult {
  ats_score: number;
  summary_feedback: string;
  matched_keywords: string[];
  missing_keywords: string[];
  improvement_tips: string[];
}

export default function AnalyzerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [jd, setJd] = useState("");
  const [selectedPreset, setSelectedPreset] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const handlePresetChange = (title: string) => {
    setSelectedPreset(title);
    const found = SAMPLE_JDS.find((item) => item.title === title);
    if (found) setJd(found.description);
  };

  const handleAnalyze = async () => {
    if (!file || !jd.trim())
      return alert("Please upload a PDF resume and paste a Job Description.");
    setAnalyzing(true);
    setResult(null);
    setSavedNotice(false);

    const formData = new FormData();
    formData.append("resume_file", file);
    formData.append("job_description", jd);

    try {
      const res = await fetch(`${API_URL}/api/analyze`, {
        method: "POST",
        body: formData,
      });
      if (!res.ok)
        throw new Error("Failed to analyze resume. Check backend status.");
      const data: AnalysisResult = await res.json();
      setResult(data);

      // Persist to browser localStorage History
      saveScanRecord({
        fileName: file.name,
        roleTitle: selectedPreset || jd.slice(0, 48).trim(),
        atsScore: data.ats_score,
        matchedCount: data.matched_keywords?.length || 0,
        missingCount: data.missing_keywords?.length || 0,
        matchedKeywords: data.matched_keywords || [],
        missingKeywords: data.missing_keywords || [],
        summaryFeedback: data.summary_feedback || "",
      });
      setSavedNotice(true);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <main className="max-w-350 mx-auto py-8 px-4 md:px-8">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <Badge
            variant="secondary"
            className="mb-2 bg-indigo-100 text-indigo-800 hover:bg-indigo-100"
          >
            Deterministic SHA-256 ATS Engine
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <Sparkles className="h-7 w-7 text-indigo-600" />
            ATS Resume Analyzer
          </h1>
          <p className="text-slate-500 mt-1">
            Evaluate semantic resume alignment against any target job
            description.
          </p>
        </div>
        {savedNotice && (
          <Link href="/history">
            <Button
              variant="outline"
              size="sm"
              className="border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
            >
              <BarChart3 className="mr-2 h-4 w-4" /> Saved to History - View
              Analytics
            </Button>
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Upload Card */}
        <Card className="shadow-sm border-slate-200">
          <CardHeader className="bg-slate-50 border-b pb-4">
            <CardTitle className="text-lg">Upload Documents</CardTitle>
            <CardDescription>
              Compare semantic alignment with the target role.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 pt-6">
            <div>
              <label className="text-sm font-semibold text-slate-700 mb-1.5 block">
                Resume (PDF only)
              </label>
              <Input
                type="file"
                accept=".pdf"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="bg-slate-50"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700 mb-1.5 block">
                Quick-Fill Sample Job Description (Optional)
              </label>
              <select
                value={selectedPreset}
                onChange={(e) => handlePresetChange(e.target.value)}
                className="w-full h-10 rounded-md border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">-- Select an Industry Role Preset --</option>
                {SAMPLE_JDS.map((item) => (
                  <option key={item.title} value={item.title}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700 mb-1.5 block">
                Target Job Description
              </label>
              <Textarea
                placeholder="Paste JD here or pick a sample role above..."
                rows={8}
                value={jd}
                onChange={(e) => setJd(e.target.value)}
                className="bg-slate-50 resize-none"
              />
            </div>

            <Button
              onClick={handleAnalyze}
              disabled={analyzing}
              className="w-full bg-indigo-600 hover:bg-indigo-700 cursor-pointer text-white shadow-md"
            >
              {analyzing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing
                  with AI...
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-4 w-4" /> Run ATS Scan
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Report Card */}
        <Card className="shadow-sm border-slate-200 bg-white">
          <CardHeader className="bg-slate-50 border-b pb-4">
            <CardTitle className="text-lg">Evaluation Report</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            {!result ? (
              <div className="h-72 flex flex-col items-center justify-center text-slate-400">
                <FileText className="h-12 w-12 mb-3 stroke-1 text-slate-300" />
                <p className="text-sm">Awaiting document analysis...</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-semibold text-slate-700">
                      Overall Match Score
                    </span>
                    <span className="text-3xl font-black text-indigo-600">
                      {result.ats_score}%
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        result.ats_score >= 80
                          ? "bg-emerald-500"
                          : result.ats_score >= 60
                            ? "bg-indigo-600"
                            : "bg-amber-500"
                      }`}
                      style={{
                        width: `${Math.min(100, Math.max(0, result.ats_score))}%`,
                      }}
                    />
                  </div>
                </div>

                <p className="text-sm text-slate-700 bg-indigo-50/50 p-4 rounded-lg border border-indigo-100 leading-relaxed">
                  {result.summary_feedback}
                </p>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-3 flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" /> Matched Keywords (
                    {result.matched_keywords.length})
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {result.matched_keywords.map((kw, i) => (
                      <Badge
                        key={i}
                        className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100"
                      >
                        {kw}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-700 mb-3 flex items-center gap-1.5">
                    <AlertCircle className="h-4 w-4" /> Missing Keywords (
                    {result.missing_keywords.length})
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {result.missing_keywords.map((kw, i) => (
                      <Badge
                        key={i}
                        variant="outline"
                        className="border-rose-200 text-rose-700 bg-rose-50"
                      >
                        {kw}
                      </Badge>
                    ))}
                  </div>
                </div>

                {result.improvement_tips &&
                  result.improvement_tips.length > 0 && (
                    <div className="bg-amber-50/60 border border-amber-200/70 rounded-lg p-4">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-2 flex items-center gap-1.5">
                        <Lightbulb className="h-4 w-4" /> Actionable Improvement
                        Tips
                      </h4>
                      <ul className="list-disc ml-4 space-y-1.5 text-xs text-slate-700 leading-relaxed">
                        {result.improvement_tips.map((tip, i) => (
                          <li key={i}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
