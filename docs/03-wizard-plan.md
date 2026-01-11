# StartupAI Startup Wizard - Complete Plan

**Version:** 3.0 | **Last Updated:** January 11, 2026  
**Status:** ✅ Official 6-Step Structure

---

## Quick Reference

| Attribute | Value |
|-----------|-------|
| **Total Steps** | 6 |
| **Route Base** | `/app/wizard` |
| **Completion Time** | 15-25 minutes |
| **AI Models** | Gemini 3 Pro + Flash |
| **Output** | Complete Startup Profile |

---

## The 6 Steps

| Step | Name | Route | Purpose |
|------|------|-------|---------|
| 1 | **Context & Founders** | `/context-founders` | Company info + founding team |
| 2 | **AI Analysis** | `/ai-analysis` | Readiness scoring + data verification |
| 3 | **Business** | `/business` | Business model + competitors |
| 4 | **Traction** | `/traction` | Metrics + milestones |
| 5 | **Funding** | `/funding` | Fundraising + cap table |
| 6 | **Review** | `/review` | Summary + completion |

---

# Step 1: Context & Founders

## Summary

| Attribute | Value |
|-----------|-------|
| **Route** | `/app/wizard/context-founders` |
| **Purpose** | Collect startup info and founding team |
| **User Input** | 70% |
| **AI Assistance** | 30% |
| **Est. Time** | 5-7 minutes |

## Content & Data Fields

### Startup Information

| Field | Type | Required | Maps To |
|-------|------|----------|---------|
| Startup Name | text | ✅ | `startups.name` |
| Description | textarea | ✅ | `startups.description` |
| Target Market | text | ✅ | `startups.target_market` |
| Website URL | url | ❌ | `startups.website_url` |
| LinkedIn URL | url | ❌ | `startup_links` |
| Additional URLs | multi-url | ❌ | `startup_links` |
| Industry | dropdown | ✅ | `startups.industry` |
| Year Founded | year | ❌ | `startups.founded_year` |
| Cover Image | file | ❌ | `startups.cover_image_url` |

### Team & Founders

| Field | Type | Required | Maps To |
|-------|------|----------|---------|
| Founder Name | text | ✅ | `startup_founders.name` |
| Role | dropdown | ✅ | `startup_founders.role` |
| LinkedIn URL | url | ❌ | `startup_founders.linkedin_url` |
| Photo | file | ❌ | `startup_founders.photo_url` |
| Bio | textarea | ❌ | `startup_founders.bio` |

## Features

| Feature | Description |
|---------|-------------|
| **URL Auto-Analysis** | AI reads website and extracts key info |
| **Smart Autofill** | Button triggers AI to populate fields |
| **LinkedIn Enrichment** | AI pulls founder data from LinkedIn |
| **Industry Detection** | AI suggests industry from context |
| **Multi-Founder Support** | Add unlimited team members |

## AI Agents

| Agent | Model | Role | Trigger |
|-------|-------|------|---------|
| **Extractor** | Flash | Parse website content | URL entered |
| **Classifier** | Flash | Detect industry, keywords | After extraction |
| **Enricher** | Flash | Pull LinkedIn data | LinkedIn URL added |

## Gemini 3 Features

| Feature | How It's Used |
|---------|---------------|
| **URL Context** | Reads and extracts data from company URLs |
| **Google Search** | Grounds analysis in real-world data |
| **Structured Output** | Returns data as JSON for form population |

## Edge Function

| Function | `wizard-step-1-extract` |
|----------|-------------------------|
| **Trigger** | "Run Smart Autofill" button |
| **Input** | URLs, company name, description |
| **Process** | 1. Extract from each URL (parallel) |
|  | 2. Search Google for context |
|  | 3. Classify industry |
|  | 4. Return structured data |
| **Output** | `{ startup_data, founders_found, suggestions }` |
| **JWT** | ✅ Required |

## Workflow

```
User enters company name
    ↓
User adds website URL
    ↓
User clicks "Run Smart Autofill"
    ↓
AI extracts from URL (URL Context)
    ↓
AI searches Google (Search Grounding)
    ↓
AI fills: industry, description, keywords
    ↓
AI detects founders from website
    ↓
User reviews/edits startup info
    ↓
User adds/edits founders
    ↓
For each founder with LinkedIn:
    AI enriches profile
    ↓
User confirms team
    ↓
Click "Next" → Step 2
```

## Best Practices

| Practice | Reason |
|----------|--------|
| Require at least 1 founder | Investors need team info |
| Show extraction progress | User knows AI is working |
| Allow manual override | AI may be wrong |
| Auto-save on field blur | Prevent data loss |
| Validate URLs client-side | Reduce bad requests |

---

# Step 2: AI Analysis

## Summary

| Attribute | Value |
|-----------|-------|
| **Route** | `/app/wizard/ai-analysis` |
| **Purpose** | Show AI findings + readiness score |
| **User Input** | 10% |
| **AI Assistance** | 90% |
| **Est. Time** | 2-3 minutes |

## Content & Data Fields

| Section | Type | Description | Maps To |
|---------|------|-------------|---------|
| Company Card | display | Logo, name, industry tags | Read from Step 1 |
| Readiness Score | 0-100 | AI-calculated readiness | `startups.readiness_score` |
| SEO Score | 0-100 | Website SEO quality | `startups.seo_score` |
| Founder Cards | display | Detected founders + experience | `startup_founders` |
| Context Insights | text | Extracted value prop, features | `wizard_sessions.step_2_data` |
| Recommended Actions | checklist | AI suggestions | Display only |

## Features

| Feature | Description |
|---------|-------------|
| **Readiness Scoring** | 0-100 score based on profile completeness |
| **Founder Verification** | AI verifies founders from Step 1 |
| **Experience Tags** | Shows years, education, past companies |
| **Context Extraction** | Pulls taglines, value props |
| **Action Recommendations** | AI suggests next steps |
| **Confidence Badges** | Shows data source (URL, Search, Inferred) |

## AI Agents

| Agent | Model | Role | Output |
|-------|-------|------|--------|
| **Analyst** | Pro | Score readiness, assess gaps | Readiness report |
| **Scorer** | Flash | Calculate scores | Numeric scores |
| **Verifier** | Flash | Verify founder data | Confidence levels |

## Gemini 3 Features

| Feature | How It's Used |
|---------|---------------|
| **Thinking Mode** | Deep reasoning for readiness assessment |
| **Google Search** | Find additional founder/company info |
| **URL Context** | Re-analyze URLs for missed data |
| **Structured Output** | Return scores and insights as JSON |

## Edge Function

| Function | `wizard-step-2-analyze` |
|----------|-------------------------|
| **Trigger** | Automatic on step load |
| **Input** | All data from Step 1 |
| **Process** | 1. Analyze profile completeness |
|  | 2. Search Google for verification |
|  | 3. Calculate readiness score |
|  | 4. Generate recommendations |
| **Output** | `{ readiness_score, seo_score, insights, recommendations }` |
| **JWT** | ✅ Required |

## Workflow

```
Step 2 loads
    ↓
AI receives Step 1 data
    ↓
AI analyzes all URLs (deep scan)
    ↓
AI searches Google for verification
    ↓
AI verifies founder data
    ↓
AI calculates Readiness Score
    ↓
AI generates insights
    ↓
Display: Company card, scores, founders
    ↓
Display: Recommended actions
    ↓
User reviews (can't edit here)
    ↓
Click "Next" → Step 3
```

## Best Practices

| Practice | Reason |
|----------|--------|
| Show loading skeleton | Analysis takes 3-5 seconds |
| Stream results as ready | Better UX |
| Explain each score | Transparency |
| Allow re-analyze button | User may have edited Step 1 |
| Cache results | Don't re-run on back navigation |

---

# Step 3: Business

## Summary

| Attribute | Value |
|-----------|-------|
| **Route** | `/app/wizard/business` |
| **Purpose** | Define business model + positioning |
| **User Input** | 50% |
| **AI Assistance** | 50% |
| **Est. Time** | 4-6 minutes |

## Content & Data Fields

### Business Model

| Field | Type | Required | Maps To |
|-------|------|----------|---------|
| Business Model | dropdown | ✅ | `startups.business_model` |
| Pricing Model | dropdown | ✅ | `startups.pricing_model` |
| Customer Segments | multi-select | ✅ | `startups.customer_segments` |
| Key Features | tags | ✅ | `startups.key_features` |

### Competitors

| Field | Type | Required | Maps To |
|-------|------|----------|---------|
| Competitor Name | text | ❌ | `startup_competitors.name` |
| Competitor URL | url | ❌ | `startup_competitors.website_url` |
| Competitor Notes | text | ❌ | `startup_competitors.notes` |

### Positioning

| Field | Type | Required | Maps To |
|-------|------|----------|---------|
| Core Differentiator | textarea | ✅ | `startups.core_differentiator` |
| Problem Statement | textarea | ❌ | `startups.problem_statement` |
| Solution | textarea | ❌ | `startups.solution` |

## Features

| Feature | Description |
|---------|-------------|
| **AI Suggest Features** | Generate key features from context |
| **Competitor Research** | AI finds and analyzes competitors |
| **Differentiator Generator** | AI writes positioning statement |
| **Business Model Detection** | AI suggests based on product |
| **Pitch Deck CTA** | "Need a pitch deck?" prompt |

## Dropdown Options

**Business Model:**
| Option | Description |
|--------|-------------|
| B2B SaaS | Software for businesses |
| B2C SaaS | Software for consumers |
| Marketplace | Two-sided platform |
| E-commerce | Online retail |
| API/Platform | Developer tools |
| Services | Consulting, agency |
| Hardware | Physical products |

**Pricing Model:**
| Option | Description |
|--------|-------------|
| Freemium | Free tier + paid |
| Subscription | Monthly/annual |
| Usage-based | Pay per use |
| Per-seat | Price per user |
| One-time | Single purchase |
| Transaction fee | % of transactions |

## AI Agents

| Agent | Model | Role | Output |
|-------|-------|------|--------|
| **Analyst** | Pro | Competitor research | Competitor profiles |
| **Planner** | Pro | Generate differentiator | Positioning statement |
| **Classifier** | Flash | Categorize business model | Business model suggestion |

## Gemini 3 Features

| Feature | How It's Used |
|---------|---------------|
| **Google Search** | Research competitors, market |
| **Thinking Mode** | Generate unique differentiator |
| **Structured Output** | Return features, competitors as JSON |
| **Function Calling** | Trigger competitor analysis |

## Edge Function

| Function | `wizard-step-3-business` |
|----------|--------------------------|
| **Trigger** | "AI Suggest" buttons |
| **Input** | Company context, industry |
| **Process** | 1. Search for competitors |
|  | 2. Analyze competitor strengths/weaknesses |
|  | 3. Generate differentiator |
|  | 4. Suggest features |
| **Output** | `{ competitors, differentiator, features, suggestions }` |
| **JWT** | ✅ Required |

## Workflow

```
Step 3 loads with AI suggestions pre-filled
    ↓
User selects/confirms business model
    ↓
User selects pricing model
    ↓
User adds customer segments
    ↓
User clicks "Generate via AI" for features
    ↓
AI generates key features
    ↓
User adds competitors (or AI suggests)
    ↓
User clicks "AI Suggest" for differentiator
    ↓
AI generates positioning statement
    ↓
User reviews and edits
    ↓
Click "Next" → Step 4
```

## Best Practices

| Practice | Reason |
|----------|--------|
| Pre-fill from analysis | Reduce user effort |
| Show AI confidence | User knows when to verify |
| Allow multiple competitors | Comprehensive positioning |
| Limit features to 5-7 | Focus is key |
| Save differentiator carefully | Used in pitch deck |

---

# Step 4: Traction

## Summary

| Attribute | Value |
|-----------|-------|
| **Route** | `/app/wizard/traction` |
| **Purpose** | Capture metrics + milestones |
| **User Input** | 60% |
| **AI Assistance** | 40% |
| **Est. Time** | 2-4 minutes |

## Content & Data Fields

### Metrics

| Field | Type | Required | Maps To |
|-------|------|----------|---------|
| Monthly Revenue (MRR) | currency | ❌ | `startups.traction_data.mrr` |
| Total Users | number | ❌ | `startups.traction_data.total_users` |
| Growth Rate (MoM) | percentage | ❌ | `startups.traction_data.growth_rate` |

### Milestones

| Field | Type | Required | Maps To |
|-------|------|----------|---------|
| MVP Launched | checkbox | ❌ | `startups.traction_data.milestones[]` |
| First Paying Customer | checkbox | ❌ | `startups.traction_data.milestones[]` |
| Product-Market Fit | checkbox | ❌ | `startups.traction_data.milestones[]` |
| Break-even | checkbox | ❌ | `startups.traction_data.milestones[]` |
| Custom Milestone | text + checkbox | ❌ | `startups.traction_data.milestones[]` |

## Features

| Feature | Description |
|---------|-------------|
| **Growth Chart** | AI-generated visualization |
| **Stage Detection** | AI determines startup stage |
| **MoM Calculation** | Auto-calculate growth rate |
| **Milestone Tracker** | Pre-defined + custom milestones |
| **Gemini Analysis** | AI commentary on traction |

## Stage Classification

| MRR | Users | Stage |
|-----|-------|-------|
| $0 | 0-100 | Pre-seed / Idea |
| $1-10K | 100-1K | Early Stage |
| $10-50K | 1K-10K | Seed |
| $50-200K | 10K-100K | Series A Ready |
| $200K+ | 100K+ | Growth |

## AI Agents

| Agent | Model | Role | Output |
|-------|-------|------|--------|
| **Analyst** | Pro | Assess traction quality | Stage assessment |
| **Scorer** | Flash | Calculate growth, projections | Growth metrics |

## Gemini 3 Features

| Feature | How It's Used |
|---------|---------------|
| **Code Execution** | Calculate growth rates, projections |
| **Thinking Mode** | Assess traction quality |
| **Structured Output** | Return milestone assessments |

## Edge Function

| Function | `wizard-step-4-traction` |
|----------|--------------------------|
| **Trigger** | On metric input |
| **Input** | MRR, users, milestones |
| **Process** | 1. Calculate growth rate |
|  | 2. Classify stage |
|  | 3. Generate chart data |
|  | 4. Write analysis comment |
| **Output** | `{ stage, growth_rate, chart_data, analysis }` |
| **JWT** | ✅ Required |

## Workflow

```
Step 4 loads
    ↓
User enters MRR (if any)
    ↓
User enters total users
    ↓
AI calculates growth rate
    ↓
AI generates growth chart
    ↓
User checks milestone checkboxes
    ↓
AI classifies stage
    ↓
AI generates analysis comment
    ↓
User reviews
    ↓
Click "Next" → Step 5
```

## Best Practices

| Practice | Reason |
|----------|--------|
| Make metrics optional | Not all startups have revenue |
| Show stage clearly | Sets expectations |
| Validate numbers | Prevent typos (e.g., $1B MRR) |
| Save as traction_data JSONB | Flexible structure |
| Show benchmarks | "15% MoM is strong for your stage" |

---

# Step 5: Funding

## Summary

| Attribute | Value |
|-----------|-------|
| **Route** | `/app/wizard/funding` |
| **Purpose** | Set fundraising goals + cap table |
| **User Input** | 70% |
| **AI Assistance** | 30% |
| **Est. Time** | 2-4 minutes |

## Content & Data Fields

### Fundraising

| Field | Type | Required | Maps To |
|-------|------|----------|---------|
| Currently Raising? | toggle | ✅ | `startups.is_raising` |
| Target Amount | currency | ❌ | `startups.raise_amount` |
| Use of Funds | multi-select | ❌ | `startups.use_of_funds` |

### Cap Table

| Field | Type | Required | Maps To |
|-------|------|----------|---------|
| Round Type | dropdown | ❌ | `funding_data.rounds[]` |
| Amount | currency | ❌ | `funding_data.rounds[]` |
| Date | date | ❌ | `funding_data.rounds[]` |
| Investors | text | ❌ | `funding_data.rounds[]` |

## Features

| Feature | Description |
|---------|-------------|
| **Valuation Estimation** | AI estimates based on metrics |
| **Runway Calculation** | Based on burn + funding |
| **Investor Tips** | AI provides fundraising advice |
| **Cap Table Builder** | Track historical rounds |
| **Use of Funds Tags** | Pre-defined allocation categories |

## Use of Funds Options

| Option | Description |
|--------|-------------|
| Product Development | Engineering, design |
| Sales & Marketing | GTM, ads, sales team |
| Operations | Admin, legal, finance |
| Team Expansion | Hiring |
| Infrastructure | Servers, tools |

## AI Agents

| Agent | Model | Role | Output |
|-------|-------|------|--------|
| **Analyst** | Pro | Valuation estimation | Valuation range |
| **Scorer** | Flash | Assess fundraising readiness | Readiness score |
| **Planner** | Pro | Runway + use of funds | Financial projections |

## Gemini 3 Features

| Feature | How It's Used |
|---------|---------------|
| **Code Execution** | Calculate runway, valuation |
| **Google Search** | Benchmark against comparables |
| **Thinking Mode** | Valuation reasoning |
| **Structured Output** | Return projections as JSON |

## Edge Function

| Function | `wizard-step-5-funding` |
|----------|-------------------------|
| **Trigger** | On funding data entry |
| **Input** | Traction data, target raise |
| **Process** | 1. Calculate valuation range |
|  | 2. Estimate runway |
|  | 3. Generate investor tip |
|  | 4. Benchmark against comparables |
| **Output** | `{ valuation_range, runway_months, investor_tip }` |
| **JWT** | ✅ Required |

## Workflow

```
Step 5 loads
    ↓
User toggles "Currently Raising?"
    ↓
If raising:
    User enters target amount
    User selects use of funds
    ↓
AI estimates valuation range
    ↓
User adds previous rounds (optional)
    ↓
AI calculates runway
    ↓
AI generates investor tip
    ↓
User reviews
    ↓
Click "Next" → Step 6
```

## Best Practices

| Practice | Reason |
|----------|--------|
| Make funding optional | Not everyone is raising |
| Show valuation reasoning | Build trust |
| Provide benchmarks | "Typical seed: $1-3M raise" |
| Store cap table securely | Sensitive data |
| Don't require investor names | May be confidential |

---

# Step 6: Review

## Summary

| Attribute | Value |
|-----------|-------|
| **Route** | `/app/wizard/review` |
| **Purpose** | Final review + save profile |
| **User Input** | 20% |
| **AI Assistance** | 80% |
| **Est. Time** | 2-3 minutes |

## Content & Data Fields

| Section | Type | Description | Maps To |
|---------|------|-------------|---------|
| Profile Strength | 0-100 | Completeness score | `startups.profile_strength` |
| AI Summary | text | Problem/solution narrative | `documents` |
| Company Card | display | Logo, name, stats | Display only |
| Key Stats | display | MRR, growth, runway | Display only |
| Missing Items | list | What wasn't filled | Display only |

## Features

| Feature | Description |
|---------|-------------|
| **Profile Strength Meter** | Visual completeness indicator |
| **AI Summary Generation** | Auto-generated narrative |
| **Expand Summary** | View full AI content |
| **Regenerate** | Re-run AI summary |
| **Improve with AI** | AI suggests improvements |
| **Edit Details** | Jump to specific step |
| **Finish & Save** | Complete wizard |

## AI Agents

| Agent | Model | Role | Output |
|-------|-------|------|--------|
| **Planner** | Pro | Generate summary | Complete narrative |
| **Analyst** | Pro | Final assessment | Profile strength |
| **Controller** | Flash | Validate completeness | Error list |

## Gemini 3 Features

| Feature | How It's Used |
|---------|---------------|
| **Thinking Mode** | Synthesize all data into narrative |
| **Structured Output** | Generate summary sections as JSON |
| **Function Calling** | Save to database |

## Edge Function

| Function | `wizard-step-6-complete` |
|----------|--------------------------|
| **Trigger** | Step load + "Finish" button |
| **Input** | All wizard data |
| **Process** | 1. Aggregate all step data |
|  | 2. Calculate profile strength |
|  | 3. Generate AI summary |
|  | 4. Save to database |
|  | 5. Create documents (Lean Canvas, etc.) |
| **Output** | `{ profile_strength, summary, documents_created }` |
| **JWT** | ✅ Required |

## Workflow

```
Step 6 loads
    ↓
AI aggregates all wizard data
    ↓
AI calculates Profile Strength
    ↓
AI generates Problem & Solution summary
    ↓
AI generates Market & Business summary
    ↓
Display: Profile card, scores, summary
    ↓
Display: Missing items (if any)
    ↓
User can:
    - Expand summary
    - Regenerate AI
    - Edit specific steps
    ↓
User clicks "Finish & Save"
    ↓
Data saved to:
    - startups table
    - startup_founders table
    - startup_links table
    - startup_competitors table
    - documents table
    - wizard_sessions (status: completed)
    ↓
Redirect to Dashboard
```

## Post-Completion Actions

| Action | Description |
|--------|-------------|
| Save Profile | All data persisted |
| Generate Lean Canvas | Auto-created document |
| Generate One-Pager | Summary document |
| Unlock Dashboard | Full platform access |
| Suggest Investors | AI matches based on profile |
| Create Initial Tasks | AI suggests first actions |

## Best Practices

| Practice | Reason |
|----------|--------|
| Show progress clearly | User knows what's missing |
| Allow edits before save | Last chance to fix |
| Confirm before save | Prevent accidental completion |
| Generate summary async | Don't block UI |
| Celebrate completion | Positive feedback |

---

# Summary Tables

## AI Agents by Step

| Agent | Step 1 | Step 2 | Step 3 | Step 4 | Step 5 | Step 6 |
|-------|--------|--------|--------|--------|--------|--------|
| **Extractor** | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Classifier** | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **Analyst** | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Planner** | ❌ | ❌ | ✅ | ❌ | ✅ | ✅ |
| **Scorer** | ❌ | ✅ | ❌ | ✅ | ✅ | ❌ |
| **Controller** | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |

## Gemini Features by Step

| Feature | Step 1 | Step 2 | Step 3 | Step 4 | Step 5 | Step 6 |
|---------|--------|--------|--------|--------|--------|--------|
| **URL Context** | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Google Search** | ✅ | ✅ | ✅ | ❌ | ✅ | ❌ |
| **Thinking Mode** | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Code Execution** | ❌ | ❌ | ❌ | ✅ | ✅ | ❌ |
| **Structured Output** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

## Edge Functions

| Function | Step | Purpose | Model |
|----------|------|---------|-------|
| `wizard-step-1-extract` | 1 | Extract from URLs | Flash |
| `wizard-step-2-analyze` | 2 | Readiness scoring | Pro |
| `wizard-step-3-business` | 3 | Competitor research | Pro |
| `wizard-step-4-traction` | 4 | Growth analysis | Flash |
| `wizard-step-5-funding` | 5 | Valuation estimation | Pro |
| `wizard-step-6-complete` | 6 | Final summary | Pro |

## Database Tables

| Table | Steps Used | Purpose |
|-------|------------|---------|
| `startups` | All | Main profile data |
| `wizard_sessions` | All | Progress tracking |
| `startup_founders` | 1, 2 | Team members |
| `startup_links` | 1, 3 | URLs |
| `startup_competitors` | 3 | Competitors |
| `documents` | 6 | Generated docs |
| `ai_runs` | All | AI usage logging |

---

## Complete Data Flow

```
Step 1: Context & Founders
    ├── INPUT: Name, URLs, team
    ├── AI: Extract, classify
    └── SAVE: startups, startup_founders, startup_links

Step 2: AI Analysis
    ├── INPUT: (automatic from Step 1)
    ├── AI: Analyze, score, verify
    └── SAVE: wizard_sessions.step_2_data, startups.readiness_score

Step 3: Business
    ├── INPUT: Model, pricing, competitors
    ├── AI: Research, suggest, differentiate
    └── SAVE: startups, startup_competitors

Step 4: Traction
    ├── INPUT: MRR, users, milestones
    ├── AI: Calculate, classify, chart
    └── SAVE: startups.traction_data

Step 5: Funding
    ├── INPUT: Raising, amount, rounds
    ├── AI: Valuate, runway, tips
    └── SAVE: startups.funding_data

Step 6: Review
    ├── INPUT: Confirm
    ├── AI: Summarize, score, validate
    └── SAVE: All tables, documents, wizard_sessions.status='completed'
```

---

## Automations

| Trigger | Action | When |
|---------|--------|------|
| Wizard completed | Generate Lean Canvas | Step 6 save |
| Wizard completed | Generate One-Pager | Step 6 save |
| Wizard completed | Match investors | Step 6 save |
| Wizard completed | Create first tasks | Step 6 save |
| Profile incomplete | Send reminder email | 24h after abandon |
| Profile strength < 50 | Show improvement tips | Dashboard load |

---

*This is the official 6-step wizard plan. See `08-audit.md` for documentation audit.*