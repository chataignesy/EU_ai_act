# 03 — Worked Examples (`G.6`–`G.8`): EU AI Act & DORA in Practice

> Written in the crisp, numerical style of **Appendix G (`G.1`–`G.5`)** of the benchmark `v1.0` Credit Risk MRM Framework. All figures are invented to illustrate how the v2.0 rules, 7-dimension residual risk score (`§19.2.3`), `KRI-14`–`KRI-18` (`Appendix C`), new `Appendix E.2` tests, and the 3 Convergence Bridges work together.

---

## The 2×2 Risk Asymmetry Matrix (*Why v2.0 Keeps AI Act & DORA Separate*)

|  | **Moderate DORA Exposure** *(mostly internal stack)* | **High DORA Exposure** *(external LLM API / SaaS / CTPP)* |
|---|---|---|
| **High EU AI Act Risk** *(Annex III 5(b))* | **G.6 — In-House Retail Mortgage ML Score / IRB Challenger**<br>*Provider + Deployer · Dec 2, 2027 deadline*<br>High fairness/conformity burden; internal IT controls cover most of DORA. | **G.8 — Vendor SaaS Consumer/SME Credit AI Platform**<br>*Deployer → Art. 25 Role-Flip · Dual peak burden*<br>Peak intensity on **both** overlays plus silent-API & exit traps. |
| **Lower EU AI Act Risk** *(Minimal / Limited)* | *Standard deterministic tools / EUCs (`2.3.3`)*<br>*(Out of scope for deep AI/DORA walkthrough)* | **G.7 — Internal Credit & Regulatory RAG Assistant**<br>*Arts. 4 & 50 live now · High vendor/DLP risk*<br>**Low AI Act Risk ≠ Low AI Risk:** DORA Art. 30 drives residual risk to **High**. |

---

## G.6 In-House Retail Mortgage ML Credit Score / IRB Challenger

**Profile.** A gradient-boosted tree (GBDT) model estimating PD for retail mortgage applications (18% of credit RWEA), built and hosted on the Bank's internal analytics platform.
- **Tier (`§7.2.5`):** **Tier 1** *(High materiality: 18% ≥ 5% and automated retail credit decisioning; High complexity: ML + SHAP; Annex III 5(b) override).*
- **EU AI Act:** **HIGH** — Annex III, Point 5(b) *(creditworthiness of natural persons)*. Bank = **Provider + Deployer**. Full compliance due **2 December 2027**.
- **DORA:** **MODERATE** — Internal hosting; no critical external AI-vendor dependency.

### Residual Risk Score (`§19.2.3`, v2.0 — 7 Dimensions)

Inherent risk is **High** (Tier 1).

| Dimension | Rating | Reason |
|---|---|---|
| 1. Validation outcome | Adequate | Fit with findings (calibration & Gini pass; minor stability note) |
| 2. Open findings | Adequate | One Medium finding (documentation of rejected challenger) |
| 3. Monitoring | Strong | All statistical KRIs green (PSI = 0.08, AUC drop = 0.01) |
| 4. Data quality | Strong | Completeness > 99.5%; reconciled to GL |
| 5. Use and overrides | Adequate | Override rate = 0.4% *(below illustrative 1.0% anti-automation-bias floor in `12.3.7` — review triggered)* |
| **6. AI Act & fairness *(new)*** | **Weak** | **Postal-code proxy yields disparate-impact ratio of 0.77 (`Appendix E.2` Red: `< 0.80`)** |
| **7. ICT & DORA *(new)*** | Strong | Internal cluster; RBAC & fallback tested; Bridge 1 scan passed |

- **Result:** Under v1.0 (5 dimensions only), this model looked **High** residual risk (driven by `Adequate` controls). Under v2.0's **"weakest dimension counts"** rule (`19.2.6`), Dimension 6 pulls control effectiveness to **Weak** → **Very High residual risk**.
- **Targeted action:** Remove/constrain the unjustified postal-code proxy (raising disparate-impact ratio to `0.87`, Green) and recalibrate the underwriter oversight UI so borderline rejections receive structured human review. Dimension 6 becomes **Adequate/Strong** and residual risk drops to **High** (or **Medium** once the Medium finding closes).
- **Change check (`§15.2.3` vs `§15.2.8`):** A routine annual PD recalibration changes RWEA by **`+1.8%`**. Under `15.2.3`, that is **Moderate** (`1% to < 5%`, validation of affected areas). Under `15.2.8 [AIR-24]`, because recalibration stays within pre-approved target/population bounds and leaves the intended purpose unchanged, it is **not** a substantial modification—documented on Form `F.3`. *(Because the Bank built G.6 in-house, it is already the Provider; adding open-banking cash-flow features **may trigger** a substantial modification assessment under **`Arts. 3(23) and 43(4)`**—not an Article 25 role flip—potentially requiring a fresh Annex VI conformity assessment.)*

---

## G.7 Internal Credit & Regulatory RAG Assistant (External LLM API)

**Profile.** An internal Retrieval-Augmented Generation (RAG) assistant querying CRR, EBA Guidelines, ECB Guide to Internal Models, and internal credit MRM policies to help risk modellers draft gap analyses and documentation. Backed by a commercial external LLM API.
- **Direct RWEA:** **0%** *(does not score customers or feed capital/ECL directly)*.
- **Tier (`§7.2.3–7.2.4`):** **Tier 2** *(Low direct RWEA materiality, raised by `§7.2.3` external foundation-model dependency + non-statistical GenAI complexity).*
- **EU AI Act:** **Not High-Risk under Annex III 5(b)** — Internal decision-support tool; other Annex III areas not assessed. Bank = **Deployer**; upstream vendor = **GPAI Provider** (`Arts. 51–55`). **Applicable rules are live today** (`Art. 4` literacy measures; `Art. 50(1)` is a **provider** duty subject to the obviousness exception — internal disclosure banner tracked as Bank standard `AIR-26`).
- **DORA:** **HIGH** — External LLM API / hyperscaler concentration, risk of confidential supervisory/OSI document leakage, and silent upstream model updates.

### Appendix E.2 GenAI / RAG Evaluation Results (Initial Validation)

| Property | Metric | Result | Status |
|---|---|---|---|
| Grounding | Citation faithfulness vs. authoritative corpus | `96.0%` | **Green** (`≥ 95%`) |
| Hallucination | Unsupported or outdated regulatory claims (250-query eval set) | **`4.0%`** *(10/250 cited pre-Omnibus Aug 2026 deadline!)* | **Amber** (`2%–5%`) |
| Security *(Bridge 1)* | Prompt-injection or RBAC document-leakage rate | `0%` *(50 red-team prompts)* | **Green** (`0%`) |

### Residual Risk Score (`§19.2.3`, v2.0 — 7 Dimensions)

Inherent risk is **Medium** (Tier 2).

| Dimension | Rating | Reason |
|---|---|---|
| 1. Validation outcome | Adequate | Fit with findings (eval suite passed except Amber staleness rate) |
| 2. Open findings | Adequate | One Medium finding (stale pre-Omnibus PDF in vector store) |
| 3. Monitoring | Strong | Latency & token logs green |
| 4. Data quality | Adequate | Corpus metadata tagging incomplete for amendment dates |
| 5. Use and overrides | Strong | Mandatory human modeller sign-off; Bank-standard internal AI banner (`AIR-26`) active |
| **6. AI Act & fairness *(new)*** | Strong | Art. 5 clear; Art. 4 live; Art. 50(1) provider/obviousness exception noted (`AIR-26`); non-5(b) rationale logged |
| **7. ICT & DORA *(new)*** | **Weak** | **Master API contract lacks DORA Art. 30(3) exit plan & Bank-standard (`DOR-10`) non-training clause** |

- **Result:** Under a pure EU AI Act checklist, this assistant looks **low risk**. Under v2.0, **Dimension 7 (DORA)** is **Weak** → **High residual risk** (and **`KRI-17` turns Red**!).
- **Action:** Execute a DORA Art. 30(2)/(3) addendum covering **statutory** clauses (`DOR-09`/`DOR-06`: service/data locations & change notice, SLAs, DNB/ECB audit rights, alternative LLM exit plan) plus the **Bank-standard** AI addendum (`DOR-10`: zero-retention / no-training-on-Bank-data, EU residency preference, snapshot pinning), register the vendor in the Register of Information (`DOR-01`), and purge superseded EU texts from the RAG index (bringing hallucination rate to `1.2%`, Green).

---

## G.8 Vendor-Hosted SaaS Consumer / SME Credit Underwriting AI Platform

**Profile.** Cloud-hosted third-party SaaS platform providing automated creditworthiness decisions for consumer loans and small SMEs (**2.8%** of credit RWEA), running inside a core online origination journey.
- **Tier (`§7.2.2`, `§7.2.5`):** **Tier 1** *(High materiality via automated decisions in a core portfolio despite 2.8% RWEA; High complexity: vendor ML + external cloud sub-outsourcing).*
- **EU AI Act:** **HIGH** — Annex III, Point 5(b) *(natural persons; note standalone pure fraud detection is carved out, so system boundaries are documented separately)*. Bank starts as **Deployer (`Art. 26`)**.
- **DORA:** **HIGH** — External SaaS vendor supporting a critical banking function; cloud sub-outsourcing chain; full **Arts. 28–30** & **Arts. 17–23** exposure.

### Scenario 1 — The Article 25 "Role-Flip" Trap (`§15.2.8` / `[AIR-24]`)

Six months post-launch, the business team proposes **fine-tuning the vendor's SaaS model on 5 years of internal arrears data** and **expanding its use to sole proprietors** *(beyond the vendor's approved intended purpose)*.
- **Under v1.0 (`15.2.3`):** Teams might focus only on whether output shifts by ≥ 5%.
- **Under v2.0 (`15.2.8`):** Form `F.3` triggers the **Art. 25 role-flip check**. Because expanding intended purpose and fine-tuning materially alter the system, the Bank **flips from Deployer → Provider**—inheriting **Annex IV technical documentation (`AIR-13`), Instructions for Use (`AIR-14`), Annex VI conformity assessment (`AIR-16`), Art. 49 registration (`AIR-17`), and 10-year retention (`AIR-23`)**.
- **Decision:** MRC rejects ad-hoc custom fine-tuning; either the *vendor* delivers a validated, conformity-assessed sole-proprietor release under its Provider name, or the Bank funds a full Provider-grade compliance programme before go-live.

### Scenario 2 — Silent Upstream API Update → Bridge 3 Unified Incident (`§16.4.3`, `§18.5`)

On a Tuesday morning, monitoring shows the SaaS approval rate jumped **`+7.4%`** overnight *(no Bank change submitted)*. Root cause: the vendor deployed a silent upstream model-weight update without prior notice—breaching **`16.4.3 [DOR-08]`** and exceeding **`15.2.3`'s 5% Material threshold**.
- **Bridge 2 action:** Suspend automatic updates / roll back to pinned snapshot; invoke contract SLA remedy & tested fallback queue (`DOR-05`).
- **Bridge 3 action (`AIR-22` ↔ `DOR-07`):** One control room runs **unified incident triage** evaluating **DORA Arts. 17–23** (major ICT incident criteria: client impact, duration, integrity) **and** **AI Act serious-incident duties**. Because **Article 73 reporting is primarily a Provider duty**, the Bank as **Deployer** (unless Scenario 1's Art. 25 flip occurs) escalates to the vendor and notifies authorities under **`Art. 26(5)`**. Where **`Art. 73(9)`** applies to an Annex III provider already subject to equivalent EU reporting laws, AI Act notification is limited to **`Art. 3(49)(c)`** fundamental-rights breaches `[TO VERIFY: confirm whether DORA Arts. 17–23 qualifies as an "equivalent reporting obligation" under Art. 73(9)]`. One coordinated dossier routes to DNB/ECB, AFM *(if customers harmed)*, and market surveillance authorities—no duplicate incident workflows; **`KRI-18` shifts to Amber**.

### Key LinkedIn Discussion Questions Triggered by G.6–G.8
1. **G.6:** *Where do you draw the operational line between routine PD recalibration and an Art. 25 substantial modification?*
2. **G.7:** *Should internal regulatory RAG / GenAI tools sit inside 2LoD MRM Validation, or under a lighter ICT/DORA risk track—even when AI Act risk is "Minimal/Limited"?*
3. **G.8:** *How are banks contractually blocking silent vendor model updates and protecting themselves from accidentally flipping into AI Act Providers under Art. 25?*
