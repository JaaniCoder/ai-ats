
# ResuMate AI — Intelligent Resume Builder & ATS Analyzer

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Groq](https://img.shields.io/badge/Groq_LLM-F55036?style=for-the-badge)

## Overview

**ResuMate AI** is an AI-powered web application designed to help job seekers and students create ATS-friendly (Applicant Tracking System) resumes in minutes.

Built as a **7th Semester B.Tech (CSE) Project Prototype**, the platform combines a clean, responsive resume editor with real-time LLM-driven content enhancement and ATS compatibility scoring.

Instead of manually struggling with formatting and keyword alignment, users can edit every section interactively, enhance their descriptions with one click using Groq-hosted Llama 3 models, evaluate their resume against ATS criteria, and export a print-ready PDF.

## Key Features

- **Interactive Resume Editor:** Fully editable sections for Personal Information, Professional Summary, Work Experience, Projects, Skills, and Education with an instant live preview.
- **AI Content Enhancement:** Context-aware rewriting and optimization powered by the Groq API (Llama 3) to improve summaries, strengthen action verbs in bullet points, organize technical skills, and polish academic details.
- **ATS Score & Feedback Engine:** Automated evaluation of resume structure, keyword density, and readability to help candidates improve compatibility with automated hiring systems.
- **Dynamic PDF Export:** Clean, ATS-parseable PDF generation with automatic file naming based on the candidate's name.
- **Responsive UI/UX:** Modern, mobile-friendly interface built with Tailwind CSS and shadcn/ui for seamless editing across desktop and mobile screens.

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js, TypeScript, Tailwind CSS, shadcn/ui |
| **Backend** | Python, FastAPI, Uvicorn |
| **AI / LLM Engine** | Groq API (Llama 3) |
| **Deployment** | Vercel (Frontend), Render (Backend) |
| **Version Control** | Git & GitHub |

## Project Structure

```text
resume-ai-prototype/
├── backend/
│   ├── main.py             # FastAPI entry point and API routes
│   └── requirements.txt    # Python dependencies
├── frontend/
│   ├── app/                # Next.js App Router pages and layouts
│   ├── components/         # Reusable UI, editor forms, and resume templates
│   └── package.json        # Node.js dependencies
├── .gitignore
└── README.md
```

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

Make sure you have the following installed:

- **Node.js** (v18 or higher)
- **Python** (v3.10 or higher)
- **Git**
- A free API key from [Groq Cloud](https://console.groq.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/khyatihub/resume-ai-prototype.git
cd resume-ai-prototype
```

### 2. Backend Setup (FastAPI)

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment.

**Windows:**

```bash
venv\Scripts\activate
```

**macOS / Linux:**

```bash
source venv/bin/activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

#### Configure Environment Variables

Create a `.env` file inside the `backend/` directory:

```ini
GROQ_API_KEY=your_groq_api_key_here
```

Replace `your_groq_api_key_here` with your actual Groq API key.

**Important:** Never commit your `.env` file or expose your API key publicly.

#### Start the Backend Server

Run the following command from the `backend/` directory:

```bash
uvicorn main:app --reload
```

The backend API will be available at:

- **API:** http://localhost:8000
- **Interactive API Documentation:** http://localhost:8000/docs

### 3. Frontend Setup (Next.js)

Open a new terminal and navigate to the frontend directory from the project root:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

#### Configure Environment Variables

Create a `.env.local` file inside the `frontend/` directory:

```ini
NEXT_PUBLIC_API_URL=http://localhost:8000
```

#### Start the Frontend Development Server

```bash
npm run dev
```

Open the application in your browser:

http://localhost:3000

The frontend will communicate with the FastAPI backend running on port `8000`.

## Future Scope

### Phase 2 — 8th Semester Roadmap

This repository represents the functional prototype phase. Planned upgrades for the full-scale SaaS version include:

- **User Authentication & Cloud Storage:** Persistent user accounts and saved resume versions using Clerk Authentication and PostgreSQL with Prisma ORM.
- **Job Description (JD) Matcher:** Side-by-side semantic matching between a user's resume and a pasted job description to identify missing keywords and improve relevance.
- **Multiple Resume Templates:** Switchable layouts tailored for software engineering, design, management, and other professional roles.
- **AI Cover Letter Generator:** Automated cover letter drafting aligned with the user's resume and target job description.

## Project Team

- **Khyati Deep** — UI/UX Designer
- **Jaya Singh** — Full Stack Developer

## License

This project was developed for academic and educational purposes as part of the 7th Semester B.Tech (Computer Science & Engineering) curriculum.
