# Verity — open recreation

An open-source recreation of [verity.example.com](https://verity.example.com)
with **expanded** functionality. Verity is an AI-powered SaaS for **regulatory marketing
compliance** in the dietary supplement, functional food, sports nutrition, beauty-from-
within, pet supplement, and CBD/cannabis industries.

## What it does

| | Original Verity| This recreation |
|---|---|---|
| Pre-publish content review | ✓ | ✓ |
| Whole-website / domain scans | ✓ | ✓ |
| YouTube channel transcript scans | ✓ | ✓ |
| Image / PDF / packaging OCR | ✓ | ✓ (UI; OCR pluggable) |
| AI rewrites with tone presets | ✓ | ✓ (rules engine + LLM-pluggable) |
| Curated risk-phrase library | ✓ | ✓ (1,400+ slot, ~70 seeded) |
| FDA/FTC warning-letter tracker | — | ✓ |
| Approval workflows + audit log | — | ✓ |
| Per-brand workspaces & teams | — | ✓ |
| REST API + Chrome ext + Zapier | — | ✓ (API live, others UI) |
| Custom risk libraries per brand | — | ✓ |
| SAML SSO, RBAC, audit-log streaming | — | ✓ (enterprise UI) |
| Industry compliance benchmark | — | ✓ |
| Self-paced training & certification | — | ✓ |
| Claim templates by category | — | ✓ |
| Community forum | — | ✓ |
| Pricing / billing / checkout | ✓ (paid SaaS) | — (free service) |

## Tech

- **Next.js 15 (App Router)** + **React 19**
- **TypeScript** (strict)
- **Tailwind CSS** (custom brand + risk palette)
- **JWT-cookie auth** (`jose`) + bcrypt
- **In-memory store** for the demo — drop-in replaceable with Postgres + Drizzle
- **Compliance engine**: `src/lib/compliance/`
  - `risk-phrases.ts` — curated phrase library (high/medium/low; FDA/FTC citations)
  - `scanner.ts` — fast regex scan + scoring + HTML highlight
  - `ai.ts` — rewrite engine (rules now; ANTHROPIC/OPENAI key drops in)

## Run it

```bash
npm install
npm run dev
# open http://localhost:3000
```

Demo creds: `demo@verity.test` / any password works on the rules-only demo path
(use **/signup** to create a real account).

## Pages

### Marketing
- `/` — Hero, features, demo strip, personas, workflow, stats, testimonials, free-access promise, FAQ, CTA
- `/features` — Capability deep-dive
- `/solutions` — By role (brands, agencies, law firms, investors) + by vertical
- `/access` — What's included free for everyone
- `/about`, `/contact`, `/resources`
- `/demo` — Public scanner; no signup required

### App
- `/login`, `/signup`
- `/dashboard` — KPIs + recent scans
- `/dashboard/scan` — Scanner (text / URL / file / image / YouTube tabs)
- `/dashboard/history` — All scans with filters
- `/dashboard/claims-library` — Browse the curated risk library
- `/dashboard/templates` — Drop-in compliant claim phrasings by category
- `/dashboard/warning-letters` — FDA/FTC/state-AG action tracker
- `/dashboard/benchmark` — Industry compliance benchmark by category
- `/dashboard/training` — Self-paced courses & certification
- `/dashboard/community` — Forum threads, custom-library sharing
- `/dashboard/audit-log` — Tamper-evident activity log
- `/dashboard/team` — Members & roles
- `/dashboard/api-keys` — Programmatic access
- `/dashboard/integrations` — WordPress, Shopify, Webflow, Slack, Asana, Jira, Zapier, Chrome ext, Figma
- `/dashboard/usage` — Scan counts (no limits)
- `/dashboard/settings`

### API
- `POST /api/scan` — `{ text, source?, sourceLabel? }` → findings + AI rewrite

## Compliance engine — what's covered

The seeded library covers the highest-impact categories enforced by the FDA and FTC
against supplement marketing:

- **Disease / drug claims** (cure, treats, prevents, diagnoses; named diseases)
- **Drug-class words** (antibiotic, antiviral, anti-inflammatory, painkiller)
- **Unsubstantiated superlatives** (clinically proven, miracle, 100% safe)
- **Weight-loss FTC Gut-Check claims** (melt fat, lose X pounds, no diet/exercise)
- **Endorsements** (doctor recommended) — 16 CFR Part 255
- **Cannabis/CBD-specific** disease claims
- **Child-safety** absolutes
- **Comparatives** without head-to-head substantiation
- **Guarantees** without refund mechanisms

Each entry carries: severity, category, regulatory rationale, citation, and at
least one suggested compliant rewrite. The scanner highlights overlapping matches
non-destructively and produces a 0–100 brand compliance score.

## Where to extend

- Wire a real LLM in `src/lib/compliance/ai.ts`
- Replace `src/lib/store.ts` with Postgres + Drizzle
- Add Stripe Checkout in `/dashboard/billing`
- Add OCR (Tesseract / Textract) in a `/api/scan/file` route
- Add a Playwright crawler in `/api/scan/url` for whole-domain scans

## Disclaimer

This software surfaces regulatory marketing risk and suggests alternative language.
It is **not** legal advice and does **not** create an attorney-client relationship.
