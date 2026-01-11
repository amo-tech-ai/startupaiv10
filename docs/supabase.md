# StartupAI Supabase Schema

**Project ID:** `ouverjherohazwadfgud`  
**Last Updated:** January 11, 2026  
**Total Tables:** 63 | **Edge Functions:** 15

---

## Quick Reference

| Category | Tables | Purpose |
|----------|--------|---------|
| **Core** | 6 | Users, orgs, startups |
| **Wizard** | 1 | Session tracking |
| **CRM** | 12 | Contacts, deals, tasks |
| **Documents** | 5 | Decks, slides, docs |
| **Investors** | 4 | Directory, outreach |
| **AI** | 5 | Runs, actions, insights |
| **Events** | 6 | Event management |
| **Other** | 24 | Brand, fashion, etc |

---

## Core Tables

### profiles
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Links to auth.users |
| `full_name` | text | Display name |
| `email` | text | User email |
| `avatar_url` | text | Profile picture URL |
| `bio` | text | User biography |
| `created_at` | timestamptz | Created timestamp |
| `updated_at` | timestamptz | Updated timestamp |

**RLS:** ✅ Enabled

### orgs
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Organization ID |
| `name` | text | Organization name |
| `owner_id` | uuid FK | → profiles.id |
| `created_at` | timestamptz | Created |
| `updated_at` | timestamptz | Updated |

**RLS:** ✅ Enabled

### org_members
| Column | Type | Description |
|--------|------|-------------|
| `org_id` | uuid FK | → orgs.id |
| `user_id` | uuid FK | → profiles.id |
| `role` | text | admin, member, viewer |
| `created_at` | timestamptz | Join date |

**RLS:** ✅ Enabled

### startups
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Startup ID |
| `org_id` | uuid FK | → orgs.id |
| `name` | text | Company name |
| `description` | text | Description |
| `tagline` | text | One-liner |
| `industry` | text | Industry sector |
| `stage` | text | Funding stage |
| `website_url` | text | Website |
| `linkedin_url` | text | LinkedIn |
| `logo_url` | text | Logo |
| `cover_image_url` | text | Cover image |
| `founded_year` | int | Year founded |
| `team_size` | int | Team count |
| `target_market` | text | Target customers |
| `problem_statement` | text | Problem |
| `solution` | text | Solution |
| `business_model` | text | Revenue model |
| `pricing_model` | text | Pricing |
| `key_features` | jsonb | Features array |
| `customer_segments` | jsonb | Segments |
| `core_differentiator` | text | Unique value |
| `traction_data` | jsonb | Metrics (MRR, users) |
| `funding_data` | jsonb | Funding history |
| `profile_strength` | int | 0-100 score |
| `readiness_score` | int | 0-100 readiness |
| `seo_score` | int | SEO quality |
| `created_at` | timestamptz | Created |
| `updated_at` | timestamptz | Updated |

**RLS:** ✅ Enabled  
**Columns:** 31

### startup_founders
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Founder ID |
| `startup_id` | uuid FK | → startups.id |
| `name` | text | Full name |
| `role` | text | CEO, CTO, etc |
| `linkedin_url` | text | LinkedIn |
| `photo_url` | text | Photo |
| `bio` | text | Background |
| `created_at` | timestamptz | Created |
| `updated_at` | timestamptz | Updated |

### startup_links
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Link ID |
| `startup_id` | uuid FK | → startups.id |
| `url` | text | URL |
| `type` | text | website, linkedin, etc |
| `label` | text | Display label |
| `created_at` | timestamptz | Created |

### startup_competitors
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Competitor ID |
| `startup_id` | uuid FK | → startups.id |
| `name` | text | Competitor name |
| `website_url` | text | Website |
| `notes` | text | Analysis notes |
| `created_at` | timestamptz | Created |

---

## Wizard Table

### wizard_sessions
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Session ID |
| `startup_id` | uuid FK | → startups.id |
| `current_step` | int | 1-6 |
| `status` | text | in_progress, completed, abandoned |
| `step_1_data` | jsonb | Context & Founders |
| `step_2_data` | jsonb | AI Analysis |
| `step_3_data` | jsonb | Business |
| `step_4_data` | jsonb | Traction |
| `step_5_data` | jsonb | Funding |
| `step_6_data` | jsonb | Review |
| `created_at` | timestamptz | Started |
| `completed_at` | timestamptz | Completed |

**RLS:** ✅ Enabled  
**Steps:** 6 (updated from 7)

---

## CRM Tables

### crm_contacts
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Contact ID |
| `startup_id` | uuid FK | → startups.id |
| `email` | text | Email address |
| `first_name` | text | First name |
| `last_name` | text | Last name |
| `company` | text | Company name |
| `title` | text | Job title |
| `phone` | text | Phone number |
| `linkedin_url` | text | LinkedIn |
| `source` | text | lead_gen, import, manual |
| `tags` | jsonb | Tags array |
| `lead_score` | int | 0-100 AI score |
| `created_at` | timestamptz | Created |
| `updated_at` | timestamptz | Updated |

### crm_deals
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Deal ID |
| `startup_id` | uuid FK | → startups.id |
| `contact_id` | uuid FK | → crm_contacts.id |
| `owner_id` | uuid FK | → profiles.id |
| `name` | text | Deal name |
| `stage` | text | Pipeline stage |
| `value` | numeric | Deal value |
| `currency` | text | USD, EUR, etc |
| `probability` | int | 0-100% |
| `expected_close` | date | Expected close |
| `deal_type` | text | investor, sales |
| `notes` | text | Notes |
| `metadata` | jsonb | Extra data |
| `created_at` | timestamptz | Created |
| `updated_at` | timestamptz | Updated |

**Columns:** 22

### crm_deal_stage_history
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | History ID |
| `deal_id` | uuid FK | → crm_deals.id |
| `from_stage` | text | Previous stage |
| `to_stage` | text | New stage |
| `changed_by` | uuid FK | → profiles.id |
| `changed_at` | timestamptz | Change time |
| `notes` | text | Change notes |

### tasks
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Task ID |
| `startup_id` | uuid FK | → startups.id |
| `contact_id` | uuid FK | → crm_contacts.id |
| `deal_id` | uuid FK | → crm_deals.id |
| `title` | text | Task title |
| `description` | text | Details |
| `status` | text | todo, in_progress, done |
| `priority` | text | low, medium, high |
| `due_date` | timestamptz | Due date |
| `assignee_id` | uuid FK | → profiles.id |
| `created_by` | uuid FK | → profiles.id |
| `completed_by` | uuid FK | → profiles.id |
| `completed_at` | timestamptz | Completion |
| `created_at` | timestamptz | Created |
| `updated_at` | timestamptz | Updated |

**Columns:** 18

### communications
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Log ID |
| `startup_id` | uuid FK | → startups.id |
| `contact_id` | uuid FK | → crm_contacts.id |
| `deal_id` | uuid FK | → crm_deals.id |
| `type` | text | email, call, meeting, note |
| `direction` | text | inbound, outbound |
| `subject` | text | Subject line |
| `content` | text | Full content |
| `summary` | text | AI summary |
| `occurred_at` | timestamptz | When it happened |
| `duration_minutes` | int | Duration |
| `status` | text | scheduled, completed, cancelled |
| `metadata` | jsonb | Extra data |
| `logged_by` | uuid FK | → profiles.id |
| `created_at` | timestamptz | Created |
| `updated_at` | timestamptz | Updated |

**Columns:** 16

---

## Document Tables

### decks (Pitch Decks)
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Deck ID |
| `startup_id` | uuid FK | → startups.id |
| `name` | text | Deck name |
| `description` | text | Description |
| `deck_type` | text | investor, demo_day, etc |
| `status` | text | draft, published |
| `slide_count` | int | Number of slides |
| `created_at` | timestamptz | Created |
| `updated_at` | timestamptz | Updated |

### slides
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Slide ID |
| `deck_id` | uuid FK | → decks.id |
| `position` | int | Slide order |
| `slide_type` | text | title, problem, solution, etc |
| `title` | text | Slide title |
| `content` | jsonb | Slide content |
| `notes` | text | Speaker notes |
| `created_at` | timestamptz | Created |
| `updated_at` | timestamptz | Updated |

**Columns:** 16

### documents
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Document ID |
| `startup_id` | uuid FK | → startups.id |
| `type` | text | lean_canvas, strategy, etc |
| `name` | text | Document name |
| `content` | jsonb | Document content |
| `status` | text | draft, published |
| `created_by` | uuid FK | → profiles.id |
| `created_at` | timestamptz | Created |
| `updated_at` | timestamptz | Updated |

---

## Investor Tables

### investors
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Investor ID |
| `name` | text | Investor/fund name |
| `type` | text | vc, angel, family_office |
| `website_url` | text | Website |
| `focus_industries` | jsonb | Industry focus |
| `focus_stages` | jsonb | Stage focus |
| `check_size_min` | numeric | Min investment |
| `check_size_max` | numeric | Max investment |
| `location` | text | Location |
| `portfolio` | jsonb | Portfolio companies |
| `created_at` | timestamptz | Created |
| `updated_at` | timestamptz | Updated |

**Columns:** 32

### investor_outreach
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Outreach ID |
| `startup_id` | uuid FK | → startups.id |
| `investor_id` | uuid FK | → investors.id |
| `status` | text | identified, contacted, meeting, etc |
| `fit_score` | int | 0-100 AI score |
| `last_contact` | timestamptz | Last contact |
| `next_action` | text | Next step |
| `notes` | text | Notes |
| `created_at` | timestamptz | Created |
| `updated_at` | timestamptz | Updated |

**Columns:** 20

### accelerators
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Accelerator ID |
| `name` | text | Name |
| `website_url` | text | Website |
| `focus_industries` | jsonb | Industries |
| `deadline` | date | Application deadline |
| `location` | text | Location |
| `created_at` | timestamptz | Created |

**Columns:** 26

### accelerator_applications
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Application ID |
| `startup_id` | uuid FK | → startups.id |
| `accelerator_id` | uuid FK | → accelerators.id |
| `status` | text | researching, applying, submitted |
| `applied_at` | timestamptz | Applied date |
| `created_at` | timestamptz | Created |

**Columns:** 19

---

## AI Tables

### ai_runs
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Run ID |
| `user_id` | uuid FK | → profiles.id |
| `agent` | text | orchestrator, analyst, etc |
| `model` | text | gemini-pro, gemini-flash |
| `prompt_tokens` | int | Input tokens |
| `completion_tokens` | int | Output tokens |
| `latency_ms` | int | Response time |
| `created_at` | timestamptz | When |

**Columns:** 8

### ai_coach_insights
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Insight ID |
| `startup_id` | uuid FK | → startups.id |
| `insight_type` | text | priority, risk, opportunity |
| `title` | text | Insight title |
| `content` | text | Full insight |
| `priority` | int | 1-5 |
| `expires_at` | timestamptz | Expiration |
| `created_at` | timestamptz | Created |

**Columns:** 9

### proposed_actions
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Action ID |
| `startup_id` | uuid FK | → startups.id |
| `action_type` | text | send_email, create_task, etc |
| `title` | text | Action title |
| `description` | text | What will happen |
| `payload` | jsonb | Action data |
| `status` | text | pending, approved, rejected, executed |
| `proposed_by` | text | Agent name |
| `reviewed_by` | uuid FK | → profiles.id |
| `reviewed_at` | timestamptz | Review time |
| `expires_at` | timestamptz | Expiration |
| `created_at` | timestamptz | Created |

**Columns:** 15

### action_executions
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Execution ID |
| `proposed_action_id` | uuid FK | → proposed_actions.id |
| `status` | text | success, failed |
| `result` | jsonb | Execution result |
| `error` | text | Error message |
| `executed_at` | timestamptz | When |

**Columns:** 8

### audit_log
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid PK | Log ID |
| `user_id` | uuid FK | → profiles.id |
| `org_id` | uuid FK | → orgs.id |
| `startup_id` | uuid FK | → startups.id |
| `proposed_action_id` | uuid FK | → proposed_actions.id |
| `action` | text | create, update, delete |
| `table_name` | text | Affected table |
| `record_id` | uuid | Record ID |
| `old_data` | jsonb | Before |
| `new_data` | jsonb | After |
| `ip_address` | text | IP |
| `created_at` | timestamptz | When |

**Columns:** 12

---

## Materialized Views

| View | Purpose |
|------|---------|
| `view_dashboard_metrics` | Dashboard stats (NOT exposed to API) |
| `view_startup_stats` | Startup statistics (NOT exposed to API) |
| `view_crm_pipeline_stats` | CRM pipeline metrics (NOT exposed to API) |

**Security:** Public API access revoked (see audit)

---

## Edge Functions

### Deployed (15)

| Function | JWT | Status | Purpose |
|----------|-----|--------|---------|
| `ai-helper` | ✅ | ACTIVE | General AI assistance |
| `image-ai` | ✅ | ACTIVE | Image generation |
| `suggest-next-tasks` | ✅ | ACTIVE | Task suggestions |
| `create-checkout` | ✅ | ACTIVE | Stripe checkout |
| `make-server-6522a742` | ✅ | ACTIVE | MCP server |
| `analyze-slide` | ❌ | ACTIVE | Slide analysis |
| `generate-social-copy` | ❌ | ACTIVE | Social content |
| `suggest-venues` | ❌ | ACTIVE | Venue suggestions |
| `generate-event-description` | ❌ | ACTIVE | Event descriptions |
| `modify-slide-content` | ❌ | ACTIVE | Slide editing |
| `extract-contact-info` | ❌ | ACTIVE | Contact extraction |
| `update-startup-profile` | ❌ | ACTIVE | Profile updates |
| `stripe-webhook` | ❌ | ACTIVE | Stripe webhooks |

### Security Note
6 functions without JWT verification need updating:
- `analyze-slide`
- `generate-social-copy`
- `suggest-venues`
- `generate-event-description`
- `modify-slide-content`
- `extract-contact-info`

---

## ERD (Entity Relationships)

### Core Entities

```
profiles (users)
    │
    └── orgs (organizations)
            │
            └── startups (companies)
                    │
                    ├── wizard_sessions (1)
                    ├── startup_founders (*)
                    ├── startup_links (*)
                    ├── startup_competitors (*)
                    ├── startup_metrics_snapshots (*)
                    ├── crm_contacts (*)
                    ├── crm_deals (*)
                    ├── tasks (*)
                    ├── communications (*)
                    ├── documents (*)
                    ├── decks (*)
                    ├── investor_outreach (*)
                    ├── accelerator_applications (*)
                    ├── ai_coach_insights (*)
                    ├── proposed_actions (*)
                    └── audit_log (*)
```

### CRM Relationships

```
crm_contacts
    │
    ├── crm_deals (contact_id)
    │       │
    │       ├── crm_deal_stage_history (*)
    │       ├── crm_deal_enrichment (1)
    │       └── communications (*)
    │
    ├── tasks (contact_id)
    └── communications (contact_id)
```

### Document Relationships

```
decks
    │
    ├── slides (*)
    │       │
    │       └── assets (*)
    │
    └── share_links (*)
```

### AI Relationships

```
proposed_actions
    │
    ├── action_executions (*)
    └── audit_log (*)

ai_runs (standalone - logs all AI usage)
```

---

## Data Flow

### Wizard Flow

```
User starts wizard
    ↓
wizard_sessions created (step=1)
    ↓
User enters company + founders (Step 1)
    ↓
startups + startup_founders saved
    ↓
AI analyzes (Step 2)
    ↓
ai_runs logged, readiness_score updated
    ↓
User completes business (Step 3)
    ↓
startups updated (business_model, competitors)
    ↓
User enters traction (Step 4)
    ↓
startups.traction_data updated
    ↓
User enters funding (Step 5)
    ↓
startups.funding_data updated
    ↓
User reviews (Step 6)
    ↓
wizard_sessions.status = 'completed'
    ↓
documents created (lean_canvas, profile)
    ↓
Redirect to dashboard
```

### CRM Flow

```
Contact added/imported
    ↓
crm_contacts created
    ↓
AI enrichment runs
    ↓
crm_lead_enrichment updated
    ↓
AI scoring runs
    ↓
crm_lead_scores created
    ↓
Deal created
    ↓
crm_deals created
    ↓
Stage changes
    ↓
crm_deal_stage_history logged
    ↓
Tasks created
    ↓
tasks linked to deal/contact
    ↓
Communications logged
    ↓
communications saved
```

### AI Request Flow

```
User sends request
    ↓
Edge function receives
    ↓
ai_runs logged (start)
    ↓
Agent processes
    ↓
If action needed:
    ↓
proposed_actions created (status=pending)
    ↓
User reviews
    ↓
If approved:
    ↓
action_executions created
    ↓
audit_log updated
```

---

## RLS Policies

All tables have RLS enabled with org-scoped access:

| Pattern | Description |
|---------|-------------|
| `org-read` | Users can read their org's data |
| `org-write` | Users can write to their org's data |
| `owner-only` | Only owner can modify |
| `service-only` | Only service role (backend) |

---

## Indexes

### Foreign Key Indexes (Added)

| Table | Column | Index |
|-------|--------|-------|
| `crm_contacts` | `startup_id` | ✅ |
| `crm_deals` | `startup_id`, `contact_id`, `owner_id` | ✅ |
| `tasks` | `startup_id`, `assignee_id`, `contact_id`, `deal_id` | ✅ |
| `communications` | `startup_id`, `contact_id`, `deal_id` | ✅ |
| `wizard_sessions` | `startup_id` | ✅ |
| `documents` | `startup_id` | ✅ |
| `slides` | `deck_id` | ✅ |

---

## Environment Variables

| Variable | Purpose | Auto-populated |
|----------|---------|----------------|
| `SUPABASE_URL` | API URL | ✅ |
| `SUPABASE_ANON_KEY` | Public key | ✅ |
| `SUPABASE_SERVICE_ROLE_KEY` | Backend key | ✅ |
| `SUPABASE_DB_URL` | Direct DB | ✅ |
| `GEMINI_API_KEY` | AI API | ❌ Manual |
| `STRIPE_SECRET_KEY` | Payments | ❌ Manual |

---

## Summary

| Metric | Value |
|--------|-------|
| **Total Tables** | 63 |
| **Core Tables** | 6 |
| **CRM Tables** | 12 |
| **AI Tables** | 5 |
| **Edge Functions** | 15 |
| **With JWT** | 5 |
| **Without JWT** | 10 |
| **Materialized Views** | 3 |
| **RLS Enabled** | All tables |

---

*See `02-supabase-audit.md` for security recommendations.*