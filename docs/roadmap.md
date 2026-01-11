# StartupAI Production Roadmap

**Version:** 3.0 | **Last Updated:** January 11, 2026  
**Project ID:** `ouverjherohazwadfgud`  
**Status:** In Progress (Phase 1)

---

## 1. Executive Summary

This roadmap outlines the path to production for StartupAI, moving from the current **Core** prototype to a fully autonomous **Advanced** operating system. The strategy relies heavily on **Gemini 3** features (Thinking, Grounding, URL Context) to differentiate from standard wrapper applications.

### Core Philosophy: The 3-Panel Architecture
The UI logic is strictly enforced to ensure AI is a collaborator, not an overlay.

| Panel | Logic | Responsive Behavior |
|-------|-------|---------------------|
| **Left (Context)** | "Where am I?" Navigation, State, Filters. | Collapses to hamburger on mobile. |
| **Main (Work)** | "What am I doing?" Forms, Canvas, Tables. | Full width on mobile. |
| **Right (Intelligence)** | "What do I need to know?" AI Chat, Insights. | Toggles as an overlay on mobile. |

---

## 2. Gemini 3 Integration Strategy

We utilize specific Gemini 3 features to power distinct application layers.

| Feature | Tool/Capability | Application Area | Goal |
|---------|-----------------|------------------|------|
| **Thinking Mode** | `gemini-3-pro-preview` | Readiness Assessment, Strategy Logic | Deep reasoning to find gaps in user logic (e.g., "This revenue model doesn't match your customer segment"). |
| **Search Grounding** | `googleSearch` tool | Competitor Analysis, Market Sizing | Real-time validation of market claims (e.g., "Is the SAM actually $5B?"). |
| **URL Context** | `gemini-3-flash-preview` | Wizard Step 1 (Profile) | Instantly extract company data from a landing page URL to reduce friction. |
| **Structured Outputs** | JSON Schema | All Agent Responses | Force reliable JSON for rendering UI components (Charts, Kanban cards). |
| **Function Calling** | Tool Config | Orchestrator Agent | Enable the AI to "click buttons" for the user (e.g., "Create a task", "Save contact"). |

---

## 3. AI Agent System

We utilize a multi-agent architecture where the **Orchestrator** routes tasks to specialized agents.

### Agent Roster

| Agent | Model | Role | Key Capability |
|-------|-------|------|----------------|
| **Orchestrator** | Gemini 3 Pro | Router | Parses intent, selects tools, manages context window. |
| **Analyst** | Gemini 3 Pro | Intelligence | Risks, Gap Analysis, Financial Scoring (Thinking Mode). |
| **Planner** | Gemini 3 Pro | Execution | Breaks strategies into Kanban tasks and Roadmap milestones. |
| **Content** | Gemini 3 Pro | Creative | Writes pitch decks, emails, and social copy. |
| **Research** | Gemini 3 Pro | Data | Uses Google Search to find investors and competitors. |
| **Extractor** | Gemini 3 Flash | Speed | Extracts contacts from CSV/PDF and Profile info from URLs. |
| **Scorer** | Gemini 3 Flash | Evaluation | Calculates Lead Scores and Readiness Scores (0-100). |
| **Controller** | Gemini 3 Flash | Safety | Governance layer; approves/rejects AI actions before DB commit. |

---

## 4. Phase 1: Core Foundation (Current)

**Goal:** User can go from "Idea" to "Locked Strategy" in 20 minutes.

### Screens & Features

#### 1. Wizard (Steps 1-6)
*   **Screen:** Multi-step form with split view (Form Left / Preview Right).
*   **AI Agent:** `Extractor` (URL parsing), `Analyst` (Readiness Score), `Planner` (Lean Canvas).
*   **Gemini Feature:** URL Context for auto-fill.
*   **Data:** Saves to `wizard_sessions` and `startups` tables.

#### 2. Founder Dashboard
*   **Screen:** Grid layout with Metrics Cards, Priority List, and Activity Feed.
*   **AI Agent:** `Planner` (Prioritization).
*   **Logic:** "Next Best Action" algorithm based on Readiness Score gaps.

#### 3. Intelligence Panel (Chat)
*   **Screen:** Persistent right sidebar.
*   **AI Agent:** `Orchestrator` (routes to specific agents based on query).
*   **Feature:** Context-aware (knows which page the user is on).

### Technical Wiring (Phase 1)
```mermaid
graph LR
    User[React Frontend] -->|Step 2 Submit| Edge[Edge Function: analyze-startup]
    Edge -->|Prompt| Gemini[Gemini 3 Pro]
    Gemini -->|Thinking| Logic[Reasoning]
    Gemini -->|Search| Google[Google Search]
    Gemini -->|JSON| Edge
    Edge -->|Update| DB[(Supabase DB)]
    DB -->|Realtime| User
```

---

## 5. Phase 2: Execution & Advanced Tools (Next)

**Goal:** User can execute the strategy (Raise funds, Sales).

### Screens & Features

#### 1. Investor CRM (`/app/crm`)
*   **Screen:** Kanban board (Deals) and Data Table (Contacts).
*   **AI Agent:** `Research` (Find investors), `Content` (Draft emails).
*   **Automation:** "Draft email for Series A investors" -> Research Agent finds matching VCs -> Content Agent drafts personalization.

#### 2. Pitch Deck Generator (`/app/documents/deck`)
*   **Screen:** Slide editor (visual).
*   **AI Agent:** `Content` (Slide copy), `Analyst` (Slide critique).
*   **Feature:** Text-to-Slide using structured JSON output mapped to React components.

#### 3. RAG Knowledge Base (`/app/settings/knowledge`)
*   **Screen:** Upload interface + Search bar.
*   **AI Agent:** `Retriever` (RAG).
*   **Tech:** `pgvector` in Supabase.
*   **Workflow:** User uploads "Competitor PDF" -> `Extractor` parses text -> Embedding -> User asks "How do we compare?" -> `Retriever` fetches chunks -> `Analyst` synthesizes answer.

---

## 6. Phase 3: Automation & Scale (Future)

**Goal:** The OS runs itself.

### Screens & Features

#### 1. Ops Automation Engine
*   **Screen:** "Recipes" or "Workflows" builder.
*   **AI Agent:** `Ops Automation`.
*   **Triggers:** "When [Metric] < [Value]", "Every [Monday]".
*   **Action:** `Controller` approves action -> Function Call executed.

#### 2. Multi-Tenant Accelerator View
*   **Screen:** Portfolio Dashboard.
*   **Data:** Aggregated anonymized stats from startups.

---

## 7. Workflows & Real World Examples

### Scenario A: The "Pivot"
**User:** "My B2C ads aren't working. I want to switch to B2B."
1.  **Orchestrator** detects "Pivot" intent.
2.  **Analyst** reviews current Lean Canvas and highlights B2C risks.
3.  **Research** agent searches for B2B competitors in the same domain using Google Grounding.
4.  **Planner** generates a *new* B2B Lean Canvas draft.
5.  **UI** prompts user: "I've drafted a B2B strategy. Review constraints?"

### Scenario B: The "Investor Sprint"
**User:** "I need to raise $1M in 3 months."
1.  **Planner** creates a backward-timeline: "To close by Nov, you need term sheets by Oct, first meetings by Sept."
2.  **Research** agent identifies 20 VCs matching the industry/stage.
3.  **Scorer** rates the startup's "Readiness" at 65/100 (Missing Financial Model).
4.  **Dashboard** updates "Next Best Action": "Create Financial Model (Critical for fundraising)."

---

## 8. Technical Architecture & Production Tasks

### Frontend (React + Vite)
*   [ ] **Optimization:** Implement React Query for server state management.
*   [ ] **Security:** Ensure all API calls use the Supabase Auth JWT.
*   [ ] **UI:** Finalize the mobile responsive behavior of the 3-panel layout.

### Backend (Supabase)
*   **Edge Functions:**
    *   `ai-orchestrator`: The main entry point for chat.
    *   `ai-analyst`: Long-running analysis (needs timeout handling).
    *   `automation-scheduler`: Cron job for daily summaries.
*   **Database:**
    *   Enable Point-in-Time Recovery (PITR).
    *   Set up RLS (Row Level Security) policies strictly by `org_id`.

### Gemini System Prompts (Examples)

**Orchestrator System Prompt:**
```text
You are the Orchestrator for StartupAI.
Your goal is to route the user's request to the correct specialist agent.
- If the user wants to research market data, route to 'Research'.
- If the user wants to update their business plan, route to 'Planner'.
- If the user is asking a general question, answer directly.
- ALWAYS output JSON: { "intent": "route", "agent": "analyst", "reason": "..." }
```

**Analyst System Prompt (Thinking Mode):**
```text
You are a ruthless VC Analyst.
Review the provided Startup Profile.
Use your 'thinking' capability to identify logical fallacies in their revenue model.
Do not be nice. Be accurate.
If they say "Viral Growth" but have no K-factor evidence, flag it as a Critical Risk.
Output structured JSON: { "score": 75, "risks": [...], "suggestions": [...] }
```

---

## 9. Mermaid Diagrams

### System Architecture

```mermaid
classDiagram
    class Frontend {
        +React Router
        +Zustand Store
        +GeminiClient
    }
    class EdgeFunctions {
        +ai-orchestrator
        +ai-analyst
        +ai-research
    }
    class AI_Layer {
        +Gemini 3 Pro (Thinking)
        +Gemini 3 Flash (Speed)
        +Google Search Tool
    }
    class Database {
        +Profiles
        +Startups
        +Documents (Vector)
    }

    Frontend --> EdgeFunctions : JWT Auth
    EdgeFunctions --> AI_Layer : API Call
    AI_Layer --> EdgeFunctions : JSON Response
    EdgeFunctions --> Database : Store Result
```

### Automation Flow

```mermaid
sequenceDiagram
    participant Time as Cron/Scheduler
    participant Ops as Ops Agent
    participant DB as Database
    participant Gemini as Gemini 3
    participant User

    Time->>Ops: Daily Check (09:00 AM)
    Ops->>DB: Fetch overdue tasks
    Ops->>Gemini: "Draft reminder emails for overdue tasks"
    Gemini-->>Ops: { "emails": [...] }
    Ops->>DB: Create "Proposed Action"
    DB-->>User: Notification: "3 Emails Drafted"
    User->>DB: Approve
    DB->>Ops: Execute Send
```
