# StartupAI Supabase Security Audit

**Date:** January 11, 2026
**Auditor:** Automated System
**Status:** ⚠️ ACTION REQUIRED

---

## 1. Edge Function Security

**Critical Risk:** 6 Edge Functions are currently accessible without JWT verification (Anon Key only).
**Recommendation:** Enforce `verify_jwt` on all user-facing functions.

| Function | Current Status | Risk Level | Action |
|---|---|---|---|
| `analyze-slide` | ❌ No JWT | High | Enable JWT verification |
| `generate-social-copy` | ❌ No JWT | High | Enable JWT verification |
| `suggest-venues` | ❌ No JWT | Medium | Enable JWT verification |
| `generate-event-description` | ❌ No JWT | Medium | Enable JWT verification |
| `modify-slide-content` | ❌ No JWT | High | Enable JWT verification |
| `extract-contact-info` | ❌ No JWT | High | Enable JWT verification |

**Code Remediation Example:**
```typescript
// Add to start of function
const authHeader = req.headers.get('Authorization')!
const token = authHeader.replace('Bearer ', '')
const { data: { user }, error } = await supabase.auth.getUser(token)

if (error || !user) {
  return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })
}
```

---

## 2. Row Level Security (RLS) Coverage

**Status:** ✅ 100% Coverage (63/63 Tables)
**Policy Pattern:** `org_id` based isolation.

**Review Items:**
1.  **`profiles` table:** Ensure users can only update *their own* profile.
    *   *Policy:* `auth.uid() = id` (Verify this exists).
2.  **`orgs` table:** Ensure users can't see orgs they aren't members of.
    *   *Check:* `exists(select 1 from org_members where org_id = orgs.id and user_id = auth.uid())`.

---

## 3. Environment Variables & Secrets

**Status:** ⚠️ Manual Configuration Required

| Secret | Service | Status | Impact |
|---|---|---|---|
| `GEMINI_API_KEY` | Google AI | ❌ Missing | AI features will fail |
| `STRIPE_SECRET_KEY` | Stripe | ❌ Missing | Payments will fail |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase | ✅ Managed | Internal admin tasks |

**Action:** Run `supabase secrets set --env-file .env.production` immediately.

---

## 4. Database Access

*   **Public API:** Enabled (Standard).
*   **Direct DB Access:** Restricted to Service Role.
*   **Realtime:** Check if `realtime` is enabled on sensitive tables (`org_members`, `crm_contacts`). *Recommendation: Disable Realtime on high-volume or sensitive tables unless necessary.*

---

## 5. AI Safety & Governance

**Risk:** AI Agents writing to DB without approval.
**Mitigation:** `proposed_actions` table exists.

**Rule:**
*   AI Agents (Orchestrator, Planner) must **only** write to `proposed_actions`.
*   Only the `Controller` agent or Human interaction (via API) can move `proposed_actions` to `action_executions`.

---

## 6. Next Steps

1.  Update 6 vulnerable Edge Functions.
2.  Rotate `GEMINI_API_KEY` and add to Supabase Secrets.
3.  Audit `org_members` RLS policy to prevent privilege escalation.