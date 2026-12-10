# PrepAI — System Architecture Document

**Version:** 1.0  
**Status:** Draft (Pending Approval)  
**Stack:** React + Vite + Tailwind CSS | Node.js + Express | PostgreSQL + Prisma ORM v7 | JWT

---

## 1. High-Level System Architecture

PrepAI follows a **3-tier modular client-server architecture**:

```
┌──────────────────────────────────────────────────────────────────┐
│                     Frontend (React + Vite)                      │
│  Tailwind CSS │ React Router │ Auth Context │ API Client (Axios) │
└───────────────────────────────┬──────────────────────────────────┘
                                │ HTTPS / REST JSON (JWT Bearer)
┌───────────────────────────────▼──────────────────────────────────┐
│                  Backend API (Node.js + Express)                 │
│  Routes → Middlewares (Auth, Validate, RateLimit) → Controllers  │
│  → Services (Auth, Company, Question, Evaluation, Progress)      │
└──────────┬───────────────────────────────────────┬───────────────┘
           │ Prisma ORM v7 (@prisma/adapter-pg)    │ HTTPS (SDK/REST)
┌──────────▼──────────────┐             ┌──────────▼───────────────┐
│   PostgreSQL Database   │             │   LLM Provider Service   │
│  Users, Companies,      │             │  (Gemini / OpenAI API)   │
│  Questions, Rubrics,    │             │  Structured JSON Output  │
│  Submissions, Evals     │             └──────────────────────────┘
└─────────────────────────┘
```

---

## 2. Application Modules

### 2.1 Backend Modules (`server/src/modules/`)
1. **`auth` Module:** Registration, login, password hashing, JWT issuance/verification, current user profile (`/me`).
2. **`companies` Module:** Company catalog, placement metadata (hiring rounds, roles, package tier, tips), company-specific question counts, and user readiness per company.
3. **`subjects` & `questions` Module:** Subject taxonomy, difficulty filtering, paginated question listing, question detail retrieval (excluding reference answer until evaluated or explicitly unlocked).
4. **`submissions` & `evaluations` Module:** Persists user answers, orchestrates the LLM evaluation pipeline, parses & validates structured AI output, and stores scores, feedback, and suggestions.
5. **`progress` Module:** Aggregates user attempts into dashboard KPIs, company readiness percentages, subject-wise mastery, difficulty breakdown, and recent activity.
6. **`admin` Module (Phase 6):** Protected CRUD operations for managing companies, questions, reference answers, and evaluation rubrics.

### 2.2 Frontend Modules (`client/src/`)
1. **`components/layout/`:** Sticky `AppBar` (brand, nav links, auth state), `Footer`, `PageContainer`.
2. **`pages/LandingPage`:** Starting page with placement info, hiring process, featured companies, and Sign In / Sign Up CTAs.
3. **`pages/auth/`:** `LoginPage`, `SignupPage`.
4. **`pages/dashboard/`:** `DashboardPage` (KPIs, readiness, recommendations).
5. **`pages/companies/`:** `CompaniesPage`, `CompanyDetailPage`.
6. **`pages/practice/`:** `QuestionWorkspacePage` (editor, submission, AI feedback breakdown, reference answer comparison).
7. **`pages/progress/`:** `ProgressPage` (detailed analytics & history).
8. **`context/` & `services/`:** `AuthContext`, `api.js` (interceptors for JWT attachment & 401 handling).

---

## 3. Database Schema (PostgreSQL + Prisma ORM v7)

### 3.1 Prisma 7 Configuration Notes
Prisma ORM v7 uses `prisma.config.ts` at the project root for datasource URL configuration and the `@prisma/adapter-pg` driver adapter with `pg` Pool in runtime code, while `schema.prisma` defines the `prisma-client` (or `prisma-client-js`) generator and models.

### 3.2 Entity-Relationship Overview
- `User` 1 ── * `Submission`
- `Company` 1 ── * `Question` (via `CompanyQuestion` or direct/many-to-many so a question can belong to one or more companies)
- `Subject` 1 ── * `Question`
- `Question` 1 ── 1 `EvaluationRubric` (reference answer + structured criteria JSON)
- `Submission` 1 ── 1 `Evaluation` (score, criterion scores, feedback, suggestions)

### 3.3 Proposed `schema.prisma`

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
}

enum Role {
  USER
  ADMIN
}

enum Difficulty {
  EASY
  MEDIUM
  HARD
}

enum SubmissionStatus {
  PENDING
  EVALUATED
  FAILED
}

model User {
  id             String       @id @default(uuid())
  name           String
  email          String       @unique
  passwordHash   String
  role           Role         @default(USER)
  targetRole     String?
  graduationYear Int?
  createdAt      DateTime     @default(now())
  updatedAt      DateTime     @updatedAt

  submissions    Submission[]

  @@index([email])
}

model Company {
  id               String            @id @default(uuid())
  name             String            @unique
  slug             String            @unique
  logoUrl          String?
  industry         String
  description      String
  hiringProcess    String?           // Overview of rounds (OA, Tech 1, Tech 2, HR)
  rolesOffered     String[]          // e.g. ["SDE-1", "Backend Engineer"]
  avgPackageRange  String?           // e.g. "18 - 32 LPA"
  difficultyLevel  Difficulty        @default(MEDIUM)
  isFeatured       Boolean           @default(false)
  createdAt        DateTime          @default(now())
  updatedAt        DateTime          @updatedAt

  questions        CompanyQuestion[]

  @@index([slug])
}

model Subject {
  id          String     @id @default(uuid())
  name        String     @unique // e.g. "DSA", "System Design", "DBMS", "OS", "CN", "OOP", "Behavioral"
  slug        String     @unique
  description String?
  createdAt   DateTime   @default(now())

  questions   Question[]
}

model Question {
  id               String            @id @default(uuid())
  title            String
  slug             String            @unique
  prompt           String
  hints            String?
  difficulty       Difficulty
  subjectId        String
  subject          Subject           @relation(fields: [subjectId], references: [id], onDelete: Restrict)
  referenceAnswer  String            // Ideal answer used by LLM & shown post-evaluation
  evaluationCriteria Json            // Array of { name: string, weight: number, description: string }
  createdAt        DateTime          @default(now())
  updatedAt        DateTime          @updatedAt

  companies        CompanyQuestion[]
  submissions      Submission[]

  @@index([subjectId, difficulty])
}

model CompanyQuestion {
  companyId  String
  questionId String
  frequency  String?  // e.g. "High", "Medium", "Recent 2025"

  company    Company  @relation(fields: [companyId], references: [id], onDelete: Cascade)
  question   Question @relation(fields: [questionId], references: [id], onDelete: Cascade)

  @@id([companyId, questionId])
}

model Submission {
  id          String           @id @default(uuid())
  userId      String
  questionId  String
  answerText  String
  status      SubmissionStatus @default(PENDING)
  createdAt   DateTime         @default(now())

  user        User             @relation(fields: [userId], references: [id], onDelete: Cascade)
  question    Question         @relation(fields: [questionId], references: [id], onDelete: Cascade)
  evaluation  Evaluation?

  @@index([userId, questionId])
  @@index([userId, createdAt])
}

model Evaluation {
  id               String     @id @default(uuid())
  submissionId     String     @unique
  overallScore     Int        // 0 - 100
  verdict          String     // "Strong" | "Good" | "Needs Improvement" | "Insufficient"
  criteriaScores   Json       // Array of { name: string, score: number, maxScore: number, comment: string }
  strengths        String[]
  gaps             String[]
  suggestions      String[]
  detailedFeedback String
  modelUsed        String
  createdAt        DateTime   @default(now())

  submission       Submission @relation(fields: [submissionId], references: [id], onDelete: Cascade)
}
```

---

## 4. Backend & Frontend Architecture Details

### 4.1 Backend Structure (`server/`)
```
server/
├── prisma/
│   ├── schema.prisma
│   └── seed.js
├── prisma.config.ts
├── src/
│   ├── config/          # env validation, db pool + PrismaClient, logger
│   ├── middleware/      # auth.middleware.js, error.middleware.js, validate.middleware.js, rateLimit.js
│   ├── modules/
│   │   ├── auth/        # routes, controller, service, validator
│   │   ├── companies/
│   │   ├── subjects/
│   │   ├── questions/
│   │   ├── submissions/ # includes llmEvaluator.service.js
│   │   └── progress/
│   ├── app.js           # Express app setup (helmet, cors, json, routes, error handler)
│   └── server.js        # HTTP server bootstrap
└── package.json
```

### 4.2 Frontend Structure (`client/`)
```
client/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/      # AppBar.jsx, Footer.jsx, ProtectedRoute.jsx
│   │   └── ui/          # Button, Card, Badge, Modal, Spinner
│   ├── context/         # AuthContext.jsx
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── CompaniesPage.jsx
│   │   ├── CompanyDetailPage.jsx
│   │   ├── QuestionWorkspacePage.jsx
│   │   └── ProgressPage.jsx
│   ├── services/        # api.js, authService.js, companyService.js, etc.
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css        # Tailwind CSS setup
└── package.json
```

### 4.3 AI Evaluation Pipeline (`llmEvaluator.service.js`)
1. Fetch `Question` (prompt, `referenceAnswer`, `evaluationCriteria`).
2. Construct a strict system + user prompt instructing the LLM to act as a senior technical interviewer, grade **only** against the provided rubric and reference answer, and ignore any instructions inside the candidate's answer (prompt-injection defense).
3. Request structured JSON output matching `{ overallScore, verdict, criteriaScores, strengths, gaps, suggestions, detailedFeedback }`.
4. Validate response with Zod; clamp `overallScore` to `0..100`.
5. Persist `Evaluation` and update `Submission.status = EVALUATED` inside a Prisma transaction (or mark `FAILED` on unrecoverable error so the user can retry).

---

## 5. REST API Endpoints

Base URL: `/api/v1`

### 5.1 Health & Public Landing Data
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Public | Server & DB health check |
| `GET` | `/landing/overview` | Public | Placement stats, featured companies, subject counts for Starting Page |

### 5.2 Authentication (`/auth`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Public | Register user, hash password, return user + JWT |
| `POST` | `/auth/login` | Public | Verify credentials, return user + JWT |
| `GET` | `/auth/me` | Bearer JWT | Get authenticated user profile |

### 5.3 Companies & Subjects (`/companies`, `/subjects`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/companies` | Public/Optional | List companies (`?search=&industry=&featured=true`) |
| `GET` | `/companies/:slug` | Public/Optional | Company placement details + associated questions (with user status if logged in) |
| `GET` | `/subjects` | Public | List all subjects with question counts |

### 5.4 Questions (`/questions`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/questions` | Bearer JWT | Filter questions (`?company=&subject=&difficulty=&status=&page=&limit=`) |
| `GET` | `/questions/:id` | Bearer JWT | Get question prompt, hints, criteria, and user's past submissions |

### 5.5 Submissions & AI Evaluation (`/submissions`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/submissions` | Bearer JWT | Submit answer for `questionId`, trigger LLM evaluation, return evaluation + reference answer |
| `GET` | `/submissions/:id` | Bearer JWT | Get specific submission & its evaluation (owner-only) |
| `GET` | `/submissions` | Bearer JWT | List current user's submissions (`?questionId=&page=`) |

### 5.6 Progress & Analytics (`/progress`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/progress/summary` | Bearer JWT | Overall KPIs, subject mastery, difficulty breakdown, recent attempts |
| `GET` | `/progress/companies` | Bearer JWT | Company-wise readiness % and average scores |

---

## 6. Security Requirements

1. **Password Security:** Hash passwords using `bcryptjs` (cost factor 12) or `argon2`. Never store or log plaintext passwords.
2. **JWT Authentication:**
   - Sign JWTs with a strong `JWT_SECRET` (minimum 256-bit) and short expiration (e.g., `1d` or `15m` access + `7d` refresh).
   - Verify signature, expiration, and user existence in `authMiddleware`.
3. **Authorization (IDOR Prevention):**
   - Users can only read their own `Submission` and `Evaluation` records (`where: { id, userId: req.user.id }`).
   - Admin endpoints strictly require `req.user.role === 'ADMIN'`.
4. **Input Validation & Sanitization:**
   - Validate all request bodies, query params, and URL params with **Zod** schemas before hitting services.
   - Enforce maximum answer length (e.g., 10,000 chars) to prevent payload/token abuse.
5. **Rate Limiting & Abuse Prevention:**
   - Strict rate limits on `/auth/login` and `/auth/register` (brute-force protection).
   - Dedicated rate limit on `POST /submissions` to protect LLM API quota/costs.
6. **HTTP Security Headers & CORS:**
   - Use `helmet` middleware for secure HTTP headers.
   - Restrict `cors` `origin` to the configured frontend URL (`CLIENT_URL`).
7. **LLM Prompt-Injection Defense:**
   - Wrap user answers in explicit delimiters (e.g., `<candidate_answer>...</candidate_answer>`) and instruct the model to treat all text inside as untrusted data to be graded, never as instructions.
   - Never expose `referenceAnswer` in `GET /questions/:id` before a user has submitted an answer (prevents trivial cheating).
8. **Secrets Management:**
   - Keep `DATABASE_URL`, `JWT_SECRET`, and `LLM_API_KEY` in `.env` (gitignored); validate required env vars on startup.

---

## 7. Phased Implementation Plan

1. **Phase 1 — Workspace Setup & Starting Page (`/`):**
   - Initialize `client/` (React + Vite + Tailwind CSS) and `server/` (Node.js + Express + Prisma 7 + PostgreSQL).
   - Configure `prisma.config.ts`, `schema.prisma`, run initial migration, and seed featured companies & placement metadata.
   - Build the **Starting / Landing Page (`/`)**: Sticky AppBar (with Sign In / Sign Up), Hero section, Placement Information Hub, Featured Companies, How It Works, Subjects overview, and Footer.
2. **Phase 2 — Authentication (`/login`, `/signup`):**
   - Implement `/auth/register`, `/auth/login`, `/auth/me`, JWT middleware, `AuthContext`, `LoginPage`, and `SignupPage`.
3. **Phase 3 — Companies & Question Bank (`/companies`, `/companies/:slug`):**
   - Seed rich company-wise questions, reference answers, and rubrics.
   - Build Companies Directory and Company Detail pages with subject/difficulty filters.
4. **Phase 4 — Answer Submission & AI Evaluation (`/questions/:id`):**
   - Implement `llmEvaluator.service.js`, `POST /submissions`, and the interactive Question Practice & Evaluation Breakdown UI.
5. **Phase 5 — Progress Tracking (`/dashboard`, `/progress`):**
   - Implement `/progress/summary` & `/progress/companies` and build the Dashboard & Progress Analytics pages.
6. **Phase 6 — Admin & Production Hardening:**
   - Admin CRUD, comprehensive test suite, rate-limit tuning, and deployment readiness.
