# 04 — Plan: Interactive AI Act & DORA Use-Case Intake Assessor (Step 3)

> **Status:** **Implemented (Phase 3B)** — standalone conversational page [`assessor.html`](./assessor.html) + [`assessor.js`](./assessor.js) + optional [`server.py`](./server.py) API-key proxy.  
> **Scope:** Credit Risk MRM (`Option A`), operationalizing **v1.0 `§6.1.1 Stage 1: Initiation`**, **`§2.3.4` model boundary**, **`§7.2` tiering**, **`§28.3.1–28.3.2` AI Act classification**, and **`DORA Arts. 8, 28–30` pre-assessment**.

---

## 1. Purpose & Confirmed Design Choices

Steps 1 and 2 created a static and interactive **policy diff** (`v1.0 → v2.0`). Step 3 turns that reference into an active **Stage 1 Intake & Compliance Screening Tool** where a risk modeller, product owner, or validator can describe an intended AI/credit application in plain English—even in one sentence—clarify what the project actually is *before* facing compliance jargon, and receive an **auditable compliance determination** mapped to exact `[AIR-xx]` and `[DOR-xx]` requirements.

- **Confirmed choice 1 — Standalone page:** Built as [`assessor.html`](./assessor.html) with clean cross-navigation links to and from [`index.html`](./index.html), sharing [`styles.css`](./styles.css) and [`data/mrm_v1_to_v2_diff.json`](./data/mrm_v1_to_v2_diff.json) / [`.js`](./data/mrm_v1_to_v2_diff.js).
- **Confirmed choice 2 — Unified Conversational Intake (Direct Subscription CLI + API Keys — NO local LLM / NO copy-paste JSON):**
  1. **Direct Subscription CLI via [`server.py`](./server.py):** Auto-detects installed official Google Antigravity CLI (`agy -p`) and Claude Code CLI (`claude -p`) so the user can chat directly using their existing subscription with zero API key and zero copy-paste.
  2. **API Key Backends *(Google Gemini / OpenAI only)*:** Supports `.env` via `server.py` or browser `sessionStorage` keys inside the compact **⚙ Connection** popover.
  3. **Context-Aware Offline Fallback:** Only activates when opened via `file://` without `server.py` and without an API key; tailors follow-up questions to the user's actual domain (e.g., data vetting / AIRB engineering vs. retail credit scoring vs. policy RAG).
- **Confirmed choice 3 — Interactive webpage output:** Determination reports render directly as an interactive webpage (with checkable readiness checklist, progress bar, clickable requirement Inspector Drawer, live 2×2 matrix placement, and browser **Print / Save as PDF**) rather than `.md` or `.json` file downloads.

---

## 2. Engine Architecture: Deterministic Rules Over Confirmed Gate Answers

A banking compliance tool cannot behave like an unexplainable black box. The assessor separates **text parsing / clarification** from **legal judgment**:

| Mode | Parsing Layer (Free Text → Proposed Gate Answers) | Decision Engine (Confirmed Gates → Verdict) | Deployment / Dependencies |
|---|---|---|---|
| **Offline Guided Fallback *(default via `file://`)* ** | Deterministic client-side keyword / pattern extractor (`assessor.js`) with explicit `Detected` vs. `Missing / Ambiguous` markers and context-aware follow-up questions. | **Deterministic 9-gate decision rules applied to the answers you confirm.** Unanswered relevant gates return `UNDETERMINED` (never default to low risk). | Zero backend, zero API keys, works offline (`file://`) and on GitHub Pages. |
| **Unified Conversational Mode *(via `server.py` or API key)* ** | Installed subscription CLI (`agy -p` / `claude -p`) or commercial API key (**Google Gemini / OpenAI only** — NO local LLM / Ollama) asking project-specific questions and proposing gate answers + rationales for human confirmation. | **Same deterministic 9-gate decision rules**, executed only after the user reviews, edits (`overridden`), or confirms (`confirmed`) the proposed gate answers. | Subscription CLI via `server.py`, or user-supplied API key (`sessionStorage` only). |

---

## 3. Three-Step Interactive User Flow

### Step A — Describe the Use Case (+ 5 Quick Sample Presets)

Users paste or write a short description (intended purpose, model type, target customers, hosting/vendor setup, data used, human oversight). Five one-click presets make the tool immediately demonstrable (including for LinkedIn demos):

1. *In-House Retail Mortgage ML Score* (mirrors `G.6`)
2. *Internal Regulatory RAG Copilot on External LLM API* (mirrors `G.7`)
3. *Vendor SaaS Credit Platform with Custom Fine-Tuning* (mirrors `G.8`)
4. *Standalone Financial Fraud Detection ML* (illustrates the `Annex III 5(b)` carve-out)
5. *Deterministic LTV Calculation Spreadsheet* (illustrates the `v1.0 §2.3.3` fixed-rule tool boundary)

### Step B — Signal Extraction & Adaptive Clarification Questions (The 9 Gates)

The parser inspects the description, marks extracted signals as **`Inferred — confirm`**, and prompts **only missing or ambiguous gates** by default (with a **`Review all 9 gates`** toggle so users can inspect or override any answer).

| Gate | Assessment Question | Key Statutory / Policy Anchor | Routing / Consequence |
|---|---|---|---|
| **1. Scope: Model / AI System?** | Does it estimate/infer outputs or generate text/classifications (ML, LLM, RAG, scorecard), vs. apply fixed deterministic rules? | `v1.0 §2.3.3–2.3.4`, `AIA Art. 3(1)`, `[AIR-10]` | If *fixed deterministic rules* and no estimation → exit as **Fixed-Rule Tool** (separate EUC list; still check DORA if external API). |
| **2. Prohibited AI Screen** | Does it involve any prohibited practice (subliminal manipulation, social scoring, workplace/education emotion inference, prohibited biometric categorization)? | `AIA Art. 5`, `[AIR-11]` *(live Feb 2025; new bans Dec 2026)* | If **Yes** → **HARD STOP** (*Prohibited AI — cannot proceed*). |
| **3. Natural Persons & Creditworthiness** | Does it evaluate the creditworthiness or establish a credit score of **natural persons** (retail customers, consumers, sole proprietors)? | `AIA Annex III, Point 5(b)`, `v1.0 §28.3.1` | If **Yes** → candidate **Annex III High-Risk**. Corporate-only portfolios stay outside 5(b) *(check prudential & DORA rules)*. |
| **4. Fraud Carve-Out & Art. 6(3) Derogation** | Is it used *solely* to detect financial fraud? If not, does it profile natural persons? | `Annex III 5(b)`, `AIA Art. 6(3) & 6(4)`, `[AIR-01]` | Pure fraud → carved out of 5(b) *(document boundary!)*. Enforces `§28.3.1`: **Art. 6(3) never applies when profiling natural persons.** |
| **5. Value-Chain Role & Art. 25 Flip** | Built in-house, off-the-shelf vendor used strictly as intended, or vendor model **rebranded / repurposed / substantially modified or fine-tuned**? | `AIA Arts. 3, 25, 26`, `v1.0 §15.2.8`, `[AIR-24]` | In-house → **Provider + Deployer** · Off-the-shelf → **Deployer** · Modified/repurposed → **Flips Deployer → Provider (`Art. 25`)**. |
| **6. Transparency & GPAI Dependency** | Do humans/customers interact directly with it (chatbot/copilot), does it generate synthetic media/text, or does it call a third-party GPAI/LLM backbone? | `AIA Art. 50` *(live Aug 2026)*, `Arts. 51–55`, `[AIR-15, AIR-19]` | Triggers **Art. 50 disclosures** and upstream **GPAI docs** even when not High-Risk. |
| **7. Autonomy & Prudential Materiality** | Does it make automated credit decisions without human review, feed IRB/IFRS 9/capital (`≥5%` or `1–5%` RWEA/ECL), or act as internal support? | `v1.0 §7.2.2–7.2.5` | Drives **Tier 1 / Tier 2 / Tier 3** (retaining v1.0 overrides: High-Risk ≥ Tier 2; automated retail Annex III = Tier 1). |
| **8. DORA ICT & Third-Party Dependency** | Internal hosting only, or external SaaS / cloud ML PaaS / external LLM API? Does it support a critical or important banking function? | `DORA Arts. 8, 28–30`, `[DOR-01, DOR-06]` *(live 17 Jan 2025)* | Drives **DORA Exposure (`Low / Moderate / High`)**, Register of Info, concentration check, and Art. 30 contract gate. |
| **9. Data Sensitivity & Dynamic Updating** | Sends confidential/supervisory data to external APIs, processes special-category data for bias testing, or updates itself dynamically in production? | `AIA Art. 4a`, `DORA Art. 9`, `v1.0 §7.2.5, §28.2.3`, `[AIR-12, DOR-02]` | Triggers `[AIR-12]` conditional safeguards, `[DOR-02]` DLP/anti-poisoning, or **Tier 1 Dynamic Model** override (`§7.2.5`). |

### Step C — Auditable Stage 1 Intake & Compliance Determination Report

Upon completing any missing clarification gates, the tool renders a single cohesive report:

1. **4 Verdict Badges:**
   - **EU AI Act Risk Tier** *(Prohibited / High-Risk Annex III 5(b) / Limited Risk Art. 50 / Minimal Risk / Out of AI Scope)*
   - **Value-Chain Role** *(Provider + Deployer / Deployer / **Art. 25 Role-Flip to Provider** / N/A)*
   - **DORA Exposure Level** *(Low / Moderate / High — Critical ICT / Vendor / LLM API)*
   - **Recommended MRM Tier** *(Tier 1 / Tier 2 / Tier 3 / `§2.3.3` Fixed-Rule Tool)*
2. **Applicable Statutory Deadlines (Split View):**
   - **Live Today:** `DORA` *(17 Jan 2025)*, `Art. 4` AI Literacy *(Feb 2025)*, `Art. 5` Prohibited AI *(Feb 2025; new bans Dec 2026)*, `GPAI` *(Aug 2025)*, `Art. 50` Transparency *(Aug 2026; legacy closed Dec 2026)*.
   - **Build Runway (Due 2 December 2027):** `Annex III High-Risk` obligations (`AIA Art. 113(c)` as amended by `Reg. (EU) 2026/1744`).
3. **Live 2×2 Asymmetry Placement:** Plots the user's assessed use case directly onto the 2×2 matrix alongside benchmark examples **`G.6`**, **`G.7`**, and **`G.8`**—making *"Low AI Act risk ≠ Low AI risk"* immediately visual.
4. **Dynamic Action Checklist (Linked to Single Source of Truth):**
   - Pulls exact triggered **`[AIR-xx]`** and **`[DOR-xx]`** rows from `data/mrm_v1_to_v2_diff.json` (each clickable to open the existing slide-over Inspector Drawer).
   - Groups actions across v1.0's **7 lifecycle stages** (`1. Initiation` → `7. Retirement`).
   - Lists triggered **Convergence Bridges** (`bridge_1..3`), applicable **new KRIs** (`KRI-14`–`KRI-18`), and relevant **Appendix E.2 validation tests**.
5. **Contextual Legal & Architectural Warnings:**
   - **`§28.3.2` Statistical Scorecard Caveat:** Reminds teams that whether a simple logistic scorecard is an AI system requires a formal Legal opinion; until then, retail scoring/IRB models are treated as High-Risk candidates.
   - **Fraud Carve-Out Boundary Warning:** Warns hybrid fraud + creditworthiness platforms to isolate system boundaries cleanly.
   - **Art. 25 Role-Flip Warning:** Flags custom fine-tuning / repurposing of vendor models.
   - **Low AI Act / High DORA Alert:** Calls out internal GenAI/RAG tools that trigger full `DORA Arts. 28–30` obligations *today*.
6. **Interactive Determination View & Print-to-PDF:** Renders directly as an interactive webpage dashboard (no `.md`/`.json` downloads required) with a checkable readiness checklist, completion progress bar, and clean `@media print` styling for browser Print / Save as PDF.

---

## 4. Verification Matrix (8 Canonical Test Cases)

Before Step 3 is marked complete, the deterministic engine must pass all 8 canonical banking scenarios:

| # | Test Scenario | Expected AI Act Tier | Expected Role | Expected DORA | Expected MRM Tier | Key Special Output |
|---|---|---|---|---|---|---|
| 1 | Social-scoring / manipulative borrower behavior engine | **Prohibited (`Art. 5`)** | — | — | **Blocked** | Hard stop `[AIR-11]`; no approval path (`§11.4.1`) |
| 2 | In-house retail mortgage GBDT PD/scoring (`G.6`) | **High-Risk (`Annex III 5(b)`)** | Provider + Deployer | Moderate | **Tier 1** | Annex IV/VI, FRIA, Art. 10/14/86, due 2 Dec 2027 |
| 3 | Corporate-only IRB PD model (legal entities, no natural persons) | Outside Annex III 5(b) *(verify `§28.3.2`)* | N/A *(or minimal)* | Low / Moderate | **Tier 1 / Tier 2** *(IRB floor)* | Prudential CRR/RTS-AM controls govern; no 5(b) FRIA |
| 4 | Standalone payment-fraud detection ML (no credit scoring) | **Carved out of `5(b)`** | Deployer / Provider *(non-HR)* | Moderate / High | **Tier 2** *(per materiality)* | Explicit boundary doc warning (`Annex III 5(b)` carve-out) |
| 5 | Deterministic LTV Excel calculator (fixed formula) | **Out of AI Scope** | N/A | Low | **`§2.3.3` Fixed-Rule Tool** | Separate EUC/tool register; not validated as a model |
| 6 | Internal regulatory RAG assistant on external LLM API (`G.7`) | **Limited Risk (`Art. 50`)** | Deployer *(upstream GPAI)* | **High** | **Tier 2** *(external LLM)* | Live today (no Dec 2027 grace); `Art. 30` & E.2 RAG evals |
| 7 | Off-the-shelf vendor SaaS retail credit engine (used as intended) | **High-Risk (`Annex III 5(b)`)** | **Deployer (`Art. 26`)** | **High** | **Tier 1** | FRIA + vendor conformity check + `DORA Art. 30` + `Art. 25` guardrail |
| 8 | Vendor SaaS credit engine **fine-tuned on internal arrears / expanded to sole proprietors** (`G.8`) | **High-Risk (`Annex III 5(b)`)** | **Flips to Provider (`Art. 25`)** | **High** | **Tier 1** | Prominent `Art. 25` role-flip warning + full Provider checklist |

---

## 5. Settled Design Decisions

1. **Placement:** Built as a standalone page ([`assessor.html`](./assessor.html)) cross-linked with [`index.html`](./index.html), sharing `styles.css` and `data/mrm_v1_to_v2_diff.json` / `.js`.
2. **Backend Scope:** Unified conversational intake using official subscription CLIs (`agy` / `claude` via `server.py`), commercial API keys (Gemini / OpenAI only — **no local LLM / Ollama**), and context-aware offline fallback when opened directly via `file://`.
3. **Human Confirmation & Provenance:** Proposed LLM gate answers are presented for review (`inferred` → `confirmed` / `overridden` / `unset`) before rendering the verdict using deterministic rules.
4. **Output Format:** Interactive webpage dashboard with checkable readiness checklist, clickable Inspector Drawer, live 2×2 placement, and clean browser **Print / Save as PDF** (no `.md`/`.json` downloads).

---

*Personal open-source architectural specification. Not legal or regulatory advice.*
