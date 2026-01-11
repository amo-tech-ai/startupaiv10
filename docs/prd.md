# StartupAI Product Requirements Document

**Version:** 3.0 | **Last Updated:** January 11, 2026

---

## What is StartupAI?

An AI-powered platform that helps startup founders transform ideas into investor-ready businesses. Combines a **6-step wizard** for building strategy, **AI agents** powered by Gemini 3, and **automated workflows** for daily operations.

**One-liner:** *"From idea to investor-ready in hours, not months."*

---

## Problem We Solve

| Pain Point | Impact |
|------------|--------|
| No structured strategy | Founders chase random opportunities |
| Manual processes | Hours spent on pitch decks, emails, research |
| Information overload | Too many tools, not enough integration |
| Lack of expertise | Can't afford consultants and advisors |
| Slow iteration | Takes months to refine positioning |

**Solution:** AI-generated strategy in 30 minutes, automated research, one platform, 24/7 AI co-pilot.

---

## Target Users

| Persona | Description | Key Needs |
|---------|-------------|-----------|
| **First-Time Founder** | Has an idea, no startup experience | Guidance, templates, validation |
| **Solo Founder** | Building alone, wearing all hats | Automation, AI assistance |
| **Technical Founder** | Strong on product, weak on business | Strategy, investor pitch |
| **Pre-Seed Founder** | Preparing for accelerators | Pitch deck, Lean Canvas |

**Secondary:** Accelerator managers, investor scouts, startup advisors.

---

## The 6-Step Startup Wizard

| Step | Name | Purpose | AI Feature |
|------|------|---------|------------|
| 1 | **Context & Founders** | Company info + team | URL extraction, LinkedIn enrichment |
| 2 | **AI Analysis** | Readiness scoring | Google Search grounding |
| 3 | **Business** | Business model + competitors | Competitor research |
| 4 | **Traction** | Metrics + milestones | Growth charting |
| 5 | **Funding** | Fundraising + cap table | Valuation estimation |
| 6 | **Review** | Summary + confirmation | Profile generation |

**Completion Time:** 15-25 minutes

**Outputs:**
- Complete startup profile
- Readiness score (0-100)
- AI-generated summary
- Strategy documents ready for export

---

## App Structure

### 3-Panel Layout

| Panel | Width | Purpose | Contains |
|-------|-------|---------|----------|
| **Left** | 240px | Context | Navigation, filters, quick stats |
| **Main** | flex-1 | Work | Forms, tables, editors, boards |
| **Right** | 320px | Intelligence | AI chat, suggestions, insights |

### Route Structure

**Public Pages:**
- `/` — Landing page
- `/auth/login` — Login auth is deferred during development 
- `/auth/signup` — Sign up

**App Pages**  
```
/app
├── /wizard                 → 6-step startup wizard
│   ├── /context-founders   → Step 1
│   ├── /ai-analysis        → Step 2
│   ├── /business           → Step 3
│   ├── /traction           → Step 4
│   ├── /funding            → Step 5
│   └── /review             → Step 6
├── /dashboard              → Founder home
├── /crm                    → CRM module
│   ├── /contacts           → Contact list
│   ├── /deals              → Deal pipeline
│   └── /tasks              → Task board
├── /investors              → Investor tools
│   ├── /directory          → Investor search
│   └── /outreach           → Outreach tracker
├── /projects               → Project management
├── /documents              → Document library
├── /chat                   → AI assistant
└── /settings               → Account settings
```

---

## Core Features

### 1. Founder Dashboard

| Component | Description |
|-----------|-------------|
| **Next Best Action** | AI-curated priority action |
| **Readiness Score** | Profile strength (0-100) |
| **Key Metrics** | MRR, users, runway |
| **AI Coach** | Strategic insights |
| **Today's Tasks** | Priority tasks |

### 2. CRM System

| Feature | Description | AI Agent |
|---------|-------------|----------|
| Contact Management | Store, tag, search contacts | Extractor |
| Deal Pipeline | Kanban-style tracking | Scorer |
| Task Management | Tasks with due dates | Planner |
| Communications | Log emails, calls | Content |
| Lead Scoring | AI-generated scores | Scorer |

### 3. Investor Matching

| Feature | Description |
|---------|-------------|
| Investor Directory | Search 10,000+ investors |
| Fit Scoring | AI matches startup to investors |
| Outreach Tracker | Track touchpoints |
| Accelerator Apps | Manage applications |

### 4. Document Library

| Document Type | Generation |
|---------------|------------|
| Lean Canvas | AI-generated from wizard |
| Pitch Deck | AI-generated slides |
| Strategy Docs | Competitor analysis |
| Playbooks | Best practices |

---

## AI System

### Gemini 3 Features Used

| Feature | What It Does | Where Used |
|---------|--------------|------------|
| **Thinking Mode** | Deep reasoning | Readiness assessment |
| **Structured Output** | JSON responses | All agents |
| **URL Context** | Extract from websites | Company analysis |
| **Code Execution** | Calculations | Metrics |
| **Google Search** | Grounded research | Market research |
| **Image Generation** | Create visuals | Pitch decks |

### AI Agents

| Agent | Role | Model |
|-------|------|-------|
| **Orchestrator** | Route requests | Pro |
| **Analyst** | Score, analyze, detect risks | Pro |
| **Planner** | Generate docs, plans | Pro |
| **Content** | Write emails, slides | Pro |
| **Research** | Web research | Pro |
| **Scorer** | Quick calculations | Flash |
| **Extractor** | Parse URLs, files | Flash |
| **Controller** | Validate outputs | Flash |

### Agent Flow

```
User Request
    ↓
Orchestrator (classifies intent)
    ↓
Routes to Agent (Analyst/Planner/Content/Research)
    ↓
Agent calls Gemini
    ↓
Controller validates
    ↓
Response to user
```

---

## Data Model

### Core Tables

| Table | Purpose | Key Fields |
|-------|---------|------------|
| `profiles` | User accounts | id, email, full_name |
| `orgs` | Organizations | id, name, plan |
| `startups` | Startup profiles | id, name, industry, stage |
| `wizard_sessions` | Wizard progress | id, current_step, status |
| `documents` | Generated docs | id, type, content |

### CRM Tables

| Table | Purpose | Key Fields |
|-------|---------|------------|
| `crm_contacts` | Contacts | id, email, company, source |
| `crm_deals` | Deal pipeline | id, name, stage, value |
| `tasks` | Tasks | id, title, status, due_date |
| `communications` | Activity log | id, type, notes |

### AI Tables

| Table | Purpose | Key Fields |
|-------|---------|------------|
| `ai_runs` | AI usage logs | id, agent, tokens |
| `proposed_actions` | AI suggestions | id, action_type, status |
| `audit_log` | All changes | id, action, diff |

---

## User Journeys

### New User (Day 1)

| Step | Action | AI Involvement |
|------|--------|----------------|
| 1 | Sign up | — |
| 2 | Start wizard | — |
| 3 | Enter company URL | AI extracts data |
| 4 | Add team members | AI enriches from LinkedIn |
| 5 | Review AI analysis | AI scores readiness |
| 6 | Define business model | AI researches competitors |
| 7 | Enter traction | AI charts growth |
| 8 | Set funding goals | AI estimates valuation |
| 9 | Review summary | AI generates profile |
| 10 | Complete wizard | Profile saved |
| 11 | View dashboard | AI shows priorities |

### Daily Workflow (10 min)

| Step | Action |
|------|--------|
| 1 | Open dashboard |
| 2 | Review "Today's Priorities" |
| 3 | Check notifications |
| 4 | Execute top 3 tasks |
| 5 | Chat with AI if needed |

### Investor Outreach

| Step | Action | AI Involvement |
|------|--------|----------------|
| 1 | Search investors | — |
| 2 | Filter by criteria | — |
| 3 | Review matches | AI scores fit |
| 4 | Select targets | — |
| 5 | Generate emails | AI drafts personalized emails |
| 6 | Review and send | — |
| 7 | Track responses | — |
| 8 | Follow up | AI suggests timing |

---

## Workflows

### Wizard Completion

```
Start Wizard
    ↓
Step 1: Context & Founders → AI extracts from URLs
    ↓
Step 2: AI Analysis → AI scores readiness
    ↓
Step 3: Business → AI researches competitors
    ↓
Step 4: Traction → AI charts growth
    ↓
Step 5: Funding → AI estimates valuation
    ↓
Step 6: Review → AI generates summary
    ↓
Complete → Redirect to Dashboard
```

### AI Chat Request

```
User sends message
    ↓
Edge function receives
    ↓
JWT verified
    ↓
Orchestrator classifies intent
    ↓
Routes to appropriate agent
    ↓
Agent calls Gemini
    ↓
Response streamed back
    ↓
Logged to ai_runs
```

### Proposed Action Flow

```
AI suggests action
    ↓
Saved to proposed_actions (status: pending)
    ↓
User sees in dashboard
    ↓
User approves/rejects
    ↓
If approved → Execute action
    ↓
Log to audit_log
```

---

## Edge Functions

| Function | Purpose | JWT |
|----------|---------|-----|
| `ai-orchestrator` | Route AI requests | ✅ |
| `ai-analyst` | Analysis, scoring | ✅ |
| `ai-content` | Content generation | ✅ |
| `ai-research` | Web research | ✅ |
| `ai-extractor` | Data extraction | ❌ |
| `automation-scheduler` | Scheduled tasks | ❌ |
| `workflow-wizard-complete` | Wizard completion | ✅ |
| `create-checkout` | Stripe checkout | ✅ |
| `stripe-webhook` | Stripe webhooks | ❌ |

---

## Success Metrics

### Phase 1

| Metric | Target |
|--------|--------|
| Wizard completion rate | > 70% |
| Time to complete wizard | < 25 min |
| AI response time | < 3 sec |
| User satisfaction (NPS) | > 40 |

### Phase 2

| Metric | Target |
|--------|--------|
| Weekly active users | > 60% of signups |
| CRM adoption | > 50% of users |
| Pitch decks created | > 1 per user |
| Investor emails sent | > 20 per user |

---

## Implementation Phases

### Phase 1: Foundation (Weeks 1-3)

| Task | Days |
|------|------|
| 3-Panel Layout | 5 |
| Gemini Client Setup | 3 |
| Orchestrator Agent | 4 |
| Wizard Steps 1-4 | 16 |
| AI Chat Panel | 3 |
| Testing | 3 |

**Deliverables:**
- Working 4-step wizard (Phase 1)
- AI chat functional
- Dashboard with insights

### Phase 2: Execution (Weeks 4-6)

| Task | Days |
|------|------|
| Wizard Steps 5-6 | 8 |
| Pitch Deck Editor | 5 |
| CRM Full Features | 7 |
| Investor Directory | 5 |
| Testing | 3 |

**Deliverables:**
- Complete 6-step wizard
- Pitch deck generation
- Full CRM system

### Phase 3: Automation (Weeks 7-10)

| Task | Days |
|------|------|
| Automation Engine | 7 |
| Playbook System | 5 |
| Multi-tenant Portals | 10 |
| Advanced Agents | 7 |
| Testing | 5 |

**Deliverables:**
- Automated follow-ups
- Playbooks and SOPs
- Accelerator dashboards

---

## Technical Stack

### Frontend

| Tech | Purpose |
|------|---------|
| React | UI framework |
| TypeScript | Type safety |
| Vite | Build tool |
| Tailwind CSS | Styling |
| Zustand | State management |

### Backend

| Tech | Purpose |
|------|---------|
| Supabase | Database, auth, storage |
| PostgreSQL | Database |
| Edge Functions | Serverless API |
| pgvector | Semantic search |

### AI

| Tech | Purpose |
|------|---------|
| Gemini 3 Pro | Complex reasoning |
| Gemini 3 Flash | Fast tasks |
| Google Search | Grounding |

---

## Security

| Requirement | Implementation |
|-------------|----------------|
| Authentication | Supabase Auth (email, OAuth) |
| Authorization | RLS policies on all tables |
| Data isolation | Org-scoped access |
| API security | JWT on all user-facing functions |
| Audit trail | All actions logged |

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Gemini API limits | Degraded UX | Caching, rate limiting |
| Slow AI responses | User frustration | Streaming, loading states |
| Data quality | Poor AI outputs | Validation, human review |
| Scope creep | Delayed launch | Strict phase gates |

---

## Key Differentiators

| Feature | Benefit |
|---------|---------|
| **6-Step Wizard** | Strategy in 15-25 min, not months |
| **10+ AI Agents** | Specialized assistance |
| **3-Panel Layout** | AI always visible |
| **Human-in-the-Loop** | AI proposes, you approve |
| **Full Audit Trail** | Every action logged |

---

## Summary

StartupAI transforms the chaotic founder experience into a structured, AI-powered workflow:

- **Build strategy in 15-25 minutes** via 6-step wizard
- **Generate professional materials** automatically
- **Find and reach investors** with AI assistance
- **Stay organized** with integrated CRM
- **Get 24/7 guidance** from AI that knows your business

**Goal:** Let founders focus on building while AI handles the rest.
