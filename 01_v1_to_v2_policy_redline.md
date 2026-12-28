# 01 — v1.0 → v2.0 Policy Redline (Credit Risk MRM Framework)

> **Benchmark:** *Model Risk Management Framework — Credit Risk Models (Level 1 Policy, v1.0, Rules as of 1 January 2027)*  
> **Scope (Option A):** Credit risk models plus AI/ML models and GenAI/RAG tools supporting credit decisions or credit risk modelling.  
> **Conventions:** Matches `v1.0 §1.3` — `Law` (*must*), `Expectation` (*should*), `Design` (*will*). Diff tags: `REUSED` · `EXTENDED` · `NET-NEW` · `BRIDGE`.  
> **Companion register:** [`02_delta_requirements_register.md`](./02_delta_requirements_register.md)

---

## 1. Chapter-by-Chapter Impact Map (Chapters 1–28 & Appendices A–K)

| v1.0 Ref | Title | v2.0 Status | EU AI Act Touchpoints | DORA Touchpoints | New / Extended IDs |
|---|---|---|---|---|---|
| Ch. 1 | Introduction | `EXTENDED` | §1.4.4 link to AI Act legal notices | §1.4.4 link to ICT/TPRM policies; Appendix J.2 update | — |
| Ch. 2 | Scope and definitions | `MAJOR UPDATE` | Scope credit-supporting AI/GenAI; Art. 3(1) vs `2.3.3`; fundamental-rights harm | ICT/vendor failure source of risk | `AIR-10`, `AIR-11`, `AIR-02` |
| Ch. 3 | Principles | `UNCHANGED` | *Principles 1–7 already accommodate AI (incl. #4 Known limits & #7 Judgement stays)* | *No change needed* | — |
| Ch. 4 | Governance & organisation | `EXTENDED` | Role-based AI literacy in `4.9.5`; Compliance/DPO in MRC | ICT Risk / CISO in MRC | `SKL-05` |
| Ch. 5 | Model risk appetite | `EXTENDED` | No appetite for Art. 5 / unassessed High-Risk; fairness & automation-bias limits | No appetite for critical AI without Art. 30 contract | `AIR-02`, `DOR-06` |
| Ch. 6 | Lifecycle & model inventory | `MAJOR UPDATE` | 7-stage gate wiring; FRIA, conformity, EU DB, role fields | Critical function & Register of Info fields | `AIR-01`, `AIR-09`, `AIR-11`, `DOR-01` |
| Ch. 7 | Model tiering | `EXTENDED` | Keep Tier 2 floor; clarify automated retail Annex III = Tier 1 | External foundation-model complexity trigger in `7.2.3` | `TIR-04` (existing) |
| Ch. 8 | Data | `MAJOR UPDATE` | Art. 10(2)-(4) proxy bias; RAG corpus; Art. 4a special-category data (via Art. 10(6)) | Art. 9 pipeline security, DLP & anti-poisoning | `AIR-03`, `AIR-12`, `DOR-02` |
| Ch. 9 | Model development | `MAJOR UPDATE` | Art. 5/Annex III in design brief; Annex IV in `9.4.5`; Art. 13; GPAI Arts. 53–55 | Secure AI SDLC & dependency integrity | `AIR-11`, `AIR-13`, `AIR-14`, `AIR-15`, `DOR-03` |
| Ch. 10 | Validation | `MAJOR UPDATE` | Fairness, robustness, GenAI evals; Art. 43/Annex VI conformity | Bridge 1: Arts. 25–26 resilience testing & TLPT | `AIR-05`, `AIR-16`, `DOR-04` |
| Ch. 11 | Approval | `EXTENDED` | Annex VI / EU DoC / Art. 49 / FRIA gates; `11.4.1` legal floor | Art. 30 contract gate before go-live | `AIR-09`, `AIR-11`, `AIR-16`, `AIR-17`, `DOR-06` |
| Ch. 12 | Implementation, use & overrides | `MAJOR UPDATE` | Art. 12 logging test; Art. 50 disclosure; Art. 86 explanation; anti-automation-bias floor | Art. 11 graceful degradation / manual fallback | `AIR-04`, `AIR-07`, `AIR-08`, `AIR-18`, `AIR-19`, `AIR-20`, `DOR-05` |
| Ch. 13 | Ongoing monitoring | `MAJOR UPDATE` | Art. 72 post-market monitoring (closes `Art. 17(1)(h)`); fairness & GenAI drift; logs | Bridge 3: DORA incident trigger alignment | `AIR-07`, `AIR-18`, `AIR-21`, `AIR-22`, `DOR-07` |
| Ch. 14 | Deficiencies, conservatism & overlays | `UNCHANGED` | *Existing temporary overlay & exit-plan discipline remains adequate* | *No change needed* | — |
| Ch. 15 | Model changes | `MAJOR UPDATE` | Art. 25 substantial modification & Deployer→Provider flip beside 1%/5%; Art. 111(2) legacy trigger | Vendor API/weight change notice link | `AIR-24`, `AIR-25`, `DOR-08` |
| Ch. 16 | Third-party models | `MAJOR UPDATE` | Art. 13/26 vendor conformity & Instructions for Use; Art. 25 fine-tuning guard | Replaces `16.4.4` placeholder with Arts. 28–30 & silent API updates | `AIR-14`, `AIR-15`, `AIR-24`, `DOR-01`, `DOR-06`, `DOR-08` |
| Ch. 17 | Retirement | `UNCHANGED` | *Add retention cross-reference to `22.4.1` for Annex IV / logs* | *Exit/data deletion cross-ref to Art. 30* | — |
| Ch. 18 | Findings & remediation | `EXTENDED` | Art. 73 serious AI incident triage (closes `Art. 17(1)(i)`) | Bridge 3: unified major ICT incident escalation | `AIR-22`, `DOR-07` |
| Ch. 19 | Measuring & aggregating model risk | `MAJOR UPDATE` | Add Dimension 6: `AI Act & fairness compliance` | Add Dimension 7: `ICT & third-party resilience (DORA)` + concentration view | `AIR-02`, `DOR-01` |
| Ch. 20 | Reporting | `EXTENDED` | Include Art. 73/74 incident & conformity status in dashboard/annual report | Include DORA Arts. 17–23 & vendor concentration | `AIR-22`, `DOR-07` |
| Ch. 21 | Internal Audit | `UNCHANGED` | *3-year framework audit (`21.9`) naturally covers v2.0 additions* | *No change needed* | — |
| Ch. 22 | Administration & records | `EXTENDED` | Art. 12/26(6) ≥6-mo event logs; Art. 18 10-year Annex IV/DoC retention | Alignment with DORA record retention | `AIR-18`, `AIR-23` |
| Ch. 23 | IRB models | `UNCHANGED` | *CRR/RTS-AM controls stay intact; AI Act applies additively if ML/AI* | *No change needed* | — |
| Ch. 24 | IFRS 9 ECL models | `UNCHANGED` | *EBA-ECL controls stay intact* | *No change needed* | — |
| Ch. 25 | Scoring & automated credit decisions | `EXTENDED` | Art. 50 disclosure, Art. 86 individual explanation, anti-automation-bias note | Link to fallback underwriting (`12.1.3`) | `AIR-19`, `AIR-20` |
| Ch. 26 | Collateral valuation models | `UNCHANGED` | *Existing EBA-LOM rules stay intact; AI Act Art. 3(1) check via Ch. 6/28* | *If vendor AVM API, Ch. 16 DORA applies* | — |
| Ch. 27 | ICAAP & stress testing models | `UNCHANGED` | *Existing ECB-ICAAP / EBA-ST rules stay intact* | *No change needed* | — |
| Ch. 28 | AI & machine learning | `MAJOR UPDATE` | Close `AIR-06` (`Art. 17(1)(g)(h)(i)`); add `§28.5` GenAI & RAG tools | Add DORA cross-references in `§28.5` | `AIR-06`, `AIR-11`, `AIR-13`, `AIR-15`, `AIR-19`, `DOR-02`, `DOR-03` |
| App. A | MRC Terms of Reference | `EXTENDED` | Compliance/DPO voting/sign-off expansion for FRIA & EU DoC | Add Head of ICT Risk / CISO | — |
| App. B | Responsibility matrix (RACI) | `EXTENDED` | Add `Compliance / DPO` column | Add `ICT Risk / CISO / TPRM` column | — |
| App. C | Key risk indicators | `EXTENDED` | Add `KRI-14`, `KRI-15`, `KRI-16` | Add `KRI-17`, `KRI-18` (Bridge 3) | — |
| App. D | Model inventory record | `EXTENDED` | Role, Art. 5, Art. 6(3), FRIA, Conformity/EU DB, GPAI fields | Critical function & Register of Info ID | — |
| App. E | Validation template & test catalogue | `EXTENDED` | 5 new ML fairness, explainability, robustness & GenAI/RAG rows | 1 new Bridge 1 security red-team row | — |
| App. F | Forms (F.1–F.4) | `EXTENDED` | Approval Memo & Change Form AI Act / Art. 25 checks | Art. 30 & vendor notice checks | — |
| App. G | Worked examples | `EXTENDED` | Add `G.6` (Mortgage ML), `G.7` (Regulatory RAG), `G.8` (Vendor SaaS) | Highlighted in `G.7` & `G.8` | See `03_worked_examples_ai_dora.md` |
| App. H–I | LSI & Implementation plan | `EXTENDED` | *Retain 18-month phasing; calibrate Annex III deadline to 2 Dec 2027 & log Art. 111(2) legacy estate* | *DORA already live since 17 Jan 2025* | `AIR-25` |
| App. J | Regulatory sources | `EXTENDED` | Add `Reg. (EU) 2026/1744` (Digital Omnibus) citation note | **Remove DORA from `J.2` exclusions; add `Reg. (EU) 2022/2554` to `J.1`** | — |
| App. K | Requirements register | `EXTENDED` | Add `AIR-10..24` via companion register | Add `DOR-01..08` via companion register | See `02_delta_requirements_register.md` |

---

## 2. Surgical Section-by-Section Redlines

### §2. Scope, Definitions and Model Risk

- **v1.0 Baseline:** `2.1.1` restricts scope strictly to five credit risk model types (IRB, IFRS 9, Scoring, Collateral valuation, ICAAP/stress testing). `2.3.3 [DEF-04]` exempts fixed-rule tools/calculators. `2.4.2–2.4.3` lists six sources of model risk (Design, Data, Estimation, Implementation, Use, Monitoring).
- **EU AI Act Redline:**
  - `EXTENDED` **`2.1.1` (amended):** Add a sixth bullet: *"AI and generative AI systems supporting credit risk modelling, regulatory interpretation for credit models, or credit decision workflows (for example, underwriting copilots and regulatory RAG assistants), whether built in-house or obtained via external API."* Non-credit domains (market, liquidity, AML, pricing) stay out of scope per `2.1.2`.
  - `EXTENDED` **`2.3.3` (amended):** *"Non-statistical AI, LLM or RAG systems that generate estimates, classifications or regulatory interpretations supporting credit decisions or credit risk modelling are **not** fixed-rule tools under this paragraph and must be registered in the model inventory, even where they produce no numerical PD/LGD or ECL output."*  
    `Basis: AIA Art. 3(1) (law); Bank standard [AIR-10]`
  - `NET-NEW` **`2.3.6` (prohibited practices):** *"No model, AI system or credit-supporting tool may be designed, procured or deployed if it falls within a prohibited AI practice under Article 5 of the AI Act."*  
    `Basis: AIA Art. 5 (law) [AIR-11]`
  - `EXTENDED` **`2.4.2–2.4.3` (sources of model risk):** Extend *"harm to customers"* in `2.4.2` to explicitly include **fundamental-rights harm and unfair discrimination** (`AIA Art. 9`, closes part of `Art. 17(1)(g)` `[AIR-02]`), and add **Bias & Fairness** as a cross-cutting risk driver across Data, Design, and Monitoring.
- **DORA Redline:**
  - `EXTENDED` **`2.4.3` (new 7th row in sources-of-model-risk table):** Add **`ICT, cyber & third-party failure`** — *Example: external LLM API outage, silent upstream update, data leakage or adversarial manipulation.* *Main controls: Chapters 8, 9, 10 (Bridge 1), 12, 16 (Bridge 2) and 18/20 (Bridge 3).*  
    `Basis: DORA Arts. 9, 11, 28 (law) [DOR-01, DOR-02]`

---

### §4. Governance, Organisation and Skills *(+ Appendices A & B)*

- **v1.0 Baseline:** `4.4` sets up the MRC chaired by the CRO with non-voting Head of Validation and Head of Compliance. `4.9.5 [SKL-05]` adds a single sentence requiring AI literacy (`AIA Art. 4(1)`). `Appendix B` has no Compliance/DPO or ICT Risk/CISO/TPRM columns.
- **EU AI Act Redline:**
  - `EXTENDED` **`4.4.4 / Appendix A` (MRC ToR):** Expand Head of Compliance's advisory/sign-off remit (with the DPO) to cover Art. 5 prohibited-AI screening, Art. 27 FRIA sign-off, Art. 43/Annex VI EU Declaration of Conformity readiness, and Art. 73/74 serious incident triage. Add *"(9) AI Act & DORA compliance status"* to the MRC standing agenda.
  - `EXTENDED` **`4.9.5 [SKL-05]` (role-specific AI literacy table):** Extend `4.9.4`'s workshop schedule with measures supporting AI literacy *(note: amended `AIA Art. 4` under `Reg. (EU) 2026/1744` requires measures supporting AI literacy and does **not** require guaranteeing a specific fixed literacy level for any individual)*: *(a)* **MRC & Senior Management:** AI Act obligations, Art. 5 red lines, automation bias; *(b)* **Human-oversight staff / underwriters:** reading reason codes, spotting hallucination/bias, exercising override authority (`AIA Art. 14 / 26(2)`); *(c)* **Developers & Validators:** proxy-bias testing, Annex IV, GenAI red-teaming & evaluation.  
    `Basis: AIA Art. 4 (as amended by Reg. (EU) 2026/1744), Art. 14(4), Art. 26(2) (law) [SKL-05]`
- **DORA Redline:**
  - `EXTENDED` **`Appendix A` (MRC ToR):** Add **Head of ICT Risk / CISO** as a standing advisor (voting on `§16` / DORA resilience waivers where delegated, non-voting on statistical validation conclusions) so third-party concentration, TLPT, and Art. 30 contract gates are visible inside the MRC.
  - `EXTENDED` **`Appendix B` (Responsibility Matrix):** Add two columns — **`Compliance / DPO`** and **`ICT Risk / CISO / TPRM`** — assigning explicit `A/R/C` roles across Intake/FRIA, Conformity/EU DoC, Bridge 1 testing, Bridge 2 Art. 30 contracts & Register of Info, and Bridge 3 incident reporting.

---

### §5. Model Risk Appetite *(+ Appendix C: KRIs `KRI-14`..`KRI-18`)*

- **v1.0 Baseline:** `5.2` states no appetite for ownerless models, unapproved uses, or unmitigated critical findings. `Appendix C` defines `KRI-01` through `KRI-13`.
- **EU AI Act & DORA Redline to `5.2`:**
  - `EXTENDED` Add to the appetite statement: *"The Bank has no appetite for prohibited AI practices, for putting an Annex III high-risk AI system into use after 2 December 2027 without a completed FRIA and conformity assessment, or for deploying a critical vendor or external LLM credit tool without a compliant DORA Article 30 contract and exit plan. It has a low appetite for unmitigated fairness findings or human-oversight override rates outside approved bands."*  
    `Basis: AIA Arts. 5, 27, 43; DORA Art. 30 (law); Bank standard [AIR-02, AIR-11, DOR-06]`
- **New KRIs appended to `Appendix C`** *(existing `KRI-01`..`KRI-13` remain unchanged; thresholds illustrative)*:

| KRI | Indicator | Layer | Green | Amber | Red |
|---|---|---|---|---|---|
| `KRI-14` | Annex III High-Risk AI models without completed FRIA and conformity pack *(enforced from 2 Dec 2027)* | EU AI Act | `0` | `–` | `≥ 1` |
| `KRI-15` | High-Risk or automated credit scoring models with an open unmitigated fairness/bias finding | EU AI Act | `0` | `1` | `≥ 2` |
| `KRI-16` | High-Risk AI models with human-oversight override rate outside approved bands *(automation-bias floor or ceiling)* | EU AI Act | `0` | `1` | `≥ 2` |
| `KRI-17` | Credit AI / vendor models supporting critical functions lacking statutory DORA Art. 30(2)/(3) clauses, tested exit plan, or applicable `DOR-10` Bank-standard addendum | DORA | `0` | `–` | `≥ 1` |
| `KRI-18` | AI / vendor model ICT or serious AI incidents triggering DORA Art. 19 or AIA Art. 73 reporting *(rolling 12 months)* | `BRIDGE` (`bridge_3`) | `0` | `1` | `≥ 2` |

---

### §6. Lifecycle and Model Inventory *(+ Appendix D: 10-Block Record)*

- **v1.0 Baseline:** `6.1.1` defines **7 lifecycle stages** (`1. Initiation`, `2. Development`, `3. Validation`, `4. Approval`, `5. Implementation`, `6. Use and monitoring`, `7. Retirement`). `Appendix D` defines 10 blocks; only the *Method* block mentions `AI Act classification`.
- **Gate additions mapped onto v1.0's exact 7 stages (`6.1.1`):**

| v1.0 Stage | EU AI Act Addition | DORA Addition |
|---|---|---|
| **1. Initiation** | `NET-NEW` Art. 5 gate `[AIR-11]`; `REUSED` Annex III / Art. 6(3) log `[AIR-01]`; role classification; initiate FRIA `[AIR-09]` & AI literacy check `[SKL-05]` | `NET-NEW` Critical function / ICT asset tag, concentration pre-assessment & Register of Info intake `[DOR-01]` *(Bridge 2)* |
| **2. Development** | `EXTENDED` Art. 10 bias & RAG corpus `[AIR-03, AIR-12]`; Annex IV MDD `[AIR-13]`; Art. 13 Instructions `[AIR-14]`; GPAI docs `[AIR-15]` | `EXTENDED` Pipeline DLP/anti-poisoning `[DOR-02]` & secure AI SDLC `[DOR-03]` *(Bridge 1)* |
| **3. Validation** | `EXTENDED` Fairness, robustness & GenAI evals `[AIR-05]`; `NET-NEW` Annex VI conformity check `[AIR-16]` | `BRIDGE` Resilience testing & TLPT on AI endpoints `[DOR-04]` *(Bridge 1)* |
| **4. Approval** | `NET-NEW` EU DoC & Art. 49 EU DB readiness `[AIR-16, AIR-17]`; completed FRIA `[AIR-09]` | `NET-NEW` Signed Art. 30 contract & exit plan verified `[DOR-06]` *(Bridge 2)* |
| **5. Implementation** | `NET-NEW` Art. 12 logging test `[AIR-18]`; Art. 50 disclosure `[AIR-19]`; Art. 86 explanation workflow `[AIR-20]` | `EXTENDED` Graceful degradation & manual fallback tested `[DOR-05]` |
| **6. Use and monitoring** | `EXTENDED` Art. 72 post-market monitoring `[AIR-21]`; Art. 12/26(6) logs `[AIR-18]`; `NET-NEW` Art. 25 change test `[AIR-24]`; Art. 73 incidents `[AIR-22]` | `BRIDGE` Unified incident triage `[DOR-07]` *(Bridge 3)*; `EXTENDED` Vendor/API version monitoring `[DOR-08]` *(Bridge 2)* |
| **7. Retirement** | `EXTENDED` Retain Annex IV / EU DoC for 10 years `[AIR-23]` & event logs ≥6 months (or banking period) `[AIR-18]` | `EXTENDED` Trigger Art. 30 exit/data deletion & update Register of Info `[DOR-01, DOR-06]` |

- **New fields appended to `Appendix D` (10-block Model Inventory Record):**
  - *Method block:* `AI Act role (Provider / Deployer / Both)` · `Art. 5 check (Pass/Fail, date)` · `Art. 6(3) derogation log ID` · `GPAI / upstream model provider & version`
  - *Data block:* `Special-category bias-data flag (Art. 4a)` · `RAG corpus / source version`
  - *Control block:* `Human-oversight override band (min–max)` · `Art. 12 log retention period`
  - *Regulatory block:* `FRIA status & date (Art. 27)` · `Conformity / EU DoC date & EU DB ID (Art. 43/49)` · `DORA critical/important function flag (Art. 8)` · `DORA Register of Information contract ID (Art. 28(3))`

---

### §7. Model Tiering

- **v1.0 Baseline:** `7.2.2–7.2.5` scores Materiality × Complexity, sets an IRB floor (Tier 2), a dynamic-model override (Tier 1), and already states *"AI systems classified as high-risk under the AI Act are never below Tier 2."*
- **EU AI Act Redline:**
  - `REUSED` + `EXTENDED` **`7.2.5` (clarification):** Keep the Tier 2 floor for AI Act High-Risk systems, and explicitly add: *"Annex III high-risk AI systems that make or materially drive automated retail credit decisions without individual human review are **Tier 1**"* (aligning `7.2.5` with `v1.0 Appendix G.1`).
- **DORA Redline:**
  - `EXTENDED` **`7.2.3` (Complexity table — new row or clarification under `Dependencies`):** External foundation-model APIs, hyperscaler ML platforms, or third-party AI SaaS with no internal fallback raise complexity to **High** for DORA control purposes—even where direct RWEA materiality is `Low` (preventing tools like internal regulatory RAG assistants from escaping `Ch. 16` / `DORA Arts. 28–30`).

---

### §8. Data

- **v1.0 Baseline:** `8.1–8.3` mandates data dictionaries, accuracy/completeness/consistency/timeliness checks, and CRR Art. 174(c) representativeness (`[DAT-01]`, `[DAT-02]`, `[DAT-12]`).
- **EU AI Act Redline:**
  - `REUSED` Existing `[DAT-01]`, `[DAT-02]`, `[DAT-12]` data lineage and quality controls anchor `AIA Art. 10`.
  - `EXTENDED` **`8.3.4` (representativeness & bias for AI):** *"For AI systems, representativeness checks must cover relevant customer subpopulations, examine historical and selection bias, and test for proxy variables correlated with protected characteristics. For RAG and generative AI tools, data governance must cover corpus authoritativeness, effective-date tagging, removal of superseded texts, copyright clearance and exclusion of unauthorised personal data."*  
    `Basis: AIA Art. 10(2)–(4) (law, from 2 Dec 2027); EBA-LOM para. 54(a) (supervisory expectation) [AIR-03]`
  - `NET-NEW` **`8.3.5` (special-category data for bias testing — conditional permission):** *"Providers and deployers of AI systems and models (high-risk and non-high-risk) are permitted—not obligated—to process special-category personal data only where strictly necessary to detect and correct bias (i.e., anonymised/synthetic data is insufficient) and only under documented cumulative safeguards: pseudonymisation or encryption, strict access restriction and logging, no unauthorised transfer or reuse, and deletion once bias is corrected or the retention limit expires."*  
    `Basis: AIA Art. 4a (cross-referenced from Art. 10(6); inserted by Reg. (EU) 2026/1744, live since 27 Jul 2026) [AIR-12] — [TO VERIFY: confirm exact consolidated OJ paragraph numbering for Art. 4a(1)–(2) and Art. 10(6)]`
- **DORA Redline:**
  - `EXTENDED` **`8.1.4` (AI data-pipeline security — `bridge_1`):** *"ICT systems and data supporting models and AI tools must be protected by access control, encryption, resilience and integrity safeguards under DORA Art. 9 (`[DOR-02]`, **Law**). As a **Bank standard (`[DOR-10]`, Design)**, feature stores, prompt libraries and RAG vector indices will also apply DLP and anti-poisoning checks."*  
    `Basis: DORA Art. 9 (law, live since 17 Jan 2025) [DOR-02]; Bank standard [DOR-10]`

---

### §9. Model Development

- **v1.0 Baseline:** `9.1.1` requires a 5-page design brief (`[DEV-10]`). `9.4.5` defines an 8-chapter Development Report.
- **EU AI Act Redline:**
  - `EXTENDED` **`9.1.1` (Design brief):** Add mandatory lines for *Art. 5 prohibition check*, *Annex III high-risk pre-screen*, *reasonably foreseeable misuse*, and *external AI/LLM vendor dependency*.  
    `Basis: AIA Arts. 5, 6, 11 (law) [AIR-11, AIR-13]`
  - `EXTENDED` **`9.4.5` (8-chapter Development Report → Annex IV mapping):** Keep v1.0's 8 chapters and append the missing `AIA Annex IV` fields directly inside them: *Ch. 2* (intended purpose + foreseeable misuse), *Ch. 3* (data provenance, bias exam & RAG corpus list), *Ch. 4* (system architecture, compute, hyperparameters, random seeds + **for GenAI: system prompts, guardrails, chunking, embedding model & temperature**), *Ch. 6* (subgroup limitations & known failure modes), *Ch. 7* (cybersecurity/robustness design), *Ch. 8* (post-market monitoring plan under `Art. 72`).  
    `Basis: AIA Art. 11(1), Annex IV (law, from 2 Dec 2027); Bank standard for GenAI [AIR-13]`
  - `NET-NEW` **`9.4.6` (Instructions for Use):** *"For every high-risk AI system where the Bank is the provider, the developer must prepare human-readable Instructions for Use covering capabilities, accuracy bounds, interpretation of outputs, maintenance requirements and conditions requiring human intervention."*  
    `Basis: AIA Art. 13(2)–(3) (law, from 2 Dec 2027) [AIR-14]`
  - `NET-NEW` **`9.4.7` (Upstream GPAI documentation):** *"Where an in-scope credit risk tool relies on a general-purpose AI model from a third party, the developer must collect and archive the provider's technical summary, training-content policy summary and known capability limits."*  
    `Basis: AIA Arts. 53–55 (law, live since 2 Aug 2025) [AIR-15]`
- **DORA Redline:**
  - `EXTENDED` **`9.4.8` (Secure AI SDLC — `bridge_1`):** *"AI development and integration pipelines must comply with DORA ICT risk management, security and change controls (`[DOR-03]`, **Law**). As a **Bank standard (`[DOR-10]`, Design)**, pipelines will also enforce open-source dependency scanning, checksum or signature verification of external model weights, isolated inference environments, and API timeout/rate-limit handling."*  
    `Basis: DORA Arts. 9, 25 (law, live since 17 Jan 2025) [DOR-03]; Bank standard [DOR-10]`

---

### §10. Validation *(+ Appendix E.2: Test Catalogue)*

- **v1.0 Baseline:** `10.4.1` defines 10 validation areas. `Appendix E.2` lists 13 statistical tests (Jeffreys, t-test, AUC, PSI, etc.).
- **EU AI Act Redline:**
  - `REUSED` Existing independent 2LoD challenge and MRC gate (`CRD Art. 74`) remain the core validation gate.
  - `EXTENDED` **`10.4.1` (3 new rows in validation-scope table):** Add *(a)* **Fairness & non-discrimination** (disparate impact, proxy-variable check), *(b)* **Robustness & adversarial resilience** (perturbation, seed stability, out-of-distribution stress), and *(c)* **GenAI / RAG evaluation** (citation faithfulness, hallucination, stale-source detection, abstention).  
    `Basis: AIA Art. 15(1), Art. 10 (law, from 2 Dec 2027); Bank standard for GenAI [AIR-05]`
  - `NET-NEW` **`10.4.4` (Internal conformity assessment — Annex VI):** *"For in-house Annex III high-risk AI systems, validation must verify that the internal control-based conformity assessment under Annex VI is complete (QMS alignment, Annex IV technical documentation, and Art. 72 post-market monitoring plan) before submitting the system for approval."*  
    `Basis: AIA Art. 43, Annex VI (law, from 2 Dec 2027) [AIR-16]`
- **DORA Redline (`BRIDGE` — `bridge_1`):**
  - `BRIDGE` **`10.4.5` (Digital operational resilience testing & TLPT for AI):** *"AI inference endpoints, RAG APIs and vendor model integrations must be included in the Bank's digital operational resilience testing programme (vulnerability assessments, failover drills) and, where in scope, Threat-Led Penetration Testing (TLPT, at least every three years). One joint CISO–Validation test pack satisfies both DORA and AI Act Article 15 cybersecurity."*  
    `Basis: DORA Arts. 25–26 (law, live since 17 Jan 2025) ↔ AIA Art. 15 (law) [DOR-04, AIR-05]`
- **Six new rows appended to `Appendix E.2` (Test Catalogue — illustrative Bank thresholds):**

| Model | Property | Metric | Green | Amber | Red | Layer |
|---|---|---|---|---|---|---|
| ML Scoring | Fairness | Approval-rate ratio across protected/proxy groups (disparate impact) | `≥ 0.85` | `0.80 to 0.85` | `< 0.80` | EU AI Act |
| ML Scoring / IRB | Explainability stability | Top-5 SHAP feature rank overlap (out-of-time) | `≥ 80%` | `65% to 80%` | `< 65%` | EU AI Act |
| ML Scoring / IRB | Robustness | Output rank correlation under ±1σ input perturbation / seed change | `≥ 0.95` | `0.90 to 0.95` | `< 0.90` | EU AI Act |
| GenAI / RAG | Grounding | Citation faithfulness against authoritative source corpus | `≥ 95%` | `90% to 95%` | `< 90%` | EU AI Act |
| GenAI / RAG | Hallucination | Rate of unsupported or outdated regulatory claims (eval set) | `≤ 2%` | `2% to 5%` | `> 5%` | EU AI Act |
| GenAI / RAG | Security *(Bridge 1)* | Prompt-injection or RBAC document-leakage rate in red-teaming | `0%` | `–` | `> 0%` | `BRIDGE` |

---

### §11. Approval *(+ Appendix F.1: Approval Memo)*

- **v1.0 Baseline:** `11.2.1` maps approval bodies by tier. `11.4.1` allows urgent 6-month temporary approval (except IRB own funds).
- **EU AI Act & DORA Redline:**
  - `NET-NEW` **`11.2.6` (AI Act & DORA pre-approval gates):** *"No Annex III high-risk AI system may receive production approval after 2 December 2027 without: (a) where the Bank is provider, completed Annex VI conformity verification, a signed EU Declaration of Conformity and Article 49 EU database registration readiness; and (b) where the Bank is deployer, a completed Article 27 FRIA. No vendor or external LLM credit tool supporting a critical function may receive go-live approval without a signed DORA Article 30 contract and tested exit plan."*  
    `Basis: AIA Arts. 27, 43, 49 (law, from 2 Dec 2027); DORA Art. 30 (law, live) [AIR-09, AIR-16, AIR-17, DOR-06]`
  - `EXTENDED` **`11.4.1` (temporary approval limit):** Add *"Temporary approval may not bypass prohibited-AI rules (Art. 5), Annex III legal gates after 2 December 2027, or DORA Article 30 contract requirements."*
  - `EXTENDED` **`Appendix F.1` (Approval Memo):** Add two rows: *`AI Act classification, role, FRIA & conformity/EU DB status`* and *`DORA critical function flag, Register of Info ID & Art. 30 status`*.

---

### §12. Implementation, Use and Overrides *(+ §25: Scoring & Automated Credit Decisions)*

- **v1.0 Baseline:** `12.1.3` specifies 5 minimum implementation tests (500-case recalculation, boundary cases, end-to-end, UAT, release fallback). `12.2.6` requires a 1-page user sheet. `12.3` caps override rates to prevent gaming.
- **EU AI Act Redline:**
  - `NET-NEW` **`12.1.3` (6th test — automatic event logging):** *"Verify tamper-evident automatic logging capturing model version, input/prompt hash, output, timestamp and human override event."*  
    `Basis: AIA Art. 12, Art. 26(6) (law, from 2 Dec 2027) [AIR-18]`
  - `NET-NEW` **`12.2.7` / `25.3.2` (Art. 50 transparency by role, Bank-standard banner & Art. 86 explanation right):**
    - **Statutory Provider duties (`AIR-19`, Law):** Providers of AI systems intended to interact directly with natural persons must ensure users are informed they are interacting with AI **unless obvious** from the point of view of a reasonably well-informed, observant and circumspect natural person (`Art. 50(1)`); providers of generative AI must apply machine-readable marking/labelling to synthetic output (`Art. 50(2)`).
    - **Statutory Deployer duties (`AIR-19`, Law):** Deployers must notify natural persons exposed to emotion recognition or biometric categorisation (`Art. 50(3)`) and disclose deepfakes or AI-generated text published to inform the public on matters of public interest — subject to the human-review/editorial-responsibility exception (`Art. 50(4)`).
    - **Bank-standard internal banner (`AIR-26`, Design):** For internal staff-facing GenAI/RAG assistants where the `Art. 50(1)` obviousness exception may apply, the Bank will still display an internal AI disclosure banner. `[TO VERIFY: confirm exact internal-staff assistant examples in Commission Guidelines C/2026/6005]`
    - **Explanation right (`AIR-20`, Law):** For Annex III high-risk credit decisions, the Bank must operate a process enabling affected natural persons to request a clear, meaningful explanation of the AI's role and main elements of the decision.  
    `Basis: AIA Art. 50(1)–(4) (law, live 2 Aug 2026) [AIR-19]; Bank standard [AIR-26]; Art. 86 & Art. 26(11) (law, from 2 Dec 2027) [AIR-08, AIR-20]`
  - `EXTENDED` **`12.3.7` (anti-automation-bias floor):** *"For high-risk AI systems, human oversight must be effective and resistant to rubber-stamping. Alongside the maximum override limit in `12.3.3`, each monitoring plan sets an illustrative lower-bound review trigger (for example, sustained override rate below 1% on borderline rejections), which initiates an automation-bias check and review of the oversight UI."*  
    `Basis: AIA Art. 14(4)(b), Art. 26(2) (law, from 2 Dec 2027); Bank standard [AIR-04, AIR-07]`
- **DORA Redline:**
  - `EXTENDED` **`12.1.3` (7th test — graceful degradation / manual fallback):** *"Confirm operational continuity and a tested manual or rule-based fallback if an AI scoring service or external LLM API experiences outage, latency spike or corrupted output."*  
    `Basis: DORA Art. 11 (law, live since 17 Jan 2025) [DOR-05]`

---

### §13. Ongoing Monitoring, §18. Findings, §20. Reporting & §22.4. Records

- **v1.0 Baseline:** `13.2` sets monitoring plans, `13.3` defines Green/Amber/Red signals, `18.2` manages findings, `20.1–20.3` sets reporting, `22.4.1` delegates retention periods to Legal. Notice `v1.0 28.4.2 [AIR-06]` explicitly flagged `AIA Art. 17(1)(h)` and `(i)` as unimplemented!
- **EU AI Act Redline:**
  - `EXTENDED` **`13.2.6` (Post-market monitoring — closes `AIA Art. 17(1)(h)`):** *"For high-risk AI systems where the Bank is provider, the monitoring plan under `13.2.1` serves as the Article 72 post-market monitoring system. Monitoring must track continuous data/concept drift, subpopulation fairness drift, and—for GenAI/RAG tools—periodic output-quality and hallucination sampling."*  
    `Basis: AIA Art. 72, Art. 17(1)(h) (law, from 2 Dec 2027) [AIR-21, AIR-06]`
  - `EXTENDED` **`22.4.2` (AI Act retention minimums):** *"Automated event logs for high-risk AI systems must be kept for at least **6 months** (or longer where prudential banking retention applies). For high-risk AI systems where the Bank is provider, Annex IV technical documentation and the EU Declaration of Conformity must be kept for **10 years** after the system is placed on the market or put into service."*  
    `Basis: AIA Art. 12, Art. 26(6), Art. 18 (law, from 2 Dec 2027) [AIR-18, AIR-23]`
- **Convergence Bridge 3 (`BRIDGE` — `§13.3`, `§18.2`, `§20.3`):**
  - `BRIDGE` **`18.5` / `20.3.3` (Unified serious AI & major ICT incident reporting — closes `AIA Art. 17(1)(i)`):** *"The Bank operates one unified incident triage and escalation workflow covering both DORA major ICT incidents (outages, cyber compromise, data leakage, silent vendor failures) and AI Act serious incidents (systemic discrimination, critical infrastructure disruption, fundamental-rights breach). Note that **Article 73 reporting is primarily a Provider duty**; where the Bank acts as Deployer, it notifies the provider and authorities under `Article 26(5)`. Under **`Article 73(9)`**, for Annex III systems from providers already subject to equivalent EU reporting obligations, AI Act notification is limited to incidents under **`Article 3(49)(c)`** (infringement of EU law protecting fundamental rights). `[TO VERIFY: confirm whether DORA Arts. 17–23 qualifies as an "equivalent reporting obligation" under Art. 73(9)]`"*  
    `Basis: AIA Arts. 73–74, Art. 73(9), Art. 26(5), Art. 17(1)(i) (law, from 2 Dec 2027) ↔ DORA Arts. 17–23 (law, live since 17 Jan 2025) [AIR-22, DOR-07]`

---

### §15. Model Changes *(+ Appendix F.3: Change Form)*

- **v1.0 Baseline:** `15.2.3 [CHG-06]` classifies non-IRB changes solely as Material (`≥ 5%` output, new method/use/portfolio), Moderate (`1% to < 5%`), or Minor (`< 1%`), with `15.2.7` summing small changes over 12 months.
- **EU AI Act Redline:**
  - `NET-NEW` **`15.2.8` (Substantial modification under `Arts. 3(23)/43(4)` & `Art. 25(1)` role-flip):** *"Independently of the 1% / 5% output thresholds in `15.2.3`, every change to a high-risk AI system must be assessed against **Article 3(23)** (and **Article 43(4)** for existing providers) to determine whether it is a **substantial modification** requiring fresh validation and Annex VI conformity assessment. For **third-party high-risk AI systems**, Article 25(1) flips the Bank from **Deployer to Provider** when it: (a) puts its name or trademark on the system; (b) makes a substantial modification; or (c) modifies the intended purpose so the system becomes high-risk. Fine-tuning alone is **not** automatically a substantial modification—assess against Article 3(23). Routine annual recalibration within pre-approved parameters is **not** a substantial modification, provided the change log documents why."*  
    `Basis: AIA Art. 25(1), Art. 3(23), Art. 43(4) (law, from 2 Dec 2027) [AIR-24]`
  - `NET-NEW` **`15.2.9` (Legacy high-risk systems — `AIA Art. 111(2)`):** *"Existing high-risk AI systems placed on the market or put into service before the relevant application date remain outside Chapter III obligations only while their design is not significantly changed from that date onward. This is **not** a blanket exemption: Article 5 prohibitions still apply, public-authority systems have a 2 August 2030 backstop, and any significant design change brings the entire system into full Chapter III scope. Record legacy cutover dates on Form `F.3` and during implementation planning (`App. I`)."*  
    `Basis: AIA Art. 111(2) (law; transitional rule) [AIR-25] — [TO VERIFY: confirm exact consolidated post-Omnibus date wording in Art. 111(2)]`
  - `EXTENDED` **`Appendix F.3` (Change Form):** Add two fields: *`AIA Art. 25 substantial modification / role-flip check`* and *`DORA ICT change / vendor advance-notice check`*.

---

### §16. Third-Party Models *(Replacing the 1-line `16.4.4` Placeholder)*

- **v1.0 Baseline:** `16.1–16.4` handles vendor due diligence, documentation rights (`CRR Art. 175(5)`), and bans automatic production updates (`16.4.3`), while `16.4.4` contains only a single sentence pointing to external ICT/third-party policies.
- **DORA & EU AI Act Redline (`BRIDGE` — `bridge_2`):**
  - `NET-NEW` **`16.2.4` (Pre-contract AI-extended TPRM & DORA Arts. 28–29):** *"Before procuring any third-party AI model, credit SaaS or external LLM API, the Bank must: (a) assess ICT concentration and sub-outsourcing risk (including underlying cloud/foundation-model providers); (b) log the arrangement in the supervisory Register of Information; and (c) verify the vendor's Annex IV summary, Instructions for Use, GPAI documentation (where applicable) and conformity status ahead of 2 December 2027."*  
    `Basis: DORA Arts. 28–29 (law, live) ↔ AIA Arts. 13, 26, 53–55 (law) [DOR-01, AIR-14, AIR-15, AIR-24]`
  - `NET-NEW` **`16.2.5` (DORA Art. 30(2)/(3) statutory clauses & Bank-standard AI clauses):**
    - **All external ICT third-party contracts (`DOR-09`, Law — `DORA Art. 30(2)`):** Must specify service descriptions, subcontracting conditions, **the regions/countries where services are provided and data is processed/stored plus advance notice of location changes** *(note: Art. 30(2)(b) requires specifying locations, not that they be EU-only)*, data protection/access/recovery/return, incident assistance, authority cooperation, and termination rights.
    - **Critical or important functions (`DOR-06`, Law — `DORA Art. 30(3)`):** Must additionally include full quantitative/qualitative SLA descriptions with updates/revisions, notice periods & reporting of material developments impacting delivery, unrestricted Bank/DNB/ECB audit and inspection rights, and a documented, testable **exit strategy** with adequate transition periods.
    - **Bank-standard AI/LLM addendum (`DOR-10`, Design):** For AI/LLM APIs, the Bank will additionally seek **EU data-residency preference**, strict **no-training-on-Bank-data / zero-retention** clauses, and **advance notice of model-weight updates**.  
    `Basis: DORA Art. 30(2) [DOR-09] & Art. 30(3) [DOR-06] (law, live since 17 Jan 2025); Bank standard [DOR-10]`
  - `EXTENDED` **`16.4.3` (Vendor updates & Art. 25 guardrail):** *"Owners must monitor provider SLAs, subcontracting changes, and material developments impacting delivery (`[DOR-08]`, **Law**). As a **Bank standard (`[DOR-10]`, Design)**, the prohibition on automatic production updates extends to silent upstream foundation-model weight updates, prompt-filter changes and API deprecations, and owners will pin model snapshots where supported. No team may fine-tune or repurpose a vendor high-risk AI model without completing the Article 25 check in `15.2.8`."*  
    `Basis: DORA Arts. 28–30 (law, live) [DOR-08]; Bank standard [DOR-10]; AIA Art. 25 (law) [AIR-24]`

---

### §19. Measuring and Aggregating Model Risk

- **v1.0 Baseline:** `19.2.3` scores control effectiveness as the **weakest** of 5 dimensions (*Validation outcome, Open findings, Monitoring, Data quality, Use and overrides*). `19.3.1` reviews portfolio concentration across shared data, vendors, methods and staff.
- **EU AI Act & DORA Redline:**
  - `EXTENDED` **`19.2.3` (2 targeted new control-effectiveness dimensions — retaining the "weakest dimension counts" rule):**

| New Dimension | Applies To | Strong | Adequate | Weak |
|---|---|---|---|---|
| **6. AI Act & fairness compliance** | All AI systems (`§2.1.1` / `§28.3`) | Art. 5/50 clear; fairness Green; FRIA & conformity current (or N/A) | Minor docs/disclosure gap; fairness Amber with approved mitigation | Art. 5 issue; fairness Red; overdue FRIA/conformity *(post-Dec 2027)*; automation-bias breach |
| **7. ICT & third-party resilience (DORA)** | All ICT/vendor/API-dependent AI & credit models | Art. 30 contract complete; fallback & exit tested; no open cyber/TLPT Highs | Minor SLA/monitoring gap; exit plan pending annual re-test | Missing Art. 30 clause; untested fallback; open critical cyber/API-leakage issue |

  - `EXTENDED` **`19.3.1` (Portfolio view — foundation-model concentration):** Add *"shared foundation-model APIs, LLM providers and cloud hyperscalers"* explicitly alongside shared data sources and vendors in the quarterly concentration view (`DORA Art. 29`).

---

### §28. Artificial Intelligence and Machine Learning

- **v1.0 Baseline:** Contains `28.1` (prudential vs legal question), `28.2` (`MLR-01..08`), `28.3` (AI Act classification table), and `28.4` (`AIR-01..09`, noting `Art. 17(1)(g)(h)(i)` still open in `AIR-06`).
- **EU AI Act & DORA Redline:**
  - `EXTENDED` **`28.4.2 [AIR-06]` (Explicit closure map for `AIA Art. 17(1)(g), (h), (i)`):**
    - **`Art. 17(1)(g)` — Article 9 Risk Management System** → Closed by `§2.4.2–2.4.3`, `§5.2`, `§19.2.3` (Dim. 6), and `Ch. 28`.
    - **`Art. 17(1)(h)` — Article 72 Post-Market Monitoring** → Closed by `§13.2.6 [AIR-21]` and `Appendix E.2`.
    - **`Art. 17(1)(i)` — Article 73 Serious Incident Reporting** → Closed by `§18.5 / §20.3.3 [AIR-22]` unified with DORA via `bridge_3 [DOR-07]`.
  - `NET-NEW` **`28.5` (Generative AI and RAG tools supporting credit risk):** New concise subsection codifying proportional rules for internal credit/regulatory RAG and underwriting copilots: *(1)* Art. 5 screen (`AIR-11`), statutory `Art. 50(1)–(4)` check by role (`AIR-19`), and Bank-standard internal AI banner (`AIR-26`); *(2)* upstream GPAI provider docs (`Arts. 53–55`); *(3)* authoritative RAG corpus & prompt/embedding versioning (`§8.3.4`, `§9.4.5`); *(4)* non-statistical evaluation from `Appendix E.2` (grounding, hallucination, prompt-injection red-team); and *(5)* statutory DORA `Arts. 9, 11, 28–30` plus Bank-standard `DOR-10` controls where backed by an external API.

---

## 3. Summary of the 3 Convergence Bridges (AI Act ↔ DORA)

| Bridge ID | Convergence Theme | EU AI Act Hook | DORA Hook | Touched v1.0 Sections | Requirement IDs |
|---|---|---|---|---|---|
| **`bridge_1`** | **Cybersecurity & AI Robustness** | `Art. 15` | `Arts. 9, 25–26` | `§8.1.4`, `§9.4.8`, `§10.4.5`, `App. E.2`, `§28.5` | `AIR-05`, `DOR-02`, `DOR-03`, `DOR-04` |
| **`bridge_2`** | **Third-Party, Vendor & GPAI Supply Chain** | `Arts. 13, 25–26, 53–55` | `Arts. 28–30` | `§6.1.1`, `§11.2.6`, `§15.2.8`, `§16.2–16.4`, `§19.3.1`, `App. D`, `App. F` | `AIR-14`, `AIR-15`, `AIR-24`, `DOR-01`, `DOR-06`, `DOR-08` |
| **`bridge_3`** | **Serious / Major Incident Reporting** | `Arts. 73–74, 73(9), 26(5), 17(1)(i)` | `Arts. 17–23` | `§13.3`, `§18.5`, `§20.3.3`, `App. C (KRI-18)` | `AIR-22`, `DOR-07` |
