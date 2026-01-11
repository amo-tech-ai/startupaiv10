# StartupAI - Application Overview

## 1. Tech Stack

### Core Framework
- **Runtime:** Browser (ES Modules)
- **Framework:** React v19.2.3
- **Build Tool:** Vite (implied environment)
- **Language:** TypeScript

### Libraries & Dependencies
- **Routing:** `react-router-dom` v7.12.0
- **Visualization:** `recharts` v3.6.0
- **AI Integration:** `@google/genai` v1.35.0
- **Styling:** Tailwind CSS (CDN + Custom Configuration)
  - Fonts: Inter (Sans), Merriweather (Serif)
  - Color Palette: Stone (Neutral warm grays)

### External Services
- **AI Provider:** Google Gemini API (`gemini-3-flash-preview` for chat, `gemini-3-pro-preview` for strategy)

---

## 2. Directory Structure

```text
/
├── index.html                  # Entry HTML + Import Maps + Tailwind Config
├── index.tsx                   # React Entry Point
├── App.tsx                     # Router Configuration & Global State Container
├── types.ts                    # TypeScript Interfaces (Global)
├── metadata.json               # App Metadata
├── services/
│   └── geminiService.ts        # Google Gemini API Wrapper
├── components/
│   ├── AppLayout.tsx           # Authenticated Layout (Sidebar + Main + AI Panel)
│   ├── Button.tsx              # Reusable UI Button
│   ├── IntelligencePanel.tsx   # Right-side Context-Aware AI Chat
│   └── Sidebar.tsx             # Left Navigation
└── pages/
    ├── Home.tsx                # Public Landing Page
    ├── Wizard.tsx              # Startup Setup Wizard (Multi-step)
    ├── Dashboard.tsx           # Founder Command Center
    └── CRM.tsx                 # Investor Relationship Management
```

---

## 3. Architecture & Routing

### Routing Strategy
The application uses `HashRouter` for client-side routing, compatible with static hosting.

| Path | Component | Description | Access |
| :--- | :--- | :--- | :--- |
| `/` | `Home` | Public landing page with value prop | Public |
| `/app` | `AppLayout` | **Layout Wrapper**: Sidebar + Content + AI Panel | Protected |
| `/app/dashboard` | `Dashboard` | Default view. Metrics, tasks, priorities | Protected |
| `/app/wizard` | `Wizard` | Multi-step form for strategy generation | Protected |
| `/app/crm` | `CRM` | Investor contact management | Protected |
| `/app/documents` | `Documents` | Placeholder for doc storage | Protected |
| `/app/settings` | `Settings` | Placeholder for app config | Protected |

### Component Architecture
The app follows a "Three-Panel Architecture" enforced by `AppLayout`.

```mermaid
graph TD
    Root[index.tsx] --> App[App.tsx]
    App -->|Router| Router[HashRouter]
    
    subgraph "Public Routes"
        Router --> Home[Home.tsx]
    end
    
    subgraph "Protected Routes (/app)"
        Router --> Layout[AppLayout.tsx]
        Layout --> Sidebar[Sidebar.tsx]
        Layout --> Content[Outlet]
        Layout --> AI[IntelligencePanel.tsx]
        
        Content --> Dash[Dashboard.tsx]
        Content --> Wiz[Wizard.tsx]
        Content --> CRM[CRM.tsx]
    end
    
    AI -.->|Calls| Gemini[services/geminiService.ts]
```

---

## 4. Key Workflows

### 1. Founder Onboarding (Wizard)
Founders go through a linear process to define their business.
- **Step 1: Profile**: Basic info (Name, Industry).
- **Step 2: Readiness**: (Placeholder logic).
- **Step 3: Lean Canvas**: AI assists in filling problem/solution.
- **Steps 4-7**: Strategy, Deck, Roadmap, CRM setup.

### 2. Daily Execution (Dashboard)
- **Priorities**: High-level tasks (marked High/Medium).
- **Velocity**: Chart showing tasks completed over time.
- **Readiness Score**: Visual indicator of fundraising readiness.

### 3. Intelligence (AI Copilot)
- **Persistent**: Always available on the right.
- **Context-Aware**: Detects current route (`/wizard`, `/dashboard`, etc.) and pushes relevant prompts.
- **Integration**: Direct calls to Gemini via `geminiService`.

---

## 5. UI/UX Design System

### Philosophy
- **Style**: Editorial, Architectural, Premium.
- **Colors**: `stone-50` to `stone-900`. No bright primary colors; color is used strictly for status (Red/Yellow/Green).
- **Typography**: `Merriweather` for headings (Serif), `Inter` for UI (Sans).

### Core Components
- **Buttons**: `primary` (Stone-900), `secondary` (Stone-200), `outline`, `ghost`.
- **Layout**: Fixed sidebar (Left), Scrollable Main (Center), Fixed AI (Right).

---

## 6. Data Model (TypeScript)

Major interfaces defined in `types.ts`:
- **AppState**: Holds global `StartupProfile`, `LeanCanvas`, and `currentStep`.
- **StartupProfile**: Basic metadata.
- **LeanCanvas**: Structured business model data.
- **ChatMessage**: Structure for the Intelligence Panel history.

```mermaid
classDiagram
    class AppState {
        +StartupProfile profile
        +LeanCanvas leanCanvas
        +number currentStep
    }
    class StartupProfile {
        +string name
        +string industry
        +string[] goals
    }
    class LeanCanvas {
        +string problem
        +string solution
        +string valueProp
    }
    AppState *-- StartupProfile
    AppState *-- LeanCanvas
```
