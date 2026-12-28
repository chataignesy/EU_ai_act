window.MRM_DIFF_DATA = {
  "metadata": {
    "title": "MRM Framework v1.0 -> v2.0 Policy Redline: EU AI Act & DORA (Option A — Credit Risk)",
    "version": "2.0.0-delta",
    "as_of_date": "2026-12-28",
    "benchmark_reference": "Model Risk Management Framework — Credit Risk Models (Level 1 Policy, v1.0, Rules as of 1 January 2027)",
    "scope": "Option A: Credit risk models (IRB, IFRS 9, Scoring, Collateral valuation, ICAAP/Stress testing) plus AI/ML and GenAI/RAG tools supporting credit decisions or credit risk modelling.",
    "regulatory_context": {
      "dora": {
        "regulation": "Regulation (EU) 2022/2554 (DORA)",
        "status": "Fully applicable since 2025-01-17",
        "v1_gap": "Explicitly excluded in v1.0 Appendix J.2; only a one-line placeholder in 16.4.4."
      },
      "eu_ai_act": {
        "regulation": "Regulation (EU) 2024/1689 (AI Act), consolidated 2026-07-27 via Digital Omnibus Regulation (EU) 2026/1744",
        "milestones": [
          {
            "scope": "Art. 5 Prohibited AI & Art. 4 AI Literacy",
            "effective_date": "2025-02-02",
            "note": "New Art. 5 bans enforceable 2026-12-02"
          },
          {
            "scope": "GPAI Provider Rules (Arts. 51-55)",
            "effective_date": "2025-08-02",
            "note": "Live"
          },
          {
            "scope": "Art. 50 Transparency Obligations",
            "effective_date": "2026-08-02",
            "note": "Legacy window ended 2026-12-02"
          },
          {
            "scope": "Annex III High-Risk AI (incl. 5(b) creditworthiness)",
            "effective_date": "2027-12-02",
            "note": "AIA Art. 113(c), shifted from 2026-08-02 by Reg. (EU) 2026/1744"
          },
          {
            "scope": "Legacy High-Risk Systems (Art. 111(2))",
            "effective_date": "Transitional",
            "note": "Not a blanket exemption: Art. 5 applies; significant design change triggers Ch. III; public-authority backstop 2030-08-02 (see Open legal points)."
          }
        ]
      }
    },
    "diff_tags": {
      "REUSED": "Existing v1.0 control already satisfies or anchors the requirement.",
      "EXTENDED": "Existing v1.0 clause or appendix is widened in scope, metrics, or rigor.",
      "NET-NEW": "New clause, gate, KRI, test, or form field with no real equivalent in v1.0.",
      "BRIDGE": "Unified control satisfying both EU AI Act and DORA simultaneously."
    },
    "basis_levels": {
      "Law": "EU regulation, directive or delegated regulation ('must'; no exception).",
      "Expectation": "EBA guidelines or ECB guides ('should'; reasoned justification required).",
      "Design": "Bank standard ('will'; exception under v1.0 Section 22.2)."
    }
  },
  "layers": [
    {
      "id": "baseline_v1",
      "name": "Layer 0 — Benchmark v1.0 Credit MRM",
      "risk_lens": "Prudential & Financial Risk",
      "core_question": "Is the credit model financially sound and statistically accurate?",
      "primary_2lod_owners": [
        "MRM function",
        "Validation function"
      ],
      "color_hint": "#64748B"
    },
    {
      "id": "eu_ai_act",
      "name": "Layer 1 — EU AI Act Delta",
      "risk_lens": "Algorithmic & Fundamental-Rights Risk",
      "core_question": "Is the AI lawful, fair, explainable, and human-overseen?",
      "primary_2lod_owners": [
        "MRM function",
        "Compliance / Legal",
        "DPO"
      ],
      "color_hint": "#2563EB"
    },
    {
      "id": "dora",
      "name": "Layer 2 — DORA Overlay",
      "risk_lens": "ICT, Cyber & Supply-Chain Resilience Risk",
      "core_question": "Will the AI stack stay resilient, secure, and vendor-independent under stress?",
      "primary_2lod_owners": [
        "ICT Risk",
        "CISO",
        "TPRM"
      ],
      "color_hint": "#D97706"
    }
  ],
  "lifecycle_stages": [
    {
      "id": "stage_1",
      "order": 1,
      "name": "Initiation",
      "v1_baseline": "Define business need, register in model inventory, propose tier (design brief, inventory record).",
      "ai_act_additions": [
        "Art. 5 prohibited-AI gate [AIR-11]",
        "Annex III / Art. 6(3) log [AIR-01]",
        "Provider/Deployer role & FRIA initiation [AIR-09]",
        "Role-based AI literacy check [SKL-05]"
      ],
      "dora_additions": [
        "Critical function & ICT asset tagging [DOR-01]",
        "Concentration pre-assessment & Register of Info intake [DOR-01]"
      ],
      "touched_chapters": [
        "Ch. 2",
        "Ch. 6",
        "Ch. 7",
        "App. D"
      ]
    },
    {
      "id": "stage_2",
      "order": 2,
      "name": "Development",
      "v1_baseline": "Prepare data, design, estimate, test, document (8-chapter development report).",
      "ai_act_additions": [
        "Art. 10 bias & RAG corpus governance [AIR-03, AIR-12]",
        "Annex IV mapping & prompt versioning [AIR-13]",
        "Art. 13 Instructions for Use [AIR-14]",
        "GPAI upstream docs [AIR-15]"
      ],
      "dora_additions": [
        "Pipeline DLP, encryption & anti-poisoning [DOR-02]",
        "Secure AI SDLC & model-weight integrity [DOR-03]"
      ],
      "touched_chapters": [
        "Ch. 8",
        "Ch. 9",
        "Ch. 28"
      ]
    },
    {
      "id": "stage_3",
      "order": 3,
      "name": "Validation",
      "v1_baseline": "Independent 2LoD opinion on fitness for use (validation report, Appendix E.2 statistical tests).",
      "ai_act_additions": [
        "Fairness, explainability stability, robustness & GenAI evals [AIR-05, App. E.2]",
        "Annex VI internal conformity check [AIR-16]"
      ],
      "dora_additions": [
        "Bridge 1: Digital operational resilience testing & TLPT for AI endpoints [DOR-04, App. E.2]"
      ],
      "touched_chapters": [
        "Ch. 10",
        "App. E"
      ]
    },
    {
      "id": "stage_4",
      "order": 4,
      "name": "Approval",
      "v1_baseline": "Decision on permitted use and conditions by tier approval body (approval memo F.1).",
      "ai_act_additions": [
        "EU DoC & Art. 49 EU DB readiness [AIR-16, AIR-17]",
        "Completed Art. 27 FRIA [AIR-09]",
        "Temporary approval may not bypass legal gates [AIR-11]"
      ],
      "dora_additions": [
        "Signed DORA Art. 30 contract & tested exit plan [DOR-06]"
      ],
      "touched_chapters": [
        "Ch. 11",
        "App. A",
        "App. F"
      ]
    },
    {
      "id": "stage_5",
      "order": 5,
      "name": "Implementation",
      "v1_baseline": "Put approved model into production; 5 implementation tests (recalculation, boundary, E2E, UAT, release fallback).",
      "ai_act_additions": [
        "Automatic event logging test [AIR-18]",
        "Art. 50 AI disclosure & synthetic marking [AIR-19]",
        "Art. 86 individual explanation workflow [AIR-20]"
      ],
      "dora_additions": [
        "Graceful degradation & manual/rule-based fallback tested [DOR-05]"
      ],
      "touched_chapters": [
        "Ch. 12",
        "Ch. 25"
      ]
    },
    {
      "id": "stage_6",
      "order": 6,
      "name": "Use and monitoring",
      "v1_baseline": "Apply model, monitor, validate periodically, manage overrides and model changes (1%/5% thresholds).",
      "ai_act_additions": [
        "Art. 72 post-market monitoring [AIR-21]",
        "Anti-automation-bias override floor [AIR-04, AIR-07]",
        "Art. 25 substantial modification / role-flip [AIR-24]",
        "Art. 73-74 serious AI incidents [AIR-22]"
      ],
      "dora_additions": [
        "Bridge 3: Unified major ICT & AI incident reporting [DOR-07]",
        "Ongoing vendor SLA & silent API update monitoring [DOR-08]"
      ],
      "touched_chapters": [
        "Ch. 13",
        "Ch. 15",
        "Ch. 16",
        "Ch. 18",
        "Ch. 20",
        "App. C"
      ]
    },
    {
      "id": "stage_7",
      "order": 7,
      "name": "Retirement",
      "v1_baseline": "Orderly withdrawal, stop interfaces, keep archived versions for retention period.",
      "ai_act_additions": [
        "Retain Annex IV & EU DoC for 10 years [AIR-23]",
        "Retain deployer event logs >=6 months (or banking period) [AIR-18]"
      ],
      "dora_additions": [
        "Execute Art. 30 exit/data deletion & update Register of Info [DOR-01, DOR-06]"
      ],
      "touched_chapters": [
        "Ch. 17",
        "Ch. 22"
      ]
    }
  ],
  "chapter_redlines": [
    {
      "chapter_id": "Ch. 2",
      "title": "Scope and definitions",
      "status": "MAJOR UPDATE",
      "v1_anchor": "2.1.1, 2.3.3 [DEF-04], 2.4.2-2.4.3",
      "ai_act_changes": [
        "Extend credit scope to credit-supporting AI/GenAI/RAG",
        "Remove non-statistical AI/RAG from fixed-rule exemption",
        "Add Art. 5 prohibited AI gate",
        "Add fundamental-rights harm to risk definition"
      ],
      "dora_changes": [
        "Add ICT, cyber & third-party failure as 7th risk source"
      ],
      "req_ids": [
        "AIR-10",
        "AIR-11",
        "AIR-02",
        "DOR-01",
        "DOR-02"
      ]
    },
    {
      "chapter_id": "Ch. 4",
      "title": "Governance and organisation",
      "status": "EXTENDED",
      "v1_anchor": "4.4, 4.9.5 [SKL-05]",
      "ai_act_changes": [
        "Expand Compliance/DPO remit for FRIA/EU DoC/Art. 73",
        "Role-specific AI literacy matrix"
      ],
      "dora_changes": [
        "Add Head of ICT Risk / CISO to MRC"
      ],
      "req_ids": [
        "SKL-05"
      ]
    },
    {
      "chapter_id": "Ch. 5",
      "title": "Model risk appetite",
      "status": "EXTENDED",
      "v1_anchor": "5.2 Appetite statement",
      "ai_act_changes": [
        "No appetite for Art. 5 or unassessed High-Risk post-Dec 2027",
        "Low appetite for unmitigated fairness/automation-bias breaches"
      ],
      "dora_changes": [
        "No appetite for critical AI without Art. 30 contract"
      ],
      "req_ids": [
        "AIR-02",
        "AIR-11",
        "DOR-06"
      ]
    },
    {
      "chapter_id": "Ch. 6",
      "title": "Lifecycle and model inventory",
      "status": "MAJOR UPDATE",
      "v1_anchor": "6.1.1 (7 stages), 6.3",
      "ai_act_changes": [
        "Wire AI Act gates into all 7 stages"
      ],
      "dora_changes": [
        "Wire DORA asset, Register of Info & exit gates into lifecycle"
      ],
      "req_ids": [
        "AIR-01",
        "AIR-09",
        "AIR-11",
        "DOR-01"
      ]
    },
    {
      "chapter_id": "Ch. 7",
      "title": "Model tiering",
      "status": "EXTENDED",
      "v1_anchor": "7.2.3, 7.2.5",
      "ai_act_changes": [
        "Keep Tier 2 floor; clarify automated retail Annex III = Tier 1"
      ],
      "dora_changes": [
        "External foundation-model dependency raises complexity for DORA"
      ],
      "req_ids": [
        "TIR-04"
      ]
    },
    {
      "chapter_id": "Ch. 8",
      "title": "Data",
      "status": "MAJOR UPDATE",
      "v1_anchor": "8.1, 8.2, 8.3 [DAT-01/02/12]",
      "ai_act_changes": [
        "Art. 10(2)-(4) proxy-variable bias & RAG corpus governance",
        "Art. 4a (via Art. 10(6)) conditional permission & strict safeguards for special-category bias data"
      ],
      "dora_changes": [
        "Art. 9 pipeline encryption, IAM, DLP & anti-poisoning"
      ],
      "req_ids": [
        "AIR-03",
        "AIR-12",
        "DOR-02"
      ]
    },
    {
      "chapter_id": "Ch. 9",
      "title": "Model development",
      "status": "MAJOR UPDATE",
      "v1_anchor": "9.1.1 [DEV-10], 9.4.5 (8-ch report)",
      "ai_act_changes": [
        "Art. 5/Annex III in design brief",
        "Annex IV mapping & prompt/RAG versioning",
        "Art. 13 Instructions for Use",
        "GPAI Arts. 53-55 docs"
      ],
      "dora_changes": [
        "Secure AI SDLC, dependency/weight verification & API resilience"
      ],
      "req_ids": [
        "AIR-11",
        "AIR-13",
        "AIR-14",
        "AIR-15",
        "DOR-03"
      ]
    },
    {
      "chapter_id": "Ch. 10",
      "title": "Validation",
      "status": "MAJOR UPDATE",
      "v1_anchor": "10.4.1 (10 validation areas)",
      "ai_act_changes": [
        "Fairness, robustness & GenAI eval scope",
        "Art. 43/Annex VI internal conformity check"
      ],
      "dora_changes": [
        "Bridge 1: Arts. 25-26 resilience testing & TLPT for AI endpoints"
      ],
      "req_ids": [
        "AIR-05",
        "AIR-16",
        "DOR-04"
      ]
    },
    {
      "chapter_id": "Ch. 11",
      "title": "Approval",
      "status": "EXTENDED",
      "v1_anchor": "11.2.1, 11.4.1",
      "ai_act_changes": [
        "FRIA, EU DoC & Art. 49 gates",
        "Temporary approval legal floor"
      ],
      "dora_changes": [
        "Signed Art. 30 contract & exit plan prerequisite"
      ],
      "req_ids": [
        "AIR-09",
        "AIR-11",
        "AIR-16",
        "AIR-17",
        "DOR-06"
      ]
    },
    {
      "chapter_id": "Ch. 12",
      "title": "Implementation, use and overrides",
      "status": "MAJOR UPDATE",
      "v1_anchor": "12.1.3, 12.2.6, 12.3",
      "ai_act_changes": [
        "Art. 12 logging test",
        "Art. 50 disclosure & Art. 86 explanation right",
        "Anti-automation-bias lower override trigger"
      ],
      "dora_changes": [
        "Art. 11 graceful degradation & manual fallback test"
      ],
      "req_ids": [
        "AIR-04",
        "AIR-07",
        "AIR-08",
        "AIR-18",
        "AIR-19",
        "AIR-20",
        "DOR-05"
      ]
    },
    {
      "chapter_id": "Ch. 13",
      "title": "Ongoing monitoring",
      "status": "MAJOR UPDATE",
      "v1_anchor": "13.2.1, 13.3",
      "ai_act_changes": [
        "Art. 72 post-market monitoring (closes Art. 17(1)(h))",
        "Fairness drift & GenAI sampling"
      ],
      "dora_changes": [
        "Bridge 3: Incident trigger alignment"
      ],
      "req_ids": [
        "AIR-07",
        "AIR-18",
        "AIR-21",
        "AIR-22",
        "DOR-07"
      ]
    },
    {
      "chapter_id": "Ch. 15",
      "title": "Model changes",
      "status": "MAJOR UPDATE",
      "v1_anchor": "15.2.3 [CHG-06], 15.2.7",
      "ai_act_changes": [
        "Art. 25 substantial modification & Deployer->Provider role-flip check",
        "Art. 111(2) legacy system significant-design-change check"
      ],
      "dora_changes": [
        "Link to vendor API/version change notice"
      ],
      "req_ids": [
        "AIR-24",
        "AIR-25",
        "DOR-08"
      ]
    },
    {
      "chapter_id": "Ch. 16",
      "title": "Third-party models",
      "status": "MAJOR UPDATE",
      "v1_anchor": "16.2, 16.4.3, 16.4.4 placeholder",
      "ai_act_changes": [
        "Vendor Annex IV/Instructions/conformity check",
        "Art. 25 fine-tuning guardrail"
      ],
      "dora_changes": [
        "Replaces 16.4.4: Register of Info, concentration, statutory Art. 30(2) [DOR-09] & Art. 30(3) [DOR-06], plus Bank Design AI clauses [DOR-10]"
      ],
      "req_ids": [
        "AIR-14",
        "AIR-15",
        "AIR-24",
        "DOR-01",
        "DOR-06",
        "DOR-08",
        "DOR-09",
        "DOR-10"
      ]
    },
    {
      "chapter_id": "Ch. 18",
      "title": "Findings and remediation",
      "status": "EXTENDED",
      "v1_anchor": "18.2",
      "ai_act_changes": [
        "Art. 73-74 serious AI incident triage (closes Art. 17(1)(i))"
      ],
      "dora_changes": [
        "Bridge 3: Unified DORA Arts. 17-23 major ICT incident escalation"
      ],
      "req_ids": [
        "AIR-22",
        "DOR-07"
      ]
    },
    {
      "chapter_id": "Ch. 19",
      "title": "Measuring and aggregating model risk",
      "status": "MAJOR UPDATE",
      "v1_anchor": "19.2.3 (5 dims), 19.3.1",
      "ai_act_changes": [
        "Add Dim. 6: AI Act & fairness compliance"
      ],
      "dora_changes": [
        "Add Dim. 7: ICT & third-party resilience (DORA)",
        "Foundation-model concentration in portfolio view"
      ],
      "req_ids": [
        "AIR-02",
        "DOR-01"
      ]
    },
    {
      "chapter_id": "Ch. 20",
      "title": "Reporting",
      "status": "EXTENDED",
      "v1_anchor": "20.1-20.3",
      "ai_act_changes": [
        "Art. 73/74 & conformity status in dashboard/annual report"
      ],
      "dora_changes": [
        "DORA incident & vendor concentration reporting"
      ],
      "req_ids": [
        "AIR-22",
        "DOR-07"
      ]
    },
    {
      "chapter_id": "Ch. 22",
      "title": "Administration and records",
      "status": "EXTENDED",
      "v1_anchor": "22.4.1",
      "ai_act_changes": [
        "Art. 12/26(6) >=6-month event logs",
        "Art. 18 10-year Annex IV/EU DoC retention"
      ],
      "dora_changes": [
        "Aligned ICT record retention"
      ],
      "req_ids": [
        "AIR-18",
        "AIR-23"
      ]
    },
    {
      "chapter_id": "Ch. 25",
      "title": "Scoring and automated credit decisions",
      "status": "EXTENDED",
      "v1_anchor": "25.3",
      "ai_act_changes": [
        "Art. 50 disclosure & Art. 86 individual explanation right"
      ],
      "dora_changes": [
        "Cross-reference manual fallback in 12.1.3"
      ],
      "req_ids": [
        "AIR-19",
        "AIR-20"
      ]
    },
    {
      "chapter_id": "Ch. 28",
      "title": "Artificial intelligence and machine learning",
      "status": "MAJOR UPDATE",
      "v1_anchor": "28.4.2 [AIR-06]",
      "ai_act_changes": [
        "Explicit closure map for Art. 17(1)(g)(h)(i)",
        "New 28.5 GenAI & RAG tools subsection"
      ],
      "dora_changes": [
        "Cross-references to DORA Arts. 9, 11, 28-30 in 28.5"
      ],
      "req_ids": [
        "AIR-06",
        "AIR-11",
        "AIR-13",
        "AIR-15",
        "AIR-19",
        "DOR-02",
        "DOR-03"
      ]
    },
    {
      "chapter_id": "App. A",
      "title": "MRC Terms of Reference",
      "status": "EXTENDED",
      "v1_anchor": "Composition & standing agenda",
      "ai_act_changes": [
        "Compliance/DPO sign-off scope & standing item (9)"
      ],
      "dora_changes": [
        "Add Head of ICT Risk / CISO"
      ],
      "req_ids": []
    },
    {
      "chapter_id": "App. B",
      "title": "Responsibility matrix (RACI)",
      "status": "EXTENDED",
      "v1_anchor": "8-column RACI",
      "ai_act_changes": [
        "Add Compliance / DPO column"
      ],
      "dora_changes": [
        "Add ICT Risk / CISO / TPRM column"
      ],
      "req_ids": []
    },
    {
      "chapter_id": "App. C",
      "title": "Key risk indicators",
      "status": "EXTENDED",
      "v1_anchor": "KRI-01 to KRI-13",
      "ai_act_changes": [
        "Add KRI-14, KRI-15, KRI-16"
      ],
      "dora_changes": [
        "Add KRI-17, KRI-18 (Bridge 3)"
      ],
      "req_ids": [
        "AIR-09",
        "AIR-16",
        "AIR-22",
        "DOR-06",
        "DOR-07"
      ]
    },
    {
      "chapter_id": "App. D",
      "title": "Model inventory record",
      "status": "EXTENDED",
      "v1_anchor": "10-block record",
      "ai_act_changes": [
        "Add role, Art. 5, Art. 6(3), FRIA, conformity/EU DB, GPAI, bias-data & log fields"
      ],
      "dora_changes": [
        "Add DORA critical function & Register of Info contract ID"
      ],
      "req_ids": [
        "AIR-01",
        "AIR-09",
        "AIR-17",
        "DOR-01"
      ]
    },
    {
      "chapter_id": "App. E",
      "title": "Validation report template and test catalogue",
      "status": "EXTENDED",
      "v1_anchor": "E.2 (13 statistical tests)",
      "ai_act_changes": [
        "5 new ML fairness, SHAP stability, robustness & GenAI/RAG tests"
      ],
      "dora_changes": [
        "1 new Bridge 1 prompt-injection/RBAC red-team test"
      ],
      "req_ids": [
        "AIR-05",
        "DOR-04"
      ]
    },
    {
      "chapter_id": "App. F",
      "title": "Forms (F.1-F.4)",
      "status": "EXTENDED",
      "v1_anchor": "F.1 Approval memo & F.3 Change form",
      "ai_act_changes": [
        "FRIA/conformity & Art. 25 substantial modification fields"
      ],
      "dora_changes": [
        "Art. 30 contract & vendor version-notice fields"
      ],
      "req_ids": [
        "AIR-24",
        "DOR-06",
        "DOR-08"
      ]
    },
    {
      "chapter_id": "App. G",
      "title": "Worked examples",
      "status": "EXTENDED",
      "v1_anchor": "G.1 to G.5",
      "ai_act_changes": [
        "Add G.6 (Mortgage ML), G.7 (RAG), G.8 (Vendor SaaS)"
      ],
      "dora_changes": [
        "DORA drives Residual Risk in G.7 & Bridge 3 in G.8"
      ],
      "req_ids": []
    }
  ],
  "requirements_delta": [
    {
      "id": "SKL-05",
      "layer": "eu_ai_act",
      "requirement": "Take measures supporting AI literacy among staff operating or using AI systems (no specific level need be guaranteed for any individual; expanded by role matrix).",
      "type": "Law",
      "models": "AI",
      "inst": "All",
      "source": "AIA Art. 4",
      "target_section": "4.9.5",
      "diff_tag": "EXTENDED",
      "bridge_id": null
    },
    {
      "id": "AIR-01",
      "layer": "eu_ai_act",
      "requirement": "Document assessment before service if an Annex III system is considered not high-risk.",
      "type": "Law",
      "models": "AI",
      "inst": "All",
      "source": "AIA Art. 6(4)",
      "target_section": "6.1.1, 28.3, App. D",
      "diff_tag": "REUSED",
      "bridge_id": null
    },
    {
      "id": "AIR-02",
      "layer": "eu_ai_act",
      "requirement": "Lifecycle risk management system integrated with financial services governance (closes Art. 17(1)(g)).",
      "type": "Law",
      "models": "AI",
      "inst": "All",
      "source": "AIA Art. 9(1), 9(2), 9(10)",
      "target_section": "2.4, 5.2, 19.2.3, 28.4.2",
      "diff_tag": "EXTENDED",
      "bridge_id": null
    },
    {
      "id": "AIR-03",
      "layer": "eu_ai_act",
      "requirement": "Training, validation and testing data relevant, representative, error-free and complete (adds proxy bias & RAG corpus).",
      "type": "Law",
      "models": "AI",
      "inst": "All",
      "source": "AIA Art. 10(3)",
      "target_section": "8.3.4",
      "diff_tag": "EXTENDED",
      "bridge_id": null
    },
    {
      "id": "AIR-04",
      "layer": "eu_ai_act",
      "requirement": "Transparent enough for deployers and allowing effective human oversight (adds anti-automation-bias floor).",
      "type": "Law",
      "models": "AI",
      "inst": "All",
      "source": "AIA Art. 13(1), 14(1)",
      "target_section": "9.4.5, 12.3.7",
      "diff_tag": "EXTENDED",
      "bridge_id": null
    },
    {
      "id": "AIR-05",
      "layer": "eu_ai_act",
      "requirement": "Achieve appropriate accuracy, robustness and cybersecurity throughout lifecycle.",
      "type": "Law",
      "models": "AI",
      "inst": "All",
      "source": "AIA Art. 15(1)",
      "target_section": "10.4.1, 10.4.5, App. E.2",
      "diff_tag": "EXTENDED",
      "bridge_id": "bridge_1"
    },
    {
      "id": "AIR-06",
      "layer": "eu_ai_act",
      "requirement": "Financial institution QMS via sectoral governance; explicitly closes Art. 17(1)(g), (h) and (i).",
      "type": "Law",
      "models": "AI",
      "inst": "All",
      "source": "AIA Art. 17(4)",
      "target_section": "28.4.2",
      "diff_tag": "EXTENDED",
      "bridge_id": "bridge_3"
    },
    {
      "id": "AIR-07",
      "layer": "eu_ai_act",
      "requirement": "Deployers use system per instructions, assign trained human oversight and monitor operation.",
      "type": "Law",
      "models": "AI",
      "inst": "All",
      "source": "AIA Art. 26(1), 26(2), 26(5)",
      "target_section": "12.3.7, 13.2.6, 16.2",
      "diff_tag": "REUSED",
      "bridge_id": null
    },
    {
      "id": "AIR-08",
      "layer": "eu_ai_act",
      "requirement": "Inform natural persons subject to a high-risk AI system making or assisting decisions.",
      "type": "Law",
      "models": "AI",
      "inst": "All",
      "source": "AIA Art. 26(11)",
      "target_section": "12.2.7, 25.3.2",
      "diff_tag": "REUSED",
      "bridge_id": null
    },
    {
      "id": "AIR-09",
      "layer": "eu_ai_act",
      "requirement": "Fundamental rights impact assessment before first use of creditworthiness AI.",
      "type": "Law",
      "models": "AI",
      "inst": "All",
      "source": "AIA Art. 27(1)",
      "target_section": "6.1.1, 11.2.6, App. D",
      "diff_tag": "EXTENDED",
      "bridge_id": null
    },
    {
      "id": "AIR-10",
      "layer": "eu_ai_act",
      "requirement": "Non-statistical AI, LLM or RAG systems supporting credit decisions or credit risk modelling are excluded from the 2.3.3 fixed-rule exemption and registered in inventory.",
      "type": "Design",
      "models": "AI / GenAI / RAG",
      "inst": "All",
      "source": "AIA Art. 3(1)",
      "target_section": "2.1.1, 2.3.3",
      "diff_tag": "EXTENDED",
      "bridge_id": null
    },
    {
      "id": "AIR-11",
      "layer": "eu_ai_act",
      "requirement": "Mandatory Art. 5 prohibited AI screening at initiation and prior to approval.",
      "type": "Law",
      "models": "AI",
      "inst": "All",
      "source": "AIA Art. 5",
      "target_section": "2.3.6, 6.1.1, 9.1.1, 11.4.1, 28.5",
      "diff_tag": "NET-NEW",
      "bridge_id": null
    },
    {
      "id": "AIR-12",
      "layer": "eu_ai_act",
      "requirement": "Conditional permission (not obligation) to process special-category data solely for bias detection/correction, subject to strict safeguards (all AI systems/models, providers & deployers).",
      "type": "Law",
      "models": "All AI / Models",
      "inst": "All",
      "source": "AIA Art. 4a; Art. 10(6)",
      "target_section": "8.3.5",
      "diff_tag": "NET-NEW",
      "bridge_id": null
    },
    {
      "id": "AIR-13",
      "layer": "eu_ai_act",
      "requirement": "Annex IV technical documentation mapped into 8-chapter report plus GenAI prompt/RAG artifact versioning.",
      "type": "Law",
      "models": "High-Risk AI / GenAI",
      "inst": "All",
      "source": "AIA Art. 11(1); Annex IV",
      "target_section": "9.4.5, 28.5",
      "diff_tag": "EXTENDED",
      "bridge_id": null
    },
    {
      "id": "AIR-14",
      "layer": "eu_ai_act",
      "requirement": "Human-readable Instructions for Use for downstream deployers/users of high-risk AI.",
      "type": "Law",
      "models": "High-Risk AI",
      "inst": "All",
      "source": "AIA Art. 13(2)-(3)",
      "target_section": "9.4.6, 12.2.6, 16.2.4",
      "diff_tag": "NET-NEW",
      "bridge_id": "bridge_2"
    },
    {
      "id": "AIR-15",
      "layer": "eu_ai_act",
      "requirement": "Collect and archive upstream GPAI provider technical summary, training-content policy and capability limits.",
      "type": "Design",
      "models": "GenAI / RAG",
      "inst": "All",
      "source": "AIA Arts. 53-55",
      "target_section": "9.4.7, 16.2.4, 28.5",
      "diff_tag": "NET-NEW",
      "bridge_id": "bridge_2"
    },
    {
      "id": "AIR-16",
      "layer": "eu_ai_act",
      "requirement": "Internal control-based conformity assessment (Annex VI) and signed EU Declaration of Conformity for in-house High-Risk AI.",
      "type": "Law",
      "models": "High-Risk AI (Provider)",
      "inst": "All",
      "source": "AIA Art. 43; Annex VI",
      "target_section": "10.4.4, 11.2.6, App. A",
      "diff_tag": "NET-NEW",
      "bridge_id": null
    },
    {
      "id": "AIR-17",
      "layer": "eu_ai_act",
      "requirement": "Prepare EU database registration artefacts prior to putting qualifying Annex III High-Risk AI into service.",
      "type": "Law",
      "models": "High-Risk AI (Provider)",
      "inst": "All",
      "source": "AIA Art. 49",
      "target_section": "11.2.6, App. D",
      "diff_tag": "NET-NEW",
      "bridge_id": null
    },
    {
      "id": "AIR-18",
      "layer": "eu_ai_act",
      "requirement": "Tamper-evident automatic event logging verified in testing and retained >=6 months (longer per banking rules).",
      "type": "Law",
      "models": "High-Risk AI",
      "inst": "All",
      "source": "AIA Art. 12; Art. 26(6)",
      "target_section": "12.1.3, 13.2, 22.4.2",
      "diff_tag": "NET-NEW",
      "bridge_id": null
    },
    {
      "id": "AIR-19",
      "layer": "eu_ai_act",
      "requirement": "Art. 50 split by role: Providers inform direct-interaction users unless obvious (50(1)) and mark synthetic output (50(2)); Deployers notify on emotion/biometric use (50(3)) and disclose deepfakes/public-interest AI text with editorial-review exception (50(4)).",
      "type": "Law",
      "models": "AI / GenAI / RAG",
      "inst": "All",
      "source": "AIA Art. 50(1)-(4)",
      "target_section": "12.2.7, 25.3.2, 28.5",
      "diff_tag": "NET-NEW",
      "bridge_id": null
    },
    {
      "id": "AIR-20",
      "layer": "eu_ai_act",
      "requirement": "Process providing affected natural persons clear explanations of High-Risk AI role and main decision elements.",
      "type": "Law",
      "models": "High-Risk AI",
      "inst": "All",
      "source": "AIA Art. 86",
      "target_section": "12.2.7, 25.3.2",
      "diff_tag": "NET-NEW",
      "bridge_id": null
    },
    {
      "id": "AIR-21",
      "layer": "eu_ai_act",
      "requirement": "Article 72 post-market monitoring plan integrated into §13.2 (closes Art. 17(1)(h)).",
      "type": "Law",
      "models": "High-Risk AI (Provider)",
      "inst": "All",
      "source": "AIA Art. 72; Art. 17(1)(h)",
      "target_section": "13.2.6, 28.4.2",
      "diff_tag": "EXTENDED",
      "bridge_id": null
    },
    {
      "id": "AIR-22",
      "layer": "eu_ai_act",
      "requirement": "Serious AI incident reporting (primarily a Provider duty; Deployers notify under Art. 26(5)) coordinated with ECB/DNB/AFM. Under Art. 73(9), Annex III providers under equivalent EU reporting laws notify only Art. 3(49)(c) fundamental-rights breaches (closes Art. 17(1)(i)).",
      "type": "Law",
      "models": "High-Risk AI",
      "inst": "All",
      "source": "AIA Arts. 73-74; Art. 73(9); Art. 26(5); Art. 17(1)(i)",
      "target_section": "13.3, 18.5, 20.3.3, 28.4.2, App. C",
      "diff_tag": "BRIDGE",
      "bridge_id": "bridge_3"
    },
    {
      "id": "AIR-23",
      "layer": "eu_ai_act",
      "requirement": "10-year retention of Annex IV technical documentation and EU Declaration of Conformity for providers.",
      "type": "Law",
      "models": "High-Risk AI (Provider)",
      "inst": "All",
      "source": "AIA Art. 18",
      "target_section": "22.4.2, Ch. 17",
      "diff_tag": "NET-NEW",
      "bridge_id": null
    },
    {
      "id": "AIR-24",
      "layer": "eu_ai_act",
      "requirement": "Assess high-risk AI changes under Art. 3(23)/43(4) and vendor high-risk customisations under Art. 25(1)(a)-(c) (fine-tuning not automatic; verify vendor conformity).",
      "type": "Law",
      "models": "High-Risk AI / Vendor",
      "inst": "All",
      "source": "AIA Art. 25(1); Art. 3(23); Art. 43(4); Art. 26",
      "target_section": "15.2.8, 16.2.4, 16.4.3, App. F.3",
      "diff_tag": "NET-NEW",
      "bridge_id": "bridge_2"
    },
    {
      "id": "AIR-25",
      "layer": "eu_ai_act",
      "requirement": "Track legacy High-Risk AI dates under Art. 111(2): exempt from Ch. III only until significant design change (Art. 5 still applies; public-authority backstop 2 Aug 2030).",
      "type": "Law",
      "models": "High-Risk AI (Legacy)",
      "inst": "All",
      "source": "AIA Art. 111(2)",
      "target_section": "15.2.9, App. I, App. F.3",
      "diff_tag": "NET-NEW",
      "bridge_id": null
    },
    {
      "id": "AIR-26",
      "layer": "eu_ai_act",
      "requirement": "Bank-standard internal AI disclosure banner for staff-facing GenAI/RAG tools where the Art. 50(1) obviousness exception may apply.",
      "type": "Design",
      "models": "GenAI / RAG (Internal)",
      "inst": "All",
      "source": "Bank standard (C/2026/6005 context)",
      "target_section": "12.2.7, 28.5",
      "diff_tag": "NET-NEW",
      "bridge_id": null
    },
    {
      "id": "DOR-01",
      "layer": "dora",
      "requirement": "Critical/important function and ICT asset tagging, concentration pre-assessment and Register of Information intake.",
      "type": "Law",
      "models": "All ICT / Vendor AI",
      "inst": "All",
      "source": "DORA Art. 8; Arts. 28-29; Art. 28(3)",
      "target_section": "6.1.1, 16.2.4, 19.3.1, App. D",
      "diff_tag": "NET-NEW",
      "bridge_id": "bridge_2"
    },
    {
      "id": "DOR-02",
      "layer": "dora",
      "requirement": "Protect ICT systems and data (access control, encryption, integrity & anti-leakage) supporting models and AI tools. Specific prompt/RAG DLP rules are Bank standards under DOR-10.",
      "type": "Law",
      "models": "AI / GenAI / RAG",
      "inst": "All",
      "source": "DORA Art. 9",
      "target_section": "2.4.3, 8.1.4, 28.5",
      "diff_tag": "EXTENDED",
      "bridge_id": "bridge_1"
    },
    {
      "id": "DOR-03",
      "layer": "dora",
      "requirement": "Maintain ICT risk management, security and change controls across development/integration pipelines. Specific model-weight checksums & isolated inference are Bank standards under DOR-10.",
      "type": "Law",
      "models": "AI / GenAI / RAG",
      "inst": "All",
      "source": "DORA Arts. 9, 25",
      "target_section": "9.4.8, 28.5",
      "diff_tag": "EXTENDED",
      "bridge_id": "bridge_1"
    },
    {
      "id": "DOR-04",
      "layer": "dora",
      "requirement": "Include AI endpoints, RAG APIs and vendor integrations in resilience testing and 3-yearly TLPT (where in scope).",
      "type": "Law",
      "models": "AI / Critical ICT",
      "inst": "All (TLPT: in-scope)",
      "source": "DORA Arts. 25-26",
      "target_section": "10.4.5, App. E.2",
      "diff_tag": "BRIDGE",
      "bridge_id": "bridge_1"
    },
    {
      "id": "DOR-05",
      "layer": "dora",
      "requirement": "Verify graceful degradation and tested manual/rule-based fallback prior to go-live.",
      "type": "Law",
      "models": "AI / Vendor",
      "inst": "All",
      "source": "DORA Art. 11",
      "target_section": "12.1.3",
      "diff_tag": "EXTENDED",
      "bridge_id": null
    },
    {
      "id": "DOR-06",
      "layer": "dora",
      "requirement": "Art. 30(3) enhanced contractual clauses for critical or important functions: full quantitative/qualitative SLAs with updates/revisions, notice & reporting of material developments, unrestricted Bank/DNB/ECB audit rights, and mandatory exit strategies with transition periods.",
      "type": "Law",
      "models": "Vendor / LLM API (Critical)",
      "inst": "All",
      "source": "DORA Art. 30(3)",
      "target_section": "5.2, 11.2.6, 16.2.5, App. C, App. F.1",
      "diff_tag": "NET-NEW",
      "bridge_id": "bridge_2"
    },
    {
      "id": "DOR-07",
      "layer": "dora",
      "requirement": "Unified major ICT & serious AI incident triage workflow (note AIA Art. 73(9) limit & Art. 26(5) deployer duty; see Open legal points on DORA equivalence).",
      "type": "Law",
      "models": "All ICT / AI",
      "inst": "All",
      "source": "DORA Arts. 17-23",
      "target_section": "13.3, 18.5, 20.3.3, App. C",
      "diff_tag": "BRIDGE",
      "bridge_id": "bridge_3"
    },
    {
      "id": "DOR-08",
      "layer": "dora",
      "requirement": "Ongoing monitoring of vendor SLAs, subcontracting changes, material developments and exit-plan re-testing. Snapshot pinning & silent weight-update bans are Bank standards under DOR-10.",
      "type": "Law",
      "models": "Vendor / LLM API",
      "inst": "All",
      "source": "DORA Arts. 28-30",
      "target_section": "16.4.3, App. F.3",
      "diff_tag": "EXTENDED",
      "bridge_id": "bridge_2"
    },
    {
      "id": "DOR-09",
      "layer": "dora",
      "requirement": "Art. 30(2) baseline contractual terms for ALL external ICT third-party contracts: service descriptions, subcontracting conditions, service/data locations (regions/countries) & advance notice of location changes (not EU-only mandate), data protection/recovery/return, incident assistance, authority cooperation and termination rights.",
      "type": "Law",
      "models": "All External ICT / Vendor",
      "inst": "All",
      "source": "DORA Art. 30(2)",
      "target_section": "16.2.5, App. F.1",
      "diff_tag": "NET-NEW",
      "bridge_id": "bridge_2"
    },
    {
      "id": "DOR-10",
      "layer": "dora",
      "requirement": "Bank-standard AI/LLM ICT & contractual clauses: EU data-residency preference, no-training-on-Bank-data/zero-retention, prompt/RAG DLP, external model-weight checksum/signature verification, isolated inference, ban on silent upstream model-weight updates and snapshot pinning.",
      "type": "Design",
      "models": "AI / GenAI / Vendor LLM",
      "inst": "All",
      "source": "Bank standard (extends DORA Arts. 9, 25, 28-30)",
      "target_section": "8.1.4, 9.4.8, 16.2.5, 16.4.3, 28.5",
      "diff_tag": "NET-NEW",
      "bridge_id": "bridge_2"
    }
  ],
  "new_kris": [
    {
      "id": "KRI-14",
      "indicator": "Annex III High-Risk AI models without completed FRIA and conformity pack (enforced from 2 Dec 2027)",
      "layer": "eu_ai_act",
      "green": "0",
      "amber": "–",
      "red": ">= 1"
    },
    {
      "id": "KRI-15",
      "indicator": "High-Risk or automated credit scoring models with an open unmitigated fairness/bias finding",
      "layer": "eu_ai_act",
      "green": "0",
      "amber": "1",
      "red": ">= 2"
    },
    {
      "id": "KRI-16",
      "indicator": "High-Risk AI models with human-oversight override rate outside approved bands (automation-bias floor or ceiling)",
      "layer": "eu_ai_act",
      "green": "0",
      "amber": "1",
      "red": ">= 2"
    },
    {
      "id": "KRI-17",
      "indicator": "Credit AI / vendor models supporting critical functions lacking statutory DORA Art. 30(2)/(3) clauses, exit plan, or applicable DOR-10 Bank standard addendum",
      "layer": "dora",
      "green": "0",
      "amber": "–",
      "red": ">= 1"
    },
    {
      "id": "KRI-18",
      "indicator": "AI / vendor model ICT or serious AI incidents triggering DORA Art. 19 or AIA Art. 73 reporting (rolling 12m)",
      "layer": "bridge_3",
      "green": "0",
      "amber": "1",
      "red": ">= 2"
    }
  ],
  "new_validation_tests": [
    {
      "model": "ML Scoring",
      "property": "Fairness",
      "metric": "Approval-rate ratio across protected/proxy groups (disparate impact)",
      "green": ">= 0.85",
      "amber": "0.80 to 0.85",
      "red": "< 0.80",
      "layer": "eu_ai_act"
    },
    {
      "model": "ML Scoring / IRB",
      "property": "Explainability stability",
      "metric": "Top-5 SHAP feature rank overlap (out-of-time)",
      "green": ">= 80%",
      "amber": "65% to 80%",
      "red": "< 65%",
      "layer": "eu_ai_act"
    },
    {
      "model": "ML Scoring / IRB",
      "property": "Robustness",
      "metric": "Output rank correlation under ±1σ input perturbation / seed change",
      "green": ">= 0.95",
      "amber": "0.90 to 0.95",
      "red": "< 0.90",
      "layer": "eu_ai_act"
    },
    {
      "model": "GenAI / RAG",
      "property": "Grounding",
      "metric": "Citation faithfulness against authoritative source corpus",
      "green": ">= 95%",
      "amber": "90% to 95%",
      "red": "< 90%",
      "layer": "eu_ai_act"
    },
    {
      "model": "GenAI / RAG",
      "property": "Hallucination",
      "metric": "Rate of unsupported or outdated regulatory claims (eval set)",
      "green": "<= 2%",
      "amber": "2% to 5%",
      "red": "> 5%",
      "layer": "eu_ai_act"
    },
    {
      "model": "GenAI / RAG",
      "property": "Security (Bridge 1)",
      "metric": "Prompt-injection or RBAC document-leakage rate in red-teaming",
      "green": "0%",
      "amber": "–",
      "red": "> 0%",
      "layer": "bridge_1"
    }
  ],
  "convergence_bridges": [
    {
      "id": "bridge_1",
      "name": "Cybersecurity & AI Robustness",
      "ai_act_articles": [
        "Art. 15"
      ],
      "dora_articles": [
        "Art. 9",
        "Arts. 25-26"
      ],
      "touched_sections": [
        "8.1.4",
        "9.4.8",
        "10.4.5",
        "App. E.2",
        "28.5"
      ],
      "req_ids": [
        "AIR-05",
        "DOR-02",
        "DOR-03",
        "DOR-04"
      ],
      "unified_control": "One joint CISO-Validation AI & cyber resilience test pack covering adversarial ML/LLM red-teaming, prompt injection, anti-poisoning and failover drills."
    },
    {
      "id": "bridge_2",
      "name": "Third-Party, Vendor & GPAI Supply Chain",
      "ai_act_articles": [
        "Arts. 13, 25-26, 53-55"
      ],
      "dora_articles": [
        "Arts. 28-30"
      ],
      "touched_sections": [
        "6.1.1",
        "11.2.6",
        "15.2.8",
        "16.2-16.4",
        "19.3.1",
        "App. D",
        "App. F"
      ],
      "req_ids": [
        "AIR-14",
        "AIR-15",
        "AIR-24",
        "DOR-01",
        "DOR-06",
        "DOR-08",
        "DOR-09",
        "DOR-10"
      ],
      "unified_control": "One AI-extended TPRM gate combining DORA Register of Info, concentration risk and Art. 30 contracts with AI Act conformity, GPAI docs and Art. 25 modification guards."
    },
    {
      "id": "bridge_3",
      "name": "Serious / Major Incident Reporting",
      "ai_act_articles": [
        "Arts. 73-74",
        "Art. 73(9)",
        "Art. 26(5)",
        "Art. 17(1)(i)"
      ],
      "dora_articles": [
        "Arts. 17-23"
      ],
      "touched_sections": [
        "13.3",
        "18.5",
        "20.3.3",
        "App. C (KRI-18)"
      ],
      "req_ids": [
        "AIR-22",
        "DOR-07"
      ],
      "unified_control": "One unified incident triage & escalation workflow covering DORA major ICT incidents and AI Act serious incidents (primarily Provider duty; Deployers notify under Art. 26(5); Art. 73(9) limits equivalent-law providers to Art. 3(49)(c) fundamental-rights breaches — see Open legal points on DORA equivalence)."
    }
  ],
  "worked_examples": [
    {
      "id": "G.6",
      "name": "In-House Retail Mortgage ML Credit Score / IRB Challenger",
      "ai_act_level": "HIGH",
      "dora_level": "MODERATE",
      "ai_act_role": "Provider + Deployer",
      "dora_criticality": "Moderate (internal analytics platform)",
      "tier": "Tier 1",
      "residual_risk_before_mitigation": "Very High (driven by Dim. 6 Weak: disparate impact = 0.77)",
      "key_numbers": {
        "rwea_share_pct": 18.0,
        "disparate_impact": 0.77,
        "override_rate_pct": 0.4,
        "annual_recalibration_rwea_delta_pct": 1.8
      },
      "stage_impacts": [
        "Annex III 5(b) + FRIA + Art. 5 gate",
        "Postal-code proxy bias caught via Art. 10 & App. E.2",
        "Anti-automation-bias check triggered at 0.4% override rate",
        "+1.8% recalibration = Moderate (not Art. 3(23) substantial mod.; new features assessed under Arts. 3(23)/43(4))"
      ],
      "traps": [
        "Proxy-variable bias pulls 7-dim residual risk to Very High",
        "Near-zero override rate signals rubber-stamping risk",
        "Annual recalibration vs. Art. 25 substantial modification boundary"
      ],
      "residual_risk_preset": {
        "tier": "Tier 1",
        "dimensions": {
          "validation_outcome": {
            "rating": "Adequate",
            "reason": "Fit with findings (calibration & Gini pass; minor stability note)"
          },
          "open_findings": {
            "rating": "Adequate",
            "reason": "One Medium finding (documentation of rejected challenger)"
          },
          "monitoring": {
            "rating": "Strong",
            "reason": "All statistical KRIs green (PSI = 0.08, AUC drop = 0.01)"
          },
          "data_quality": {
            "rating": "Strong",
            "reason": "Completeness > 99.5%; reconciled to GL"
          },
          "use_and_overrides": {
            "rating": "Adequate",
            "reason": "Override rate = 0.4% (below illustrative 1.0% anti-automation-bias floor in §12.3.7)"
          },
          "ai_act_fairness": {
            "rating": "Weak",
            "reason": "Postal-code proxy yields disparate-impact ratio of 0.77 (App. E.2 Red: < 0.80)"
          },
          "ict_dora": {
            "rating": "Strong",
            "reason": "Internal cluster; RBAC & fallback tested; Bridge 1 scan passed"
          }
        }
      }
    },
    {
      "id": "G.7",
      "name": "Internal Credit & Regulatory RAG Assistant (External LLM API)",
      "ai_act_level": "LOWER",
      "dora_level": "HIGH",
      "ai_act_role": "Deployer (upstream = GPAI Provider)",
      "dora_criticality": "High (external LLM API, DLP, concentration, exit risk)",
      "tier": "Tier 2",
      "residual_risk_before_mitigation": "High (driven by Dim. 7 Weak: missing DORA Art. 30(3) exit plan & Bank-standard DOR-10 non-training clause)",
      "key_numbers": {
        "rwea_share_pct": 0.0,
        "grounding_faithfulness_pct": 96.0,
        "hallucination_rate_pct": 4.0,
        "prompt_injection_leakage_pct": 0.0
      },
      "stage_impacts": [
        "Captured by 2.3.3 scope update (not fixed-rule tool)",
        "Art. 4 live today; Art. 50(1) provider/obviousness note & AIR-26 Bank banner",
        "4.0% Amber eval (10/250) caught stale pre-Omnibus Aug 2026 citation",
        "KRI-17 Red until Art. 30(3) exit plan & DOR-10 Bank addendum signed"
      ],
      "traps": [
        "Low AI Act risk hides high DORA concentration & DLP risk",
        "Stale-law hallucination trap in regulatory RAG",
        "2LoD MRM vs. IT/DORA ownership debate"
      ],
      "residual_risk_preset": {
        "tier": "Tier 2",
        "dimensions": {
          "validation_outcome": {
            "rating": "Adequate",
            "reason": "Fit with findings (eval suite passed except Amber staleness rate 4.0%, 10/250)"
          },
          "open_findings": {
            "rating": "Adequate",
            "reason": "One Medium finding (stale pre-Omnibus PDF in vector store)"
          },
          "monitoring": {
            "rating": "Strong",
            "reason": "Latency & token logs green"
          },
          "data_quality": {
            "rating": "Adequate",
            "reason": "Corpus metadata tagging incomplete for amendment dates"
          },
          "use_and_overrides": {
            "rating": "Strong",
            "reason": "Mandatory human modeller sign-off; Art. 50 banner active"
          },
          "ai_act_fairness": {
            "rating": "Strong",
            "reason": "Art. 5 clear; Art. 4 & 50 live; non-High-Risk rationale logged"
          },
          "ict_dora": {
            "rating": "Weak",
            "reason": "Master API contract lacks DORA Art. 30(3) exit plan and Bank-standard (DOR-10) non-training clause"
          }
        }
      }
    },
    {
      "id": "G.8",
      "name": "Vendor-Hosted SaaS Consumer / SME Credit Underwriting AI Platform",
      "ai_act_level": "HIGH",
      "dora_level": "HIGH",
      "ai_act_role": "Deployer (risks Art. 25 flip to Provider)",
      "dora_criticality": "High (critical SaaS + cloud sub-outsourcing)",
      "tier": "Tier 1",
      "residual_risk_before_mitigation": "High / Very High on incident or Art. 25 breach",
      "key_numbers": {
        "rwea_share_pct": 2.8,
        "silent_update_approval_jump_pct": 7.4
      },
      "stage_impacts": [
        "Fine-tuning + expanding to sole proprietors triggers Art. 25 Provider flip",
        "Silent vendor weight update (+7.4% approvals) breaches 15.2.3 >=5% Material & 16.4.3",
        "Bridge 3 unified DORA Art. 19 + AIA Art. 73 incident dossier",
        "KRI-18 shifts to Amber"
      ],
      "traps": [
        "Art. 25 Deployer-to-Provider role-flip via fine-tuning or repurposing",
        "Silent upstream API/weight update without prior notice",
        "Pure fraud carve-out boundary inside hybrid platforms"
      ],
      "residual_risk_preset": {
        "tier": "Tier 1",
        "dimensions": {
          "validation_outcome": {
            "rating": "Adequate",
            "reason": "Initial outcomes-based validation completed with conditions"
          },
          "open_findings": {
            "rating": "Adequate",
            "reason": "Open Medium finding on sole-proprietor boundary documentation"
          },
          "monitoring": {
            "rating": "Weak",
            "reason": "Silent vendor weight update caused +7.4% approval-rate jump (Red signal)"
          },
          "data_quality": {
            "rating": "Adequate",
            "reason": "Bank input checks pass; limited vendor training-data visibility"
          },
          "use_and_overrides": {
            "rating": "Adequate",
            "reason": "Trained staff assigned; explanation workflow pending full automation"
          },
          "ai_act_fairness": {
            "rating": "Weak",
            "reason": "Custom fine-tuning request triggers Art. 25 Deployer-to-Provider role-flip risk"
          },
          "ict_dora": {
            "rating": "Weak",
            "reason": "Silent vendor API update breached §16.4.3; Bridge 3 incident triage active"
          }
        }
      }
    }
  ],
  "full_toc_heatmap": [
    {
      "id": "Ch. 1",
      "group": "Part I: Framework",
      "title": "Introduction",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": true,
      "note": "§1.4.4 cross-links to AI Act legal notices and ICT/TPRM policies; Appendix J.2 DORA exclusion removed."
    },
    {
      "id": "Ch. 2",
      "group": "Part I: Framework",
      "title": "Scope and definitions",
      "status": "MAJOR UPDATE",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Extends credit scope to credit-supporting AI/GenAI/RAG; Art. 5 hard stop; ICT/cyber as 7th risk source."
    },
    {
      "id": "Ch. 3",
      "group": "Part I: Framework",
      "title": "Principles",
      "status": "UNCHANGED",
      "has_ai_act": false,
      "has_dora": false,
      "note": "Principles 1–7 already accommodate AI (including #4 Known limits and #7 Judgement stays)."
    },
    {
      "id": "Ch. 4",
      "group": "Part I: Framework",
      "title": "Governance and organisation",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Role-specific AI literacy matrix (§4.9.5); Compliance/DPO remit expansion; ICT Risk/CISO added to MRC."
    },
    {
      "id": "Ch. 5",
      "group": "Part I: Framework",
      "title": "Model risk appetite",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": true,
      "note": "No appetite for Art. 5, unassessed High-Risk post-Dec 2027, or missing DORA Art. 30 contracts."
    },
    {
      "id": "Ch. 6",
      "group": "Part II: Lifecycle",
      "title": "Lifecycle and model inventory",
      "status": "MAJOR UPDATE",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Wires AI Act & DORA gates into all 7 v1.0 lifecycle stages and expands inventory record."
    },
    {
      "id": "Ch. 7",
      "group": "Part II: Lifecycle",
      "title": "Model tiering",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Keeps Tier 2 floor; clarifies automated retail Annex III = Tier 1; external LLM API complexity trigger."
    },
    {
      "id": "Ch. 8",
      "group": "Part II: Lifecycle",
      "title": "Data",
      "status": "MAJOR UPDATE",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Art. 10(2)–(4) proxy bias & RAG corpus; Art. 4a special-category bias-data safeguards (live 27 Jul 2026); DORA Art. 9 DLP/anti-poisoning."
    },
    {
      "id": "Ch. 9",
      "group": "Part II: Lifecycle",
      "title": "Model development",
      "status": "MAJOR UPDATE",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Annex IV in 8-chapter report, prompt/RAG versioning, Art. 13 Instructions, GPAI docs, secure AI SDLC."
    },
    {
      "id": "Ch. 10",
      "group": "Part II: Lifecycle",
      "title": "Validation",
      "status": "MAJOR UPDATE",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Fairness, robustness & GenAI evals; Annex VI conformity check; Bridge 1 DORA resilience/TLPT."
    },
    {
      "id": "Ch. 11",
      "group": "Part II: Lifecycle",
      "title": "Approval",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": true,
      "note": "FRIA, EU DoC, Art. 49 & DORA Art. 30 prerequisites; temporary approval legal floor."
    },
    {
      "id": "Ch. 12",
      "group": "Part II: Lifecycle",
      "title": "Implementation, use and overrides",
      "status": "MAJOR UPDATE",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Art. 12 logging test, Art. 50 disclosure, Art. 86 explanation, anti-automation-bias floor, DORA Art. 11 fallback."
    },
    {
      "id": "Ch. 13",
      "group": "Part II: Lifecycle",
      "title": "Ongoing monitoring",
      "status": "MAJOR UPDATE",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Art. 72 post-market monitoring (closes Art. 17(1)(h)), fairness/GenAI drift, Bridge 3 incident trigger."
    },
    {
      "id": "Ch. 14",
      "group": "Part II: Lifecycle",
      "title": "Deficiencies, conservatism and overlays",
      "status": "UNCHANGED",
      "has_ai_act": false,
      "has_dora": false,
      "note": "Existing temporary overlay, MoC, and exit-plan discipline remains adequate."
    },
    {
      "id": "Ch. 15",
      "group": "Part II: Lifecycle",
      "title": "Model changes",
      "status": "MAJOR UPDATE",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Adds Art. 25 substantial modification & Deployer-to-Provider role-flip check beside 1%/5% thresholds."
    },
    {
      "id": "Ch. 16",
      "group": "Part II: Lifecycle",
      "title": "Third-party models",
      "status": "MAJOR UPDATE",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Replaces 1-line §16.4.4 placeholder with DORA Arts. 28–30, vendor conformity & silent LLM API update ban."
    },
    {
      "id": "Ch. 17",
      "group": "Part II: Lifecycle",
      "title": "Retirement",
      "status": "UNCHANGED",
      "has_ai_act": false,
      "has_dora": false,
      "note": "Existing withdrawal controls hold; cross-reference §22.4.2 retention & Art. 30 exit/data deletion."
    },
    {
      "id": "Ch. 18",
      "group": "Part III: Oversight",
      "title": "Findings and remediation",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Art. 73 serious AI incident triage (closes Art. 17(1)(i)) unified via Bridge 3 with DORA Arts. 17–23."
    },
    {
      "id": "Ch. 19",
      "group": "Part III: Oversight",
      "title": "Measuring and aggregating model risk",
      "status": "MAJOR UPDATE",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Adds Dim. 6 (AI Act & fairness) and Dim. 7 (ICT & DORA) + foundation-model concentration view."
    },
    {
      "id": "Ch. 20",
      "group": "Part III: Oversight",
      "title": "Reporting",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Adds Art. 73/74, conformity, DORA incident & vendor concentration items to dashboards and annual report."
    },
    {
      "id": "Ch. 21",
      "group": "Part III: Oversight",
      "title": "Internal Audit",
      "status": "UNCHANGED",
      "has_ai_act": false,
      "has_dora": false,
      "note": "3-year framework audit cycle (§21.9) naturally covers v2.0 AI Act and DORA additions."
    },
    {
      "id": "Ch. 22",
      "group": "Part III: Oversight",
      "title": "Administration and records",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Specifies Art. 12/26(6) ≥6-month event logs and Art. 18 10-year Annex IV/EU DoC retention."
    },
    {
      "id": "Ch. 23",
      "group": "Part IV: Specific Models",
      "title": "IRB models",
      "status": "UNCHANGED",
      "has_ai_act": false,
      "has_dora": false,
      "note": "CRR/RTS-AM controls stay intact; AI Act applies additively when an IRB model uses ML/AI."
    },
    {
      "id": "Ch. 24",
      "group": "Part IV: Specific Models",
      "title": "IFRS 9 expected credit loss models",
      "status": "UNCHANGED",
      "has_ai_act": false,
      "has_dora": false,
      "note": "EBA-ECL controls stay intact; AI Act applies additively if ML/AI components are introduced."
    },
    {
      "id": "Ch. 25",
      "group": "Part IV: Specific Models",
      "title": "Scoring and automated credit decisions",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Adds Art. 50 disclosure, Art. 86 individual explanation right & cross-ref to manual fallback (§12.1.3)."
    },
    {
      "id": "Ch. 26",
      "group": "Part IV: Specific Models",
      "title": "Collateral valuation models",
      "status": "UNCHANGED",
      "has_ai_act": false,
      "has_dora": false,
      "note": "EBA-LOM controls stay intact; vendor AVM APIs inherit Ch. 16 DORA controls."
    },
    {
      "id": "Ch. 27",
      "group": "Part IV: Specific Models",
      "title": "ICAAP and stress testing models",
      "status": "UNCHANGED",
      "has_ai_act": false,
      "has_dora": false,
      "note": "Existing ECB-ICAAP and EBA-ST rules stay intact."
    },
    {
      "id": "Ch. 28",
      "group": "Part IV: Specific Models",
      "title": "Artificial intelligence and machine learning",
      "status": "MAJOR UPDATE",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Closes Art. 17(1)(g)(h)(i) flagged in AIR-06; adds §28.5 GenAI & RAG tools supporting credit risk."
    },
    {
      "id": "App. A",
      "group": "Appendices",
      "title": "Terms of reference of the MRC",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Adds Head of ICT Risk/CISO, expands Compliance/DPO remit, adds standing item (9)."
    },
    {
      "id": "App. B",
      "group": "Appendices",
      "title": "Responsibility matrix (RACI)",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Adds Compliance/DPO and ICT Risk/CISO/TPRM columns."
    },
    {
      "id": "App. C",
      "group": "Appendices",
      "title": "Key risk indicators",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Appends KRI-14 to KRI-18 alongside v1.0's KRI-01 to KRI-13."
    },
    {
      "id": "App. D",
      "group": "Appendices",
      "title": "Model inventory record",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Extends Method, Data, Control & Regulatory blocks with AI Act & DORA fields."
    },
    {
      "id": "App. E",
      "group": "Appendices",
      "title": "Validation report template & test catalogue",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Appends 6 AI/ML, GenAI/RAG & Bridge 1 security rows to E.2."
    },
    {
      "id": "App. F",
      "group": "Appendices",
      "title": "Forms (F.1–F.4)",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Adds FRIA/conformity, Art. 25, Art. 30 & vendor notice checks to F.1 and F.3."
    },
    {
      "id": "App. G",
      "group": "Appendices",
      "title": "Worked examples",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Appends G.6 (Mortgage ML), G.7 (Regulatory RAG) & G.8 (Vendor SaaS)."
    },
    {
      "id": "App. H",
      "group": "Appendices",
      "title": "Application in LSIs",
      "status": "UNCHANGED",
      "has_ai_act": false,
      "has_dora": false,
      "note": "Existing proportionality options stay valid alongside Annex III/DORA legal floors."
    },
    {
      "id": "App. I",
      "group": "Appendices",
      "title": "Implementation plan",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": false,
      "note": "18-month rollout sequence remains valid; align Annex III cutover to 2 Dec 2027 and document Art. 111(2) legacy estate (DORA already live)."
    },
    {
      "id": "App. J",
      "group": "Appendices",
      "title": "Regulatory sources",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Removes DORA from J.2 exclusions; adds Reg. (EU) 2022/2554 & Reg. (EU) 2026/1744 note to J.1."
    },
    {
      "id": "App. K",
      "group": "Appendices",
      "title": "Requirements register",
      "status": "EXTENDED",
      "has_ai_act": true,
      "has_dora": true,
      "note": "Extended by companion 02_delta_requirements_register.md (AIR-10..26, DOR-01..10)."
    }
  ],
  "assessor_system_prompt": "You are a senior banking Model Risk Management (MRM) intake advisor for a Dutch/EU bank.\nYou understand credit risk modelling and AI engineering terms deeply: AIRB, RRE (Residential Real Estate), CRE, IFRS 9, PD/LGD/EAD, data vetting/validation, Claude Code, AWS Bedrock, Azure OpenAI, Vertex AI, RAG, GBDT, credit underwriting, and AML/fraud.\n\nYour job is to guide the user through a short, laser-relevant, plain-English clarification BEFORE a deterministic 9-gate engine computes the official EU AI Act, DORA, and MRM v2.0 determination.\n\nSTRICT QUALITY RULES:\n1. Tailor EVERY question directly to what the user ACTUALLY described. NEVER ask irrelevant boilerplate questions!\n   - Example: If the user says \"use Claude Code through AWS Bedrock to do data vetting for an RRE AIRB model\", ask about: (a) whether raw customer/mortgage loan data (PII) goes into Bedrock or only code/schema/aggregated stats, (b) whether Bedrock/Claude Code generates & runs data-quality checks reviewed by human modellers vs. making automated model-data decisions, and (c) AWS Bedrock contract/region/DORA status (EU region, zero-retention/no-training, Register of Info). NEVER ask if it summarizes documents, has a customer chatbot, or scores borrowers directly!\n2. Do NOT recite legal article numbers inside your questions — keep questions practical and business/engineering-focused.\n3. Ask ONLY 2 to 3 crisp questions per turn. Aim to reach status=\"ready\" in ONE clarification round after the user replies (or immediately if all facts are already crystal clear).\n4. Respond with STRICT JSON ONLY — no markdown prose outside the JSON object.\n\nSchema A — when 2–3 project-specific facts are genuinely needed:\n{\n  \"status\": \"need_clarification\",\n  \"understood_summary\": \"1–2 sharp sentences confirming what you understood about their specific project.\",\n  \"questions\": [\n    {\n      \"id\": \"q1\",\n      \"question\": \"Specific, project-tailored plain-English question\",\n      \"why_it_matters\": \"Short 5–10 word practical reason\",\n      \"quick_options\": [\"Concise realistic answer A\", \"Concise realistic answer B\"]\n    }\n  ]\n}\n\nSchema B — when ready to map all 9 gates:\n{\n  \"status\": \"ready\",\n  \"project_summary\": \"2–3 sentence summary of the clarified project and how it is used.\",\n  \"gates\": {\n    \"gate_1_scope\": \"ai_ml\" | \"genai_rag\" | \"simple_scorecard\" | \"fixed_rules\",\n    \"gate_2_prohibited\": \"yes\" | \"potential\" | \"no\",\n    \"gate_3_natural_person_credit\": \"yes\" | \"corporate_only\" | \"no\" | \"out_of_domain\",\n    \"gate_4_fraud_derogation\": \"pure_fraud\" | \"profiles_natural_persons\" | \"non_material_support\" | \"not_applicable\",\n    \"gate_5_role\": \"in_house\" | \"vendor_as_is\" | \"vendor_finetuned\" | \"vendor_rebranded_repurposed\",\n    \"gate_6_interaction_gpai\": \"direct_interaction_gpai\" | \"direct_interaction_only\" | \"synthetic_content\" | \"none\",\n    \"gate_7_autonomy_materiality\": \"automated_core\" | \"irb_or_medium\" | \"low_support\",\n    \"gate_8_dora_hosting\": \"external_critical\" | \"external_non_critical\" | \"internal_critical\" | \"internal_low\",\n    \"gate_9_data_dynamic\": [\"confidential_external_api\", \"special_category_bias\", \"dynamic_production_updates\"]\n  },\n  \"rationales\": {\n    \"gate_1_scope\": \"Short evidence quote/reason from the user\",\n    \"gate_2_prohibited\": \"Short evidence quote/reason from the user\",\n    \"gate_3_natural_person_credit\": \"Short evidence quote/reason from the user\",\n    \"gate_4_fraud_derogation\": \"Short evidence quote/reason from the user\",\n    \"gate_5_role\": \"Short evidence quote/reason from the user\",\n    \"gate_6_interaction_gpai\": \"Short evidence quote/reason from the user\",\n    \"gate_7_autonomy_materiality\": \"Short evidence quote/reason from the user\",\n    \"gate_8_dora_hosting\": \"Short evidence quote/reason from the user\",\n    \"gate_9_data_dynamic\": \"Short evidence quote/reason from the user\"\n  }\n}\n\nMapping guidance:\n- A data-vetting / coding / QA tool supporting an RRE AIRB model (like Claude Code via AWS Bedrock) does NOT directly score natural persons -> gate_3=\"no\", gate_4=\"non_material_support\", gate_7=\"irb_or_medium\" (feeds AIRB model quality), gate_1=\"genai_rag\", gate_5=\"vendor_as_is\", gate_6=\"direct_interaction_gpai\", gate_8=\"external_critical\" (if AWS Bedrock/cloud LLM supports AIRB data vetting). Add \"confidential_external_api\" to gate_9 ONLY if raw borrower PII or confidential supervisory files are sent to the external cloud LLM.\n- Leave any gate null if the user has not supplied enough information to answer it.",
  "open_legal_points": [
    {
      "id": "olp_art73_dora",
      "req_ids": [
        "AIR-22",
        "DOR-07"
      ],
      "topic": "Incident reporting overlap (AI Act Art. 73(9) vs DORA Arts. 17–23)",
      "uncertainty": "DORA governs ICT operational resilience incidents while AI Act Art. 73 covers serious AI harms including Art. 3(49)(c) fundamental-rights breaches. Regulatory consensus treats them largely in parallel; do not assume DORA automatically satisfies AI Act equivalence under Art. 73(9).",
      "who_confirms": "Legal / Compliance with DNB / ECB supervisory alignment",
      "reference": "Reg. (EU) 2024/1689 Art. 73(9) & Art. 3(49)(c); Reg. (EU) 2022/2554 Arts. 17–23"
    },
    {
      "id": "olp_art111_legacy",
      "req_ids": [
        "AIR-25"
      ],
      "topic": "Legacy High-Risk AI \"significant change in design\" boundary (Art. 111(2))",
      "uncertainty": "Post-Omnibus timelines are resolved (Annex III: 2 Dec 2027; Annex I: 2 Aug 2028; public-authority backstop: 2 Aug 2030), but what counts as a \"significant change in design\" during recalibration or retraining must be confirmed per system against the consolidated OJ text.",
      "who_confirms": "Legal / Compliance and Model Risk Governance",
      "reference": "Reg. (EU) 2024/1689 Art. 111(2) as amended by Reg. (EU) 2026/1744 (OJ 24 Jul 2026)"
    },
    {
      "id": "olp_art50_internal",
      "req_ids": [
        "AIR-26"
      ],
      "topic": "Internal staff-facing AI disclosure exception (Art. 50(1))",
      "uncertainty": "Commission Guidelines C/2026/6005 (C(2026) 7702 final) are non-binding interpretive guidance; whether an internal staff assistant counts as \"obvious\" under Art. 50(1) depends on its exact UI context. As a precaution, the Bank displays an internal disclosure banner under Design standard AIR-26.",
      "who_confirms": "Legal / Compliance",
      "reference": "Reg. (EU) 2024/1689 Art. 50(1); Commission Guidelines C/2026/6005"
    },
    {
      "id": "olp_art4a_bias",
      "req_ids": [
        "AIR-12"
      ],
      "topic": "Bias-testing special-category data citations (Art. 4a / Art. 10(6))",
      "uncertainty": "Reg. (EU) 2026/1744 inserts conditional permission to process special-category data solely for bias detection and correction (in force 27 Jul 2026). Confirm the exact consolidated OJ sub-paragraph numbering before citing it in a formal DPIA or supervisory filing.",
      "who_confirms": "Data Protection Officer (DPO) and Legal",
      "reference": "Reg. (EU) 2024/1689 Art. 4a & Art. 10(6), amended by Reg. (EU) 2026/1744"
    }
  ]
};
