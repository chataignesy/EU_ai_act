# 02 — Delta Requirements Register (v1.0 → v2.0)

**Companion to [`01_v1_to_v2_policy_redline.md`](./01_v1_to_v2_policy_redline.md)**  
Follows the exact traceability schema of the benchmark `requirements-register.md` (`Model Risk Management Framework v1.0`, Rules as of 1 January 2027), extended with three diff columns (`Target v1.0 Section`, `Diff Tag`, `Bridge`).

> **Types:** `Law` (*"must"*, EU regulation/directive) · `Expectation` (*"should"*, EBA/ECB guidelines) · `Design` (*"will"*, Bank standard).  
> **Scope (Option A):** Credit risk models plus AI/ML models and GenAI/RAG tools supporting credit decisions or credit risk modelling.

---

## A. Status of Existing v1.0 AI Requirements (`SKL-05` & `AIR-01`–`AIR-09`)

| ID | Existing v1.0 Requirement (Summary) | Type | Models | Inst. | Source | Target v1.0 Section | Diff Tag | Bridge |
|---|---|---|---|---|---|---|---|---|
| SKL-05 | Providers and deployers of AI systems must support AI literacy among staff who operate or use them. | Law | AI | All | AIA Art. 4(1) | `4.9.5` *(expanded by role)* | `EXTENDED` | — |
| AIR-01 | Document assessment before service if an Annex III system is considered not high-risk. | Law | AI | All | AIA Art. 6(4) | `6.1.1`, `28.3`, `App. D` | `REUSED` | — |
| AIR-02 | Lifecycle risk management system integrated with financial services governance. | Law | AI | All | AIA Art. 9(1), 9(2), 9(10) | `2.4`, `5.2`, `19.2.3`, `28.4.2` *(closes Art. 17(1)(g))* | `EXTENDED` | — |
| AIR-03 | Training, validation and testing data must be relevant, sufficiently representative, error-free and complete. | Law | AI | All | AIA Art. 10(3) | `8.3.4` *(adds proxy bias & RAG corpus)* | `EXTENDED` | — |
| AIR-04 | System must be transparent enough for deployers and allow effective human oversight. | Law | AI | All | AIA Art. 13(1), 14(1) | `9.4.5`, `12.3.7` *(adds anti-automation-bias)* | `EXTENDED` | — |
| AIR-05 | Achieve appropriate accuracy, robustness and cybersecurity throughout lifecycle. | Law | AI | All | AIA Art. 15(1) | `10.4.1`, `10.4.5`, `App. E.2` | `EXTENDED` | `bridge_1` |
| AIR-06 | Financial institution QMS satisfied via sectoral governance, **except points (g), (h), and (i) of Art. 17(1)**. | Law | AI | All | AIA Art. 17(4) | `28.4.2` *(explicitly closed via §2/§5/§19, §13.2.6, §18.5/§20.3.3)* | `EXTENDED` | `bridge_3` |
| AIR-07 | Deployers use system per instructions, assign trained human oversight and monitor operation. | Law | AI | All | AIA Art. 26(1), 26(2), 26(5) | `12.3.7`, `13.2.6`, `16.2` | `REUSED` | — |
| AIR-08 | Deployers inform natural persons subject to a high-risk AI system making or assisting decisions. | Law | AI | All | AIA Art. 26(11) | `12.2.7`, `25.3.2` | `REUSED` | — |
| AIR-09 | Deployers of creditworthiness systems carry out a fundamental rights impact assessment before first use. | Law | AI | All | AIA Art. 27(1) | `6.1.1`, `11.2.6`, `App. D` | `EXTENDED` | — |

---

## B. New & Extended EU AI Act Requirements (`AIR-10`–`AIR-24`)

| ID | Requirement | Type | Models | Inst. | Source | Target v1.0 Section | Diff Tag | Bridge |
|---|---|---|---|---|---|---|---|---|
| AIR-10 | Non-statistical AI, LLM or RAG systems generating estimates, classifications or regulatory interpretations supporting credit decisions or credit risk modelling will **not** qualify for the fixed-rule tool exemption in `2.3.3` and must be registered in the model inventory. | Design *(anchored on Law definition)* | AI / GenAI / RAG | All | AIA Art. 3(1) | `2.1.1`, `2.3.3` | `EXTENDED` | — |
| AIR-11 | No credit model, AI system or credit-supporting tool may be designed, procured or deployed if it falls within a prohibited AI practice. Screening is mandatory at initiation and before approval. | Law | AI | All | AIA Art. 5 *(live Feb 2025; new bans Dec 2026)* | `2.3.6`, `6.1.1`, `9.1.1`, `11.4.1`, `28.5` | `NET-NEW` | — |
| AIR-12 | Special-category personal data processed strictly to detect and correct bias in high-risk AI systems must meet documented safeguards: pseudonymisation/encryption, restricted access, no reuse and deletion once corrected. | Law | High-Risk AI | All | AIA Art. 10(5) *(from 2 Dec 2027)* | `8.3.5` | `NET-NEW` | — |
| AIR-13 | Development documentation for high-risk AI systems must satisfy Annex IV technical documentation (intended purpose, foreseeable misuse, architecture, compute, hyperparameters, subgroup limits, cybersecurity design, post-market plan), mapped into the 8-chapter report. For GenAI/RAG, prompts, guardrails, embeddings and temperature will also be versioned. | Law *(GenAI: Design)* | High-Risk AI / GenAI | All | AIA Art. 11(1); Annex IV *(from 2 Dec 2027)* | `9.4.5`, `28.5` | `EXTENDED` | — |
| AIR-14 | Where the Bank is provider of a high-risk AI system, it must supply human-readable Instructions for Use covering capabilities, accuracy limits, output interpretation, maintenance and human-intervention triggers. | Law | High-Risk AI | All | AIA Art. 13(2)-(3) *(from 2 Dec 2027)* | `9.4.6`, `12.2.6`, `16.2.4` | `NET-NEW` | `bridge_2` |
| AIR-15 | Where an in-scope credit tool uses a third-party General-Purpose AI (GPAI) model, the Bank will collect and archive the provider's technical summary, training-content policy summary and known capability limits. | Design *(leveraging Law)* | GenAI / RAG | All | AIA Arts. 53-55 *(live Aug 2025)* | `9.4.7`, `16.2.4`, `28.5` | `NET-NEW` | `bridge_2` |
| AIR-16 | In-house Annex III high-risk AI systems must undergo internal control-based conformity assessment (verifying QMS, Annex IV documentation and post-market monitoring plan) and have a signed EU Declaration of Conformity prior to production use. | Law | High-Risk AI (Provider) | All | AIA Art. 43; Annex VI *(from 2 Dec 2027)* | `10.4.4`, `11.2.6`, `App. A` | `NET-NEW` | — |
| AIR-17 | Prepare and complete EU database registration artefacts prior to placing on the market or putting into service where required for Annex III high-risk AI systems. | Law | High-Risk AI (Provider) | All | AIA Art. 49 *(from 2 Dec 2027)* | `11.2.6`, `App. D` | `NET-NEW` | — |
| AIR-18 | High-risk AI systems must produce tamper-evident automated event logs (model version, input/prompt hash, output, timestamp, override event), verified during implementation testing and retained by deployers for at least 6 months (longer where banking rules require). | Law | High-Risk AI | All | AIA Art. 12; Art. 26(6) *(from 2 Dec 2027)* | `12.1.3`, `13.2`, `22.4.2` | `NET-NEW` | — |
| AIR-19 | Users and customers interacting directly with AI systems (chatbots, copilots, assistants) must be informed they are interacting with AI; qualifying synthetic content must carry machine-readable marking/labelling. | Law | AI / GenAI / RAG | All | AIA Art. 50 *(live since 2 Aug 2026)* | `12.2.7`, `25.3.2`, `28.5` | `NET-NEW` | — |
| AIR-20 | Operate a process enabling natural persons affected by Annex III high-risk credit decisions to obtain a clear and meaningful explanation of the AI system's role and the main elements of the decision. | Law | High-Risk AI | All | AIA Art. 86 *(from 2 Dec 2027)* | `12.2.7`, `25.3.2` | `NET-NEW` | — |
| AIR-21 | Integrate an Article 72 post-market monitoring plan directly into `§13.2` monitoring plans—tracking data/concept drift, subpopulation fairness drift and GenAI output-quality sampling—closing the gap in `AIA Art. 17(1)(h)`. | Law | High-Risk AI (Provider) | All | AIA Art. 72; Art. 17(1)(h) *(from 2 Dec 2027)* | `13.2.6`, `28.4.2` | `EXTENDED` | — |
| AIR-22 | Maintain procedures to classify and report serious AI incidents (systemic discrimination, critical disruption, fundamental-rights breach) to market surveillance authorities, coordinated with financial supervisors (ECB/DNB/AFM)—closing the gap in `AIA Art. 17(1)(i)`. | Law | High-Risk AI | All | AIA Arts. 73-74; Art. 17(1)(i) *(from 2 Dec 2027)* | `13.3`, `18.5`, `20.3.3`, `28.4.2`, `App. C` | `BRIDGE` | `bridge_3` |
| AIR-23 | Where the Bank is provider of a high-risk AI system, keep Annex IV technical documentation and the EU Declaration of Conformity at the disposal of authorities for 10 years after the system is placed on the market or put into service. | Law | High-Risk AI (Provider) | All | AIA Art. 18 *(from 2 Dec 2027)* | `22.4.2`, `Ch. 17` | `NET-NEW` | — |
| AIR-24 | Screen every AI model change and vendor customisation against Article 25 independently of `15.2.3`'s 1%/5% thresholds: rebranding, expanding intended purpose or substantially modifying/fine-tuning a vendor high-risk AI flips the Bank from Deployer to Provider and re-triggers conformity assessment. Verify vendor conformity before procurement. | Law | High-Risk AI / Vendor | All | AIA Art. 25; Art. 26 *(from 2 Dec 2027)* | `15.2.8`, `16.2.4`, `16.4.3`, `App. F.3` | `NET-NEW` | `bridge_2` |

---

## C. New DORA Requirements (`DOR-01`–`DOR-08`)

| ID | Requirement | Type | Models | Inst. | Source | Target v1.0 Section | Diff Tag | Bridge |
|---|---|---|---|---|---|---|---|---|
| DOR-01 | Tag every credit model and AI tool to the business function it supports and underlying ICT assets; assess ICT concentration and sub-outsourcing risk before build/buy; and record external AI/LLM arrangements in the supervisory Register of Information. | Law | All ICT / Vendor AI | All | DORA Art. 8; Arts. 28-29; Art. 28(3) *(live 17 Jan 2025)* | `6.1.1`, `16.2.4`, `19.3.1`, `App. D` | `NET-NEW` | `bridge_2` |
| DOR-02 | Protect training data sets, feature stores, prompt libraries and RAG vector indices with encryption, least-privilege IAM, DLP and integrity checks against leakage, unauthorised alteration or data poisoning. | Law | AI / GenAI / RAG | All | DORA Art. 9 *(live 17 Jan 2025)* | `2.4.3`, `8.1.4`, `28.5` | `EXTENDED` | `bridge_1` |
| DOR-03 | Enforce secure AI SDLC controls covering open-source dependency scanning, checksum/signature verification of external model weights, isolated inference environments and API timeout/rate-limit resilience. | Law | AI / GenAI / RAG | All | DORA Arts. 9, 25 *(live 17 Jan 2025)* | `9.4.8`, `28.5` | `EXTENDED` | `bridge_1` |
| DOR-04 | Include AI inference endpoints, RAG APIs and vendor model integrations in digital operational resilience testing (vulnerability assessments, failover drills) and, where in scope, Threat-Led Penetration Testing (TLPT at least every three years). | Law | AI / Critical ICT | All *(TLPT: in-scope)* | DORA Arts. 25-26 *(live 17 Jan 2025)* | `10.4.5`, `App. E.2` | `BRIDGE` | `bridge_1` |
| DOR-05 | Verify business continuity, graceful degradation and a tested manual or rule-based fallback prior to go-live if an AI scoring service or external LLM API fails, degrades or returns corrupted output. | Law | AI / Vendor | All | DORA Art. 11 *(live 17 Jan 2025)* | `12.1.3` | `EXTENDED` | — |
| DOR-06 | Gate go-live of third-party AI models and external LLM APIs supporting critical functions on mandatory contractual clauses: SLAs, EU data residency, no-training-on-Bank-data, Bank/DNB/ECB audit and access rights, sub-outsourcing notice, incident SLAs, update notices and a documented, testable exit strategy. | Law | Vendor / LLM API | All | DORA Art. 30 *(live 17 Jan 2025)* | `5.2`, `11.2.6`, `16.2.5`, `App. C (KRI-17)`, `App. F.1` | `NET-NEW` | `bridge_2` |
| DOR-07 | Operate a unified incident management, classification and reporting workflow covering DORA major ICT incidents (outages, cyber compromise, leakage, vendor failure) alongside AI Act serious incidents, reporting to DNB/ECB within statutory timelines. | Law | All ICT / AI | All | DORA Arts. 17-23 *(live 17 Jan 2025)* | `13.3`, `18.5`, `20.3.3`, `App. C (KRI-18)` | `BRIDGE` | `bridge_3` |
| DOR-08 | Continuously monitor vendor SLAs, sub-outsourcing changes, silent upstream LLM/API weight updates and deprecations; pin model snapshots where supported and re-test exit plans periodically. | Law | Vendor / LLM API | All | DORA Arts. 28-30 *(live 17 Jan 2025)* | `16.4.3`, `App. F.3` | `EXTENDED` | `bridge_2` |
