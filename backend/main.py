import os
import json
import hashlib
from io import BytesIO
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pypdf import PdfReader
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="AI Resume Prototype API - 7th Sem")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

ANALYSIS_CACHE: dict[str, dict] = {}

class EnhanceRequest(BaseModel):
    role: str
    raw_text: str

class CoverLetterRequest(BaseModel):
    name: str
    role: str
    company: str
    highlights: str

class InterviewPrepRequest(BaseModel):
    role: str
    job_description: str

@app.get("/")
def health_check():
    return {"status": "online", "message": "Backend is running"}

@app.post("/api/analyze")
async def analyze_resume(resume_file: UploadFile = File(...), job_description: str = Form(...)):
    try:
        pdf_bytes = await resume_file.read()
        reader = PdfReader(BytesIO(pdf_bytes))
        resume_text = "".join(page.extract_text() or "" for page in reader.pages).strip()

        if not resume_text:
            raise HTTPException(status_code=400, detail="Could not extract text from the PDF.")

        clean_jd = job_description.strip()
        cache_key = hashlib.sha256(f"{resume_text}::{clean_jd}".encode("utf-8")).hexdigest()

        if cache_key in ANALYSIS_CACHE:
            return ANALYSIS_CACHE[cache_key]

        prompt = f"""
        You are a deterministic ATS (Applicant Tracking System) Evaluator.
        Evaluate the Resume against the Target Job Description/Role using this strict 100-point rubric:
        - Core Skills & Tools Match: 40 points
        - Relevant Experience & Seniority Alignment: 35 points
        - Measurable Impact & Domain Keywords: 25 points

        Return ONLY a JSON object with this exact structure:
        {{
            "ats_score": <integer 0-100 calculated strictly from the rubric above>,
            "summary_feedback": "<2-3 sentences evaluating fit>",
            "matched_keywords": ["<kw1>", "<kw2>"],
            "missing_keywords": ["<kw1>", "<kw2>"],
            "improvement_tips": ["<tip1>", "<tip2>"]
        }}
        RESUME: {resume_text[:4000]}
        JOB DESCRIPTION: {clean_jd[:2000]}
        """

        completion = client.chat.completions.create(
            model="openai/gpt-oss-20b",
            messages=[{"role": "user", "content": prompt}],
            temperature=0,
            seed=42,
            response_format={"type": "json_object"}
        )
        result = json.loads(completion.choices[0].message.content)
        ANALYSIS_CACHE[cache_key] = result
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/enhance")
async def enhance_bullet(req: EnhanceRequest):
    try:
        prompt = f"""
        Rewrite the following rough resume experience notes for a '{req.role}' position into 3 high-impact, ATS-friendly resume bullet points.
        Return ONLY a JSON object: {{"enhanced_bullets": ["bullet 1", "bullet 2", "bullet 3"]}}
        Rough Notes: {req.raw_text}
        """
        completion = client.chat.completions.create(
            model="openai/gpt-oss-20b",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.4,
            response_format={"type": "json_object"}
        )
        return json.loads(completion.choices[0].message.content)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/enhance-summary")
async def enhance_summary(req: EnhanceRequest):
    try:
        prompt = f"""
        Rewrite the following rough notes into a professional, compelling, and ATS-optimized 3-4 sentence Professional Summary for a '{req.role}' position.
        Return ONLY a JSON object: {{"enhanced_summary": "Your generated paragraph here..."}}
        Rough Notes: {req.raw_text}
        """
        completion = client.chat.completions.create(
            model="openai/gpt-oss-20b",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.4,
            response_format={"type": "json_object"}
        )
        return json.loads(completion.choices[0].message.content)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/enhance-skills")
async def enhance_skills(req: EnhanceRequest):
    try:
        prompt = f"""
        Based on the target role '{req.role}' and the user's current skills below, refine and expand them into a clean, ATS-optimized comma-separated list of 10-12 industry-standard technical and core skills.
        Return ONLY a JSON object: {{"enhanced_skills": "Skill 1, Skill 2, Skill 3..."}}
        Current Skills: {req.raw_text}
        """
        completion = client.chat.completions.create(
            model="openai/gpt-oss-20b",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.3,
            response_format={"type": "json_object"}
        )
        return json.loads(completion.choices[0].message.content)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/enhance-education")
async def enhance_education(req: EnhanceRequest):
    try:
        prompt = f"""
        Format and polish the following rough education details into a clean, professional 3-line resume education entry tailored for a '{req.role}' candidate (include Degree, Institution & Duration, and GPA + 2-3 relevant coursework subjects). Use newline characters (\\n) between lines.
        Return ONLY a JSON object: {{"enhanced_education": "Line 1\\nLine 2\\nLine 3"}}
        Rough Education Notes: {req.raw_text}
        """
        completion = client.chat.completions.create(
            model="openai/gpt-oss-20b",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.3,
            response_format={"type": "json_object"}
        )
        return json.loads(completion.choices[0].message.content)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/cover-letter")
async def generate_cover_letter(req: CoverLetterRequest):
    try:
        prompt = f"""
        Write a concise, persuasive, ATS-friendly professional cover letter (3 short paragraphs) for '{req.name}' applying for the '{req.role}' position at '{req.company}'.
        Incorporate these candidate highlights: {req.highlights}
        Return ONLY a JSON object:
        {{
            "subject_line": "Application for {req.role} - {req.name}",
            "salutation": "Dear Hiring Team at {req.company},",
            "body_paragraphs": ["Paragraph 1...", "Paragraph 2...", "Paragraph 3..."],
            "sign_off": "Sincerely,"
        }}
        """
        completion = client.chat.completions.create(
            model="openai/gpt-oss-20b",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.4,
            response_format={"type": "json_object"}
        )
        data = json.loads(completion.choices[0].message.content)
        raw_sign_off = data.get("sign_off", "Sincerely,").replace("\\n", "\n").strip()
        if req.name.lower() not in raw_sign_off.lower():
            data["sign_off"] = f"{raw_sign_off}\n{req.name}"
        else:
            data["sign_off"] = raw_sign_off
        return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/interview-prep")
async def generate_interview_prep(req: InterviewPrepRequest):
    try:
        prompt = f"""
        Generate 6 high-probability interview questions (4 Technical/Role-Specific, 2 Behavioral/HR) for a '{req.role}' candidate based on this Job Description: {req.job_description[:1800]}.
        Return ONLY a JSON object with this exact structure:
        {{
            "questions": [
                {{
                    "category": "Technical" or "Behavioral",
                    "question": "<interview question>",
                    "answer_tip": "<2-sentence ideal answering strategy>"
                }}
            ]
        }}
        """
        completion = client.chat.completions.create(
            model="openai/gpt-oss-20b",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.3,
            response_format={"type": "json_object"}
        )
        return json.loads(completion.choices[0].message.content)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))