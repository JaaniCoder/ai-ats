"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Printer, Loader2, Briefcase, GraduationCap, Code, Save, Check, CheckCircle2, Circle } from "lucide-react";
import { SAMPLE_PROFILES, saveResumeDraft, getResumeDrafts } from "@/lib/storage";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function BuilderPage() {
  const defaultProfile = SAMPLE_PROFILES[0];

  const [name, setName] = useState(defaultProfile.name);
  const [role, setRole] = useState(defaultProfile.role);
  const [email, setEmail] = useState(defaultProfile.email);
  const [phone, setPhone] = useState(defaultProfile.phone);
  const [portfolio, setPortfolio] = useState(defaultProfile.portfolio);

  const [summary, setSummary] = useState(defaultProfile.summary);
  const [enhancingSummary, setEnhancingSummary] = useState(false);

  const [skills, setSkills] = useState(defaultProfile.skills);
  const [enhancingSkills, setEnhancingSkills] = useState(false);

  const [education, setEducation] = useState(defaultProfile.education);
  const [enhancingEducation, setEnhancingEducation] = useState(false);

  const [exp1Title, setExp1Title] = useState(defaultProfile.exp1Title);
  const [exp1Company, setExp1Company] = useState(defaultProfile.exp1Company);
  const [exp1Date, setExp1Date] = useState(defaultProfile.exp1Date);
  const [rawExp1, setRawExp1] = useState(defaultProfile.rawExp1);
  const [bullets1, setBullets1] = useState<string[]>(defaultProfile.bullets1);
  const [enhancing1, setEnhancing1] = useState(false);

  const [exp2Title, setExp2Title] = useState(defaultProfile.exp2Title);
  const [exp2Company, setExp2Company] = useState(defaultProfile.exp2Company);
  const [exp2Date, setExp2Date] = useState(defaultProfile.exp2Date);
  const [rawExp2, setRawExp2] = useState(defaultProfile.rawExp2);
  const [bullets2, setBullets2] = useState<string[]>(defaultProfile.bullets2);
  const [enhancing2, setEnhancing2] = useState(false);

  const [draftSaved, setDraftSaved] = useState(false);

  // Live ATS Readiness Checklist (updates dynamically as user types)
  const skillCount = skills.split(",").filter((s) => s.trim().length > 0).length;
  const totalBullets = bullets1.filter((b) => b.trim()).length + bullets2.filter((b) => b.trim()).length;

  const readinessChecks = [
    { label: "Contact Info", passed: Boolean(name.trim() && role.trim() && email.trim() && phone.trim()) },
    { label: "Summary", passed: summary.trim().length >= 50 },
    { label: "6+ Skills", passed: skillCount >= 6 },
    { label: "Experience", passed: Boolean((exp1Title.trim() || exp2Title.trim()) && totalBullets >= 3) },
    { label: "Education", passed: education.trim().length >= 15 },
  ];

  const readinessScore = Math.round(
    (readinessChecks.filter((c) => c.passed).length / readinessChecks.length) * 100
  );

  const loadProfileData = (p: typeof defaultProfile) => {
    setName(p.name);
    setRole(p.role);
    setEmail(p.email);
    setPhone(p.phone);
    setPortfolio(p.portfolio);
    setSummary(p.summary);
    setSkills(p.skills);
    setEducation(p.education);
    setExp1Title(p.exp1Title);
    setExp1Company(p.exp1Company);
    setExp1Date(p.exp1Date);
    setRawExp1(p.rawExp1);
    setBullets1(p.bullets1);
    setExp2Title(p.exp2Title);
    setExp2Company(p.exp2Company);
    setExp2Date(p.exp2Date);
    setRawExp2(p.rawExp2);
    setBullets2(p.bullets2);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const draftId = params.get("draftId");
    if (draftId) {
      const found = getResumeDrafts().find((d) => d.id === draftId);
      if (found) loadProfileData(found);
    }
  }, []);

  const handleSaveDraft = () => {
    saveResumeDraft({
      name, role, email, phone, portfolio, summary, skills, education,
      exp1Title, exp1Company, exp1Date, rawExp1, bullets1,
      exp2Title, exp2Company, exp2Date, rawExp2, bullets2,
    });
    setDraftSaved(true);
    setTimeout(() => setDraftSaved(false), 2500);
  };

  const createInitialFavicon = (initial: string): string => {
    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";
    const grad = ctx.createLinearGradient(0, 0, 32, 32);
    grad.addColorStop(0, "#4f46e5");
    grad.addColorStop(1, "#818cf8");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(0, 0, 32, 32, 8);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 20px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(initial, 16, 17);
    return canvas.toDataURL("image/png");
  };

  const handlePrint = () => {
    const cleanName = name.trim() || "Candidate";
    const initial = cleanName.charAt(0).toUpperCase();
    const originalTitle = document.title;
    const existingIcons = Array.from(document.querySelectorAll("link[rel*='icon']")) as HTMLLinkElement[];
    const originalHrefs = existingIcons.map((link) => link.href);

    document.title = `${cleanName.replace(/\s+/g, "_")}_Resume`;
    const dynamicIconUrl = createInitialFavicon(initial);
    if (dynamicIconUrl) {
      if (existingIcons.length > 0) {
        existingIcons.forEach((link) => { link.href = dynamicIconUrl; });
      } else {
        const link = document.createElement("link");
        link.rel = "icon";
        link.href = dynamicIconUrl;
        document.head.appendChild(link);
      }
    }

    const restoreDefaults = () => {
      document.title = originalTitle;
      if (existingIcons.length > 0) {
        existingIcons.forEach((link, idx) => { link.href = originalHrefs[idx]; });
      }
      window.removeEventListener("afterprint", restoreDefaults);
    };

    window.addEventListener("afterprint", restoreDefaults);
    setTimeout(() => window.print(), 60);
  };

  const callEnhance = async (
    endpoint: string,
    rawText: string,
    setLoading: (b: boolean) => void,
    onSuccess: (data: any) => void
  ) => {
    if (!rawText.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, raw_text: rawText }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Server error");
      onSuccess(data);
    } catch (err: any) {
      alert(`AI Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-350 mx-auto py-8 px-4 md:px-8 print:p-0 print:m-0">
      <style jsx global>{`
        @media print {
          @page { size: A4 portrait; margin: 0; }
          body { background: white; }
        }
      `}</style>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Column: Live ATS Meter + Smart Editor */}
        <div className="w-full lg:w-[45%] shrink-0 lg:sticky lg:top-20 print:hidden space-y-4">
          {/* Live ATS Readiness Score Meter */}
          <Card className="shadow-sm border-slate-200">
            <CardContent className="pt-4 pb-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Live ATS Readiness
                </span>
                <span
                  className={`text-sm font-black ${
                    readinessScore === 100
                      ? "text-emerald-600"
                      : readinessScore >= 60
                      ? "text-indigo-600"
                      : "text-amber-600"
                  }`}
                >
                  {readinessScore}% Complete
                </span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    readinessScore === 100
                      ? "bg-emerald-500"
                      : readinessScore >= 60
                      ? "bg-indigo-600"
                      : "bg-amber-500"
                  }`}
                  style={{ width: `${readinessScore}%` }}
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {readinessChecks.map((check) => (
                  <span
                    key={check.label}
                    className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full border ${
                      check.passed
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-slate-50 text-slate-500 border-slate-200"
                    }`}
                  >
                    {check.passed ? (
                      <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                    ) : (
                      <Circle className="h-3 w-3 text-slate-400" />
                    )}
                    {check.label}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-slate-200">
            <CardHeader className="bg-slate-50 border-b pb-4">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <div>
                  <CardTitle className="text-lg">Smart Editor</CardTitle>
                  <CardDescription>Every section is AI-assisted and updates live.</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button type="button" onClick={handleSaveDraft} size="sm" variant="outline" className="border-indigo-200 text-indigo-700 hover:bg-indigo-50">
                    {draftSaved ? <><Check className="mr-1.5 h-4 w-4" /> Saved</> : <><Save className="mr-1.5 h-4 w-4" /> Save Draft</>}
                  </Button>
                  <Button type="button" onClick={handlePrint} size="sm" className="bg-slate-900 hover:bg-slate-800 text-white">
                    <Printer className="mr-1.5 h-4 w-4" /> Export PDF
                  </Button>
                </div>
              </div>
              <div className="pt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-500">Demo Profile:</span>
                {SAMPLE_PROFILES.map((p) => (
                  <button
                    type="button"
                    key={p.name}
                    onClick={() => loadProfileData(p)}
                    className="text-xs px-2.5 py-1 rounded-md bg-white border border-slate-200 hover:border-indigo-300 text-slate-700"
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </CardHeader>

            <CardContent className="space-y-6 pt-6 max-h-[65vh] overflow-y-auto custom-scrollbar">
              {/* Personal Details */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase text-slate-500">Personal Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} className="bg-slate-50" />
                  <Input placeholder="Target Role" value={role} onChange={(e) => setRole(e.target.value)} className="bg-slate-50" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="bg-slate-50 text-xs" />
                  <Input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="bg-slate-50 text-xs" />
                  <Input placeholder="Portfolio / LinkedIn" value={portfolio} onChange={(e) => setPortfolio(e.target.value)} className="bg-slate-50 text-xs" />
                </div>
              </div>

              <hr className="border-slate-100" />

              {/* Summary */}
              <div className="space-y-3 bg-indigo-50/40 p-4 rounded-lg border border-indigo-100">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-indigo-600" />
                  <h3 className="text-xs font-bold uppercase text-indigo-900">Professional Summary</h3>
                </div>
                <Textarea rows={3} value={summary} onChange={(e) => setSummary(e.target.value)} className="bg-white resize-none text-xs" />
                <Button
                  type="button"
                  onClick={() => callEnhance("/api/enhance-summary", summary, setEnhancingSummary, (d) => d.enhanced_summary && setSummary(d.enhanced_summary))}
                  disabled={enhancingSummary}
                  aria-busy={enhancingSummary}
                  variant="outline"
                  className="w-full h-8 text-xs border-indigo-200 text-indigo-700 hover:bg-indigo-50 bg-white"
                >
                  {enhancingSummary ? <Loader2 className="mr-2 h-3 w-3 animate-spin" /> : "Generate Summary with AI"}
                </Button>
              </div>

              {/* Experience 1 */}
              <div className="space-y-3 bg-indigo-50/40 p-4 rounded-lg border border-indigo-100">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-indigo-600" />
                  <h3 className="text-xs font-bold uppercase text-indigo-900">Experience 1</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Input value={exp1Title} onChange={(e) => setExp1Title(e.target.value)} className="bg-white text-xs h-8" placeholder="Job Title" />
                  <Input value={exp1Company} onChange={(e) => setExp1Company(e.target.value)} className="bg-white text-xs h-8" placeholder="Company" />
                </div>
                <Input value={exp1Date} onChange={(e) => setExp1Date(e.target.value)} className="bg-white text-xs h-8" placeholder="Dates" />
                <Textarea rows={2} value={rawExp1} onChange={(e) => setRawExp1(e.target.value)} className="bg-white resize-none text-xs" />
                <Button
                  type="button"
                  onClick={() => callEnhance("/api/enhance", rawExp1, setEnhancing1, (d) => d.enhanced_bullets && setBullets1(d.enhanced_bullets))}
                  disabled={enhancing1}
                  aria-busy={enhancing1}
                  variant="outline"
                  className="w-full h-8 text-xs border-indigo-200 text-indigo-700 hover:bg-indigo-50 bg-white"
                >
                  {enhancing1 ? <Loader2 className="mr-2 h-3 w-3 animate-spin" /> : "Rewrite Bullets with AI"}
                </Button>
              </div>

              {/* Experience 2 */}
              <div className="space-y-3 bg-indigo-50/40 p-4 rounded-lg border border-indigo-100">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-indigo-600" />
                  <h3 className="text-xs font-bold uppercase text-indigo-900">Experience 2</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Input value={exp2Title} onChange={(e) => setExp2Title(e.target.value)} className="bg-white text-xs h-8" placeholder="Job Title" />
                  <Input value={exp2Company} onChange={(e) => setExp2Company(e.target.value)} className="bg-white text-xs h-8" placeholder="Company" />
                </div>
                <Input value={exp2Date} onChange={(e) => setExp2Date(e.target.value)} className="bg-white text-xs h-8" placeholder="Dates" />
                <Textarea rows={2} value={rawExp2} onChange={(e) => setRawExp2(e.target.value)} className="bg-white resize-none text-xs" />
                <Button
                  type="button"
                  onClick={() => callEnhance("/api/enhance", rawExp2, setEnhancing2, (d) => d.enhanced_bullets && setBullets2(d.enhanced_bullets))}
                  disabled={enhancing2}
                  aria-busy={enhancing2}
                  variant="outline"
                  className="w-full h-8 text-xs border-indigo-200 text-indigo-700 hover:bg-indigo-50 bg-white"
                >
                  {enhancing2 ? <Loader2 className="mr-2 h-3 w-3 animate-spin" /> : "Rewrite Bullets with AI"}
                </Button>
              </div>

              {/* Skills */}
              <div className="space-y-3 bg-indigo-50/40 p-4 rounded-lg border border-indigo-100">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-indigo-600" />
                  <h3 className="text-xs font-bold uppercase text-indigo-900">Core Skills</h3>
                </div>
                <Textarea rows={2} value={skills} onChange={(e) => setSkills(e.target.value)} className="bg-white resize-none text-xs" />
                <Button
                  type="button"
                  onClick={() => callEnhance("/api/enhance-skills", skills, setEnhancingSkills, (d) => d.enhanced_skills && setSkills(d.enhanced_skills))}
                  disabled={enhancingSkills}
                  aria-busy={enhancingSkills}
                  variant="outline"
                  className="w-full h-8 text-xs border-indigo-200 text-indigo-700 hover:bg-indigo-50 bg-white"
                >
                  {enhancingSkills ? <Loader2 className="mr-2 h-3 w-3 animate-spin" /> : "Expand & Optimize Skills with AI"}
                </Button>
              </div>

              {/* Education */}
              <div className="space-y-3 bg-indigo-50/40 p-4 rounded-lg border border-indigo-100">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-indigo-600" />
                  <h3 className="text-xs font-bold uppercase text-indigo-900">Education</h3>
                </div>
                <Textarea rows={3} value={education} onChange={(e) => setEducation(e.target.value)} className="bg-white resize-none text-xs" />
                <Button
                  type="button"
                  onClick={() => callEnhance("/api/enhance-education", education, setEnhancingEducation, (d) => d.enhanced_education && setEducation(d.enhanced_education))}
                  disabled={enhancingEducation}
                  aria-busy={enhancingEducation}
                  variant="outline"
                  className="w-full h-8 text-xs border-indigo-200 text-indigo-700 hover:bg-indigo-50 bg-white"
                >
                  {enhancingEducation ? <Loader2 className="mr-2 h-3 w-3 animate-spin" /> : "Format Education with AI"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Live A4 Preview */}
        <div className="w-full lg:w-[55%] grow overflow-x-auto print:w-full print:m-0 print:p-0">
          <div className="resume-paper w-full max-w-[210mm] min-h-[280mm] mx-auto bg-white border border-slate-200 shadow-xl print:border-none print:shadow-none print:max-w-none text-slate-800 box-border p-8 sm:p-10 md:p-12 text-sm">
            <header className="border-b-2 border-slate-800 pb-5 mb-6 text-center">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-slate-900 mb-1 wrap-break-word">
                {name || "Your Name"}
              </h1>
              <h2 className="text-xs sm:text-sm font-bold tracking-widest text-slate-600 uppercase mb-3">
                {role || "Job Title"}
              </h2>
              <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-2 text-[11px] font-medium text-slate-500">
                {email && <a href={`mailto:${email}`} className="hover:text-indigo-600 break-all">{email}</a>}
                {email && phone && <span className="hidden sm:inline text-slate-300">|</span>}
                {phone && <a href={`tel:${phone.replace(/\s+/g, "")}`} className="hover:text-indigo-600 whitespace-nowrap">{phone}</a>}
                {(email || phone) && portfolio && <span className="hidden sm:inline text-slate-300">|</span>}
                {portfolio && (
                  <a href={portfolio.startsWith("http") ? portfolio : `https://${portfolio}`} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 break-all">
                    {portfolio.replace(/^https?:\/\//, "")}
                  </a>
                )}
              </div>
            </header>

            {summary && (
              <section className="mb-6">
                <p className="text-[12px] leading-relaxed text-slate-700 text-justify">{summary}</p>
              </section>
            )}

            {skills && (
              <section className="mb-6">
                <h3 className="text-[13px] font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-1 mb-3 flex items-center gap-2">
                  <Code className="h-4 w-4 text-slate-400" /> Core Competencies
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {skills.split(",").map((s, i) => s.trim() && (
                    <span key={i} className="text-[11px] font-semibold bg-slate-100 px-2 py-0.5 text-slate-700">{s.trim()}</span>
                  ))}
                </div>
              </section>
            )}

            <section className="mb-6">
              <h3 className="text-[13px] font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-1 mb-4 flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-slate-400" /> Professional Experience
              </h3>
              {(exp1Title || exp1Company) && (
                <div className="mb-5">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2 gap-1">
                    <div>
                      <h4 className="text-[13px] font-bold text-slate-900">{exp1Title}</h4>
                      <h5 className="text-[12px] font-semibold text-slate-600">{exp1Company}</h5>
                    </div>
                    <span className="text-[11px] font-bold text-slate-500 uppercase">{exp1Date}</span>
                  </div>
                  <ul className="list-disc list-outside ml-4 space-y-1.5">
                    {bullets1.map((b, i) => <li key={i} className="text-[12px] leading-relaxed text-slate-700 pl-1">{b}</li>)}
                  </ul>
                </div>
              )}
              {(exp2Title || exp2Company) && (
                <div>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2 gap-1">
                    <div>
                      <h4 className="text-[13px] font-bold text-slate-900">{exp2Title}</h4>
                      <h5 className="text-[12px] font-semibold text-slate-600">{exp2Company}</h5>
                    </div>
                    <span className="text-[11px] font-bold text-slate-500 uppercase">{exp2Date}</span>
                  </div>
                  <ul className="list-disc list-outside ml-4 space-y-1.5">
                    {bullets2.map((b, i) => <li key={i} className="text-[12px] leading-relaxed text-slate-700 pl-1">{b}</li>)}
                  </ul>
                </div>
              )}
            </section>

            {education && (
              <section>
                <h3 className="text-[13px] font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-1 mb-4 flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-slate-400" /> Education
                </h3>
                <div className="text-[12px] leading-relaxed text-slate-700 whitespace-pre-line">{education}</div>
              </section>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}