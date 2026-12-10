# PrepAI — Product Requirements Document (PRD)

**Version:** 1.0  
**Status:** Draft (Pending Approval)  
**Product Name:** PrepAI  
**Tagline:** AI-Powered Company-Wise Interview & Placement Preparation Platform

---

## 1. Executive Summary

PrepAI is a production-quality full-stack web application designed to help students and job seekers prepare systematically for technical and behavioral interviews at target companies. Unlike static question banks, PrepAI evaluates user-submitted answers using an LLM against curated reference answers and structured evaluation rubrics, returning actionable scores, strengths, gaps, and improvement suggestions while tracking longitudinal preparation progress.

Development will follow a **page-by-page** incremental delivery model, beginning with the **Starting / Landing Page** (placement insights, navigation appbar, and sign-in / sign-up entry points).

---

## 2. Requirements Analysis

### 2.1 Core Problem Statement
- Candidates struggle to know **what** specific companies ask, **how** their answers compare to hiring-bar expectations, and **where** their weakest subjects or difficulty levels lie.
- Generic study lists lack structured feedback; self-grading is biased and inconsistent.

### 2.2 Target Users & Personas
1. **Campus Placement Candidate (Primary):** Final-year or pre-final-year student targeting specific companies visiting campus (e.g., Google, Amazon, Microsoft, TCS, Infosys, Flipkart, Goldman Sachs) needing structured placement info, company-specific tracks, and mock answer evaluation.
2. **Lateral / Experienced Job Seeker:** Software engineer preparing for targeted company loops across DSA, System Design, Core CS (OS, DBMS, CN, OOP), and Behavioral rounds.
3. **Content Admin / Curator (Internal):** Manages company profiles, placement drive metadata, questions, reference answers, and evaluation rubrics.

### 2.3 Core Functional Requirements
1. **User Registration & Login:** Secure account creation, login, logout, session persistence, and role-based access (`USER`, `ADMIN`).
2. **Placement & Landing Experience (Starting Page):** Public-facing starting page featuring a clean appbar (logo, navigation links, Sign In, Sign Up), hero section, placement statistics/insights, featured hiring companies, preparation workflow overview, and CTAs.
3. **Company-Wise Interview Preparation:** Browse/search companies with metadata (industry, hiring roles, interview rounds, placement trends, difficulty distribution) and drill into company-specific question sets.
4. **Categorized Question Bank:** Filter and browse questions by **Company**, **Subject** (DSA, System Design, DBMS, OS, Computer Networks, OOP, Behavioral/HR), **Difficulty** (`EASY`, `MEDIUM`, `HARD`), and **Attempt Status**.
5. **Answer Submission:** Interactive workspace for users to read the prompt, inspect hints/constraints, write or paste their answer (text/code), and submit for evaluation.
6. **LLM-Based Answer Evaluation:** Backend pipeline sends the question, user's answer, reference answer, and structured evaluation criteria (rubric) to an LLM, enforcing deterministic JSON output.
7. **Scores, Feedback & Suggestions:** Display overall score (0–100), criterion-wise breakdown, strengths, missing points/gaps, actionable suggestions, and (after submission) the reference answer.
8. **Preparation Progress Tracking:** Personal dashboard showing total questions attempted, average score, company-wise readiness %, subject-wise mastery, difficulty breakdown, recent attempts, and streak/activity history.

### 2.4 Non-Functional Requirements
- **Performance:** Sub-200ms API response for standard CRUD/queries; streaming or async-friendly UX with clear loading states for LLM evaluations (target < 8s).
- **Reliability:** Graceful fallback/retry handling when the LLM provider experiences rate limits or timeouts; idempotent submission handling.
- **Security:** Password hashing (bcrypt/argon2), short-lived JWT access tokens + HTTP-only refresh tokens (or secure JWT pattern), strict input validation, rate limiting on auth and AI endpoints, prompt-injection hardening.
- **Scalability & Maintainability:** Modular Express backend, Prisma 7 ORM with PostgreSQL, clean separation of concerns, strict TypeScript/JS conventions.
- **Accessibility & Responsiveness:** Mobile-first responsive UI built with Tailwind CSS, keyboard-accessible forms and modals, WCAG AA contrast.

---

## 3. Page-by-Page Product Breakdown

We will design and build the application **page by page**, ensuring each page is complete, polished, and connected to real APIs before moving to the next.

### Page 1: Starting / Landing Page (`/`) — *First Deliverable*
- **AppBar (Sticky Top Navigation):**
  - Brand logo (`PrepAI`) linking to `/`.
  - Anchor / navigation links: `Placement Info`, `Companies`, `How It Works`, `Subjects`.
  - Auth actions: `Sign In` button, `Sign Up` primary CTA button (or `Dashboard` + `Profile` when authenticated).
- **Hero Section:**
  - Clear value proposition for company-wise AI interview prep & campus/off-campus placement readiness.
  - Primary CTA (`Start Preparing Free` → `/signup` or `/companies`) and Secondary CTA (`Explore Companies` → `#companies`).
- **Placement Information Hub:**
  - Placement overview cards/stats (e.g., average hiring rounds, core subjects tested, role-wise focus areas).
  - Placement process breakdown (Online Assessment → Technical Rounds → System Design / Managerial → HR).
  - Featured company placement cards (Company name, roles, typical package/tier info, rounds count, question count, "Explore Track" CTA).
- **How PrepAI Works (3-Step Flow):**
  1. Pick a target company & subject.
  2. Submit your answer to real interview questions.
  3. Receive rubric-based AI score, gap analysis, and improvement suggestions.
- **Subjects & Difficulty Overview:** Quick visual pills/cards for DSA, System Design, DBMS, OS, CN, OOP, Behavioral.
- **Footer:** Quick links, copyright, and disclaimer.

### Page 2: Authentication Pages (`/login`, `/signup`)
- **Sign Up:** Name, email, password, confirm password, target role/graduation year (optional), inline validation, error feedback, redirect to Dashboard.
- **Sign In:** Email, password, "Remember me" / session handling, error states, link to Sign Up.

### Page 3: User Dashboard (`/dashboard`)
- Welcome banner + overall readiness score.
- KPI cards: Questions Attempted, Average Score, Companies Targeted, Current Streak.
- Subject-wise mastery progress bars & Difficulty breakdown.
- Recent evaluation history with quick links to review feedback.
- Recommended next questions based on weak subjects.

### Page 4: Companies Directory & Company Detail (`/companies`, `/companies/:slug`)
- **Directory:** Search bar, filter by industry/tier, company cards with question counts and user's completion %.
- **Company Detail:** Placement insights (hiring process, rounds, tips), subject distribution, and filterable list of that company's questions.

### Page 5: Question Practice & AI Evaluation Workspace (`/questions/:id`)
- Left/Top panel: Question title, company tags, subject badge, difficulty badge, problem statement, optional hints.
- Right/Bottom panel: Answer editor (supports structured text & code blocks), word/char counter, "Submit for AI Evaluation" button.
- Evaluation Results View:
  - Overall Score gauge (0–100) + Verdict badge (e.g., *Strong*, *Good*, *Needs Improvement*).
  - Criterion-wise score breakdown (e.g., Correctness, Completeness, Clarity, Complexity/Depth).
  - Strengths, Missing Concepts / Gaps, and Actionable Suggestions.
  - Collapsible Reference Answer comparison.
  - Attempt history for that question (allows re-attempting and comparing scores).

### Page 6: Progress & Analytics (`/progress`)
- Detailed charts/tables for company-wise readiness, subject-wise accuracy trends, difficulty progression, and full submission history.

### Page 7: Admin Panel (`/admin`) — *Later Phase*
- CRUD for Companies, Subjects, Questions, Reference Answers, and Evaluation Rubrics.

---

## 4. Implementation Phases

| Phase | Scope | Key Deliverables |
| :--- | :--- | :--- |
| **Phase 1: Foundation & Starting Page** | Project scaffolding (React+Vite+Tailwind, Express+Prisma 7+PostgreSQL), DB schema & migrations, **Starting Page (`/`)** with AppBar, Placement Info, Companies preview, and Sign In / Sign Up links | Running frontend + backend skeleton, PostgreSQL schema, polished Landing Page |
| **Phase 2: Authentication & User Session** | User registration, login, JWT auth middleware, `/signup` & `/login` pages, protected routes, AppBar auth-state switching | Working end-to-end Auth flow |
| **Phase 3: Companies & Question Bank** | Seed data (companies, subjects, questions, reference answers, rubrics), `/companies`, `/companies/:slug`, filtering by subject/difficulty | Browseable & filterable company-wise question bank |
| **Phase 4: Answer Submission & AI Evaluation** | LLM integration service, structured rubric prompt builder, JSON schema validation, `/questions/:id` workspace & evaluation result UI | End-to-end AI answer grading & feedback |
| **Phase 5: Progress Tracking & Dashboard** | Aggregation APIs, `/dashboard` and `/progress` pages, score trends, company readiness, weak-area recommendations | Complete progress analytics |
| **Phase 6: Admin, Hardening & Polish** | Admin CRUD endpoints/UI, rate limiting, caching, E2E/integration tests, production deployment config | Production-ready PrepAI |
