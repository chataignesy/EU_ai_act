# MRM Framework v1.0 → v2.0 Policy Redline Pack: EU AI Act & DORA (Option A — Credit Risk)

> **Personal open-source architectural reference.** Not affiliated with any employer or supervisor. Not legal or regulatory advice. Written as a practical v1.0 → v2.0 diff against the benchmark **Model Risk Management Framework — Credit Risk Models (Level 1 Policy, v1.0, Rules as of 1 January 2027)** (`28 chapters, 7 lifecycle stages, 13 KRIs, 10-block inventory, 5-dimension residual risk, Appendices A–K`). Always verify official EU and national texts before relying on any statement.

---

## Purpose & Benchmark

Updating a real banking Model Risk Management (MRM) framework for the **EU AI Act** and **DORA** should not mean replacing a 60-page prudential policy with a generic "AI governance" brochure. Nor should it bury AI rules inside a monolithic rewrite where readers can no longer tell what changed.

This pack takes **Option A (Credit Risk scope)** and produces a **clause-by-clause v1.0 → v2.0 policy redline** anchored directly to the benchmark v1.0 policy:

- **Scope retained:** Credit risk models (IRB, IFRS 9, Scoring & automated credit decisions, Collateral valuation, ICAAP & stress testing), extended cleanly to cover **AI/ML models and GenAI/RAG tools supporting credit decisions or credit risk modelling** (e.g., underwriting copilots, regulatory RAG assistants for risk modellers, vendor SaaS credit scoring). Non-credit domains (market risk, AML, liquidity, general enterprise AI) stay outside this version per `v1.0 §2.1.2`.
- **Two overlays kept deliberately separate:** **EU AI Act** (algorithmic & fundamental-rights risk) and **DORA** (ICT, cyber & third-party resilience risk) are maintained as distinct lenses connected by **3 explicit Convergence Bridges**, preserving the core insight that **Low AI Act Risk ≠ Low AI Risk**.

---

## What v1.0 Already Has vs. What v2.0 Actually Changes

Inspecting the benchmark v1.0 policy shows that it is **not** starting from zero—it already contains solid prudential ML and starter AI Act hooks—but key legal mandates remain either **siloed in Chapter 28** or **explicitly excluded**:

| Already in v1.0 *(Reused or Extended)* | Gap / Exclusion Closed by v2.0 |
|---|---|
| `4.9.5 [SKL-05]` — AI literacy obligation (`AIA Art. 4(1)`) | **DORA (`Reg. (EU) 2022/2554`)** is explicitly listed under *Texts not used as a source* in `Appendix J.2`, leaving only a one-line placeholder in `16.4.4`. |
| `7.2.5` — Tier 2 floor for AI Act high-risk systems | `28.4.2 [AIR-06]` notes that **`AIA Art. 17(1)(g), (h), and (i)`** must still be implemented separately—they are *not* yet wired into §2/§5/§19, §13.2, or §18/§20. |
| `28.2 [MLR-01..08]` — ECB Guide ML expectations (data, robustness, explainability, replicability, dynamic models) | No **Art. 5 prohibited-AI gate**, **Art. 11/Annex IV** mapping in §9.4.5, **Art. 12/26(6) logging**, **Art. 25 substantial modification / role-flip** rule in §15–16, **Art. 43/Annex VI conformity**, **Art. 49 EU DB**, **Art. 50 transparency**, or **Art. 86 explanation right**. |
| `28.3–28.4 [AIR-01..09]` — Classification table and core provider/deployer obligations | Operational appendices (**App. A MRC ToR, App. B RACI, App. C 13 KRIs, App. D Inventory, App. E.2 Test Catalogue, App. F Forms, App. G Examples**) and **§19.2.3 Residual Risk** remain purely prudential—no AI Act, fairness, GenAI, or DORA hooks. |

---

## The 3-Layer Architecture & 3 Convergence Bridges

| Layer | Reference | Core Question | Risk Lens | Primary 2LoD Owners |
|---|---|---|---|---|
| **Layer 0** | **Benchmark v1.0** *(CRR, CRD, RTS-AM, EBA GLs, ECB Guides)* | *Is the credit model financially sound and statistically accurate?* | Prudential & Financial Risk | MRM & Validation |
| **Layer 1** | **EU AI Act Delta** *(Reg. (EU) 2024/1689, consolidated 27 July 2026)* | *Is the AI lawful, fair, explainable, and human-overseen?* | Algorithmic & Fundamental-Rights Risk | MRM, Legal/Compliance & DPO |
| **Layer 2** | **DORA Overlay** *(Reg. (EU) 2022/2554)* | *Will the AI stack stay resilient, secure, and vendor-independent under stress?* | ICT, Cyber & Supply-Chain Risk | ICT Risk, CISO & TPRM |

Three **Convergence Bridges** ensure one unified control satisfies both overlays where they overlap:
1. **`bridge_1` — Cybersecurity & AI Robustness:** `AIA Art. 15` ↔ `DORA Arts. 9, 25–26` *(§8, §9, §10, App. E.2)*
2. **`bridge_2` — Third-Party, Vendor & GPAI Supply Chain:** `AIA Arts. 13, 25–26, 53–55` ↔ `DORA Arts. 28–30` *(§6, §11, §15, §16, §19, App. D, App. F)*
3. **`bridge_3` — Serious / Major Incident Reporting:** `AIA Arts. 73–74, 17(1)(i)` ↔ `DORA Arts. 17–23` *(§13, §18, §20, App. C `KRI-18`)*

---

## Regulatory Dates (as of December 2026)

| Regulation / Obligation | Effective Date | Status |
|---|---|---|
| **DORA** (`Reg. (EU) 2022/2554`) | **17 January 2025** | **Live** — no deferral |
| **AI Act — Art. 5 (Prohibited AI) & Art. 4 (AI Literacy)** | **2 February 2025** *(new Art. 5 bans: 2 Dec 2026)* | **Live** |
| **AI Act — GPAI Provider Rules (Arts. 51–55)** | **2 August 2025** | **Live** |
| **AI Act — Art. 50 Transparency** | **2 August 2026** *(legacy window ended 2 Dec 2026)* | **Live** |
| **AI Act — Annex III High-Risk (incl. 5(b) creditworthiness)** | **2 December 2027** *(`AIA Art. 113(c)`, Digital Omnibus `Reg. (EU) 2026/1744`)* | **Build runway** |
| **AI Act — Legacy High-Risk Systems (`Art. 111(2)`)** | Existing systems placed on market / put into service prior to application date *(not a blanket exemption: `Art. 5` still applies; significant design change triggers compliance; public-authority backstop 2 Aug 2030)* `[TO VERIFY: confirm exact consolidated post-Omnibus date wording in Art. 111(2)]` | **Transitional rule** |
| **EBA GL SREP (`EBA/GL/2026/06`)** | **1 January 2027** | Benchmark baseline |

---

## Conventions (Matching v1.0 §1.3 & RegLens Traceability)

- **Requirement types:** `Law` (*"must"*, no exception) · `Expectation` (*"should"*, reasoned justification only) · `Design` (*"will"*, Bank standard — exception under `§22.2`).
- **Diff tags:**
  - `REUSED` — Existing v1.0 control already satisfies or anchors the requirement (cross-reference only).
  - `EXTENDED` — Existing v1.0 clause or appendix is widened in scope, metrics, or rigor.
  - `NET-NEW` — New clause, gate, KRI, test, or form field with no real equivalent in v1.0.
  - `BRIDGE` — Unified control satisfying both EU AI Act and DORA simultaneously.

---

## Repository Map

| File | Description |
|---|---|
| [`index.html`](./index.html) | Interactive single-page **MRM Framework v1.0 → v2.0 Diff Explorer** (zero external dependencies; works both via direct `file://` double-click and `http://`). |
| [`assessor.html`](./assessor.html) | Standalone unified conversational **AI Act & DORA Use-Case Intake Assessor** (direct Antigravity `agy` / Claude subscription CLI via `server.py`, Gemini/OpenAI API keys, or context-aware offline fallback; live 2×2 placement, checkable readiness dashboard, print-to-PDF). |
| [`assessor.js`](./assessor.js) | Dual-mode (browser + Node.js) unified chat controller, banking-aware signal extractor, LLM JSON validator, and 9-gate deterministic legal engine for `assessor.html`. |
| [`server.py`](./server.py) | Zero-dependency Python stdlib server & unified LLM proxy supporting **Antigravity CLI (`agy`)**, **Claude Code CLI**, **Gemini API key**, and **OpenAI API key** (no local LLM / Ollama). |
| [`.env.example`](./.env.example) | Template for optional `.env` API key configuration (`.env` is gitignored). |
| [`styles.css`](./styles.css) | Clean editorial banking blueprint styling shared by both `index.html` and `assessor.html` (plus `@media print` rules). |
| [`app.js`](./app.js) | Vanilla JS controller (`// @ts-check` + JSDoc typed) powering layer toggles, Convergence Bridge highlighting, interactive 7-dimension Residual Risk calculator, worked examples, CSV export, and slide-over inspector. |
| [`types.d.ts`](./types.d.ts) | Ambient TypeScript definitions for `app.js`, `assessor.js`, and `data/mrm_v1_to_v2_diff.json` (zero runtime footprint; enables strict static type checking and IDE IntelliSense). |
| [`jsconfig.json`](./jsconfig.json) | Strict `checkJs` configuration (`noEmit: true`) for zero-build static type checking via `tsc`. |
| [`01_v1_to_v2_policy_redline.md`](./01_v1_to_v2_policy_redline.md) | Chapter-by-chapter impact map (Ch. 1–28 & App. A–K), surgical section-by-section Level 1 policy redlines with exact v1.0 anchors and basis lines, `KRI-14`..`KRI-18`, 6 new Appendix E.2 tests, and the 3 Convergence Bridges. |
| [`02_delta_requirements_register.md`](./02_delta_requirements_register.md) | Full policy-text companion matching v1.0's `requirements-register.md` schema (effective-date annotations + `SKL-05`, `AIR-01..26`, `DOR-01..10`). Aligned automatically with JSON metadata by `tests/assessor.test.js`. |
| [`03_worked_examples_ai_dora.md`](./03_worked_examples_ai_dora.md) | The 2×2 Risk Asymmetry Matrix plus three concrete worked examples (`G.6`, `G.7`, `G.8`) written in the numerical style of v1.0 Appendix G (`G.1`–`G.5`). |
| [`04_use_case_assessor_plan.md`](./04_use_case_assessor_plan.md) | Architecture & specification for **Step 3** — the standalone conversational **AI Act & DORA Use-Case Intake Assessor** (Phase 3B implemented; no local LLMs). |
| [`data/mrm_v1_to_v2_diff.json`](./data/mrm_v1_to_v2_diff.json) | Synchronized JSON single source of truth covering layers, 7 lifecycle stages, 39-item TOC heatmap, chapter redlines, delta requirements, new KRIs, new tests, bridges, and worked examples. |
| [`data/mrm_v1_to_v2_diff.js`](./data/mrm_v1_to_v2_diff.js) | Auto-generated JS bundle (`window.MRM_DIFF_DATA`) enabling offline `file://` viewing with zero CORS issues. |
| [`scripts/sync_data.ps1`](./scripts/sync_data.ps1) | Validates `data/mrm_v1_to_v2_diff.json` and regenerates `data/mrm_v1_to_v2_diff.js`. |

## How to View Locally

- **With your Gemini / Antigravity (`agy`) or Claude subscription (recommended):** Run `python server.py --port 8000` in `c:\Development\EU_ai_act` and open `http://localhost:8000/assessor.html` — it auto-detects your installed `agy` / `claude` CLI with zero API key and zero copy-paste.
- **With API keys (Gemini / OpenAI):** Copy `.env.example` to `.env`, add `GEMINI_API_KEY` or `OPENAI_API_KEY`, run `python server.py --port 8000`, or paste a key inside the **⚙ Connection** popover (`sessionStorage` only).
- **Instant (offline):** Double-click [`index.html`](./index.html) or [`assessor.html`](./assessor.html) directly in Windows Explorer (uses context-aware offline guided fallback).
- **After editing JSON:** Run `.\scripts\sync_data.ps1` to keep `data/mrm_v1_to_v2_diff.js` in sync.

## Running Tests

No live LLM calls or external packages are required:

```powershell
npx --yes -p typescript tsc -p jsconfig.json --noEmit
node --test tests/assessor.test.js
python -m unittest discover -s tests -v
```

## License

Licensed under the [MIT License](./LICENSE).

## 4-Step Roadmap

- [x] **Step 1 — Benchmarked v1.0 → v2.0 Redline Pack**
- [x] **Step 2 — Interactive HTML v1.0 → v2.0 Diff Explorer**
- [x] **Step 3 — Conversational AI Act & DORA Use-Case Intake Assessor *(standalone `assessor.html`, Phase 3B — current)***
- [ ] **Step 4 — LinkedIn Carousel & Practitioner Discussion Pack *(next)***
