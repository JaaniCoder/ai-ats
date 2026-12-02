"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  Trash2,
  FileText,
  Database,
  ExternalLink,
  Sparkles,
  Download,
} from "lucide-react";
import {
  ScanRecord,
  ResumeDraft,
  getScanHistory,
  deleteScanRecord,
  clearScanHistory,
  seedDemoScans,
  getResumeDrafts,
  deleteResumeDraft,
} from "@/lib/storage";

export default function HistoryPage() {
  const [scans, setScans] = useState<ScanRecord[]>([]);
  const [drafts, setDrafts] = useState<ResumeDraft[]>([]);

  useEffect(() => {
    setScans(getScanHistory());
    setDrafts(getResumeDrafts());
  }, []);

  const avgScore = scans.length
    ? Math.round(scans.reduce((sum, s) => sum + s.atsScore, 0) / scans.length)
    : 0;
  const bestScore = scans.length
    ? Math.max(...scans.map((s) => s.atsScore))
    : 0;

  const handleExportCSV = () => {
    if (scans.length === 0) return;
    const escapeCell = (val: string | number) =>
      `"${String(val).replace(/"/g, '""')}"`;
    const headers = [
      "Date",
      "Resume File",
      "Target Role / JD",
      "ATS Score (%)",
      "Matched Keywords",
      "Missing Keywords",
      "Summary Feedback",
    ];
    const rows = scans.map((s) => [
      escapeCell(s.date),
      escapeCell(s.fileName),
      escapeCell(s.roleTitle),
      escapeCell(s.atsScore),
      escapeCell(s.matchedKeywords.join("; ")),
      escapeCell(s.missingKeywords.join("; ")),
      escapeCell(s.summaryFeedback),
    ]);
    const csvContent = [
      headers.join(","),
      ...rows.map((r) => r.join(",")),
    ].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ResuMate_ATS_Scan_History.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="max-w-350 mx-auto py-8 px-4 md:px-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <Badge
            variant="secondary"
            className="mb-2 bg-indigo-100 text-indigo-800 hover:bg-indigo-100"
          >
            Browser LocalStorage Persistence
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <BarChart3 className="h-7 w-7 text-indigo-600 shrink-0" />
            History & Analytics Dashboard
          </h1>
          <p className="text-slate-500 mt-1">
            Track ATS scan scores, keyword gaps, and saved resume drafts.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setScans(seedDemoScans())}
            className="border-indigo-200 text-indigo-700 hover:bg-indigo-50"
          >
            <Sparkles className="mr-1.5 h-4 w-4" /> Load Demo Analytics
          </Button>
          {scans.length > 0 && (
            <>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleExportCSV}
                className="border-emerald-200 text-emerald-700 hover:bg-emerald-50"
              >
                <Download className="mr-1.5 h-4 w-4" /> Export CSV
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  clearScanHistory();
                  setScans([]);
                }}
                className="border-rose-200 text-rose-700 hover:bg-rose-50"
              >
                <Trash2 className="mr-1.5 h-4 w-4" /> Clear Scans
              </Button>
            </>
          )}
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="shadow-sm border-slate-200">
          <CardContent className="pt-5">
            <p className="text-xs font-semibold uppercase text-slate-500">
              Total ATS Scans
            </p>
            <p className="text-3xl font-black text-slate-900 mt-1">
              {scans.length}
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-slate-200">
          <CardContent className="pt-5">
            <p className="text-xs font-semibold uppercase text-slate-500">
              Average Score
            </p>
            <p className="text-3xl font-black text-indigo-600 mt-1">
              {scans.length ? `${avgScore}%` : "—"}
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-slate-200">
          <CardContent className="pt-5">
            <p className="text-xs font-semibold uppercase text-slate-500">
              Highest Match
            </p>
            <p className="text-3xl font-black text-emerald-600 mt-1">
              {scans.length ? `${bestScore}%` : "—"}
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-slate-200">
          <CardContent className="pt-5">
            <p className="text-xs font-semibold uppercase text-slate-500">
              Saved Drafts
            </p>
            <p className="text-3xl font-black text-slate-900 mt-1">
              {drafts.length}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Score Comparison Bar Chart */}
      {scans.length > 0 && (
        <Card className="shadow-sm border-slate-200">
          <CardHeader className="bg-slate-50 border-b pb-4">
            <CardTitle className="text-base">
              ATS Score Comparison Across Recent Scans
            </CardTitle>
            <CardDescription>
              Visual benchmark of candidate alignment across roles.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            {scans.slice(0, 6).map((s) => (
              <div key={s.id} className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium gap-2">
                  <span className="text-slate-700 truncate">
                    {s.fileName} — {s.roleTitle}
                  </span>
                  <span className="font-bold text-indigo-700 shrink-0">
                    {s.atsScore}%
                  </span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      s.atsScore >= 80
                        ? "bg-emerald-500"
                        : s.atsScore >= 60
                          ? "bg-indigo-500"
                          : "bg-amber-500"
                    }`}
                    style={{
                      width: `${Math.min(100, Math.max(5, s.atsScore))}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Scan History Table */}
      <Card className="shadow-sm border-slate-200">
        <CardHeader className="bg-slate-50 border-b pb-4">
          <CardTitle className="text-base">ATS Evaluation Logs</CardTitle>
          <CardDescription>
            Every scan executed in ATS Analyzer is automatically archived here.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {scans.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <Database className="h-10 w-10 mx-auto mb-2 stroke-1 text-slate-300" />
              <p className="text-sm">
                No scans logged yet. Run an ATS scan or click &quot;Load Demo
                Analytics&quot;.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 uppercase">
                    <th className="pb-3 pr-4">Date</th>
                    <th className="pb-3 pr-4">Resume File</th>
                    <th className="pb-3 pr-4">Target Role / JD</th>
                    <th className="pb-3 pr-4">Score</th>
                    <th className="pb-3 pr-4">Missing Keywords</th>
                    <th className="pb-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {scans.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50/60">
                      <td className="py-3 pr-4 text-slate-500 whitespace-nowrap">
                        {s.date}
                      </td>
                      <td className="py-3 pr-4 font-semibold text-slate-800">
                        {s.fileName}
                      </td>
                      <td className="py-3 pr-4 text-slate-600 max-w-55 truncate">
                        {s.roleTitle}
                      </td>
                      <td className="py-3 pr-4">
                        <Badge
                          className={
                            s.atsScore >= 80
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-indigo-100 text-indigo-800"
                          }
                        >
                          {s.atsScore}%
                        </Badge>
                      </td>
                      <td className="py-3 pr-4">
                        <div className="flex flex-wrap gap-1 max-w-65">
                          {s.missingKeywords.length === 0 ? (
                            <span className="text-emerald-600 font-medium">
                              None
                            </span>
                          ) : (
                            s.missingKeywords.slice(0, 3).map((kw, i) => (
                              <span
                                key={i}
                                className="px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-100"
                              >
                                {kw}
                              </span>
                            ))
                          )}
                        </div>
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => setScans(deleteScanRecord(s.id))}
                          className="text-slate-400 hover:text-rose-600 p-1"
                          title="Delete record"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Saved Resume Drafts */}
      <Card className="shadow-sm border-slate-200">
        <CardHeader className="bg-slate-50 border-b pb-4">
          <CardTitle className="text-base">Saved Resume Drafts</CardTitle>
          <CardDescription>
            Resume drafts saved from the Smart Editor can be reopened anytime.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {drafts.length === 0 ? (
            <div className="py-10 text-center text-slate-400">
              <FileText className="h-10 w-10 mx-auto mb-2 stroke-1 text-slate-300" />
              <p className="text-sm">
                No drafts saved yet. Open Resume Builder and click &quot;Save
                Draft&quot;.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {drafts.map((d) => (
                <div
                  key={d.id}
                  className="border border-slate-200 rounded-xl p-4 bg-white flex flex-col justify-between gap-3"
                >
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{d.name}</p>
                    <p className="text-xs text-indigo-600 font-medium">
                      {d.role}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Saved: {d.savedAt}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <Link href={`/builder?draftId=${d.id}`}>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="h-7 text-xs border-indigo-200 text-indigo-700"
                      >
                        <ExternalLink className="mr-1.5 h-3 w-3" /> Open in
                        Builder
                      </Button>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDrafts(deleteResumeDraft(d.id))}
                      className="text-slate-400 hover:text-rose-600 p-1"
                      title="Delete draft"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
