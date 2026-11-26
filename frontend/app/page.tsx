"use client";

import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Sparkles, Upload, FileText, CheckCircle2, AlertCircle, Printer, Loader2, Briefcase, GraduationCap, Code } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface AnalysisResult {
  ats_score: number;
  summary_feedback: string;
  matched_keywords: string[];
  missing_keywords: string[];
  improvement_tips: string[];
}

export default function Home() {
  // --- Tab 1: Analyzer State ---
  const [file, setFile] = useState<File | null>(null);
  const [jd, setJd] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  // --- Tab 2: Builder State ---
  const [name, setName] = useState("Khyati Deep");
  const [role, setRole] = useState("UI/UX Designer");
  const [email, setEmail] = useState("khyati.deep@example.com");
  const [phone, setPhone] = useState("+91 9876543210");
  const [portfolio, setPortfolio] = useState("behance.net/khyatideep");
  
  const [summary, setSummary] = useState("Creative and detail-oriented UI/UX Designer with hands-on experience in wireframing, prototyping, and user research. Passionate about translating complex user problems into intuitive, accessible, and visually appealing digital experiences.");
  const [enhancingSummary, setEnhancingSummary] = useState(false);

  const [skills, setSkills] = useState("Figma, Adobe Creative Suite, Wireframing, Prototyping, User Research, Interaction Design, PHP, HTML/CSS");
  const [enhancingSkills, setEnhancingSkills] = useState(false);

  const [education, setEducation] = useState("B.Tech in Computer Science Engineering (7th Semester)\nCRSSIET | 2023 - 2027\nCGPA: 8.5/10");
  const [enhancingEducation, setEnhancingEducation] = useState(false);
  
  // Experience 1
  const [exp1Title, setExp1Title] = useState("UI/UX Design Intern");
  const [exp1Company, setExp1Company] = useState("Onething Design");
  const [exp1Date, setExp1Date] = useState("Fall 2025 - Present");
  const [rawExp1, setRawExp1] = useState("Worked as a UI/UX design intern at Onething Design. Created wireframes and prototypes for client projects and improved the overall user journey.");
  const [bullets1, setBullets1] = useState<string[]>([
    "Spearheaded the redesign of user interfaces during internship at Onething Design, enhancing overall usability and user satisfaction.",
    "Developed high-fidelity prototypes and wireframes using Figma to effectively communicate design concepts to stakeholders.",
    "Conducted user research and translated qualitative insights into intuitive, user-centric digital experiences."
  ]);
  const [enhancing1, setEnhancing1] = useState(false);

  // Experience 2
  const [exp2Title, setExp2Title] = useState("PHP Development Intern");
  const [exp2Company, setExp2Company] = useState("V-Software");
  const [exp2Date, setExp2Date] = useState("Summer 2025");
  const [rawExp2, setRawExp2] = useState("I assisted in developing web apps using PHP and MySQL. I worked with senior devs to fix backend bugs and made responsive front-end parts.");
  const [bullets2, setBullets2] = useState<string[]>([
    "Assisted in the development and maintenance of dynamic web applications using PHP and MySQL.",
    "Collaborated with senior developers to troubleshoot backend bugs, improving application uptime by 15%.",
    "Designed responsive front-end components using HTML, CSS, and basic JavaScript to integrate with backend APIs."
  ]);
  const [enhancing2, setEnhancing2] = useState(false);

  // Generates a dynamic 32x32 PNG favicon with the candidate's first initial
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

  // Sets tab title to candidate's name & favicon to candidate's initial during PDF save
  const handlePrint = () => {
    const cleanName = name.trim() || "Candidate";
    const initial = cleanName.charAt(0).toUpperCase();
    const originalTitle = document.title;

    const existingIcons = Array.from(document.querySelectorAll("link[rel*='icon']")) as HTMLLinkElement[];
    const originalHrefs = existingIcons.map((link) => link.href);

    // 1. Update Title to candidate's name
    document.title = `${cleanName.replace(/\s+/g, "_")}_Resume`;

    // 2. Update Favicon to candidate's initial
    const dynamicIconUrl = createInitialFavicon(initial);
    if (dynamicIconUrl) {
      if (existingIcons.length > 0) {
        existingIcons.forEach((link) => {
          link.href = dynamicIconUrl;
        });
      } else {
        const link = document.createElement("link");
        link.rel = "icon";
        link.href = dynamicIconUrl;
        document.head.appendChild(link);
      }
    }

    // 3. Restore original title and favicon once the print/save dialog finishes
    const restoreDefaults = () => {
      document.title = originalTitle;
      if (existingIcons.length > 0) {
        existingIcons.forEach((link, idx) => {
          link.href = originalHrefs[idx];
        });
      } else {
        const tempLink = document.querySelector("link[rel='icon']");
        if (tempLink) tempLink.remove();
      }
      window.removeEventListener("afterprint", restoreDefaults);
    };

    window.addEventListener("afterprint", restoreDefaults);
    setTimeout(() => window.print(), 60);
  };

  const handleAnalyze = async () => {
    if (!file || !jd.trim()) return alert("Please upload a PDF resume and paste a Job Description.");
    setAnalyzing(true);
    setResult(null);
    const formData = new FormData();
    formData.append("resume_file", file);
    formData.append("job_description", jd);
    try {
      const res = await fetch(`${API_URL}/api/analyze`, { method: "POST", body: formData });
      if (!res.ok) throw new Error("Failed to analyze resume. Check FastAPI terminal.");
      setResult(await res.json());
    } catch (err: any) {
      alert(err.message);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleEnhanceSummary = async () => {
    if (!summary.trim()) return;
    setEnhancingSummary(true);
    try {
      const res = await fetch(`${API_URL}/api/enhance-summary`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, raw_text: summary }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Server error");
      if (data.enhanced_summary) setSummary(data.enhanced_summary);
    } catch (err: any) {
      alert(`AI Error: ${err.message}`);
    } finally {
      setEnhancingSummary(false);
    }
  };

  const handleEnhanceSkills = async () => {
    if (!skills.trim()) return;
    setEnhancingSkills(true);
    try {
      const res = await fetch(`${API_URL}/api/enhance-skills`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, raw_text: skills }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Server error");
      if (data.enhanced_skills) setSkills(data.enhanced_skills);
    } catch (err: any) {
      alert(`AI Error: ${err.message}`);
    } finally {
      setEnhancingSkills(false);
    }
  };

  const handleEnhanceEducation = async () => {
    if (!education.trim()) return;
    setEnhancingEducation(true);
    try {
      const res = await fetch(`${API_URL}/api/enhance-education`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, raw_text: education }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Server error");
      if (data.enhanced_education) setEducation(data.enhanced_education);
    } catch (err: any) {
      alert(`AI Error: ${err.message}`);
    } finally {
      setEnhancingEducation(false);
    }
  };

  const handleEnhanceBullets = async (expIndex: 1 | 2) => {
    const rawText = expIndex === 1 ? rawExp1 : rawExp2;
    if (!rawText.trim()) return;
    
    if (expIndex === 1) setEnhancing1(true);
    else setEnhancing2(true);

    try {
      const res = await fetch(`${API_URL}/api/enhance`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, raw_text: rawText }),
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.detail || "Server error");
      if (data.enhanced_bullets) {
        if (expIndex === 1) setBullets1(data.enhanced_bullets);
        else setBullets2(data.enhanced_bullets);
      }
    } catch (err: any) {
      alert(`AI Error: ${err.message}`);
    } finally {
      if (expIndex === 1) setEnhancing1(false);
      else setEnhancing2(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 print:bg-white">
      <style jsx global>{`
        @media print {
          @page { size: A4 portrait; margin: 0; }
          body { background: white; }
        }
      `}</style>

      <div className="max-w-350 mx-auto py-8 px-4 md:px-8">
        <div className="mb-8 print:hidden">
          <Badge variant="secondary" className="mb-2 bg-indigo-100 text-indigo-800 hover:bg-indigo-100">7th Semester Project Prototype</Badge>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <Sparkles className="h-7 w-7 text-indigo-600" />
            ResuMate AI
          </h1>
          <p className="text-slate-500 mt-1">AI-Powered ATS Analyzer & Smart Document Builder</p>
        </div>

        <Tabs defaultValue="analyzer" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 print:hidden mb-8 shadow-sm">
            <TabsTrigger value="analyzer">ATS Analyzer</TabsTrigger>
            <TabsTrigger value="builder">AI Resume Builder</TabsTrigger>
          </TabsList>

          {/* ================= TAB 1: ATS ANALYZER ================= */}
          <TabsContent value="analyzer" className="print:hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="shadow-sm border-slate-200">
                <CardHeader className="bg-slate-50 border-b pb-4">
                  <CardTitle className="text-lg">Upload Documents</CardTitle>
                  <CardDescription>Compare semantic alignment with the target role.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5 pt-6">
                  <div>
                    <label className="text-sm font-semibold text-slate-700 mb-1.5 block">Resume (PDF only)</label>
                    <Input type="file" accept=".pdf" onChange={(e) => setFile(e.target.files?.[0] || null)} className="bg-slate-50" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-700 mb-1.5 block">Target Job Description</label>
                    <Textarea placeholder="Paste JD here..." rows={8} value={jd} onChange={(e) => setJd(e.target.value)} className="bg-slate-50 resize-none" />
                  </div>
                  <Button onClick={handleAnalyze} disabled={analyzing} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-md">
                    {analyzing ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing with AI...</> : <><Upload className="mr-2 h-4 w-4" /> Run ATS Scan</>}
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-sm border-slate-200 bg-white">
                <CardHeader className="bg-slate-50 border-b pb-4">
                  <CardTitle className="text-lg">Evaluation Report</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  {!result ? (
                    <div className="h-64 flex flex-col items-center justify-center text-slate-400">
                      <FileText className="h-12 w-12 mb-3 stroke-1 text-slate-300" />
                      <p className="text-sm">Awaiting document analysis...</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div>
                        <div className="flex justify-between items-end mb-2">
                          <span className="text-sm font-semibold text-slate-700">Overall Match Score</span>
                          <span className="text-3xl font-black text-indigo-600">{result.ats_score}%</span>
                        </div>
                        <Progress value={result.ats_score} className="h-2.5 bg-slate-100" />
                      </div>
                      <p className="text-sm text-slate-700 bg-indigo-50/50 p-4 rounded-lg border border-indigo-100 leading-relaxed">{result.summary_feedback}</p>
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-3 flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4" /> Matched Keywords</h4>
                        <div className="flex flex-wrap gap-2">
                          {result.matched_keywords.map((kw, i) => <Badge key={i} className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">{kw}</Badge>)}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-rose-700 mb-3 flex items-center gap-1.5"><AlertCircle className="h-4 w-4" /> Missing Keywords</h4>
                        <div className="flex flex-wrap gap-2">
                          {result.missing_keywords.map((kw, i) => <Badge key={i} variant="outline" className="border-rose-200 text-rose-700 bg-rose-50">{kw}</Badge>)}
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ================= TAB 2: AI RESUME BUILDER ================= */}
          <TabsContent value="builder" className="mt-0">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              
              {/* Left Column: Editor Form */}
              <div className="w-full lg:w-[45%] shrink-0 lg:sticky lg:top-8 print:hidden space-y-4">
                <Card className="shadow-sm border-slate-200">
                  <CardHeader className="bg-slate-50 border-b pb-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle className="text-lg">Smart Editor</CardTitle>
                        <CardDescription>Every section is AI-assisted and updates live.</CardDescription>
                      </div>
                      <Button onClick={handlePrint} size="sm" className="bg-slate-900 hover:bg-slate-800 text-white">
                        <Printer className="mr-2 h-4 w-4" /> Export PDF
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6 pt-6 max-h-[75vh] overflow-y-auto custom-scrollbar">
                    
                    {/* Basic Info & Contact Links */}
                    <div className="space-y-4">
                      <h3 className="text-xs font-bold uppercase text-slate-500">Personal Details</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <Input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} className="bg-slate-50" />
                        <Input placeholder="Target Role" value={role} onChange={(e) => setRole(e.target.value)} className="bg-slate-50" />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="bg-slate-50 text-xs" />
                        <Input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="bg-slate-50 text-xs" />
                        <Input placeholder="Link (e.g. LinkedIn)" value={portfolio} onChange={(e) => setPortfolio(e.target.value)} className="bg-slate-50 text-xs" />
                      </div>
                    </div>

                    <hr className="border-slate-100" />

                    {/* AI Professional Summary Block */}
                    <div className="space-y-3 bg-indigo-50/40 p-4 rounded-lg border border-indigo-100">
                      <div className="flex items-center gap-2 mb-1">
                        <Sparkles className="h-4 w-4 text-indigo-600" />
                        <h3 className="text-xs font-bold uppercase text-indigo-900">Professional Summary</h3>
                      </div>
                      <Textarea rows={3} value={summary} onChange={(e) => setSummary(e.target.value)} className="bg-white resize-none text-xs" placeholder="Type rough notes about your background..." />
                      <Button onClick={handleEnhanceSummary} disabled={enhancingSummary} variant="outline" className="w-full h-8 text-xs border-indigo-200 text-indigo-700 hover:bg-indigo-50 bg-white shadow-sm">
                        {enhancingSummary ? <Loader2 className="mr-2 h-3 w-3 animate-spin" /> : "Generate Summary with AI"}
                      </Button>
                    </div>

                    {/* Job 1 (AI Block) */}
                    <div className="space-y-3 bg-indigo-50/40 p-4 rounded-lg border border-indigo-100">
                      <div className="flex items-center gap-2 mb-1">
                        <Sparkles className="h-4 w-4 text-indigo-600" />
                        <h3 className="text-xs font-bold uppercase text-indigo-900">Experience 1</h3>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <Input placeholder="Job Title" value={exp1Title} onChange={(e) => setExp1Title(e.target.value)} className="bg-white text-xs h-8" />
                        <Input placeholder="Company" value={exp1Company} onChange={(e) => setExp1Company(e.target.value)} className="bg-white text-xs h-8" />
                      </div>
                      <Input placeholder="Dates (e.g. Jan 2023 - Present)" value={exp1Date} onChange={(e) => setExp1Date(e.target.value)} className="bg-white text-xs h-8" />
                      <Textarea rows={2} value={rawExp1} onChange={(e) => setRawExp1(e.target.value)} className="bg-white resize-none text-xs" placeholder="Rough notes to enhance..." />
                      <Button onClick={() => handleEnhanceBullets(1)} disabled={enhancing1} variant="outline" className="w-full h-8 text-xs border-indigo-200 text-indigo-700 hover:bg-indigo-50 bg-white shadow-sm">
                        {enhancing1 ? <Loader2 className="mr-2 h-3 w-3 animate-spin" /> : "Rewrite Bullets with AI"}
                      </Button>
                    </div>

                    {/* Job 2 (AI Block) */}
                    <div className="space-y-3 bg-indigo-50/40 p-4 rounded-lg border border-indigo-100">
                      <div className="flex items-center gap-2 mb-1">
                        <Sparkles className="h-4 w-4 text-indigo-600" />
                        <h3 className="text-xs font-bold uppercase text-indigo-900">Experience 2</h3>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <Input placeholder="Job Title" value={exp2Title} onChange={(e) => setExp2Title(e.target.value)} className="bg-white text-xs h-8" />
                        <Input placeholder="Company" value={exp2Company} onChange={(e) => setExp2Company(e.target.value)} className="bg-white text-xs h-8" />
                      </div>
                      <Input placeholder="Dates" value={exp2Date} onChange={(e) => setExp2Date(e.target.value)} className="bg-white text-xs h-8" />
                      <Textarea rows={2} value={rawExp2} onChange={(e) => setRawExp2(e.target.value)} className="bg-white resize-none text-xs" placeholder="Rough notes to enhance..." />
                      <Button onClick={() => handleEnhanceBullets(2)} disabled={enhancing2} variant="outline" className="w-full h-8 text-xs border-indigo-200 text-indigo-700 hover:bg-indigo-50 bg-white shadow-sm">
                        {enhancing2 ? <Loader2 className="mr-2 h-3 w-3 animate-spin" /> : "Rewrite Bullets with AI"}
                      </Button>
                    </div>

                    {/* Skills (AI Block) */}
                    <div className="space-y-3 bg-indigo-50/40 p-4 rounded-lg border border-indigo-100">
                      <div className="flex items-center gap-2 mb-1">
                        <Sparkles className="h-4 w-4 text-indigo-600" />
                        <h3 className="text-xs font-bold uppercase text-indigo-900">Core Skills</h3>
                      </div>
                      <Textarea rows={2} placeholder="Skills (Comma separated)" value={skills} onChange={(e) => setSkills(e.target.value)} className="bg-white resize-none text-xs" />
                      <Button onClick={handleEnhanceSkills} disabled={enhancingSkills} variant="outline" className="w-full h-8 text-xs border-indigo-200 text-indigo-700 hover:bg-indigo-50 bg-white shadow-sm">
                        {enhancingSkills ? <Loader2 className="mr-2 h-3 w-3 animate-spin" /> : "Expand & Optimize Skills with AI"}
                      </Button>
                    </div>

                    {/* Education (AI Block) */}
                    <div className="space-y-3 bg-indigo-50/40 p-4 rounded-lg border border-indigo-100">
                      <div className="flex items-center gap-2 mb-1">
                        <Sparkles className="h-4 w-4 text-indigo-600" />
                        <h3 className="text-xs font-bold uppercase text-indigo-900">Education</h3>
                      </div>
                      <Textarea rows={3} placeholder="Education details" value={education} onChange={(e) => setEducation(e.target.value)} className="bg-white resize-none text-xs" />
                      <Button onClick={handleEnhanceEducation} disabled={enhancingEducation} variant="outline" className="w-full h-8 text-xs border-indigo-200 text-indigo-700 hover:bg-indigo-50 bg-white shadow-sm">
                        {enhancingEducation ? <Loader2 className="mr-2 h-3 w-3 animate-spin" /> : "Format Education with AI"}
                      </Button>
                    </div>

                  </CardContent>
                </Card>
              </div>

              {/* Right Column: Live A4 Preview */}
              <div className="w-full lg:w-[55%] grow print:w-full print:m-0 print:p-0">
                <div className="w-full max-w-[210mm] min-h-[297mm] mx-auto bg-white border border-slate-200 shadow-xl print:border-none print:shadow-none print:max-w-none text-slate-800 box-border p-8 sm:p-10 md:p-12 text-sm">
                  
                  {/* Responsive Header with Clickable Hyperlinks */}
                  <header className="border-b-2 border-slate-800 pb-5 mb-6 text-center">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-slate-900 mb-1 wrap-break-word">
                      {name || "Your Name"}
                    </h1>
                    <h2 className="text-xs sm:text-sm font-bold tracking-widest text-slate-600 uppercase mb-3">
                      {role || "Job Title"}
                    </h2>
                    
                    <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-2 text-[11px] font-medium text-slate-500 tracking-wide">
                      {email && (
                        <a href={`mailto:${email}`} className="hover:text-indigo-600 transition-colors break-all">
                          {email}
                        </a>
                      )}
                      {email && phone && <span className="hidden sm:inline text-slate-300">|</span>}
                      {phone && (
                        <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:text-indigo-600 transition-colors whitespace-nowrap">
                          {phone}
                        </a>
                      )}
                      {(email || phone) && portfolio && <span className="hidden sm:inline text-slate-300">|</span>}
                      {portfolio && (
                        <a 
                          href={portfolio.startsWith('http') ? portfolio : `https://${portfolio}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="hover:text-indigo-600 transition-colors break-all"
                        >
                          {portfolio.replace(/^https?:\/\//, '')}
                        </a>
                      )}
                    </div>
                  </header>

                  {/* Summary */}
                  {summary && (
                    <section className="mb-6">
                      <p className="text-[12px] leading-relaxed text-slate-700 text-justify">{summary}</p>
                    </section>
                  )}

                  {/* Skills */}
                  {skills && (
                    <section className="mb-6">
                      <h3 className="text-[13px] font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-1 mb-3 flex items-center gap-2">
                        <Code className="h-4 w-4 text-slate-400" /> Core Competencies
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {skills.split(",").map((s, i) => (
                          s.trim() && <span key={i} className="text-[11px] font-semibold bg-slate-100 px-2 py-0.5 text-slate-700">{s.trim()}</span>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Experience */}
                  <section className="mb-6">
                    <h3 className="text-[13px] font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-1 mb-4 flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-slate-400" /> Professional Experience
                    </h3>
                    
                    {/* Job 1 */}
                    {(exp1Title || exp1Company) && (
                      <div className="mb-5">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2 gap-1">
                          <div>
                            <h4 className="text-[13px] font-bold text-slate-900">{exp1Title}</h4>
                            <h5 className="text-[12px] font-semibold text-slate-600">{exp1Company}</h5>
                          </div>
                          <span className="text-[11px] font-bold text-slate-500 tracking-wide uppercase">{exp1Date}</span>
                        </div>
                        <ul className="list-disc list-outside ml-4 space-y-1.5">
                          {bullets1.map((b, i) => (
                            <li key={i} className="text-[12px] leading-relaxed text-slate-700 pl-1">{b}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Job 2 */}
                    {(exp2Title || exp2Company) && (
                      <div>
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2 gap-1">
                          <div>
                            <h4 className="text-[13px] font-bold text-slate-900">{exp2Title}</h4>
                            <h5 className="text-[12px] font-semibold text-slate-600">{exp2Company}</h5>
                          </div>
                          <span className="text-[11px] font-bold text-slate-500 tracking-wide uppercase">{exp2Date}</span>
                        </div>
                        <ul className="list-disc list-outside ml-4 space-y-1.5">
                          {bullets2.map((b, i) => (
                            <li key={i} className="text-[12px] leading-relaxed text-slate-700 pl-1">{b}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </section>

                  {/* Education */}
                  {education && (
                    <section>
                      <h3 className="text-[13px] font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-1 mb-4 flex items-center gap-2">
                        <GraduationCap className="h-4 w-4 text-slate-400" /> Education
                      </h3>
                      <div className="text-[12px] leading-relaxed text-slate-700 whitespace-pre-line">
                        {education}
                      </div>
                    </section>
                  )}

                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Academic Project Footer */}
        <footer className="mt-16 text-center text-slate-400 text-xs print:hidden pb-4">
          <p className="font-semibold text-slate-500">B.Tech 7th Semester Major Project Evaluation</p>
          <p className="mt-1.5">Full-Stack Application Developed by Khyati Deep and Jaya Singh• CRSSIET</p>
          <p className="mt-0.5">Built with Next.js, FastAPI, & Groq LLM</p>
        </footer>
      </div>
    </main>
  );
}