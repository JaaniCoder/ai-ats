"use client";

import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  Wand2,
  Sparkles,
  Loader2,
  Printer,
  MessageSquareText,
  FileSignature,
  Copy,
  Check,
} from "lucide-react";
import { SAMPLE_JDS } from "@/lib/storage";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface CoverLetterData {
  subject_line: string;
  salutation: string;
  body_paragraphs: string[];
  sign_off: string;
}

interface InterviewQuestion {
  category: string;
  question: string;
  answer_tip: string;
}

export default function ToolkitPage() {
  // Cover Letter State
  const [clName, setClName] = useState("Khyati Deep");
  const [clRole, setClRole] = useState("UI/UX Designer");
  const [clCompany, setClCompany] = useState("Creative Orion Studio");
  const [clHighlights, setClHighlights] = useState(
    "B.Tech CSE student at CRSSIET with hands-on Figma prototyping, wireframing, design systems, and internship experience redesigning client web workflows.",
  );
  const [loadingCL, setLoadingCL] = useState(false);
  const [coverLetter, setCoverLetter] = useState<CoverLetterData | null>(null);
  const [copiedCL, setCopiedCL] = useState(false);

  // Interview Prep State
  const [intRole, setIntRole] = useState("UI/UX Designer");
  const [intJD, setIntJD] = useState(SAMPLE_JDS[0].description);
  const [loadingInt, setLoadingInt] = useState(false);
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [copiedInt, setCopiedInt] = useState(false);

  const handleGenerateCL = async () => {
    if (!clName || !clRole || !clCompany)
      return alert("Please fill Name, Target Role, and Company.");
    setLoadingCL(true);
    try {
      const res = await fetch(`${API_URL}/api/cover-letter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: clName,
          role: clRole,
          company: clCompany,
          highlights: clHighlights,
        }),
      });
      const data = await res.json();
      if (!res.ok)
        throw new Error(data.detail || "Failed to generate cover letter.");
      setCoverLetter(data);
    } catch (err: any) {
      alert(`AI Error: ${err.message}`);
    } finally {
      setLoadingCL(false);
    }
  };

  const handleCopyCL = async () => {
    if (!coverLetter) return;
    const text = [
      `Subject: ${coverLetter.subject_line}`,
      "",
      coverLetter.salutation,
      "",
      ...coverLetter.body_paragraphs.flatMap((p) => [p, ""]),
      coverLetter.sign_off.replace(/\\n/g, "\n"),
    ].join("\n");
    await navigator.clipboard.writeText(text);
    setCopiedCL(true);
    setTimeout(() => setCopiedCL(false), 2000);
  };

  const handleGenerateInterview = async () => {
    if (!intRole || !intJD.trim())
      return alert("Please enter a target role and job description.");
    setLoadingInt(true);
    try {
      const res = await fetch(`${API_URL}/api/interview-prep`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: intRole, job_description: intJD }),
      });
      const data = await res.json();
      if (!res.ok)
        throw new Error(data.detail || "Failed to generate questions.");
      setQuestions(data.questions || []);
    } catch (err: any) {
      alert(`AI Error: ${err.message}`);
    } finally {
      setLoadingInt(false);
    }
  };

  const handleCopyQuestions = async () => {
    if (questions.length === 0) return;
    const text = questions
      .map(
        (q, i) =>
          `Q${i + 1} [${q.category}]: ${q.question}\nTip: ${q.answer_tip}`,
      )
      .join("\n\n");
    await navigator.clipboard.writeText(text);
    setCopiedInt(true);
    setTimeout(() => setCopiedInt(false), 2000);
  };

  return (
    <main className="max-w-350 mx-auto py-8 px-4 md:px-8 print:p-0">
      <div className="mb-8 print:hidden">
        <Badge
          variant="secondary"
          className="mb-2 bg-indigo-100 text-indigo-800 hover:bg-indigo-100"
        >
          AI Career Suite
        </Badge>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
          <Wand2 className="h-7 w-7 text-indigo-600 shrink-0" />
          AI Career Toolkit
        </h1>
        <p className="text-slate-500 mt-1">
          Generate customized cover letters and practice role-specific interview
          questions.
        </p>
      </div>

      <Tabs defaultValue="cover-letter" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2 mb-8 print:hidden">
          <TabsTrigger value="cover-letter">Cover Letter Generator</TabsTrigger>
          <TabsTrigger value="interview">Interview Question Prep</TabsTrigger>
        </TabsList>

        {/* TAB 1: COVER LETTER */}
        <TabsContent value="cover-letter">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <Card className="shadow-sm border-slate-200 print:hidden">
              <CardHeader className="bg-slate-50 border-b pb-4">
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileSignature className="h-5 w-5 text-indigo-600" />{" "}
                  Application Details
                </CardTitle>
                <CardDescription>
                  Enter role specifics to draft a tailored cover letter.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pt-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-600 mb-1 block">
                      Candidate Name
                    </label>
                    <Input
                      value={clName}
                      onChange={(e) => setClName(e.target.value)}
                      className="bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600 mb-1 block">
                      Target Role
                    </label>
                    <Input
                      value={clRole}
                      onChange={(e) => setClRole(e.target.value)}
                      className="bg-slate-50"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-1 block">
                    Target Company
                  </label>
                  <Input
                    value={clCompany}
                    onChange={(e) => setClCompany(e.target.value)}
                    className="bg-slate-50"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-1 block">
                    Key Highlights & Achievements
                  </label>
                  <Textarea
                    rows={4}
                    value={clHighlights}
                    onChange={(e) => setClHighlights(e.target.value)}
                    className="bg-slate-50 resize-none"
                  />
                </div>
                <Button
                  type="button"
                  onClick={handleGenerateCL}
                  disabled={loadingCL}
                  aria-busy={loadingCL}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
                >
                  {loadingCL ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Drafting
                      Cover Letter...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" /> Generate Cover
                      Letter
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card className="resume-paper shadow-sm border-slate-200 bg-white print:border-none print:shadow-none">
              <CardHeader className="bg-slate-50 border-b pb-4 flex flex-wrap flex-row items-center justify-between gap-2 print:hidden">
                <CardTitle className="text-lg text-slate-900">
                  Generated Cover Letter
                </CardTitle>
                {coverLetter && (
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={handleCopyCL}
                      className="border-indigo-200 text-indigo-700 bg-white hover:bg-indigo-50"
                    >
                      {copiedCL ? (
                        <>
                          <Check className="mr-1.5 h-4 w-4" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="mr-1.5 h-4 w-4" /> Copy Text
                        </>
                      )}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => window.print()}
                      className="bg-slate-900 hover:bg-slate-800 text-white"
                    >
                      <Printer className="mr-1.5 h-4 w-4" /> Print PDF
                    </Button>
                  </div>
                )}
              </CardHeader>
              <CardContent className="pt-8 px-6 sm:px-8 pb-10">
                {!coverLetter ? (
                  <div className="h-64 flex flex-col items-center justify-center text-slate-400">
                    <FileSignature className="h-12 w-12 mb-3 stroke-1 text-slate-300" />
                    <p className="text-sm">
                      Your AI-drafted cover letter will appear here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-5 text-sm text-slate-800 leading-relaxed">
                    <div className="border-b border-slate-200 pb-3">
                      <p className="font-bold text-slate-900 text-base">
                        {clName}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Subject: {coverLetter.subject_line}
                      </p>
                    </div>
                    <p className="font-semibold text-slate-900">
                      {coverLetter.salutation}
                    </p>
                    {coverLetter.body_paragraphs.map((para, idx) => (
                      <p key={idx} className="text-justify text-slate-700">
                        {para}
                      </p>
                    ))}
                    <p className="whitespace-pre-line font-semibold text-slate-900 pt-2">
                      {coverLetter.sign_off.replace(/\\n/g, "\n")}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* TAB 2: INTERVIEW PREP */}
        <TabsContent value="interview" className="print:hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <Card className="lg:col-span-5 shadow-sm border-slate-200 h-fit">
              <CardHeader className="bg-slate-50 border-b pb-4">
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageSquareText className="h-5 w-5 text-indigo-600" /> Role
                  Context
                </CardTitle>
                <CardDescription>
                  Predict technical and behavioral interview questions.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pt-6">
                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-1 block">
                    Target Role
                  </label>
                  <Input
                    value={intRole}
                    onChange={(e) => setIntRole(e.target.value)}
                    className="bg-slate-50"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-1 block">
                    Job Description
                  </label>
                  <Textarea
                    rows={7}
                    value={intJD}
                    onChange={(e) => setIntJD(e.target.value)}
                    className="bg-slate-50 resize-none"
                  />
                </div>
                <Button
                  type="button"
                  onClick={handleGenerateInterview}
                  disabled={loadingInt}
                  aria-busy={loadingInt}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
                >
                  {loadingInt ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                      Generating Questions...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" /> Predict Interview
                      Questions
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <div className="lg:col-span-7 space-y-4">
              {questions.length > 0 && (
                <div className="flex justify-end">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleCopyQuestions}
                    className="border-indigo-200 text-indigo-700 hover:bg-indigo-50"
                  >
                    {copiedInt ? (
                      <>
                        <Check className="mr-1.5 h-4 w-4" /> Copied All
                        Questions
                      </>
                    ) : (
                      <>
                        <Copy className="mr-1.5 h-4 w-4" /> Copy Prep Sheet
                      </>
                    )}
                  </Button>
                </div>
              )}

              {questions.length === 0 ? (
                <Card className="shadow-sm border-slate-200">
                  <CardContent className="h-72 flex flex-col items-center justify-center text-slate-400">
                    <MessageSquareText className="h-12 w-12 mb-3 stroke-1 text-slate-300" />
                    <p className="text-sm text-center">
                      Click &quot;Predict Interview Questions&quot; to generate
                      a tailored prep guide.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                questions.map((q, idx) => (
                  <Card key={idx} className="shadow-sm border-slate-200">
                    <CardContent className="pt-5 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <Badge
                          className={
                            q.category === "Technical"
                              ? "bg-indigo-100 text-indigo-800 hover:bg-indigo-100"
                              : "bg-emerald-100 text-emerald-800 hover:bg-emerald-100"
                          }
                        >
                          {q.category}
                        </Badge>
                        <span className="text-xs text-slate-400 font-semibold">
                          Q{idx + 1}
                        </span>
                      </div>
                      <h3 className="font-bold text-slate-900 text-sm">
                        {q.question}
                      </h3>
                      <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-md border border-slate-100 leading-relaxed">
                        <span className="font-semibold text-slate-800">
                          Answer Strategy:{" "}
                        </span>
                        {q.answer_tip}
                      </p>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </main>
  );
}
