// @ts-check
(function (root) {
  'use strict';

  /** @type {PresetDefinition[]} */
  const PRESETS = [
    {
      id: 'preset_g6',
      shortLabel: 'Mortgage ML score (Example G.6)',
      badge: 'High AI Act · Mod DORA',
      badgeClass: 'badge-ai',
      text: 'In-house gradient-boosted tree (GBDT) machine learning model estimating PD and creditworthiness for retail mortgage applicants. Built and hosted internally on our own analytics platform with no external vendor API. Feeds automated credit decisions in a core retail portfolio representing 18% of credit RWEA. No prohibited practices, no customer chatbot interface, no special-category data for bias testing, and no automatic dynamic self-updating in production.'
    },
    {
      id: 'preset_g7',
      shortLabel: 'Regulatory RAG copilot (Example G.7)',
      badge: 'Lower AI Act · High DORA',
      badgeClass: 'badge-dora',
      text: 'Internal generative AI RAG assistant and copilot used by risk modellers to query CRR, EBA Guidelines, ECB Guide to Internal Models, and internal MRM policies. Users interact directly with the chatbot via an internal portal. Calls a third-party commercial LLM API (external GPAI provider) and sends confidential supervisory documents and policy drafts. Used for internal decision-support only—does not score natural persons or evaluate creditworthiness. No prohibited practices.'
    },
    {
      id: 'preset_g8',
      shortLabel: 'Vendor SaaS + fine-tuning (Example G.8)',
      badge: 'Dual Peak · Art. 25 Flip',
      badgeClass: 'badge-netnew',
      text: 'Cloud-hosted vendor SaaS AI platform for consumer and retail credit underwriting decisions in our core online origination flow (2.8% of credit RWEA, automated credit decisions). Originally bought off-the-shelf, but our data science team plans to fine-tune the vendor model on 5 years of internal arrears data and expand its intended purpose to sole proprietors. No prohibited practices and no chatbot UI.'
    },
    {
      id: 'preset_fraud',
      shortLabel: 'Payment fraud ML (Carve-out)',
      badge: '5(b) Carve-Out',
      badgeClass: 'badge-bridge',
      text: 'In-house standalone machine learning model used solely to detect financial fraud and flag suspicious card payment transactions in real time. Does not perform creditworthiness assessment or establish a credit score. Hosted internally on a critical payment platform with no customer chatbot and no prohibited practices. Medium materiality (1% to 5%).'
    },
    {
      id: 'preset_ltv',
      shortLabel: 'LTV spreadsheet (Fixed rules)',
      badge: 'Fixed-Rule Tool',
      badgeClass: 'badge-unchanged',
      text: 'Internal Excel calculator applying a fixed deterministic formula to compute Loan-to-Value (LTV = loan amount divided by latest collateral valuation). No statistical estimation, no judgement, no machine learning, no AI, and no external API or vendor dependency. Low-criticality internal spreadsheet.'
    }
  ];

  /** @type {GateDefinition[]} */
  const GATES = [
    {
      id: 'gate_1_scope',
      number: 1,
      title: 'Model / AI System Scope',
      plainTitle: 'How it produces outputs',
      question: 'How does this application produce its outputs?',
      citation: 'v1.0 §2.3.3–2.3.4 · AIA Art. 3(1) · AIR-10',
      type: 'single',
      options: [
        { value: 'ai_ml', label: 'Machine learning / advanced AI', hint: 'GBDT, neural networks, clustering, NLP, anomaly detection, or ensemble models.' },
        { value: 'genai_rag', label: 'Generative AI / LLM / RAG', hint: 'Assistants, copilots, coding agents (e.g., Claude Code), data-vetting LLMs, or policy Q&A.' },
        { value: 'simple_scorecard', label: 'Traditional statistical / scorecard', hint: 'Logistic regression, GLM, survival model, or expert-weighted scorecard.' },
        { value: 'fixed_rules', label: 'Fixed deterministic rules / calculator', hint: 'Exact formula (e.g., LTV spreadsheet) with zero estimation or inference.' }
      ]
    },
    {
      id: 'gate_2_prohibited',
      number: 2,
      title: 'Prohibited AI Screen',
      plainTitle: 'Prohibited practices check',
      question: 'Does the use case involve any EU AI Act prohibited practice?',
      citation: 'AIA Art. 5 (live Feb 2025; new bans Dec 2026) · AIR-11',
      type: 'single',
      options: [
        { value: 'no', label: 'No prohibited practices', hint: 'Confirmed clear of Article 5 red lines.' },
        { value: 'potential', label: 'Potential match — needs Legal/Compliance review', hint: 'Keyword match or conflicting statement detected; not a confirmed legal conclusion.' },
        { value: 'yes', label: 'Yes — confirmed prohibited practice', hint: 'Triggers mandatory hard stop — cannot proceed.' }
      ]
    },
    {
      id: 'gate_3_natural_person_credit',
      number: 3,
      title: 'Natural Persons & Creditworthiness',
      plainTitle: 'Credit decisions for individuals',
      question: 'Does this system evaluate the creditworthiness or establish a credit score of natural persons (retail consumers or sole proprietors)?',
      citation: 'AIA Annex III, Point 5(b) · v1.0 §28.3.1',
      type: 'single',
      options: [
        { value: 'yes', label: 'Yes — natural persons (retail / sole proprietors)', hint: 'Candidate Annex III, Point 5(b) High-Risk creditworthiness AI.' },
        { value: 'corporate_only', label: 'Corporate / legal entities only', hint: 'No natural-person credit scoring; governed primarily by prudential CRR/MRM & DORA.' },
        { value: 'no', label: 'No creditworthiness or credit scoring', hint: 'E.g., internal data-vetting / coding tool, policy RAG, or standalone fraud monitoring.' },
        { value: 'out_of_domain', label: 'Non-credit Annex III domain (HR, biometric, education, health, etc.)', hint: 'Outside this credit-MRM tool’s scope — requires a separate AI Act assessment.' }
      ]
    },
    {
      id: 'gate_4_fraud_derogation',
      number: 4,
      title: 'Fraud Carve-Out & Art. 6(3) Profiling Check',
      plainTitle: 'Fraud carve-out or profiling',
      question: 'Does the system qualify for the pure financial-fraud carve-out, or does it profile natural persons?',
      citation: 'AIA Annex III 5(b) · Art. 6(3)–(4) · v1.0 §28.3.1 · AIR-01',
      type: 'single',
      options: [
        { value: 'pure_fraud', label: 'Solely detects financial fraud', hint: 'Explicitly carved out of Annex III 5(b) — boundary must be documented.' },
        { value: 'profiles_natural_persons', label: 'Profiles natural persons (credit / scoring / risk)', hint: 'Art. 6(3) non-materiality derogation NEVER applies to profiling of natural persons.' },
        { value: 'non_material_support', label: 'Narrow preparatory / QA / admin task (no profiling)', hint: 'May document an Art. 6(3) derogation under Art. 6(4) if Annex III-listed.' },
        { value: 'not_applicable', label: 'Not applicable (neither creditworthiness nor fraud)', hint: 'e.g., internal policy RAG, coding/QA assistant, or general modelling support.' }
      ]
    },
    {
      id: 'gate_5_role',
      number: 5,
      title: 'Value-Chain Role & Art. 25 Flip',
      plainTitle: 'Who built or customised it',
      question: 'How is the system sourced, built, or customized?',
      citation: 'AIA Arts. 3, 25, 26 · v1.0 §15.2.8 · AIR-24',
      type: 'single',
      options: [
        { value: 'in_house', label: 'Built in-house by the Bank', hint: 'Bank is both Provider and Deployer.' },
        { value: 'vendor_as_is', label: 'Third-party vendor / API / cloud LLM used as intended', hint: 'Bank acts as Deployer; vendor remains Provider.' },
        { value: 'vendor_finetuned', label: 'Vendor model fine-tuned / customised on Bank data (same intended purpose)', hint: 'May trigger Art. 25(1)(b) ONLY if it constitutes a substantial modification under Art. 3(23).' },
        { value: 'vendor_rebranded_repurposed', label: 'Vendor model rebranded or intended purpose expanded into High-Risk', hint: 'Triggers Art. 25(1)(a)/(c) — flips Bank from Deployer → Provider for High-Risk AI.' }
      ]
    },
    {
      id: 'gate_6_interaction_gpai',
      number: 6,
      title: 'Transparency & GPAI Backbone',
      plainTitle: 'Direct user interaction or GPAI',
      question: 'Do humans interact directly with it, does it generate synthetic content, or does it rely on a third-party GPAI/LLM model?',
      citation: 'AIA Art. 50 (live 2 Aug 2026) · Arts. 51–55 · AIR-15 · AIR-19',
      type: 'single',
      options: [
        { value: 'direct_interaction_gpai', label: 'Direct AI interaction + third-party GPAI / LLM', hint: 'Triggers Art. 50 disclosure AND upstream GPAI documentation (Arts. 53–55).' },
        { value: 'direct_interaction_only', label: 'Direct AI interaction (no external GPAI)', hint: 'Triggers Art. 50 user disclosure (live today).' },
        { value: 'synthetic_content', label: 'Generates synthetic text, audio, image, or video', hint: 'Triggers Art. 50 machine-readable marking/labeling where applicable.' },
        { value: 'none', label: 'None of the above (back-end batch / scoring API)', hint: 'No Art. 50 interaction disclosure triggered.' }
      ]
    },
    {
      id: 'gate_7_autonomy_materiality',
      number: 7,
      title: 'Decision Autonomy & Prudential Materiality',
      plainTitle: 'Decision autonomy and materiality',
      question: 'What is the model’s role in credit decisions and its materiality?',
      citation: 'v1.0 §7.2.2–7.2.5 (Materiality & Tier overrides)',
      type: 'single',
      options: [
        { value: 'automated_core', label: 'Automated credit decisions without individual human review (or ≥5% RWEA/ECL)', hint: 'High materiality → Tier 1.' },
        { value: 'irb_or_medium', label: 'IRB / IFRS 9 / capital support or 1%–5% RWEA/ECL (human-reviewed)', hint: 'Medium materiality (IRB never below Tier 2).' },
        { value: 'low_support', label: 'Internal decision-support (<1% RWEA/ECL)', hint: 'Low prudential materiality; external LLM/High-Risk overrides still apply.' }
      ]
    },
    {
      id: 'gate_8_dora_hosting',
      number: 8,
      title: 'DORA ICT & Third-Party Dependency',
      plainTitle: 'Where it runs and vendor reliance',
      question: 'Where does the application run, and does it support a critical or important banking function?',
      citation: 'DORA Arts. 8, 28–30 (live 17 Jan 2025) · DOR-01 · DOR-06',
      type: 'single',
      options: [
        { value: 'external_critical', label: 'External SaaS / cloud ML PaaS / AWS Bedrock / LLM API (critical or important)', hint: 'High DORA exposure — Register of Info, concentration check, Art. 30 contract & exit plan.' },
        { value: 'external_non_critical', label: 'External SaaS / API (non-critical supporting tool)', hint: 'Moderate DORA exposure — standard ICT third-party oversight & Register of Info.' },
        { value: 'internal_critical', label: 'Internal Bank infrastructure (critical credit / payment function)', hint: 'Moderate DORA exposure — Art. 9 security, Art. 11 fallback & resilience testing.' },
        { value: 'internal_low', label: 'Internal Bank infrastructure (low-criticality / local tool)', hint: 'Low DORA exposure — standard internal ICT hygiene.' }
      ]
    },
    {
      id: 'gate_9_data_dynamic',
      number: 9,
      title: 'Data Sensitivity & Dynamic Updating (Check all that apply)',
      plainTitle: 'Sensitive data or live self-updates',
      question: 'Do any of these heightened risk flags apply to the data or production behavior?',
      citation: 'AIA Art. 4a (via Art. 10(6)) · DORA Art. 9 · v1.0 §7.2.5 · §28.2.3',
      type: 'multi',
      options: [
        { value: 'confidential_external_api', label: 'Confidential / supervisory / customer PII sent to an external API / cloud LLM', hint: 'Escalates DORA to HIGH — mandates zero-retention, DLP & non-training clauses.' },
        { value: 'special_category_bias', label: 'Processes special-category data solely for bias detection/correction', hint: 'Conditional permission (not obligation) under AIA Art. 4a strict safeguards [AIR-12] (live 27 Jul 2026).' },
        { value: 'dynamic_production_updates', label: 'Dynamic model updating itself automatically in production', hint: 'Triggers v1.0 §7.2.5 Tier 1 override & MRC approval (§28.2.4).' }
      ]
    }
  ];

  /** @param {MrmDiffData | null | undefined} mrmData @returns {string} */
  function getSystemPrompt(mrmData) {
    if (mrmData && typeof mrmData.assessor_system_prompt === 'string' && mrmData.assessor_system_prompt.trim()) {
      return mrmData.assessor_system_prompt;
    }
    if (typeof window !== 'undefined' && window.MRM_DIFF_DATA && typeof window.MRM_DIFF_DATA.assessor_system_prompt === 'string') {
      return window.MRM_DIFF_DATA.assessor_system_prompt;
    }
    return '';
  }

  /** @param {string} text @returns {boolean} */
  function hasCreditDecisionOrScoringSignal(text) {
    return /\b(credit\s+scor(?:e|ing)(?:\s+of\s+(?:consumers?|retail|borrowers?|applicants?|natural\s+persons?))?|creditworthiness|loan\s+approvals?|approv(?:e|ing|ed)\s+(?:or\s+reject(?:ing)?\s+)?(?:personal|consumer|retail|mortgage)\s+loans?|approv(?:e|ing)\s*\/\s*reject(?:ing)?\s+(?:applicants?|borrowers?|loans?)|automated\s+credit\s+decisions?|underwriting\s+(?:decisions?|models?|scoring)|reject(?:ing)?\s+(?:applicants?|borrowers?))\b/i.test(String(text || ''));
  }

  /** @param {string} text @returns {boolean} */
  function isDataVettingOrCodingContext(text) {
    const s = String(text || '');
    if (hasCreditDecisionOrScoringSignal(s)) return false;
    return /\b(data\s+vetting|data\s+validation|data\s+quality|code\s+(?:review|generation|assistant)|claude\s+code|coding\s+agent|python\s+scripts?|etl|pipeline\s+checks?|unit\s+tests?)\b/i.test(s);
  }

  /** @type {Record<string, Record<string, number>>} */
  const GATE_RISK_RANK = {
    gate_2_prohibited: { no: 0, potential: 1, yes: 2 },
    gate_3_natural_person_credit: { no: 0, corporate_only: 1, out_of_domain: 1, yes: 2 },
    gate_4_fraud_derogation: { not_applicable: 0, non_material_support: 0, pure_fraud: 1, profiles_natural_persons: 2 },
    gate_5_role: { vendor_as_is: 0, vendor_finetuned: 1, vendor_modified: 2, vendor_rebranded_repurposed: 2, in_house: 2 },
    gate_7_autonomy_materiality: { low_support: 0, irb_or_medium: 1, automated_core: 2 },
    gate_8_dora_hosting: { internal_low: 0, external_non_critical: 1, internal_critical: 1, external_critical: 2 }
  };

  /**
   * @param {Partial<GateAnswers>} currentAnswers
   * @param {ExtractedGates} currentExtracted
   * @param {Record<string, any>} maps
   * @param {string} label
   * @returns {{ answers: GateAnswers, extracted: ExtractedGates, conflicts: FollowUpConflict[] }}
   */
  function applyFollowUpSelection(currentAnswers, currentExtracted, maps, label) {
    const nextAnswers = /** @type {GateAnswers} */ ({ ...currentAnswers });
    /** @type {ExtractedGates} */
    const nextExtracted = { ...currentExtracted };
    /** @type {FollowUpConflict[]} */
    const conflicts = [];

    Object.entries(maps || {}).forEach(([k, val]) => {
      if (k === 'addFlags') {
        const cur = Array.isArray(nextAnswers.gate_9_data_dynamic) ? nextAnswers.gate_9_data_dynamic.slice() : [];
        val.forEach((/** @type {GateDataFlag} */ f) => { if (!cur.includes(f)) cur.push(f); });
        nextAnswers.gate_9_data_dynamic = cur;
      } else if (k === 'gate_9_clear_pii') {
        nextAnswers.gate_9_data_dynamic = (nextAnswers.gate_9_data_dynamic || []).filter((f) => f !== 'confidential_external_api');
      } else {
        const gid = /** @type {GateId} */ (k);
        const curVal = /** @type {string | null | undefined} */ (nextAnswers[gid]);
        const ranks = GATE_RISK_RANK[k];
        const wouldDowngrade = (
          ranks &&
          curVal !== null &&
          curVal !== undefined &&
          val !== null &&
          val !== undefined &&
          Object.prototype.hasOwnProperty.call(ranks, curVal) &&
          Object.prototype.hasOwnProperty.call(ranks, val) &&
          ranks[val] < ranks[curVal]
        );
        if (wouldDowngrade && typeof curVal === 'string') {
          conflicts.push({
            gateId: k,
            currentValue: curVal,
            proposedValue: String(val),
            reason: `Follow-up answer "${label}" proposes "${val}", which would lower risk from detected "${curVal}". Review and override manually if confirmed.`
          });
        } else {
          /** @type {Record<string, any>} */ (nextAnswers)[k] = val;
          nextExtracted[gid] = { value: val, inferred: false, evidence: [`Confirmed: "${label}"`] };
        }
      }
    });

    return { answers: nextAnswers, extracted: nextExtracted, conflicts };
  }

  const PROHIBITED_TERMS = [
    { label: 'social scoring', regex: /\bsocial\s+scoring\b/ig },
    { label: 'subliminal technique', regex: /\bsubliminal(?:\s+techniques?)?\b/ig },
    { label: 'emotion recognition', regex: /\bemotion\s+recognition\b/ig },
    { label: 'emotion inference', regex: /\bemotion\s+inference\b/ig },
    { label: 'biometric categorisation', regex: /\bbiometric\s+categori[sz]ation\b/ig },
    { label: 'manipulative technique', regex: /\bmanipulative\s+techniques?\b/ig },
    { label: 'exploiting vulnerabilities', regex: /\bexploit\w*\s+(?:\w+\s+)?vulnerabilit\w*\b/ig },
    { label: 'cognitive behavioural manipulation', regex: /\bcognitive\s+behavio\w*\s+manipulation\b/ig }
  ];

  /**
   * @param {string} text
   * @returns {{ value: GateProhibitedValue | null, matchedTerms: string[], negatedTerms: string[], generalDenial: boolean, evidence: string[] }}
   */
  function detectProhibitedSignals(text) {
    const s = String(text || '');
    const generalDenial = /\bno\s+prohibited(?:\s+ai)?\s+practices?\b|\bclear\s+of\s+article\s*5\b|\bno\s+art(?:icle|\.)?\s*5\b/i.test(s);
    /** @type {string[]} */
    const matchedTerms = [];
    /** @type {string[]} */
    const negatedTerms = [];

    for (const term of PROHIBITED_TERMS) {
      let m;
      term.regex.lastIndex = 0;
      while ((m = term.regex.exec(s)) !== null) {
        const prefixStart = Math.max(0, m.index - 45);
        const prefix = s.slice(prefixStart, m.index);
        // Only check negation inside the same clause (since last sentence/clause boundary)
        const clausePrefix = prefix.split(/[.;!?\n]/).pop() || '';
        const isNegated = /\b(?:no|not|never|without|excludes?|free\s+of|does\s+not\s+(?:use|perform|include|do)|doesn't\s+(?:use|perform|include|do)|do\s+not\s+(?:use|perform|include|do)|don't\s+(?:use|perform|include|do)|will\s+not\s+(?:use|perform)|won't\s+(?:use|perform))\b(?:\s+\w+){0,3}\s*$/i.test(clausePrefix);
        if (isNegated) {
          if (!negatedTerms.includes(term.label)) negatedTerms.push(term.label);
        } else if (!matchedTerms.includes(term.label)) {
          matchedTerms.push(term.label);
        }
      }
    }

    if (matchedTerms.length > 0) {
      const ev = [`Potential Art. 5 term detected (needs Legal/Compliance review): ${matchedTerms.join(', ')}`];
      if (generalDenial) {
        ev.push('Contradicts general "no prohibited practices" claim — keyword match takes priority until Legal reviews.');
      }
      return { value: 'potential', matchedTerms, negatedTerms, generalDenial, evidence: ev };
    }
    if (negatedTerms.length > 0) {
      return {
        value: 'no',
        matchedTerms,
        negatedTerms,
        generalDenial,
        evidence: [`Specific Art. 5 term(s) explicitly negated: ${negatedTerms.join(', ')}`]
      };
    }
    if (generalDenial) {
      return {
        value: 'no',
        matchedTerms,
        negatedTerms,
        generalDenial,
        evidence: ['Explicitly confirms no prohibited AI practices']
      };
    }
    return { value: null, matchedTerms, negatedTerms, generalDenial, evidence: [] };
  }

  /**
   * @param {string} text
   * @returns {{ value: number, operator: string | null, band: GateMaterialityValue, rank: number, matched: string } | null}
   */
  function parseMaterialityPercentage(text) {
    const s = String(text || '');
    const re = /([<>≤≥]=?)?\s*(\d+(?:\.\d+)?)\s*%\s*(?:of\s+(?:credit\s+|total\s+)?)?(?:rwea|ecl)\b/ig;
    /** @type {{ value: number, operator: string | null, band: GateMaterialityValue, rank: number, matched: string } | null} */
    let best = null;
    let m;
    while ((m = re.exec(s)) !== null) {
      const op = (m[1] || '').trim();
      const num = parseFloat(m[2]);
      if (Number.isNaN(num)) continue;
      /** @type {GateMaterialityValue} */
      let band;
      if ((op === '<' && num <= 1) || (op !== '>' && op !== '>=' && op !== '≥' && num < 1)) {
        band = 'low_support';
      } else if (num < 5 && op !== '>' && op !== '>=' && op !== '≥') {
        band = 'irb_or_medium';
      } else {
        band = 'automated_core';
      }
      const rank = band === 'automated_core' ? 2 : band === 'irb_or_medium' ? 1 : 0;
      if (!best || rank > best.rank) {
        best = { value: num, operator: op || null, band, rank, matched: m[0].trim() };
      }
    }
    return best;
  }

  /**
   * @param {string} text
   * @returns {string | null}
   */
  function detectOutOfDomainUseCase(text) {
    const s = String(text || '');
    const m = s.match(/\b(cv[- ]?screening|resume\s+screening|hiring|recruit(?:ment|ing)|job\s+applicants?|employee\s+(?:monitoring|promotion|evaluation|termination)|biometric\s+identif\w*|facial\s+recognition|education\s+(?:grading|admissions?)|exam\s+scoring|medical\s+diagnos\w*|clinical\s+decision|triage|law\s+enforcement|migration|asylum|border\s+control|judicial|sentencing)\b/i);
    return m ? m[0] : null;
  }

  /**
   * @param {string} rawText
   * @returns {ExtractedGates}
   */
  function extractSignals(rawText) {
    const t = String(rawText || '').trim();
    const lc = t.toLowerCase();
    /** @type {ExtractedGates} */
    const out = {};

    /**
     * @param {GateId} gateId
     * @param {any} value
     * @param {string[]} [evidence]
     */
    const record = (gateId, value, evidence) => {
      out[gateId] = { value, inferred: value !== null, evidence: evidence || [] };
    };

    if (!t) {
      GATES.forEach((g) => record(g.id, g.type === 'multi' ? [] : null, []));
      return out;
    }

    const isDevVetting = isDataVettingOrCodingContext(t);
    const tScope = t.replace(/\bno\s+(?:customer\s+)?chatbot(?:\s+ui)?\b/gi, '');
    const tRole = t.replace(/\bno\s+external\s+(?:vendor\s+)?(?:api|dependency|saas|llm)\b/gi, '');

    // Gate 1: Scope
    const hasNoAi = /\b(no\s+(?:statistical|machine\s+learning|ml|ai|estimation)|deterministic|fixed\s+(?:formula|rules?)|excel\s+calculator|spreadsheet)\b/i.test(tScope) &&
      !/\b(gbdt|neural|xgboost|lightgbm|llm|rag|chatbot|copilot|generative|claude|bedrock|openai|gemini)\b/i.test(tScope);
    if (hasNoAi) {
      record('gate_1_scope', 'fixed_rules', ['Detected fixed deterministic formula / spreadsheet (no estimation or AI)']);
    } else if (/\b(rag|llm|large\s+language|generative\s+ai|genai|copilot|chatbot|gpt|claude(?:\s+code)?|llama|gemini|bedrock|azure\s+openai|vertex\s+ai|prompt)\b/i.test(tScope)) {
      record('gate_1_scope', 'genai_rag', ['Detected GenAI / LLM / coding-agent / RAG technology']);
    } else if (/\b(machine\s+learning|gbdt|gradient[- ]boosted|xgboost|lightgbm|random\s+forest|neural\s+net|deep\s+learning|anomaly\s+detection|\bml\b|saas\s+ai\s+platform)\b/i.test(tScope)) {
      record('gate_1_scope', 'ai_ml', ['Detected ML / advanced AI technique']);
    } else if (/\b(logistic\s+regression|scorecard|\bglm\b|survival\s+model|econometric)\b/i.test(tScope)) {
      record('gate_1_scope', 'simple_scorecard', ['Detected traditional statistical / scorecard method']);
    } else {
      record('gate_1_scope', null, []);
    }

    // Gate 2: Prohibited AI
    const probSig = detectProhibitedSignals(t);
    if (probSig.value === 'potential') {
      record('gate_2_prohibited', 'potential', probSig.evidence);
    } else if (probSig.value === 'no') {
      record('gate_2_prohibited', 'no', probSig.evidence);
    } else if (hasNoAi || isDevVetting) {
      record('gate_2_prohibited', 'no', [isDevVetting ? 'Internal data-vetting / engineering workflow (no Art. 5 practice)' : 'Not an AI system']);
    } else {
      record('gate_2_prohibited', null, []);
    }

    // Gate 3: Natural persons & creditworthiness
    const negCredit = /\b(does\s+not\s+(?:score|perform\s+creditworthiness|evaluate\s+creditworthiness)|no\s+credit\s+scoring|not\s+for\s+creditworthiness|standalone\s+.*fraud)\b/i.test(t);
    const naturalPersonSignal = /\b(retail|consumers?|personal\s+loans?|mortgage\s+applicants?|retail\s+mortgage|sole\s+proprietors?|natural\s+persons?|individual\s+(?:borrowers?|applicants?|customers?)|households?)\b/i.test(t);
    const corpOnlyExplicit = /\b(corporate[- ]only|legal\s+entit(?:y|ies)\s+only|wholesale\s+only|large\s+corporates?\s+only|no\s+natural\s+persons?)\b/i.test(t);
    const corpSignal = /\b(corporates?|large\s+corporates?|legal\s+entit(?:y|ies)|wholesale|sovereigns?|banks?\s+portfolio|institutional\s+borrowers?)\b/i.test(t);
    const creditConcept = /\b(creditworthiness|credit\s+scor(?:e|ing)|underwriting|loan\s+approvals?|approv(?:e|ing|ed)\s+(?:or\s+reject(?:ing)?\s+)?(?:personal|consumer|retail|mortgage)\s+loans?|approv(?:e|ing)\s*\/\s*reject(?:ing)?\s+(?:applicants?|borrowers?)|automated\s+credit\s+decisions?)\b/i.test(t);
    const retailCredit = (naturalPersonSignal && creditConcept) || /\b(retail\s+mortgage|mortgage\s+applicants?|consumer\s+loans?|personal\s+loans?|sole\s+proprietors?)\b/i.test(t);
    const outOfDomainTerm = detectOutOfDomainUseCase(t);
    if (outOfDomainTerm && !retailCredit) {
      record('gate_3_natural_person_credit', 'out_of_domain', [`Detected non-credit domain ("${outOfDomainTerm}") outside this credit-MRM tool’s Annex III 5(b) scope`]);
    } else if (isDevVetting && !retailCredit) {
      record('gate_3_natural_person_credit', 'no', ['Data-vetting / QA tool supports model development rather than scoring retail borrowers directly']);
    } else if (corpOnlyExplicit || (corpSignal && !naturalPersonSignal)) {
      record('gate_3_natural_person_credit', 'corporate_only', ['Detected corporate / wholesale / legal-entity scope (no natural persons)']);
    } else if (negCredit) {
      record('gate_3_natural_person_credit', 'no', ['Explicitly excludes creditworthiness / credit scoring']);
    } else if (retailCredit) {
      record('gate_3_natural_person_credit', 'yes', ['Detected natural-person creditworthiness / scoring signal']);
    } else if (hasNoAi) {
      record('gate_3_natural_person_credit', 'no', ['Fixed-rule tool']);
    } else {
      record('gate_3_natural_person_credit', null, []);
    }

    // Gate 4: Fraud / Art. 6(3)
    const pureFraud = /\b(solely\s+(?:to\s+)?detect\s+(?:financial\s+)?fraud|standalone\s+.*fraud\s+detection|pure\s+fraud\s+detection)\b/i.test(t);
    const g3Val = out.gate_3_natural_person_credit ? out.gate_3_natural_person_credit.value : null;
    if (pureFraud) {
      record('gate_4_fraud_derogation', 'pure_fraud', ['Detected standalone / solely financial fraud detection']);
    } else if (isDevVetting && g3Val === 'no') {
      record('gate_4_fraud_derogation', 'non_material_support', ['Internal QA / data-vetting support (no natural-person profiling)']);
    } else if (g3Val === 'yes') {
      record('gate_4_fraud_derogation', 'profiles_natural_persons', ['Natural-person credit scoring profiles individuals (no Art. 6(3) exception)']);
    } else if (g3Val === 'no') {
      record('gate_4_fraud_derogation', 'not_applicable', ['Neither creditworthiness scoring nor standalone fraud detection']);
    } else {
      record('gate_4_fraud_derogation', null, []);
    }

    // Gate 5: Value-chain role
    const tMod = tRole.replace(/\b(?:no\s+plans?\s+to|will\s+not|won't|do\s+not|don't|does\s+not|doesn't|never|without|no|not)(?:\s+\w+){0,2}\s+(?:fine[- ]tun\w*|rebrand\w*|repurpos\w*|substantially\s+modif\w*|expand\w*\s+(?:its\s+)?intended\s+purpose)(?:\s+(?:or|and|nor)\s+(?:fine[- ]tun\w*|rebrand\w*|repurpos\w*|substantially\s+modif\w*|expand\w*\s+(?:its\s+)?intended\s+purpose))*/gi, ' ');
    const hasVendorRef = /\b(vendor|third[- ]party|saas|purchased|bought|off[- ]the[- ]shelf|bedrock|claude|openai)\b/i.test(tRole);
    const vendorRebrandRepurpose = /\b(rebrand\w*|repurpos\w*|expand\w*\s+(?:its\s+)?intended\s+purpose|put\s+(?:our|the\s+bank's)\s+name)\b/i.test(tMod) && hasVendorRef;
    const vendorFineTune = /\b(fine[- ]tun\w*|substantially\s+modif\w*)\b/i.test(tMod) && hasVendorRef;
    const vendorAsIs = /\b(vendor|third[- ]party|saas|commercial\s+llm\s+api|external\s+.*api|gpai\s+provider|off[- ]the[- ]shelf|purchased|aws\s+bedrock|bedrock|claude\s+code|azure\s+openai|vertex\s+ai)\b/i.test(tRole);
    const inHouse = /\b(in[- ]house|built\s+(?:and\s+hosted\s+)?internally|developed\s+internally)\b/i.test(tRole);
    if (vendorRebrandRepurpose) {
      record('gate_5_role', 'vendor_rebranded_repurposed', ['Detected vendor model rebranding / repurposing / intended-purpose expansion (Art. 25(1)(a)/(c) signal)']);
    } else if (vendorFineTune) {
      record('gate_5_role', 'vendor_finetuned', ['Detected vendor model fine-tuning (assess against Art. 3(23) substantial modification — not an automatic flip)']);
    } else if (inHouse && !vendorAsIs) {
      record('gate_5_role', 'in_house', ['Detected in-house Bank development']);
    } else if (vendorAsIs) {
      record('gate_5_role', 'vendor_as_is', ['Detected third-party vendor / cloud LLM platform (e.g., AWS Bedrock / SaaS / API)']);
    } else if (inHouse) {
      record('gate_5_role', 'in_house', ['Detected in-house Bank development']);
    } else {
      record('gate_5_role', null, []);
    }

    // Gate 6: Transparency & GPAI
    const noChatbot = /\bno\s+(?:customer\s+)?chatbot\b|\bno\s+chatbot\s+ui\b/i.test(t);
    const hasCloudGpai = /\b(llm\s+api|gpai|general[- ]purpose\s+ai|commercial\s+llm|foundation\s+model|aws\s+bedrock|bedrock|claude(?:\s+code)?|azure\s+openai|vertex\s+ai|gpt|llama|rag)\b/i.test(tRole);
    const hasInteraction = (/\b(chatbot|copilot|assistant|portal|users?\s+interact\s+directly|direct\w*\s+interact|claude\s+code)\b/i.test(t) && !noChatbot);
    const hasSynthetic = /\b(synthetic\s+(?:content|media|audio|image|video)|watermark\w*|deepfake)\b/i.test(t);
    if (hasInteraction && hasCloudGpai) {
      record('gate_6_interaction_gpai', 'direct_interaction_gpai', ['Detected direct staff/developer interaction with third-party GPAI/LLM']);
    } else if (hasInteraction) {
      record('gate_6_interaction_gpai', 'direct_interaction_only', ['Detected direct AI interaction (Art. 50)']);
    } else if (hasSynthetic) {
      record('gate_6_interaction_gpai', 'synthetic_content', ['Detected synthetic content generation (Art. 50)']);
    } else if (noChatbot || hasNoAi) {
      record('gate_6_interaction_gpai', 'none', ['Explicitly no chatbot / direct interaction UI']);
    } else {
      record('gate_6_interaction_gpai', null, []);
    }

    // Gate 7: Autonomy & materiality
    const pctInfo = parseMaterialityPercentage(t);
    const autoCore = /\b(automated\s+credit\s+decisions?|without\s+(?:individual\s+)?human\s+review|core\s+online\s+origination|core\s+retail\s+portfolio)\b/i.test(t) ||
      (pctInfo !== null && pctInfo.band === 'automated_core');
    const irbOrMed = /\b(airb|irb|rre|cre|ifrs\s*9|medium\s+materiality|1%\s*(?:to|–|-)\s*5%)\b/i.test(t) ||
      (pctInfo !== null && pctInfo.band === 'irb_or_medium');
    const lowSupport = /\b(internal\s+decision[- ]support|productivity\s+tool|policy\s+q&a|low[- ]criticality)\b/i.test(t) ||
      (pctInfo !== null && pctInfo.band === 'low_support');
    if (autoCore) {
      record('gate_7_autonomy_materiality', 'automated_core', [
        pctInfo && pctInfo.band === 'automated_core'
          ? `Detected high materiality (${pctInfo.matched})`
          : 'Detected automated credit decisioning / core portfolio'
      ]);
    } else if (irbOrMed) {
      record('gate_7_autonomy_materiality', 'irb_or_medium', [
        pctInfo && pctInfo.band === 'irb_or_medium'
          ? `Detected medium materiality (${pctInfo.matched})`
          : 'Detected AIRB / IRB / RRE / IFRS 9 context'
      ]);
    } else if (lowSupport) {
      record('gate_7_autonomy_materiality', 'low_support', [
        pctInfo && pctInfo.band === 'low_support'
          ? `Detected low prudential materiality (${pctInfo.matched})`
          : 'Detected internal decision-support / low prudential materiality'
      ]);
    } else {
      record('gate_7_autonomy_materiality', null, []);
    }

    // Gate 8: DORA hosting
    const extApi = /\b(external\s+(?:vendor\s+|commercial\s+)?(?:llm\s+)?api|cloud[- ]hosted|vendor\s+saas|saas\s+ai|hyperscaler|external\s+ml\s+paas|commercial\s+llm|aws\s+bedrock|bedrock|azure\s+openai|vertex\s+ai)\b/i.test(tRole);
    const noExt = /\bno\s+external\s+(?:vendor\s+)?(?:api|dependency)\b|\bhosted\s+internally\b|\binternal\s+excel\b/i.test(t);
    const lowCrit = /\b(low[- ]criticality|local\s+tool|excel\s+calculator|spreadsheet)\b/i.test(t);
    const critFn = /\b(critical|core\s+(?:retail|online|payment)|supervisory\s+documents?|credit\s+underwriting|mortgage|payment\s+platform|airb|irb|rre)\b/i.test(t);
    if (extApi && critFn) {
      record('gate_8_dora_hosting', 'external_critical', ['Detected external cloud LLM / SaaS supporting AIRB / critical credit function']);
    } else if (extApi) {
      record('gate_8_dora_hosting', 'external_non_critical', ['Detected external vendor / API hosting']);
    } else if (noExt && lowCrit) {
      record('gate_8_dora_hosting', 'internal_low', ['Detected internal low-criticality tool']);
    } else if (noExt || (critFn && !extApi && lc.includes('internal'))) {
      record('gate_8_dora_hosting', 'internal_critical', ['Detected internal hosting supporting a critical function']);
    } else {
      record('gate_8_dora_hosting', null, []);
    }

    // Gate 9: Data sensitivity flags
    const flags = [];
    const ev9 = [];
    if (/\b(confidential\s+supervisory|supervisory\s+documents?|policy\s+drafts?|customer\s+pii|raw\s+loan|mortgage\s+data)\b/i.test(t) && extApi) {
      flags.push('confidential_external_api');
      ev9.push('Confidential / supervisory / customer data sent to external cloud/API');
    }
    if (/\b(special[- ]category|sensitive\s+data\s+.*bias)\b/i.test(t) && !/\bno\s+special[- ]category\b/i.test(t)) {
      flags.push('special_category_bias');
      ev9.push('Special-category data for bias testing');
    }
    if (/\b(dynamic\s+self[- ]updating|updates?\s+itself\s+(?:automatically|in\s+production)|online\s+learning\s+in\s+production)\b/i.test(t) && !/\bno\s+(?:automatic\s+)?dynamic\b/i.test(t)) {
      flags.push('dynamic_production_updates');
      ev9.push('Dynamic self-updating model in production');
    }
    record('gate_9_data_dynamic', flags, ev9);

    return out;
  }

  /** @param {unknown} val @returns {boolean} */
  function isGateUnset(val) {
    return val === null || val === undefined || val === '' || val === 'unknown';
  }

  /** @param {Partial<GateAnswers> | null | undefined} answers @returns {GateId[]} */
  function getRelevantGates(answers) {
    const a = answers || {};
    if (a.gate_2_prohibited === 'yes' || a.gate_2_prohibited === 'potential') {
      return ['gate_1_scope', 'gate_2_prohibited', 'gate_8_dora_hosting'];
    }
    if (a.gate_1_scope === 'fixed_rules') {
      return ['gate_1_scope', 'gate_2_prohibited', 'gate_8_dora_hosting'];
    }
    if (a.gate_3_natural_person_credit === 'out_of_domain') {
      return ['gate_1_scope', 'gate_2_prohibited', 'gate_3_natural_person_credit', 'gate_8_dora_hosting'];
    }
    /** @type {GateId[]} */
    const list = ['gate_1_scope', 'gate_2_prohibited', 'gate_3_natural_person_credit'];
    if (a.gate_3_natural_person_credit !== 'corporate_only') {
      list.push('gate_4_fraud_derogation');
    }
    list.push('gate_5_role', 'gate_6_interaction_gpai', 'gate_7_autonomy_materiality', 'gate_8_dora_hosting', 'gate_9_data_dynamic');
    return list;
  }

  /** @param {Partial<GateAnswers> | null | undefined} answers @returns {GateId[]} */
  function getMissingRelevantGates(answers) {
    const a = answers || {};
    return getRelevantGates(a).filter((gid) => {
      const g = GATES.find((x) => x.id === gid);
      if (!g || g.type === 'multi') return false;
      return isGateUnset(a[gid]);
    });
  }

  /**
   * Context-aware offline fallback questions (only used when no live CLI/API LLM is connected).
   * @param {Partial<GateAnswers>} answers
   * @param {string} rawText
   * @returns {OfflineQuestion[]}
   */
  function buildPlainEnglishQuestions(answers, rawText) {
    const t = String(rawText || '');
    const isDevVetting = isDataVettingOrCodingContext(t);
    /** @type {OfflineQuestion[]} */
    const qs = [];

    if (isDevVetting) {
      qs.push({
        id: 'q_vetting_data',
        title: '1. What data actually reaches the external AI / cloud LLM?',
        subtitle: 'Data-vetting on AIRB / RRE portfolios carries different DORA & confidentiality risk depending on what leaves the data warehouse.',
        options: [
          {
            id: 'schema_code_only',
            label: 'Code, schemas, and aggregated checks only (no raw customer/loan PII)',
            hint: 'Human modellers run the generated vetting scripts inside the Bank warehouse.',
            maps: { gate_9_clear_pii: true }
          },
          {
            id: 'raw_pii_to_cloud',
            label: 'Raw loan / borrower records or confidential credit files sent into the LLM',
            hint: 'Escalates DORA to HIGH — triggers statutory Art. 30(2)/(3) & Bank-standard DOR-10 (zero-retention, no-training, EU residency preference).',
            maps: { addFlags: ['confidential_external_api'], gate_8_dora_hosting: 'external_critical' }
          }
        ]
      });
      qs.push({
        id: 'q_vetting_autonomy',
        title: '2. How are the data-vetting outputs used before feeding the model?',
        subtitle: 'Confirms this stays an engineering QA assistant rather than directly altering AIRB estimates or retail decisions.',
        options: [
          {
            id: 'human_qa_only',
            label: 'Modellers review every script/finding before any AIRB data change',
            hint: 'Standard QA/engineering workflow; not directly scoring borrowers.',
            maps: { gate_3_natural_person_credit: 'no', gate_4_fraud_derogation: 'non_material_support', gate_7_autonomy_materiality: answers.gate_7_autonomy_materiality || 'irb_or_medium' }
          },
          {
            id: 'auto_modifies_data',
            label: 'Automatically modifies/cleanses production AIRB inputs without human review',
            hint: 'Higher operational/model-risk tier — affects regulatory capital inputs.',
            maps: { gate_3_natural_person_credit: 'no', gate_7_autonomy_materiality: 'automated_core' }
          }
        ]
      });
      qs.forEach((q) => {
      if (!q.options.some((o) => o.id === 'dont_know')) {
        /** @type {Record<string, any>} */
        const nullMap = {};
        q.options.forEach((o) => {
          Object.keys(o.maps || {}).forEach((k) => {
            if (k.startsWith('gate_') && k !== 'gate_9_clear_pii') nullMap[k] = null;
          });
        });
        q.options.push({
          id: 'dont_know',
          label: "Don't know / not yet decided",
          hint: 'Leaves affected compliance gates as unknown (UNDETERMINED) until confirmed.',
          maps: nullMap
        });
      }
    });

    return qs;
    }

    // Generic short-description questions (credit/RAG/other)
    if (!answers.gate_3_natural_person_credit || !answers.gate_7_autonomy_materiality) {
      qs.push({
        id: 'q_credit_impact',
        title: '1. How does this tool affect customers and credit decisions?',
        subtitle: 'Separates internal support tools, fraud filters, and retail credit scoring.',
        options: [
          { id: 'auto_retail_credit', label: 'Scores or approves/rejects individual retail borrowers automatically', hint: 'Online mortgage or consumer loan underwriting.', maps: { gate_3_natural_person_credit: 'yes', gate_4_fraud_derogation: 'profiles_natural_persons', gate_7_autonomy_materiality: 'automated_core' } },
          { id: 'assist_staff', label: 'Assists internal staff only (no score or credit decision)', hint: 'Internal advisor copilot, policy Q&A, or analysis helper.', maps: { gate_3_natural_person_credit: 'no', gate_4_fraud_derogation: 'non_material_support', gate_7_autonomy_materiality: 'low_support' } },
          { id: 'retail_irb_medium', label: 'Feeds IRB / IFRS 9 / capital parameters (human-reviewed)', hint: 'Medium-to-high prudential materiality.', maps: { gate_3_natural_person_credit: 'yes', gate_4_fraud_derogation: 'profiles_natural_persons', gate_7_autonomy_materiality: 'irb_or_medium' } },
          { id: 'corporate_only', label: 'Corporate / legal entities only', hint: 'No retail consumers or sole proprietors.', maps: { gate_3_natural_person_credit: 'corporate_only', gate_7_autonomy_materiality: 'irb_or_medium' } },
          { id: 'pure_fraud', label: 'Detects financial fraud only', hint: 'Carved out from Annex III creditworthiness.', maps: { gate_3_natural_person_credit: 'no', gate_4_fraud_derogation: 'pure_fraud', gate_7_autonomy_materiality: 'irb_or_medium' } }
        ]
      });
    }

    if (!answers.gate_5_role || !answers.gate_8_dora_hosting) {
      qs.push({
        id: 'q_sourcing',
        title: `${qs.length + 1}. Who builds it, and where will it run?`,
        subtitle: 'Identifies Bank vs. vendor ownership and external cloud / LLM API exposure.',
        options: [
          { id: 'inhouse_internal', label: 'Built in-house on Bank infrastructure', hint: 'No external SaaS or commercial LLM API.', maps: { gate_5_role: 'in_house', gate_8_dora_hosting: 'internal_critical' } },
          { id: 'external_api_as_is', label: 'External cloud LLM / SaaS used as provided', hint: 'e.g., AWS Bedrock, OpenAI, Gemini, or vendor SaaS.', maps: { gate_5_role: 'vendor_as_is', gate_8_dora_hosting: 'external_critical' } },
          { id: 'vendor_finetuned', label: 'Vendor model fine-tuned on Bank data (same intended purpose)', hint: 'May trigger Art. 25(1)(b) if it is a substantial modification under Art. 3(23).', maps: { gate_5_role: 'vendor_finetuned', gate_8_dora_hosting: 'external_critical' } },
          { id: 'vendor_repurposed', label: 'Vendor model rebranded or intended purpose expanded into High-Risk', hint: 'Triggers Art. 25(1)(a)/(c) Provider role-flip for High-Risk AI.', maps: { gate_5_role: 'vendor_rebranded_repurposed', gate_8_dora_hosting: 'external_critical' } }
        ]
      });
    }

    if (!answers.gate_1_scope || !answers.gate_6_interaction_gpai) {
      qs.push({
        id: 'q_interaction',
        title: `${qs.length + 1}. What technology powers it, and do users interact directly?`,
        subtitle: 'Checks AI scope and direct-interaction transparency obligations.',
        options: [
          { id: 'chat_external_llm', label: 'Interactive LLM / GenAI / coding tool via external provider', hint: 'Staff or customers prompt it directly.', maps: { gate_1_scope: 'genai_rag', gate_6_interaction_gpai: 'direct_interaction_gpai' } },
          { id: 'backend_ml', label: 'Back-end ML / statistical pipeline (no prompt UI)', hint: 'Feeds scoring, dashboards, or risk models.', maps: { gate_1_scope: answers.gate_1_scope || 'ai_ml', gate_6_interaction_gpai: 'none' } },
          { id: 'fixed_formula', label: 'Fixed deterministic formula / Excel calculator', hint: 'No AI, no estimation.', maps: { gate_1_scope: 'fixed_rules', gate_6_interaction_gpai: 'none' } }
        ]
      });
    }

    if (!answers.gate_2_prohibited) {
      qs.push({
        id: 'q_safety_data',
        title: `${qs.length + 1}. Red-line & sensitive-data check`,
        subtitle: 'Rules out prohibited practices and checks external data sensitivity.',
        options: [
          { id: 'clean_internal', label: 'No prohibited practices — no raw customer PII sent externally', hint: 'Standard internal data boundary.', maps: { gate_2_prohibited: 'no', addFlags: [] } },
          { id: 'clean_external_pii', label: 'No prohibited practices — customer PII / credit files sent to external API', hint: 'Triggers strict DLP & zero-retention controls.', maps: { gate_2_prohibited: 'no', addFlags: ['confidential_external_api'] } },
          { id: 'prohibited_risk', label: 'Might involve manipulation, social scoring, or emotion inference', hint: 'Requires immediate compliance escalation.', maps: { gate_2_prohibited: 'yes', addFlags: [] } }
        ]
      });
    }

    qs.forEach((q) => {
      if (!q.options.some((o) => o.id === 'dont_know')) {
        /** @type {Record<string, any>} */
        const nullMap = {};
        q.options.forEach((o) => {
          Object.keys(o.maps || {}).forEach((k) => {
            if (k.startsWith('gate_') && k !== 'gate_9_clear_pii') nullMap[k] = null;
          });
        });
        q.options.push({
          id: 'dont_know',
          label: "Don't know / not yet decided",
          hint: 'Leaves affected compliance gates as unknown (UNDETERMINED) until confirmed.',
          maps: nullMap
        });
      }
    });

    return qs;
  }

  /**
   * @param {string} description
   * @param {LlmHistoryMessage[] | null | undefined} history
   * @param {MrmDiffData | null | undefined} mrmData
   * @returns {string}
   */
  function buildSubscriptionPrompt(description, history, mrmData) {
    const turns = Array.isArray(history) ? history : [];
    const lines = [
      getSystemPrompt(mrmData),
      '',
      '---',
      'PROJECT DESCRIPTION FROM USER:',
      String(description || '').trim() || '(no description provided)'
    ];
    if (turns.length > 0) {
      lines.push('', 'CONVERSATION HISTORY:');
      turns.forEach((m) => lines.push(`${m.role === 'assistant' ? 'ASSISTANT' : 'USER'}: ${m.content}`));
    }
    lines.push('', 'Return ONLY the JSON object (Schema A or Schema B).');
    return lines.join('\n');
  }

  /**
   * @param {string} rawText
   * @returns {LlmParseResult}
   */
  function parseLlmJson(rawText) {
    const txt = String(rawText || '').trim();
    if (!txt) return { ok: false, error: 'Empty response from assistant.' };

    let cleaned = txt.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace < 0 || lastBrace <= firstBrace) {
      return { ok: false, error: 'Assistant did not return a JSON object.' };
    }
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);

    let obj;
    try {
      obj = JSON.parse(cleaned);
    } catch (err) {
      return { ok: false, error: `Invalid JSON syntax: ${err instanceof Error ? err.message : String(err)}` };
    }

    if (!obj || (obj.status !== 'need_clarification' && obj.status !== 'ready')) {
      return { ok: false, error: 'JSON must include "status": "need_clarification" or "ready".' };
    }

    if (obj.status === 'need_clarification') {
      if (!Array.isArray(obj.questions) || obj.questions.length === 0) {
        return { ok: false, error: 'need_clarification requires a non-empty questions array.' };
      }
      return { ok: true, payload: obj };
    }

    if (!obj.gates || typeof obj.gates !== 'object') {
      return { ok: false, error: 'ready response requires a gates object.' };
    }
    /** @type {Record<string, any>} */
    const normalizedGates = {};
    for (const g of GATES) {
      const val = obj.gates[g.id];
      const allowed = new Set(g.options.map((o) => o.value));
      if (g.type === 'multi') {
        normalizedGates[g.id] = Array.isArray(val) ? val.filter((x) => allowed.has(x)) : [];
      } else {
        normalizedGates[g.id] = (val && allowed.has(val)) ? val : null;
      }
    }
      return {
        ok: true,
        payload: {
          status: 'ready',
          project_summary: String(obj.project_summary || ''),
          gates: /** @type {Partial<GateAnswers>} */ (normalizedGates),
          missingGates: getMissingRelevantGates(/** @type {Partial<GateAnswers>} */ (normalizedGates)),
          rationales: (obj.rationales && typeof obj.rationales === 'object') ? obj.rationales : {}
        }
      };
  }

  /**
   * @template T
   * @param {T[]} arr
   * @param {T[]} items
   */
  function addUnique(arr, items) {
    items.forEach((it) => { if (it && !arr.includes(it)) arr.push(it); });
  }

  /**
   * @param {Partial<GateAnswers> | null | undefined} answers
   * @param {MrmDiffData | null | undefined} mrmData
   * @returns {EvaluationVerdict}
   */
  function evaluateUseCase(answers, mrmData) {
    const a = answers || {};
    const scope = isGateUnset(a.gate_1_scope) ? null : a.gate_1_scope;
    const prohibited = isGateUnset(a.gate_2_prohibited) ? null : a.gate_2_prohibited;
    const natCredit = isGateUnset(a.gate_3_natural_person_credit) ? null : a.gate_3_natural_person_credit;
    const fraudGate = isGateUnset(a.gate_4_fraud_derogation) ? null : a.gate_4_fraud_derogation;
    const roleAns = isGateUnset(a.gate_5_role) ? null : a.gate_5_role;
    const gpaiAns = isGateUnset(a.gate_6_interaction_gpai) ? null : a.gate_6_interaction_gpai;
    const matAns = isGateUnset(a.gate_7_autonomy_materiality) ? null : a.gate_7_autonomy_materiality;
    const doraAns = isGateUnset(a.gate_8_dora_hosting) ? null : a.gate_8_dora_hosting;
    const flags = Array.isArray(a.gate_9_data_dynamic) ? a.gate_9_data_dynamic : [];

    const missingGates = getMissingRelevantGates(a);
    const isComplete = missingGates.length === 0;

    /** @type {string[]} */
    const reqIds = [];
    /** @type {BridgeId[]} */
    const bridgeIds = [];
    /** @type {string[]} */
    const kriIds = [];
    /** @type {VerdictWarning[]} */
    const warnings = [];
    /** @type {string[]} */
    const ruleTrace = [];
    /** @type {string[]} */
    const liveToday = [];
    /** @type {string[]} */
    const dueDec2027 = [];

    /** @type {EvaluationVerdict['doraLevel']} */
    let doraLevel = 'UNDETERMINED';
    if (doraAns === 'external_critical' || flags.includes('confidential_external_api')) {
      doraLevel = 'HIGH';
      ruleTrace.push('Gate 8/9: External SaaS / cloud LLM API with critical function or confidential data → DORA HIGH.');
    } else if (doraAns === 'external_non_critical' || doraAns === 'internal_critical') {
      doraLevel = 'MODERATE';
      ruleTrace.push(`Gate 8: ${doraAns === 'external_non_critical' ? 'Non-critical external vendor/API' : 'Internal critical function'} → DORA MODERATE.`);
    } else if (doraAns === 'internal_low') {
      doraLevel = 'LOW';
      ruleTrace.push('Gate 8: Internal low-criticality tool → DORA LOW.');
    } else {
      doraLevel = 'UNDETERMINED';
      ruleTrace.push('Gate 8: Unanswered — DORA exposure cannot be determined.');
    }

    if (prohibited === 'yes') {
      ruleTrace.push('Gate 2: Confirmed Article 5 prohibited AI practice → HARD STOP.');
      if (scope === 'fixed_rules') {
        warnings.push({
          severity: 'critical',
          title: 'Contradiction: Fixed-Rule Scope Flagged With Prohibited AI Practice',
          detail: 'Gate 1 says "fixed deterministic rules" (§2.3.3) while Gate 2 indicates a prohibited AI practice (Art. 5). The prohibited-practice flag is NOT discarded — escalate to Legal/Compliance immediately to resolve the contradiction.',
          citation: 'AIA Art. 5 · v1.0 §2.3.3 · v2.0 §2.3.6'
        });
      }
      warnings.push({
        severity: 'critical',
        title: 'HARD STOP — Prohibited AI Practice (Article 5)',
        detail: 'No model, AI system, or credit-supporting tool may be designed, procured, or deployed if it involves a prohibited practice. Temporary approval (§11.4.1) cannot bypass Article 5.',
        citation: 'AIA Art. 5 · v2.0 §2.3.6 · §11.4.1 · [AIR-11]'
      });
      return {
        aiActTier: 'PROHIBITED',
        aiActLevel: 'PROHIBITED',
        aiActRole: 'Blocked (Art. 5)',
        art25Flip: false,
        doraLevel,
        mrmTier: 'BLOCKED',
        quadrant: 'BLOCKED',
        isComplete,
        missingGates,
        deadlines: {
          liveToday: ['AIA Art. 5 Prohibition (live since 2 Feb 2025; new bans 2 Dec 2026) — Escalate to Legal/Compliance immediately'],
          dueDec2027: []
        },
        warnings,
        triggeredReqIds: ['AIR-11'],
        triggeredBridgeIds: [],
        triggeredKriIds: [],
        triggeredTestTypes: 'none',
        ruleTrace
      };
    }

    if (prohibited === 'potential') {
      ruleTrace.push('Gate 2: Potential Article 5 term detected (not a confirmed legal conclusion) → route to Legal/Compliance review.');
      if (scope === 'fixed_rules') {
        warnings.push({
          severity: 'warning',
          title: 'Contradiction: Fixed-Rule Scope With Potential Article 5 Match',
          detail: 'Gate 1 says "fixed deterministic rules" (§2.3.3) while Gate 2 flagged a potential Article 5 practice. The Art. 5 flag takes priority and is NOT discarded — Legal/Compliance must verify scope and applicability.',
          citation: 'AIA Art. 5 · v1.0 §2.3.3 · [AIR-11]'
        });
      }
      warnings.push({
        severity: 'warning',
        title: 'Legal/Compliance Review Required — Potential Article 5 Match',
        detail: 'A keyword match is not a legal conclusion, but takes priority over general denials and low-risk defaults. Do not deploy until Legal/Compliance clears Article 5.',
        citation: 'AIA Art. 5 · v2.0 §2.3.6 · [AIR-11]'
      });
      return {
        aiActTier: 'NEEDS LEGAL REVIEW (Potential Art. 5)',
        aiActLevel: 'REVIEW_REQUIRED',
        aiActRole: 'Legal/Compliance Review Required',
        art25Flip: false,
        doraLevel,
        mrmTier: 'ON HOLD (Art. 5 Review)',
        quadrant: 'BLOCKED',
        isComplete,
        missingGates,
        deadlines: {
          liveToday: ['AIA Art. 5 screening review required before design/deployment (live since 2 Feb 2025; new bans 2 Dec 2026)'],
          dueDec2027: []
        },
        warnings,
        triggeredReqIds: ['AIR-11'],
        triggeredBridgeIds: [],
        triggeredKriIds: [],
        triggeredTestTypes: 'none',
        ruleTrace
      };
    }

    if (scope === 'fixed_rules') {
      ruleTrace.push('Gate 1: Fixed deterministic rules without estimation/AI → Out of AI Act & MRM validation scope (v1.0 §2.3.3).');
      if (doraLevel === 'HIGH' || doraLevel === 'MODERATE') {
        addUnique(reqIds, ['DOR-01']);
        addUnique(liveToday, ['DORA Register of Information & ICT asset tagging (live 17 Jan 2025)']);
      }
      if (doraAns === 'external_non_critical') {
        addUnique(reqIds, ['DOR-09']);
        addUnique(bridgeIds, ['bridge_2']);
        addUnique(liveToday, ['DORA Art. 30(2) baseline ICT contractual terms (live 17 Jan 2025)']);
      }
      if (doraLevel === 'HIGH') {
        addUnique(reqIds, ['DOR-09', 'DOR-06', 'DOR-07']);
        addUnique(kriIds, ['KRI-17', 'KRI-18']);
        addUnique(bridgeIds, ['bridge_2', 'bridge_3']);
        addUnique(liveToday, ['DORA Art. 30(2)/(3) contractual clauses & exit plan (live 17 Jan 2025)']);
      }
      warnings.push({
        severity: 'info',
        title: 'Record in separate EUC / fixed-rule tool register (v1.0 §2.3.3)',
        detail: 'Tools applying fixed rules without estimation or judgement are not validated as models, but still need an owner and basic access, change, and accuracy controls.',
        citation: 'v1.0 §2.3.3 [DEF-04]'
      });
      return {
        aiActTier: 'OUT OF AI SCOPE (§2.3.3)',
        aiActLevel: 'NONE',
        aiActRole: 'N/A',
        art25Flip: false,
        doraLevel,
        mrmTier: 'Fixed-Rule Tool (§2.3.3)',
        quadrant: 'OOS',
        isComplete,
        missingGates,
        deadlines: { liveToday, dueDec2027 },
        warnings,
        triggeredReqIds: reqIds,
        triggeredBridgeIds: bridgeIds,
        triggeredKriIds: kriIds,
        triggeredTestTypes: 'none',
        ruleTrace
      };
    }

    if (natCredit === 'out_of_domain') {
      ruleTrace.push('Gate 3: Non-credit domain (e.g., HR/recruitment, biometric, education, medical, justice) → outside this credit-MRM tool’s scope.');
      warnings.push({
        severity: 'warning',
        title: "Outside This Tool's Scope — Separate AI Act Assessment Required",
        detail: 'This tool only evaluates Annex III Point 5(b) (creditworthiness of natural persons) and credit-supporting MRM/DORA obligations. Non-credit domains such as recruitment/CV screening (Annex III Point 4), biometrics, education, medical, or law enforcement require a separate AI Act classification.',
        citation: 'AIA Annex III (Points 1–8) · Scope: Credit Risk MRM (Option A)'
      });
      return {
        aiActTier: "OUTSIDE THIS TOOL'S SCOPE — Needs Separate Assessment",
        aiActLevel: 'OUT_OF_DOMAIN',
        aiActRole: 'Separate Assessment Required',
        art25Flip: false,
        doraLevel,
        mrmTier: 'Separate Assessment Required',
        quadrant: 'OOS',
        isComplete,
        missingGates,
        deadlines: { liveToday, dueDec2027 },
        warnings,
        triggeredReqIds: reqIds,
        triggeredBridgeIds: bridgeIds,
        triggeredKriIds: kriIds,
        triggeredTestTypes: 'none',
        ruleTrace
      };
    }

    if (scope !== null && prohibited === 'no') {
      addUnique(reqIds, ['AIR-10', 'AIR-11', 'SKL-05']);
      addUnique(liveToday, [
        'AIA Art. 4 measures supporting AI literacy for staff operating/overseeing system — no guaranteed individual level required (live 2 Feb 2025; amended by Reg. (EU) 2026/1744)',
        'AIA Art. 5 prohibited-AI screening logged at initiation (live 2 Feb 2025)'
      ]);
    } else if (prohibited === null) {
      ruleTrace.push('Gate 2: Unanswered — prohibited AI screening (Art. 5) is incomplete.');
    }

    let aiActTier = 'UNDETERMINED';
    /** @type {EvaluationVerdict['aiActLevel']} */
    let aiActLevel = 'UNDETERMINED';
    let isHighRisk = false;

    if (scope === null) {
      ruleTrace.push('Gate 1: Unanswered — AI system / model scope cannot be determined.');
    } else if (natCredit === 'yes') {
      if (fraudGate === 'pure_fraud') {
        aiActTier = 'CARVED OUT (Pure Fraud — 5(b))';
        aiActLevel = 'LOWER';
        ruleTrace.push('Gate 3/4: Used solely to detect financial fraud → explicitly carved out of Annex III Point 5(b).');
        addUnique(reqIds, ['AIR-01']);
        warnings.push({
          severity: 'warning',
          title: 'Document the Pure Fraud Carve-Out Boundary',
          detail: 'Annex III Point 5(b) excludes AI systems used solely for detecting financial fraud. If fraud signals are later reused in creditworthiness or limit decisions, the system flips into High-Risk scope.',
          citation: 'AIA Annex III 5(b) · Art. 6(4) · [AIR-01]'
        });
      } else if (fraudGate === 'non_material_support') {
        aiActTier = 'Not High-Risk under Annex III 5(b) — Art. 6(3) Derogation (other areas not assessed)';
        aiActLevel = 'LOWER';
        addUnique(reqIds, ['AIR-01']);
        ruleTrace.push('Gate 4: Narrow non-profiling preparatory task → document Art. 6(3) derogation under Art. 6(4) prior to use.');
        warnings.push({
          severity: 'warning',
          title: 'Pre-Deployment Art. 6(4) Documentation Required',
          detail: 'Whenever an Annex III-listed system is claimed not to be high-risk under Art. 6(3), the assessment must be documented before the system is put into service.',
          citation: 'AIA Art. 6(3)–(4) · v1.0 §28.4.2 [AIR-01]'
        });
      } else if (fraudGate === null) {
        ruleTrace.push('Gate 4: Unanswered — fraud carve-out / profiling check required to classify Annex III 5(b).');
      } else if (scope === 'simple_scorecard') {
        isHighRisk = true;
        aiActTier = 'HIGH-RISK CANDIDATE (§28.3.2 Legal Opinion)';
        aiActLevel = 'HIGH';
        ruleTrace.push('Gate 1/3: Simple statistical scorecard for natural-person credit → High-Risk candidate pending Legal Art. 3(1) opinion (v1.0 §28.3.2).');
        warnings.push({
          severity: 'warning',
          title: 'Legal Opinion Needed on Simple Statistical Scorecards (§28.3.2)',
          detail: 'Whether a logistic regression scorecard qualifies as an AI system under Art. 3(1) is a legal determination. Until Legal records its opinion, retail scoring/IRB models are treated as High-Risk candidates.',
          citation: 'v1.0 §28.3.2 · AIA Art. 3(1)'
        });
      } else {
        isHighRisk = true;
        aiActTier = 'HIGH-RISK (Annex III 5(b))';
        aiActLevel = 'HIGH';
        ruleTrace.push('Gate 3/4: Evaluates creditworthiness / credit score of natural persons (non-fraud, profiling) → HIGH-RISK Annex III 5(b).');
      }
    } else if (fraudGate === 'pure_fraud') {
      aiActTier = 'CARVED OUT (Pure Fraud — 5(b))';
      aiActLevel = 'LOWER';
      addUnique(reqIds, ['AIR-01']);
      ruleTrace.push('Gate 4: Standalone financial fraud detection → carved out of Annex III 5(b).');
      warnings.push({
        severity: 'warning',
        title: 'Pure Fraud Carve-Out — Keep System Boundaries Isolated',
        detail: 'Pure fraud detection is explicitly excluded from Annex III Point 5(b). Ensure fraud scores are not silently repurposed into credit underwriting or credit-limit decisions.',
        citation: 'AIA Annex III 5(b) · [AIR-01]'
      });
    } else if (natCredit === 'corporate_only') {
      aiActTier = 'Not High-Risk under Annex III 5(b) — Corporate Only (other Annex III areas not assessed)';
      aiActLevel = 'LOWER';
      ruleTrace.push('Gate 3: Corporate / legal entities only → outside Annex III 5(b) (natural persons). Prudential CRR/RTS-AM controls govern.');
      warnings.push({
        severity: 'info',
        title: 'Corporate-Only Portfolio — Outside Annex III 5(b)',
        detail: 'Annex III Point 5(b) covers creditworthiness of natural persons (including sole proprietors in NL/EU practice). Keep monitoring if sole proprietors or personal guarantees enter the portfolio.',
        citation: 'AIA Annex III 5(b) · v1.0 §23 / §28.3.1'
      });
    } else if (natCredit === null) {
      ruleTrace.push('Gate 3: Unanswered — natural-person creditworthiness scope cannot be determined.');
    } else if (gpaiAns === null) {
      ruleTrace.push('Gate 6: Unanswered — direct AI interaction / GPAI dependency cannot be determined.');
    } else if (fraudGate === null) {
      ruleTrace.push('Gate 4: Unanswered — fraud carve-out / profiling check cannot be determined.');
    } else if (gpaiAns === 'direct_interaction_gpai' || gpaiAns === 'direct_interaction_only' || gpaiAns === 'synthetic_content' || scope === 'genai_rag') {
      aiActTier = 'Art. 50 / GPAI Applicable — Not High-Risk under Annex III 5(b) (other areas not assessed)';
      aiActLevel = 'LOWER';
      ruleTrace.push('Gate 6: Direct AI interaction / synthetic content / GPAI backbone without Annex III 5(b) credit scoring.');
    } else {
      aiActTier = 'Not High-Risk under Annex III 5(b) (other Annex III areas not assessed)';
      aiActLevel = 'LOWER';
      ruleTrace.push('Gate 3/6: In-scope AI system outside Annex III 5(b) and Art. 50; other Annex III areas not assessed by this tool.');
    }

    if (prohibited === null && aiActLevel === 'LOWER') {
      aiActLevel = 'UNDETERMINED';
      aiActTier = 'UNDETERMINED (Art. 5 screening unanswered)';
    }

    let art25Flip = false;
    let aiActRole = 'UNDETERMINED';
    if (roleAns === 'in_house') {
      aiActRole = 'Provider + Deployer';
      ruleTrace.push('Gate 5: Built in-house → Bank is both Provider and Deployer.');
    } else if (roleAns === 'vendor_rebranded_repurposed' || roleAns === 'vendor_modified') {
      if (isHighRisk) {
        art25Flip = true;
        aiActRole = 'Deployer → Provider Flip (Art. 25(1))';
        ruleTrace.push('Gate 5: High-Risk vendor model rebranded or repurposed → Art. 25(1) flips Bank from Deployer to Provider.');
        addUnique(reqIds, ['AIR-24']);
        warnings.push({
          severity: 'critical',
          title: 'Article 25(1) Role-Flip Triggered: Bank Becomes Provider',
          detail: 'Rebranding (Art. 25(1)(a)) or changing the intended purpose so a system becomes High-Risk (Art. 25(1)(c)) flips the Bank from Deployer to Provider — inheriting Annex IV docs, Instructions for Use, Annex VI conformity assessment, Art. 49 registration, and 10-year retention.',
          citation: 'AIA Art. 25(1) · v2.0 §15.2.8 · [AIR-24]'
        });
      } else {
        art25Flip = false;
        aiActRole = 'Deployer (Art. 25(1) not triggered on stated facts)';
        ruleTrace.push('Gate 5: Vendor modification/repurposing on non-high-risk system → Art. 25(1) not triggered on stated facts; recheck under Art. 25(1)(c) if intended purpose changes.');
        warnings.push({
          severity: 'info',
          title: 'Art. 25(1) Not Triggered on Stated Non-High-Risk Facts',
          detail: 'Article 25(1) applies only to high-risk AI systems (or changes turning a system into high-risk under Art. 25(1)(c)). Recheck if the intended purpose is later expanded into Annex III.',
          citation: 'AIA Art. 25(1)(c) · v2.0 §15.2.8'
        });
      }
    } else if (roleAns === 'vendor_finetuned') {
      if (isHighRisk) {
        art25Flip = false;
        aiActRole = 'Deployer — Assess Art. 25(1)(b) / Art. 3(23)';
        ruleTrace.push('Gate 5: High-Risk vendor model fine-tuned only → may trigger Art. 25(1)(b); assess against Art. 3(23) substantial modification.');
        addUnique(reqIds, ['AIR-24']);
        warnings.push({
          severity: 'warning',
          title: 'Fine-Tuning May Trigger Article 25(1)(b) — Assess Against Art. 3(23)',
          detail: 'Fine-tuning a vendor high-risk AI system is NOT automatically a substantial modification. Assess whether the change affects compliance with Chapter III or modifies the intended purpose under Art. 3(23).',
          citation: 'AIA Art. 25(1)(b) · Art. 3(23) · v2.0 §15.2.8 · [AIR-24]'
        });
      } else {
        art25Flip = false;
        aiActRole = 'Deployer (Art. 25(1) not triggered on stated facts)';
        ruleTrace.push('Gate 5: Fine-tuning on non-high-risk vendor system → Art. 25(1) not triggered on stated facts; recheck if purpose changes.');
        warnings.push({
          severity: 'info',
          title: 'Art. 25(1) Not Triggered on Stated Non-High-Risk Facts',
          detail: 'Fine-tuning a non-high-risk vendor system does not trigger Art. 25(1) unless the intended purpose changes so that the system becomes high-risk (Art. 25(1)(c)).',
          citation: 'AIA Art. 25(1)(c) · v2.0 §15.2.8'
        });
      }
    } else if (roleAns === 'vendor_as_is' && gpaiAns === 'direct_interaction_gpai') {
      aiActRole = 'Deployer (Upstream GPAI)';
      ruleTrace.push('Gate 5/6: Uses third-party GPAI/LLM platform as intended → Deployer (upstream vendor = GPAI Provider).');
    } else if (roleAns === 'vendor_as_is') {
      aiActRole = 'Deployer (Art. 26)';
      ruleTrace.push('Gate 5: Off-the-shelf vendor used strictly as intended → Deployer.');
    } else {
      aiActRole = 'UNDETERMINED';
      ruleTrace.push('Gate 5: Unanswered — value-chain role cannot be determined.');
    }

    const isProviderRole = roleAns === 'in_house' || art25Flip;
    const hasDirectInteraction = gpaiAns === 'direct_interaction_gpai' || gpaiAns === 'direct_interaction_only' || scope === 'genai_rag';
    if (gpaiAns === 'synthetic_content' || (isProviderRole && hasDirectInteraction)) {
      addUnique(reqIds, ['AIR-19']);
      addUnique(liveToday, [
        isProviderRole
          ? 'AIA Art. 50(1)/(2) Provider transparency duties (interaction notice unless obvious; synthetic marking — live 2 Aug 2026)'
          : 'AIA Art. 50(4) Deployer check for deepfakes / AI-generated public-interest text (editorial-review exception applies — live 2 Aug 2026)'
      ]);
    } else if (hasDirectInteraction && roleAns === 'vendor_as_is') {
      addUnique(reqIds, ['AIR-26']);
      addUnique(liveToday, ['Bank-standard internal AI disclosure banner [AIR-26] (note: Art. 50(1) is a Provider duty subject to obviousness exception; verify C/2026/6005)']);
      warnings.push({
        severity: 'info',
        title: 'Art. 50(1) Provider Duty & Internal-Staff Obviousness Exception',
        detail: 'Article 50(1) places direct-interaction disclosure on Providers (not Deployers) and carves out contexts where AI use is obvious to a reasonably well-informed, observant and circumspect natural person. As a Bank standard (AIR-26, Design), internal staff-facing tools still carry a banner. See Open legal points below regarding Commission Guidelines C/2026/6005.',
        citation: 'AIA Art. 50(1) · C/2026/6005 · [AIR-26]'
      });
    }
    if (gpaiAns === 'direct_interaction_gpai' || scope === 'genai_rag') {
      addUnique(reqIds, ['AIR-15']);
      addUnique(bridgeIds, ['bridge_2']);
      addUnique(liveToday, ['AIA Arts. 53–55 upstream GPAI documentation verification (live 2 Aug 2025)']);
    }

    if (isHighRisk) {
      addUnique(reqIds, ['AIR-02', 'AIR-03', 'AIR-04', 'AIR-05', 'AIR-06', 'AIR-07', 'AIR-08', 'AIR-09', 'AIR-18', 'AIR-20', 'AIR-22', 'AIR-24', 'AIR-25']);
      addUnique(kriIds, ['KRI-14', 'KRI-15', 'KRI-16', 'KRI-18']);
      addUnique(bridgeIds, ['bridge_1', 'bridge_3']);
      warnings.push({
        severity: 'info',
        title: 'Legacy Systems Caveat (AIA Art. 111(2))',
        detail: 'High-risk AI systems already placed on the market or put into service before the relevant application date are only subject to Chapter III if they undergo significant changes in their designs from that date onward. This is not a blanket exemption: Article 5 prohibitions still apply, and public-authority systems face a 2 August 2030 backstop. See Open legal points below on the significant-change boundary.',
        citation: 'AIA Art. 111(2) · v2.0 §15.2.9 · [AIR-25]'
      });
      addUnique(dueDec2027, [
        'Annex III 5(b) Deployer duties: Art. 27 FRIA, Art. 26(2) human oversight, Art. 26(5) incident alerts to provider/authorities, Art. 26(6) ≥6-mo logs, Art. 26(11) notice & Art. 86 explanation right',
        'Art. 73–74 serious AI incident reporting (primarily Provider duty; Art. 73(9) limits equivalent-law providers to Art. 3(49)(c) fundamental-rights breaches — see Open legal points on DORA equivalence)'
      ]);
      if (roleAns === 'in_house' || art25Flip) {
        addUnique(reqIds, ['AIR-13', 'AIR-14', 'AIR-16', 'AIR-17', 'AIR-21', 'AIR-23']);
        addUnique(dueDec2027, [
          'Provider duties (in-house / Art. 25 flip): Annex IV docs, Art. 13 Instructions, Annex VI conformity & EU DoC, Art. 49 DB readiness, Art. 72 post-market monitoring & 10-yr retention (Art. 18)'
        ]);
      } else {
        addUnique(reqIds, ['AIR-14']);
        addUnique(bridgeIds, ['bridge_2']);
      }
    }

    if (flags.includes('special_category_bias')) {
      addUnique(reqIds, ['AIR-12']);
      addUnique(liveToday, ['AIA Art. 4a conditional permission & strict safeguards for special-category bias-testing data (in force 27 Jul 2026; not an obligation to process such data)']);
      warnings.push({
        severity: 'info',
        title: 'Special-Category Bias Data — Conditional Permission (AIA Art. 4a)',
        detail: 'Article 4a (cross-referenced from Art. 10(6)) permits—but does not obligate—providers and deployers of high-risk and other AI systems/models to process special-category data solely for bias detection/correction when synthetic or anonymised data is insufficient, subject to strict safeguards.',
        citation: 'AIA Art. 4a · Art. 10(6) · [AIR-12]'
      });
    }

    const isExternalIct = doraAns === 'external_non_critical' || doraAns === 'external_critical' || flags.includes('confidential_external_api');
    if (doraLevel === 'HIGH') {
      addUnique(reqIds, ['DOR-01', 'DOR-02', 'DOR-03', 'DOR-04', 'DOR-05', 'DOR-06', 'DOR-07', 'DOR-08', 'DOR-09', 'DOR-10']);
      addUnique(bridgeIds, ['bridge_1', 'bridge_2', 'bridge_3']);
      addUnique(kriIds, ['KRI-17', 'KRI-18']);
      addUnique(liveToday, [
        'DORA Arts. 8 & 28–29 Register of Information & concentration check (live 17 Jan 2025)',
        'DORA Art. 30(2)/(3) statutory contractual clauses, audit rights & exit plan (live 17 Jan 2025; Bank-standard AI terms under DOR-10)',
        'DORA Arts. 9, 11, 17–23 & 25–26 security, fallback, incident reporting & resilience testing (live 17 Jan 2025)'
      ]);
    } else if (doraLevel === 'MODERATE') {
      addUnique(reqIds, ['DOR-01', 'DOR-02', 'DOR-03', 'DOR-04', 'DOR-05', 'DOR-07']);
      addUnique(bridgeIds, ['bridge_1', 'bridge_3']);
      addUnique(kriIds, ['KRI-18']);
      if (isExternalIct) {
        addUnique(reqIds, ['DOR-09', 'DOR-10']);
        addUnique(liveToday, ['DORA Art. 30(2) baseline contractual terms for external ICT providers (live 17 Jan 2025; Bank-standard AI terms under DOR-10)']);
      }
      if (roleAns === 'vendor_as_is' || roleAns === 'vendor_modified' || roleAns === 'vendor_finetuned' || roleAns === 'vendor_rebranded_repurposed') {
        addUnique(reqIds, ['DOR-08']);
        addUnique(bridgeIds, ['bridge_2']);
      }
      addUnique(liveToday, ['DORA Arts. 8, 9, 11, 17–23 & 25 ICT resilience, fallback & testing (live 17 Jan 2025)']);
    }

    if (aiActLevel === 'LOWER' && doraLevel === 'HIGH') {
      warnings.push({
        severity: 'warning',
        title: 'Low AI Act Risk ≠ Low AI Risk (DORA Asymmetry)',
        detail: 'Although this system is outside Annex III High-Risk, external cloud LLM / SaaS dependency with critical or confidential data triggers full DORA Arts. 28–30 obligations TODAY—with no December 2027 grace period.',
        citation: 'DORA Arts. 9, 28–30 · v2.0 G.7 pattern'
      });
    }

    let mrmTier = 'UNDETERMINED';
    if (matAns === 'automated_core' || flags.includes('dynamic_production_updates')) {
      mrmTier = 'Tier 1';
      if (flags.includes('dynamic_production_updates')) {
        warnings.push({
          severity: 'warning',
          title: 'Dynamic Self-Updating Model Override (Tier 1)',
          detail: 'Under v1.0 §7.2.5 and §28.2.4, dynamic models updating in production are automatically Tier 1 and require explicit MRC approval plus parameter-movement limits.',
          citation: 'v1.0 §7.2.5 · §28.2.3–28.2.4 [MLR-04]'
        });
      }
    } else if (matAns === null) {
      mrmTier = 'UNDETERMINED';
      ruleTrace.push(
        isHighRisk || doraLevel === 'HIGH'
          ? 'Gate 7: Unanswered — MRM tier cannot be finalized yet (note: §7.2.5 floor is at least Tier 2).'
          : 'Gate 7: Unanswered — decision autonomy & prudential materiality required for MRM tier.'
      );
    } else if (matAns === 'irb_or_medium' || isHighRisk || doraLevel === 'HIGH') {
      mrmTier = 'Tier 2';
    } else if (matAns === 'low_support' && isComplete) {
      mrmTier = 'Tier 3';
    } else {
      mrmTier = 'UNDETERMINED';
      ruleTrace.push('Gate 7: Other relevant gates unanswered — cannot finalize Tier 3.');
    }
    if (mrmTier !== 'UNDETERMINED') {
      ruleTrace.push(`Gate 7 / §7.2.5: Recommended MRM tier → ${mrmTier}.`);
    }

    /** @type {EvaluationVerdict['quadrant']} */
    let quadrant = 'UNDETERMINED';
    if (aiActLevel === 'HIGH' && doraLevel === 'HIGH') quadrant = 'G.8';
    else if (aiActLevel === 'HIGH' && doraLevel !== 'UNDETERMINED') quadrant = 'G.6';
    else if (doraLevel === 'HIGH' && aiActLevel === 'LOWER') quadrant = 'G.7';
    else if (aiActLevel === 'LOWER' && doraLevel !== 'UNDETERMINED') quadrant = 'OOS';

    /** @type {EvaluationVerdict['triggeredTestTypes']} */
    let triggeredTestTypes = 'none';
    const needsMlTests = isHighRisk || scope === 'ai_ml';
    const needsGenAiTests = scope === 'genai_rag' || gpaiAns === 'direct_interaction_gpai';
    if (needsMlTests && needsGenAiTests) triggeredTestTypes = 'both';
    else if (needsGenAiTests) triggeredTestTypes = 'genai';
    else if (needsMlTests) triggeredTestTypes = 'ml';

    if (mrmData && Array.isArray(mrmData.requirements_delta)) {
      const order = new Map(mrmData.requirements_delta.map((r, i) => [r.id, i]));
      reqIds.sort((a, b) => (order.get(a) ?? 999) - (order.get(b) ?? 999));
    }

    const reqIdSet = new Set(reqIds);
    const openLegalPoints = (mrmData && Array.isArray(mrmData.open_legal_points))
      ? mrmData.open_legal_points.filter((pt) => Array.isArray(pt.req_ids) && pt.req_ids.some((id) => reqIdSet.has(id)))
      : [];

    return {
      aiActTier,
      aiActLevel,
      aiActRole,
      art25Flip,
      doraLevel,
      mrmTier,
      quadrant,
      isComplete,
      missingGates,
      deadlines: { liveToday, dueDec2027 },
      warnings,
      openLegalPoints,
      triggeredReqIds: reqIds,
      triggeredBridgeIds: bridgeIds,
      triggeredKriIds: kriIds,
      triggeredTestTypes,
      ruleTrace
    };
  }

  /** @param {string} provider @returns {string} */
  function getKeyStorageName(provider) {
    if (provider === 'gemini_api' || provider === 'openai_api') {
      return `mrm_assessor_api_key_${provider}`;
    }
    return '';
  }

  /**
   * @param {Partial<Record<ApiProviderId, string>> | null | undefined} apiKeys
   * @param {string} provider
   * @returns {string}
   */
  function resolveClientApiKey(apiKeys, provider) {
    if (!apiKeys || (provider !== 'gemini_api' && provider !== 'openai_api')) return '';
    return String(apiKeys[provider] || '').trim();
  }

  /** @param {GateProvenance | undefined} p @returns {string} */
  function provLabel(p) {
    if (p === 'preset') return 'preset example';
    if (p === 'overridden') return 'overridden';
    if (p === 'confirmed') return 'confirmed';
    if (p === 'inferred') return 'inferred';
    return 'unset';
  }

  /**
   * @param {Partial<GateAnswers> | null | undefined} answers
   * @param {'preset' | 'llm' | 'offline' | 'manual' | 'confirmed'} source
   * @returns {GateProvenanceMap}
   */
  function buildGateProvenance(answers, source) {
    const a = answers || {};
    /** @type {GateProvenanceMap} */
    const prov = {};
    GATES.forEach((g) => {
      const val = a[g.id];
      if (g.type === 'multi') {
        if (source === 'preset') {
          prov[g.id] = 'preset';
        } else if (source === 'llm' || source === 'offline') {
          prov[g.id] = 'inferred';
        } else {
          prov[g.id] = Array.isArray(val) && val.length > 0 ? 'inferred' : 'unset';
        }
      } else if (isGateUnset(val)) {
        prov[g.id] = 'unset';
      } else if (source === 'preset') {
        prov[g.id] = 'preset';
      } else if (source === 'manual') {
        prov[g.id] = 'overridden';
      } else if (source === 'confirmed') {
        prov[g.id] = 'confirmed';
      } else {
        prov[g.id] = 'inferred';
      }
    });
    return prov;
  }

  /**
   * @param {Partial<GateAnswers> | null | undefined} answers
   * @param {GateProvenanceMap | null | undefined} provenance
   * @returns {GateProvenanceMap}
   */
  function confirmGateProvenance(answers, provenance) {
    const a = answers || {};
    const prev = provenance || {};
    /** @type {GateProvenanceMap} */
    const next = {};
    GATES.forEach((g) => {
      const val = a[g.id];
      if (g.type !== 'multi' && isGateUnset(val)) {
        next[g.id] = 'unset';
      } else if (prev[g.id] === 'overridden') {
        next[g.id] = 'overridden';
      } else if (prev[g.id] === 'inferred' || prev[g.id] === 'preset' || prev[g.id] === 'confirmed') {
        next[g.id] = 'confirmed';
      } else {
        next[g.id] = g.type === 'multi' ? 'confirmed' : 'unset';
      }
    });
    return next;
  }

  /**
   * @param {ExtractedGates} extracted
   * @returns {GateAnswers}
   */
  function answersFromExtracted(extracted) {
    /** @type {Record<string, any>} */
    const answers = {};
    GATES.forEach((g) => {
      const ext = extracted && extracted[g.id];
      answers[g.id] = g.type === 'multi'
        ? (ext && Array.isArray(ext.value) ? ext.value.slice() : [])
        : (ext ? ext.value : null);
    });
    return /** @type {GateAnswers} */ (answers);
  }

  /** @param {PresetDefinition} preset */
  function preparePresetState(preset) {
    const extracted = extractSignals(preset.text);
    const answers = answersFromExtracted(extracted);
    const gateProvenance = buildGateProvenance(answers, 'preset');
    return {
      extracted,
      answers,
      gateProvenance,
      isPresetReport: true,
      activePresetLabel: preset.shortLabel,
      projectSummary: `Worked example: ${preset.shortLabel} (pre-filled answers).`,
      awaitingConfirmation: false,
      showReport: true,
      gatesExpanded: false
    };
  }

  /** @param {string} text */
  function prepareOfflineState(text) {
    const extracted = extractSignals(text);
    const answers = answersFromExtracted(extracted);
    const gateProvenance = buildGateProvenance(answers, 'offline');
    const missing = getMissingRelevantGates(answers);
    const isDev = isDataVettingOrCodingContext(text);
    const readyForConfirm = !isDev && (
      missing.length === 0 ||
      answers.gate_2_prohibited === 'yes' ||
      answers.gate_2_prohibited === 'potential' ||
      answers.gate_1_scope === 'fixed_rules'
    );
    if (readyForConfirm) {
      return {
        extracted,
        answers,
        gateProvenance,
        isPresetReport: false,
        activePresetLabel: '',
        isDev,
        missing,
        needsClarification: false,
        fallbackQuestions: [],
        projectSummary: 'Key intake details were detected directly from your description. Please confirm or edit the proposed answers before viewing the result.',
        awaitingConfirmation: true,
        showReport: false,
        gatesExpanded: true
      };
    }
    return {
      extracted,
      answers,
      gateProvenance,
      isPresetReport: false,
      activePresetLabel: '',
      isDev,
      missing,
      needsClarification: true,
      fallbackQuestions: buildPlainEnglishQuestions(answers, text),
      projectSummary: '',
      awaitingConfirmation: false,
      showReport: false,
      gatesExpanded: false
    };
  }

  const ACTION_PRIORITY_ORDER = [
    // 1. Blocking / hard-stop / core contract gates
    'AIR-11', 'DOR-06', 'DOR-09',
    // 2. Live-today statutory obligations
    'DOR-01', 'AIR-12', 'AIR-19', 'DOR-05', 'DOR-07', 'SKL-05',
    // 3. Earliest High-Risk & role-flip prerequisites
    'AIR-09', 'AIR-01', 'AIR-24', 'AIR-16', 'AIR-13', 'AIR-18'
  ];

  /**
   * @param {Partial<EvaluationVerdict>} verdict
   * @param {Partial<GateAnswers>} answers
   * @returns {string}
   */
  function buildSummarySentence(verdict, answers) {
    const v = verdict || {};
    const a = answers || {};
    /** @type {Record<string, string>} */
    const doraMap = {
      HIGH: 'high DORA exposure',
      MODERATE: 'moderate DORA exposure',
      LOW: 'low DORA exposure',
      UNDETERMINED: 'DORA exposure not yet determined'
    };
    const doraPhrase = (v.doraLevel && doraMap[v.doraLevel]) || 'DORA exposure not yet determined';
    const tierPhrase = v.mrmTier && v.mrmTier !== 'UNDETERMINED'
      ? `Treat as ${v.mrmTier}.`
      : 'MRM tier is not yet determined.';

    if (v.aiActLevel === 'PROHIBITED') {
      return `Hard stop: this use case involves a prohibited AI practice under EU AI Act Article 5 and cannot proceed. ${doraPhrase.charAt(0).toUpperCase() + doraPhrase.slice(1)}.`;
    }
    if (v.aiActLevel === 'REVIEW_REQUIRED') {
      return `On hold pending Legal/Compliance review for a potential EU AI Act Article 5 issue. ${doraPhrase.charAt(0).toUpperCase() + doraPhrase.slice(1)}.`;
    }
    if (v.aiActLevel === 'OUT_OF_DOMAIN') {
      return `Outside this credit-MRM tool's scope — a separate AI Act assessment is needed. ${doraPhrase.charAt(0).toUpperCase() + doraPhrase.slice(1)}.`;
    }
    if (v.aiActLevel === 'NONE') {
      return `Out of AI Act and model-validation scope (fixed deterministic rules under §2.3.3), with ${doraPhrase}. Record in the fixed-rule tool register.`;
    }
    if (v.aiActLevel === 'UNDETERMINED') {
      const missingCount = Array.isArray(v.missingGates) ? v.missingGates.length : 0;
      const tail = missingCount > 0 ? ` ${missingCount} required answer(s) are still missing.` : '';
      return `Result is incomplete: the EU AI Act classification cannot be determined yet (${doraPhrase}).${tail}`;
    }
    if (v.aiActLevel === 'HIGH') {
      const flipNote = v.art25Flip ? ' (potential Deployer-to-Provider flip under Art. 25(1))' : '';
      const kind = a.gate_1_scope === 'simple_scorecard'
        ? 'High-risk candidate pending Legal Art. 3(1) opinion (statistical scorecard for individuals)'
        : 'High-risk under the AI Act (credit scoring of individuals)';
      return `${kind}${flipNote}, ${doraPhrase}. ${tierPhrase}`;
    }
    // LOWER (non-5(b))
    let lead = 'Not high-risk under Annex III 5(b) (other Annex III areas not assessed)';
    if (a.gate_4_fraud_derogation === 'pure_fraud') {
      lead = 'Carved out of Annex III 5(b) as pure financial fraud detection (document the boundary)';
    } else if (a.gate_3_natural_person_credit === 'corporate_only') {
      lead = 'Not high-risk under Annex III 5(b) (corporate/legal-entity scope only)';
    } else if (a.gate_4_fraud_derogation === 'non_material_support' && a.gate_3_natural_person_credit === 'yes') {
      lead = 'Not high-risk under Annex III 5(b) via Art. 6(3) derogation (document before use)';
    } else if (a.gate_6_interaction_gpai === 'direct_interaction_gpai' || a.gate_6_interaction_gpai === 'direct_interaction_only' || a.gate_6_interaction_gpai === 'synthetic_content' || a.gate_1_scope === 'genai_rag') {
      lead = 'Not high-risk under Annex III 5(b) — Art. 50 / GPAI transparency rules apply (other areas not assessed)';
    }
    return `${lead}, ${doraPhrase}. ${tierPhrase}`;
  }

  /**
   * @param {Partial<EvaluationVerdict>} verdict
   * @param {MrmDiffData | null | undefined} mrmData
   * @returns {TopAction[]}
   */
  function pickTopActions(verdict, mrmData) {
    const v = verdict || {};
    const reqIds = Array.isArray(v.triggeredReqIds) ? v.triggeredReqIds : [];
    const reqList = mrmData && Array.isArray(mrmData.requirements_delta) ? mrmData.requirements_delta : [];
    const byId = new Map(reqList.map((r) => [r.id, r]));
    const available = reqIds.filter((id) => byId.has(id));
    /** @type {string[]} */
    const chosen = [];
    for (const id of ACTION_PRIORITY_ORDER) {
      if (available.includes(id) && !chosen.includes(id)) {
        chosen.push(id);
        if (chosen.length === 3) break;
      }
    }
    if (chosen.length < 3) {
      for (const id of available) {
        if (!chosen.includes(id)) {
          chosen.push(id);
          if (chosen.length === 3) break;
        }
      }
    }
    return chosen.map((id) => {
      const r = /** @type {RequirementDelta} */ (byId.get(id));
      let reason = 'Earliest prerequisite';
      if (['AIR-11', 'DOR-06', 'DOR-09'].includes(id)) reason = 'Blocking / core contract gate';
      else if (['DOR-01', 'AIR-12', 'AIR-19', 'DOR-05', 'DOR-07', 'SKL-05'].includes(id)) reason = 'Live-today obligation';
      return { id: r.id, layer: r.layer, type: r.type, diff_tag: r.diff_tag, requirement: r.requirement, source: r.source, reason };
    });
  }

  /**
   * @param {RequirementDelta} req
   * @param {LifecycleStage[]} stages
   * @returns {LifecycleStage[]}
   */
  function findStagesForRequirement(req, stages) {
    /** @type {LifecycleStage[]} */
    const matched = [];
    const idRe = new RegExp(`\\b${req.id.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`);
    for (const st of stages) {
      /** @type {string[]} */
      const lines = [
        ...(Array.isArray(st.ai_act_additions) ? st.ai_act_additions : []),
        ...(Array.isArray(st.dora_additions) ? st.dora_additions : [])
      ];
      const hasExplicitTag = lines.some((line) => idRe.test(String(line)));
      if (hasExplicitTag) {
        matched.push(st);
      }
    }
    if (matched.length === 0 && req.target_section) {
      const rawTokens = String(req.target_section).split(',').map((s) => s.trim());
      for (const st of stages) {
        const touched = Array.isArray(st.touched_chapters) ? st.touched_chapters : [];
        const hit = rawTokens.some((tok) => {
          const chMatch = tok.match(/^(\d+)(?:\.|$)/);
          if (chMatch && touched.includes(`Ch. ${chMatch[1]}`)) return true;
          if (tok.startsWith('Ch. ') && touched.includes(tok)) return true;
          if (tok.startsWith('App. ') && touched.includes(tok.split('.').slice(0, 2).join('.'))) return true;
          return false;
        });
        if (hit) matched.push(st);
      }
    }
    return matched;
  }

  /**
   * @param {string[]} reqIds
   * @param {MrmDiffData | null | undefined} mrmData
   * @returns {StageChecklistGroup[]}
   */
  function groupRequirementsByStage(reqIds, mrmData) {
    const stages = (mrmData && Array.isArray(mrmData.lifecycle_stages))
      ? mrmData.lifecycle_stages.slice().sort((a, b) => a.order - b.order)
      : [];
    const reqList = mrmData && Array.isArray(mrmData.requirements_delta) ? mrmData.requirements_delta : [];
    const byId = new Map(reqList.map((r) => [r.id, r]));

    /** @type {Map<string, StageChecklistGroup>} */
    const buckets = new Map();
    stages.forEach((st) => buckets.set(st.id, { id: st.id, order: st.order, name: st.name, unassigned: false, items: [] }));
    /** @type {StageChecklistGroup} */
    const unassigned = { id: 'unassigned', order: 99, name: 'Unassigned stage (verify policy mapping)', unassigned: true, items: [] };

    /** @type {Set<string>} */
    const seen = new Set();
    (Array.isArray(reqIds) ? reqIds : []).forEach((id) => {
      if (seen.has(id)) return;
      seen.add(id);
      /** @type {RequirementDelta} */
      const req = byId.get(id) || {
        id,
        layer: id.startsWith('DOR') ? 'dora' : 'eu_ai_act',
        type: 'Law',
        models: '',
        inst: '',
        diff_tag: 'NET-NEW',
        bridge_id: null,
        source: 'Unmapped',
        target_section: '',
        requirement: 'Requirement not found in register data.'
      };
      const matched = findStagesForRequirement(req, stages);
      if (matched.length === 0) {
        unassigned.items.push({ req, alsoInStages: [] });
      } else {
        const earliest = matched[0];
        const also = matched.slice(1).map((s) => `Stage ${s.order}: ${s.name}`);
        const bucket = buckets.get(earliest.id);
        if (bucket) bucket.items.push({ req, alsoInStages: also });
      }
    });

    const result = Array.from(buckets.values()).filter((b) => b.items.length > 0);
    if (unassigned.items.length > 0) result.push(unassigned);
    return result;
  }

  /**
   * @param {EvaluationVerdict} v
   * @returns {VerdictCardMeta[]}
   */
  function getVerdictCardMeta(v) {
    const ai = v.aiActLevel;
    /** @type {VerdictCardMeta['toneClass']} */
    let aiTone = 'verdict-undetermined';
    let aiTag = '◌ Incomplete';
    let aiRank = 0;
    if (ai === 'PROHIBITED') { aiTone = 'verdict-blocked'; aiTag = '⛔ Blocked'; aiRank = 4; }
    else if (ai === 'HIGH') { aiTone = 'verdict-high'; aiTag = '▲ High'; aiRank = 3; }
    else if (ai === 'REVIEW_REQUIRED' || ai === 'OUT_OF_DOMAIN') { aiTone = 'verdict-medium'; aiTag = '◆ Review'; aiRank = 2; }
    else if (ai === 'LOWER' || ai === 'NONE') { aiTone = 'verdict-low'; aiTag = '● Lower'; aiRank = 1; }

    /** @type {VerdictCardMeta['toneClass']} */
    let roleTone = 'verdict-low';
    let roleTag = '● Role';
    let roleRank = 1;
    if (v.art25Flip) { roleTone = 'verdict-blocked'; roleTag = '⛔ Role flip'; roleRank = 4; }
    else if (/3\(23\)/.test(String(v.aiActRole || ''))) { roleTone = 'verdict-medium'; roleTag = '◆ Assess'; roleRank = 2; }
    else if (v.aiActRole === 'UNDETERMINED') { roleTone = 'verdict-undetermined'; roleTag = '◌ Incomplete'; roleRank = 0; }

    /** @type {VerdictCardMeta['toneClass']} */
    let doraTone = 'verdict-undetermined';
    let doraTag = '◌ Incomplete';
    let doraRank = 0;
    if (v.doraLevel === 'HIGH') { doraTone = 'verdict-high'; doraTag = '▲ High'; doraRank = 3; }
    else if (v.doraLevel === 'MODERATE') { doraTone = 'verdict-medium'; doraTag = '◆ Moderate'; doraRank = 2; }
    else if (v.doraLevel === 'LOW') { doraTone = 'verdict-low'; doraTag = '● Low'; doraRank = 1; }

    /** @type {VerdictCardMeta['toneClass']} */
    let mrmTone = 'verdict-undetermined';
    let mrmTag = '◌ Incomplete';
    let mrmRank = 0;
    if (v.mrmTier === 'BLOCKED') { mrmTone = 'verdict-blocked'; mrmTag = '⛔ Blocked'; mrmRank = 4; }
    else if (v.mrmTier === 'Tier 1') { mrmTone = 'verdict-high'; mrmTag = '▲ Tier 1'; mrmRank = 3; }
    else if (v.mrmTier === 'Tier 2') { mrmTone = 'verdict-medium'; mrmTag = '◆ Tier 2'; mrmRank = 2; }
    else if (v.mrmTier === 'Separate Assessment Required') { mrmTone = 'verdict-medium'; mrmTag = '◆ Separate'; mrmRank = 2; }
    else if (v.mrmTier === 'Tier 3' || /Fixed-Rule/i.test(String(v.mrmTier || ''))) { mrmTone = 'verdict-low'; mrmTag = '● Lower'; mrmRank = 1; }

    return [
      { id: 'ai_act', label: 'EU AI Act Risk Tier', value: v.aiActTier, toneClass: aiTone, severityTag: aiTag, severityRank: aiRank },
      { id: 'role', label: 'Value-Chain Role', value: v.aiActRole, toneClass: roleTone, severityTag: roleTag, severityRank: roleRank },
      { id: 'dora', label: 'DORA Exposure Level', value: v.doraLevel, toneClass: doraTone, severityTag: doraTag, severityRank: doraRank },
      { id: 'mrm_tier', label: 'Recommended MRM Tier', value: v.mrmTier, toneClass: mrmTone, severityTag: mrmTag, severityRank: mrmRank }
    ];
  }

  /** @type {Record<string, { whyItMatters: string, whoCanAnswer: string }>} */
  const MISSING_GATE_GUIDANCE = {
    gate_1_scope: {
      whyItMatters: 'Determines whether EU AI Act and model risk validation rules apply at all, or whether this is a fixed formula.',
      whoCanAnswer: 'Model developer or Product owner'
    },
    gate_2_prohibited: {
      whyItMatters: 'Rules out EU AI Act Article 5 banned practices before any build or procurement continues.',
      whoCanAnswer: 'Legal / Compliance and Product owner'
    },
    gate_3_natural_person_credit: {
      whyItMatters: 'Decides whether the system falls into Annex III 5(b) high-risk creditworthiness scoring for individuals.',
      whoCanAnswer: 'Credit policy owner or Product owner'
    },
    gate_4_fraud_derogation: {
      whyItMatters: 'Confirms whether the pure financial-fraud carve-out applies or whether individuals are being profiled.',
      whoCanAnswer: 'Fraud / Risk owner with Legal'
    },
    gate_5_role: {
      whyItMatters: 'Establishes whether the Bank is a Provider (heavy duties), Deployer, or faces an Article 25 role flip.',
      whoCanAnswer: 'Procurement / Vendor manager and Legal'
    },
    gate_6_interaction_gpai: {
      whyItMatters: 'Triggers live user-disclosure duties and upstream general-purpose AI documentation checks.',
      whoCanAnswer: 'Product owner or Solution architect'
    },
    gate_7_autonomy_materiality: {
      whyItMatters: 'Sets the recommended MRM tier (Tier 1–3) based on decision automation and RWEA/ECL impact.',
      whoCanAnswer: 'Model owner or Head of Credit Risk'
    },
    gate_8_dora_hosting: {
      whyItMatters: 'Determines DORA exposure, Register of Information intake, and mandatory Art. 30 vendor contract clauses.',
      whoCanAnswer: 'IT / Cloud architect or Vendor manager (TPRM)'
    },
    gate_9_data_dynamic: {
      whyItMatters: 'Checks confidential external API exposure, special-category bias data safeguards, and live self-updating overrides.',
      whoCanAnswer: 'Data owner, DPO, or CISO'
    }
  };

  /**
   * @param {string[]} missingGates
   * @returns {MissingGateGuidance[]}
   */
  function buildMissingQuestionsGuidance(missingGates) {
    return (Array.isArray(missingGates) ? missingGates : []).map((gid) => {
      const g = GATES.find((x) => x.id === gid);
      const guide = MISSING_GATE_GUIDANCE[gid] || {
        whyItMatters: 'Required to complete the compliance determination.',
        whoCanAnswer: 'Product owner or Model Risk Management'
      };
      return {
        gateId: gid,
        number: g ? g.number : 0,
        title: g ? (g.plainTitle || g.title) : gid,
        question: g ? g.question : gid,
        whyItMatters: guide.whyItMatters,
        whoCanAnswer: guide.whoCanAnswer
      };
    });
  }

  /**
   * @param {unknown} rawMsg
   * @returns {FormattedRequestError}
   */
  function formatRequestError(rawMsg) {
    const raw = String(rawMsg || 'Unknown error');
    if (/abort|cancel/i.test(raw)) {
      return {
        plainMessage: 'Request cancelled. Your message is back in the box below so you can edit or resend it.',
        technicalDetail: raw
      };
    }
    if (/failed to fetch|networkerror|load failed|econnrefused/i.test(raw)) {
      return {
        plainMessage: 'Could not reach the assistant right now. Check your connection (or local server.py), then retry or continue offline.',
        technicalDetail: raw
      };
    }
    if (/401|403|api[_ ]?key|unauthorized|invalid.*key/i.test(raw)) {
      return {
        plainMessage: 'The assistant rejected the credentials or API key. Check your key in Connection settings, then retry.',
        technicalDetail: raw
      };
    }
    if (/429|rate limit|quota/i.test(raw)) {
      return {
        plainMessage: 'The assistant hit a rate limit or quota. Wait a moment and retry, or continue in offline mode.',
        technicalDetail: raw
      };
    }
    if (/timeout|timed out/i.test(raw)) {
      return {
        plainMessage: 'The assistant took too long to respond. Retry or continue in offline mode.',
        technicalDetail: raw
      };
    }
    if (/json|parse|schema/i.test(raw)) {
      return {
        plainMessage: 'The assistant returned a response the tool could not read. Retry or continue in offline mode.',
        technicalDetail: raw
      };
    }
    return {
      plainMessage: 'The assistant could not complete your request. Your message is saved below so you can retry or continue offline.',
      technicalDetail: raw
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      GATES,
      PRESETS,
      ACTION_PRIORITY_ORDER,
      getSystemPrompt,
      isDataVettingOrCodingContext,
      applyFollowUpSelection,
      parseMaterialityPercentage,
      getKeyStorageName,
      resolveClientApiKey,
      provLabel,
      buildGateProvenance,
      confirmGateProvenance,
      preparePresetState,
      prepareOfflineState,
      buildSummarySentence,
      pickTopActions,
      groupRequirementsByStage,
      getVerdictCardMeta,
      formatDiffTag,
      formatBridgeLabel,
      buildMissingQuestionsGuidance,
      formatRequestError,
      extractSignals,
      getRelevantGates,
      buildPlainEnglishQuestions,
      buildSubscriptionPrompt,
      parseLlmJson,
      evaluateUseCase
    };
  }

  if (typeof document === 'undefined') return;

  // =========================================================================
  // Unified Conversational UI Controller
  // =========================================================================
  const DEFAULT_MODELS = { gemini_api: 'gemini-2.5-flash', openai_api: 'gpt-4o-mini' };
  /** @type {Record<BackendId, string>} */
  const BACKEND_LABELS = {
    agy_cli: 'Gemini / Antigravity subscription',
    claude_cli: 'Claude subscription',
    gemini_api: 'Google Gemini API key',
    openai_api: 'OpenAI API key',
    offline: 'Works offline (guided questions)'
  };

  /** @type {AssessorState} */
  const state = {
    data: null,
    proxyConfig: { available: false, defaultBackend: null, backends: { agy_cli: false, claude_cli: false, gemini_api: false, openai_api: false } },
    selectedBackend: 'offline', // agy_cli | claude_cli | gemini_api | openai_api | offline
    apiModels: { gemini_api: DEFAULT_MODELS.gemini_api, openai_api: DEFAULT_MODELS.openai_api },
    apiKeys: { gemini_api: '', openai_api: '' },
    connOpen: false,

    draftInput: '',
    replyInput: '',
    messages: [], // [{ role: 'user' | 'assistant', text: string, questions?: [] }]
    llmHistory: [], // [{ role: 'user' | 'assistant', content: string }]
    loading: false,
    loadingElapsedSec: 0,
    loadingStartedAt: 0,
    loadingTimerId: null,
    abortController: null,
    lastFailedText: '',
    error: '',
    errorDetail: '',

    // Fallback offline guided state (only when no live backend is available)
    fallbackQuestions: [],
    fallbackSelections: {},
    fallbackAttempted: false,

    projectSummary: '',
    extracted: {},
    answers: {
      gate_1_scope: null,
      gate_2_prohibited: null,
      gate_3_natural_person_credit: null,
      gate_4_fraud_derogation: null,
      gate_5_role: null,
      gate_6_interaction_gpai: null,
      gate_7_autonomy_materiality: null,
      gate_8_dora_hosting: null,
      gate_9_data_dynamic: []
    },
    gateProvenance: {},
    isPresetReport: false,
    activePresetLabel: '',
    conflicts: [],
    awaitingConfirmation: false,
    gatesExpanded: false,
    showReport: false,
    checklistFilter: 'ALL',
    checkedReqs: {},
    openDetails: {}
  };

  /** @param {string} id @param {boolean} defaultOpen @returns {boolean} */
  function isDetailsOpen(id, defaultOpen) {
    if (Object.prototype.hasOwnProperty.call(state.openDetails, id)) {
      return Boolean(state.openDetails[id]);
    }
    return Boolean(defaultOpen);
  }

  /** @param {unknown} val @returns {string} */
  function esc(val) {
    if (val === null || val === undefined) return '';
    return String(val).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /** @param {string} tag @returns {string} */
  function formatDiffTag(tag) {
    /** @type {Record<string, string>} */
    const map = {
      REUSED: 'Reused from v1.0',
      EXTENDED: 'Extended in v2.0',
      'NET-NEW': 'New in v2.0',
      BRIDGE: 'Shared control'
    };
    return map[tag] || String(tag || '');
  }

  /** @param {string} id @returns {string} */
  function formatBridgeLabel(id) {
    /** @type {Record<string, string>} */
    const map = {
      bridge_1: 'Shared control: cybersecurity (bridge_1)',
      bridge_2: 'Shared control: vendors (bridge_2)',
      bridge_3: 'Shared control: incidents (bridge_3)'
    };
    return map[id] || String(id || '');
  }

  /** @param {string} tag @returns {string} */
  function tagBadge(tag) {
    /** @type {Record<string, string>} */
    const map = { REUSED: 'badge-reused', EXTENDED: 'badge-extended', 'NET-NEW': 'badge-netnew', BRIDGE: 'badge-bridge' };
    return `<span class="badge ${map[tag] || 'badge-reused'}" title="Code: ${esc(tag)}">${esc(formatDiffTag(tag))}</span>`;
  }

  /** @param {string} layer @returns {string} */
  function layerBadge(layer) {
    if (layer === 'eu_ai_act') return '<span class="badge badge-ai">EU AI Act</span>';
    if (layer === 'dora') return '<span class="badge badge-dora">DORA</span>';
    if (layer && layer.startsWith('bridge_')) return '<span class="badge badge-bridge">Bridge</span>';
    return `<span class="badge badge-reused">${esc(layer)}</span>`;
  }

  /** @param {string} id @returns {RequirementDelta | null} */
  function getReqById(id) {
    return state.data ? (state.data.requirements_delta.find((r) => r.id === id) || null) : null;
  }

  /** @param {string} id @returns {ConvergenceBridge | null} */
  function getBridgeById(id) {
    return state.data ? (state.data.convergence_bridges.find((b) => b.id === id) || null) : null;
  }

  function initEmptyAnswers() {
    state.answers = {
      gate_1_scope: null,
      gate_2_prohibited: null,
      gate_3_natural_person_credit: null,
      gate_4_fraud_derogation: null,
      gate_5_role: null,
      gate_6_interaction_gpai: null,
      gate_7_autonomy_materiality: null,
      gate_8_dora_hosting: null,
      gate_9_data_dynamic: []
    };
  }

  function isLiveBackend() {
    if (state.selectedBackend === 'agy_cli' || state.selectedBackend === 'claude_cli') {
      return state.proxyConfig.available && Boolean(state.proxyConfig.backends[state.selectedBackend]);
    }
    if (state.selectedBackend === 'gemini_api' || state.selectedBackend === 'openai_api') {
      return Boolean(resolveClientApiKey(state.apiKeys, state.selectedBackend)) || (state.proxyConfig.available && Boolean(state.proxyConfig.backends[state.selectedBackend]));
    }
    return false;
  }

  function clearLoadingTimer() {
    if (state.loadingTimerId) {
      clearInterval(state.loadingTimerId);
      state.loadingTimerId = null;
    }
    state.loadingElapsedSec = 0;
    state.loadingStartedAt = 0;
  }

  function resetAll() {
    if (state.abortController) {
      try { state.abortController.abort(); } catch (_err) {}
      state.abortController = null;
    }
    clearLoadingTimer();
    state.draftInput = '';
    state.replyInput = '';
    state.messages = [];
    state.llmHistory = [];
    state.loading = false;
    state.lastFailedText = '';
    state.error = '';
    state.errorDetail = '';
    state.fallbackQuestions = [];
    state.fallbackSelections = {};
    state.fallbackAttempted = false;
    state.projectSummary = '';
    state.extracted = {};
    state.gateProvenance = {};
    state.isPresetReport = false;
    state.activePresetLabel = '';
    state.conflicts = [];
    state.awaitingConfirmation = false;
    initEmptyAnswers();
    state.gatesExpanded = false;
    state.showReport = false;
    state.checkedReqs = {};
    state.openDetails = {};
  }

  /** @param {LlmPayload} payload */
  function applyLlmPayload(payload) {
    if (payload.status === 'need_clarification') {
      state.projectSummary = payload.understood_summary || '';
      state.messages.push({
        role: 'assistant',
        text: payload.understood_summary || 'A few quick questions so I can classify this accurately:',
        questions: payload.questions || []
      });
      state.llmHistory.push({
        role: 'assistant',
        content: JSON.stringify(payload)
      });
      state.showReport = false;
    } else if (payload.status === 'ready') {
      state.projectSummary = payload.project_summary || 'Project clarified and mapped across all 9 gates.';
      state.extracted = {};
      const nextAns = /** @type {Record<string, any>} */ (state.answers);
      GATES.forEach((g) => {
        const val = payload.gates[g.id];
        nextAns[g.id] = g.type === 'multi' ? (Array.isArray(val) ? val.slice() : []) : (val ?? null);
        const rationale = payload.rationales && payload.rationales[g.id] ? [String(payload.rationales[g.id])] : [];
        state.extracted[g.id] = { value: nextAns[g.id], inferred: true, evidence: rationale };
      });
      state.gateProvenance = buildGateProvenance(state.answers, 'llm');
      const missing = Array.isArray(payload.missingGates) ? payload.missingGates : getMissingRelevantGates(state.answers);
      state.llmHistory.push({ role: 'assistant', content: JSON.stringify(payload) });
      state.awaitingConfirmation = true;
      state.showReport = false;
      state.gatesExpanded = true;
      if (missing.length > 0) {
        state.messages.push({
          role: 'assistant',
          text: `${state.projectSummary} Some required gates are still unset (${missing.join(', ')}). Please review and complete the proposed gate answers below before generating the verdict.`
        });
      } else {
        state.messages.push({
          role: 'assistant',
          text: `${state.projectSummary} I have drafted proposed gate answers with rationales below. Please confirm or override them to generate the verdict.`
        });
      }
    }
  }

  /** @param {string} userText */
  async function sendToLlm(userText) {
    const isFirstTurn = state.messages.length === 0;
    state.error = '';
    state.errorDetail = '';
    state.lastFailedText = '';
    state.loading = true;
    state.loadingStartedAt = Date.now();
    state.loadingElapsedSec = 0;
    state.abortController = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    const signal = state.abortController ? state.abortController.signal : undefined;
    state.messages.push({ role: 'user', text: userText });
    state.llmHistory.push({ role: 'user', content: userText });
    if (isFirstTurn) state.draftInput = '';
    else state.replyInput = '';
    clearLoadingTimer();
    state.loadingStartedAt = Date.now();
    state.loadingTimerId = setInterval(() => {
      if (!state.loading) return;
      state.loadingElapsedSec = Math.floor((Date.now() - state.loadingStartedAt) / 1000);
      const elapsedEl = document.getElementById('loading-elapsed');
      if (elapsedEl) elapsedEl.textContent = `${state.loadingElapsedSec}s`;
      const slowBar = document.getElementById('loading-slow-bar');
      if (slowBar && state.loadingElapsedSec >= 10) slowBar.classList.remove('hidden');
    }, 1000);
    render();

    try {
      let contentText = '';
      const activeKey = resolveClientApiKey(state.apiKeys, state.selectedBackend);
      const isApiBackend = state.selectedBackend === 'gemini_api' || state.selectedBackend === 'openai_api';
      const activeModel = isApiBackend
        ? (state.apiModels[/** @type {ApiProviderId} */ (state.selectedBackend)] || DEFAULT_MODELS[/** @type {ApiProviderId} */ (state.selectedBackend)] || '')
        : '';
      const hasBackendOnProxy = state.selectedBackend !== 'offline' && state.proxyConfig.backends[state.selectedBackend];
      if (state.proxyConfig.available && (state.selectedBackend === 'agy_cli' || state.selectedBackend === 'claude_cli' || hasBackendOnProxy || activeKey)) {
        const res = await fetch('/api/interview', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal,
          body: JSON.stringify({
            backend: state.selectedBackend,
            model: activeModel,
            apiKey: activeKey || undefined,
            messages: state.llmHistory
          })
        });
        const data = await res.json();
        if (!res.ok || !data.ok) throw new Error(data.error || `Server HTTP ${res.status}`);
        contentText = data.content;
      } else if (state.selectedBackend === 'gemini_api') {
        const systemPrompt = getSystemPrompt(state.data);
        const model = encodeURIComponent(activeModel || DEFAULT_MODELS.gemini_api);
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
        const contents = state.llmHistory.map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        }));
        const res = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': activeKey
          },
          signal,
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents,
            generationConfig: { responseMimeType: 'application/json', temperature: 0.1 }
          })
        });
        const data = await res.json();
        if (!res.ok) throw new Error((data.error && data.error.message) || `Gemini HTTP ${res.status}`);
        contentText = (((data.candidates || [])[0] || {}).content?.parts || []).map((/** @type {{ text?: string }} */ p) => p.text || '').join('');
      } else if (state.selectedBackend === 'openai_api') {
        const systemPrompt = getSystemPrompt(state.data);
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${activeKey}` },
          signal,
          body: JSON.stringify({
            model: activeModel || DEFAULT_MODELS.openai_api,
            messages: [{ role: 'system', content: systemPrompt }, ...state.llmHistory],
            response_format: { type: 'json_object' },
            temperature: 0.1
          })
        });
        const data = await res.json();
        if (!res.ok) throw new Error((data.error && data.error.message) || `OpenAI HTTP ${res.status}`);
        contentText = (((data.choices || [])[0] || {}).message || {}).content || '';
      } else {
        throw new Error('No live LLM backend configured. Start server.py for Claude/Gemini CLI or enter an API key in Connection settings.');
      }

      const parsed = parseLlmJson(contentText);
      if (!parsed.ok) throw new Error(parsed.error);
      applyLlmPayload(parsed.payload);
    } catch (err) {
      // Remove the failed turn and restore the user's text so retry never duplicates
      if (state.messages.length && state.messages[state.messages.length - 1].role === 'user') state.messages.pop();
      if (state.llmHistory.length && state.llmHistory[state.llmHistory.length - 1].role === 'user') state.llmHistory.pop();
      if (isFirstTurn) state.draftInput = userText;
      else state.replyInput = userText;
      state.lastFailedText = userText;
      const errObj = err instanceof Error ? err : new Error(String(err));
      const isAbort = errObj.name === 'AbortError';
      const formatted = formatRequestError(isAbort ? 'Request aborted by user' : errObj.message);
      state.error = formatted.plainMessage;
      state.errorDetail = formatted.technicalDetail;
      announceStatus(isAbort ? 'Request cancelled' : 'Request failed');
    } finally {
      clearLoadingTimer();
      state.abortController = null;
      state.loading = false;
      render();
      const target = document.getElementById(state.showReport ? 'step-3-report' : 'chat-end');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }

  /** @param {string} text */
  function runOfflineFallback(text) {
    const prepared = prepareOfflineState(text);
    state.extracted = prepared.extracted;
    state.answers = prepared.answers;
    state.gateProvenance = prepared.gateProvenance;
    state.isPresetReport = false;
    state.activePresetLabel = '';
    state.fallbackAttempted = false;
    state.fallbackSelections = {};
    state.error = '';
    state.errorDetail = '';
    state.messages.push({ role: 'user', text });
    if (!prepared.needsClarification) {
      state.projectSummary = prepared.projectSummary;
      state.fallbackQuestions = [];
      state.awaitingConfirmation = true;
      state.showReport = false;
      state.gatesExpanded = true;
      state.messages.push({ role: 'assistant', text: prepared.projectSummary });
    } else {
      state.fallbackQuestions = prepared.fallbackQuestions;
      state.awaitingConfirmation = false;
      state.showReport = false;
      state.messages.push({
        role: 'assistant',
        text: prepared.isDev
          ? 'Got it — this looks like an internal data-vetting / AI-assisted engineering workflow. Let’s confirm two quick details (offline mode):'
          : 'Thanks — I need a couple of quick details before running the compliance check (offline mode):'
      });
    }
    render();
  }

  /** @param {PresetDefinition} preset */
  function handlePreset(preset) {
    resetAll();
    const prepared = preparePresetState(preset);
    state.draftInput = '';
    state.extracted = prepared.extracted;
    state.answers = prepared.answers;
    state.gateProvenance = prepared.gateProvenance;
    state.isPresetReport = true;
    state.activePresetLabel = prepared.activePresetLabel;
    state.projectSummary = prepared.projectSummary;
    state.awaitingConfirmation = false;
    state.showReport = true;
    state.gatesExpanded = false;
    state.messages.push({ role: 'user', text: preset.text });
    state.messages.push({
      role: 'assistant',
      text: `Loaded worked example ${preset.shortLabel} with pre-filled answers (marked "preset example"). Review or edit any answer below to see how the result changes.`
    });
    render();
    announceStatus(`Loaded worked example ${preset.shortLabel}`);
    const rep = document.getElementById('step-3-report');
    if (rep) rep.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /** @type {Element | null} */
  let lastDrawerTrigger = null;

  /** @param {string} msg */
  function announceStatus(msg) {
    const el = document.getElementById('status-announcer');
    if (!el) return;
    el.textContent = '';
    setTimeout(() => { el.textContent = String(msg || ''); }, 10);
  }

  /** @param {Element} container @returns {HTMLElement[]} */
  function getFocusableIn(container) {
    return /** @type {HTMLElement[]} */ (Array.from(container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])')))
      .filter((el) => el.offsetParent !== null || el === document.activeElement);
  }

  /** @param {boolean} isInert */
  function setBackgroundInert(isInert) {
    document.querySelectorAll('header, .sticky-controls, .layer-bar, .sticky-tabs, main, footer').forEach((el) => {
      /** @type {HTMLElement} */ (el).inert = isInert;
      if (isInert) el.setAttribute('aria-hidden', 'true');
      else el.removeAttribute('aria-hidden');
    });
    document.body.classList.toggle('drawer-open', isInert);
  }

  /** @param {KeyboardEvent} e */
  function handleDrawerKeydown(e) {
    const drawer = document.getElementById('inspector-drawer');
    if (!drawer || drawer.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeDrawer();
      return;
    }
    if (e.key !== 'Tab') return;
    const items = getFocusableIn(drawer);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /** @param {Element | null} rootEl @returns {FocusSnapshot} */
  function captureFocusSnapshot(rootEl) {
    const active = document.activeElement;
    /** @type {FocusSnapshot} */
    const snap = { scrollX: window.scrollX, scrollY: window.scrollY, selector: null, selStart: null, selEnd: null };
    if (!active || !rootEl || !rootEl.contains(active)) return snap;
    if (active.id) {
      snap.selector = `#${typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(active.id) : active.id}`;
    } else {
      for (const attr of ['data-check-req', 'data-open-req', 'data-check-filter', 'data-preset-id', 'data-backend', 'data-fallback-q', 'data-append-reply', 'data-gate-single', 'data-gate-multi']) {
        if (active.hasAttribute(attr)) {
          const val = active.getAttribute(attr) || '';
          const extra = active instanceof HTMLInputElement && active.hasAttribute('value') ? `[value="${active.value.replace(/"/g, '\\"')}"]` : '';
          snap.selector = `[${attr}="${val.replace(/"/g, '\\"')}"]${extra}`;
          break;
        }
      }
      if (!snap.selector && active.tagName === 'SUMMARY') {
        const parent = active.closest('details[data-details-id]');
        if (parent) {
          snap.selector = `details[data-details-id="${parent.getAttribute('data-details-id') || ''}"] > summary`;
        }
      }
    }
    if (active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement) {
      if (typeof active.selectionStart === 'number') {
        snap.selStart = active.selectionStart;
        snap.selEnd = active.selectionEnd;
      }
    }
    return snap;
  }

  /** @param {Element | null} rootEl @param {FocusSnapshot | null} snap */
  function restoreFocusSnapshot(rootEl, snap) {
    if (!snap) return;
    window.scrollTo(snap.scrollX, snap.scrollY);
    if (!snap.selector || !rootEl) return;
    /** @type {HTMLElement | null} */
    let target = null;
    try { target = /** @type {HTMLElement | null} */ (rootEl.querySelector(snap.selector)); } catch (_err) { target = null; }
    if (!target) return;
    target.focus({ preventScroll: true });
    if (snap.selStart !== null && (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) {
      try { target.setSelectionRange(snap.selStart, snap.selEnd); } catch (_err) {}
    }
  }

  /** @param {string} eyebrow @param {string} title @param {string} bodyHtml */
  function openDrawer(eyebrow, title, bodyHtml) {
    const drawer = document.getElementById('inspector-drawer');
    const eyebrowEl = document.getElementById('drawer-eyebrow');
    const titleEl = document.getElementById('drawer-title');
    const bodyEl = document.getElementById('drawer-body');
    const backdrop = document.getElementById('drawer-backdrop');
    if (!drawer || !eyebrowEl || !titleEl || !bodyEl || !backdrop) return;
    if (drawer.classList.contains('hidden')) {
      lastDrawerTrigger = document.activeElement;
    }
    eyebrowEl.textContent = eyebrow;
    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;
    backdrop.classList.remove('hidden');
    drawer.classList.remove('hidden');
    setBackgroundInert(true);
    const closeBtn = document.getElementById('drawer-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    const drawer = document.getElementById('inspector-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    if (!drawer || !backdrop || drawer.classList.contains('hidden')) return;
    backdrop.classList.add('hidden');
    drawer.classList.add('hidden');
    setBackgroundInert(false);
    if (lastDrawerTrigger instanceof HTMLElement && lastDrawerTrigger.isConnected) {
      lastDrawerTrigger.focus({ preventScroll: true });
    }
    lastDrawerTrigger = null;
  }

  /** @param {string} reqId */
  function openReqDrawer(reqId) {
    const r = getReqById(reqId);
    if (!r) return;
    const br = r.bridge_id ? getBridgeById(r.bridge_id) : null;
    const html = `
      <div class="drawer-badge-row">
        ${layerBadge(r.layer)} ${tagBadge(r.diff_tag)}
        <span class="badge ${r.type === 'Law' ? 'badge-law' : 'badge-design'}">${esc(r.type)}</span>
        ${r.bridge_id ? `<span class="badge badge-bridge">${esc(r.bridge_id)}</span>` : ''}
      </div>
      <div class="layer-block ${r.layer === 'dora' ? 'layer-block-l2' : 'layer-block-l1'}">
        <div class="layer-block-title"><span>Requirement Statement</span></div>
        <p class="req-statement">${esc(r.requirement)}</p>
      </div>
      <div class="profile-grid drawer-meta-grid">
        <div class="profile-box"><div class="profile-box-label">Source</div><div class="profile-box-val meta-mono">${esc(r.source)}</div></div>
        <div class="profile-box"><div class="profile-box-label">Target v1.0 Section</div><div class="profile-box-val meta-mono">${esc(r.target_section)}</div></div>
        <div class="profile-box"><div class="profile-box-label">Models</div><div class="profile-box-val">${esc(r.models)}</div></div>
        <div class="profile-box"><div class="profile-box-label">Institutions</div><div class="profile-box-val">${esc(r.inst)}</div></div>
      </div>
      ${br ? `<div class="bridge-card active" style="cursor:default;"><div class="bridge-id">${esc(br.id)} &middot; ${esc(br.name)}</div><p class="drawer-bridge-text">${esc(br.unified_control)}</p></div>` : ''}
    `;
    openDrawer(`Requirement · ${r.id}`, `${r.id} (${r.type})`, html);
  }

  function renderConnPopover() {
    if (!state.connOpen) return '';
    const b = state.proxyConfig.backends || {};
    const options = [
      { id: 'agy_cli', label: 'Gemini / Antigravity subscription', avail: Boolean(state.proxyConfig.available && b.agy_cli), note: b.agy_cli ? 'Ready locally · sends text to Google via local agy CLI' : 'Start server.py with agy CLI installed' },
      { id: 'claude_cli', label: 'Claude subscription', avail: Boolean(state.proxyConfig.available && b.claude_cli), note: b.claude_cli ? 'Ready locally · sends text to Anthropic via local claude CLI' : 'Start server.py with claude CLI installed' },
      { id: 'gemini_api', label: 'Google Gemini API key', avail: true, note: b.gemini_api ? 'Key loaded · sends text to Google Gemini API' : 'Sends text to Google Gemini API (key kept in session only)' },
      { id: 'openai_api', label: 'OpenAI API key', avail: true, note: b.openai_api ? 'Key loaded · sends text to OpenAI API' : 'Sends text to OpenAI API (key kept in session only)' },
      { id: 'offline', label: 'Works offline (guided questions)', avail: true, note: 'Nothing leaves your browser — local rules and guided questions' }
    ];
    const showKeyFields = state.selectedBackend === 'gemini_api' || state.selectedBackend === 'openai_api';
    return `
      <div class="conn-popover no-print">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong class="popover-title">Connection settings</strong>
          <button type="button" class="btn-ghost" id="btn-close-conn" style="padding:4px 8px;">Done</button>
        </div>
        <fieldset class="question-fieldset">
          <legend class="sr-only">Choose how to run the intake assistant</legend>
          <div class="conn-options">
            ${options.map((o) => `
              <label class="gate-option ${state.selectedBackend === o.id ? 'selected' : ''}" style="${o.avail ? '' : 'opacity:0.55;'}">
                <input type="radio" name="backend_choice" data-backend="${esc(o.id)}" value="${esc(o.id)}" ${state.selectedBackend === o.id ? 'checked' : ''} ${o.avail ? '' : 'disabled'} />
                <div>
                  <div class="gate-opt-label">${esc(o.label)}</div>
                  <div class="gate-opt-hint">${esc(o.note)}</div>
                </div>
              </label>
            `).join('')}
          </div>
        </fieldset>
        ${showKeyFields ? `
          <div class="api-config-bar" style="margin-top:10px;">
            <label for="api-model" class="sr-only">Model ID</label>
            <input type="text" id="api-model" class="select-input mono" value="${esc(state.apiModels[/** @type {ApiProviderId} */ (state.selectedBackend)] || DEFAULT_MODELS[/** @type {ApiProviderId} */ (state.selectedBackend)] || '')}" placeholder="Model ID" style="width:170px;" />
            <label for="api-key" class="sr-only">API key</label>
            <input type="password" id="api-key" class="select-input" value="${esc(state.apiKeys[/** @type {ApiProviderId} */ (state.selectedBackend)] || '')}" placeholder="${b[/** @type {ApiProviderId} */ (state.selectedBackend)] ? 'Using .env key (optional override)' : 'Paste API key (kept in this browser session only)'}" style="min-width:220px;flex:1;" />
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderChatCard() {
    const live = isLiveBackend();
    const connClass = live ? 'conn-pill-live' : 'conn-pill-offline';
    const connLabel = BACKEND_LABELS[state.selectedBackend] || 'Offline Guided';

    const presetsHtml = state.messages.length === 0 ? `
      <div class="preset-strip" style="margin-bottom:10px;">
        <span class="controls-label">Presets:</span>
        ${PRESETS.map((p) => `
          <button type="button" class="preset-card-btn" data-preset-id="${esc(p.id)}">
            <span class="preset-label">${esc(p.shortLabel)}</span>
            <span class="badge ${p.badgeClass}">${esc(p.badge)}</span>
          </button>
        `).join('')}
      </div>
    ` : '';

    const threadHtml = state.messages.length > 0 ? `
      <div class="chat-thread">
        ${state.messages.map((m, idx) => {
          if (m.role === 'user') {
            return `<div class="chat-msg chat-msg-user"><div class="chat-role">You</div><div class="chat-bubble">${esc(m.text)}</div></div>`;
          }
          const qsHtml = Array.isArray(m.questions) && m.questions.length > 0 ? `
            <div class="chat-q-list">
              ${m.questions.map((q, qi) => `
                <div class="chat-q-item">
                  <div class="chat-q-text"><strong>${qi + 1}.</strong> ${esc(q.question)}</div>
                  ${q.why_it_matters ? `<div class="chat-q-why">${esc(q.why_it_matters)}</div>` : ''}
                  ${Array.isArray(q.quick_options) && q.quick_options.length ? `
                    <div class="quick-chip-row">
                      ${q.quick_options.map((opt) => `<button type="button" class="quick-chip" data-append-reply="${esc(`${qi + 1}) ${opt}`)}">${esc(opt)}</button>`).join('')}
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          ` : '';
          return `
            <div class="chat-msg chat-msg-ai" ${idx === state.messages.length - 1 ? 'id="latest-ai-msg"' : ''}>
              <div class="chat-role">MRM Intake Advisor</div>
              <div class="chat-bubble">
                <div>${esc(m.text)}</div>
                ${qsHtml}
              </div>
            </div>
          `;
        }).join('')}
        ${state.loading ? `
          <div class="chat-msg chat-msg-ai">
            <div class="chat-role">MRM Intake Advisor</div>
            <div class="chat-bubble chat-loading-col">
              <div class="chat-loading">
                <span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>
                <span class="loading-note">Reviewing your project via ${esc(connLabel)}… <span id="loading-elapsed" class="mono">${state.loadingElapsedSec}s</span></span>
              </div>
              <div class="loading-actions no-print">
                <button type="button" class="btn-secondary" id="btn-cancel-request">Cancel</button>
                <span class="loading-cancel-note">Stops waiting here; a local CLI process already started by <code>server.py</code> may finish in the background.</span>
              </div>
              <div id="loading-slow-bar" class="loading-slow-bar no-print ${state.loadingElapsedSec >= 10 ? '' : 'hidden'}">
                <span>Still waiting after 10+ seconds.</span>
                <button type="button" class="btn-secondary" id="btn-switch-offline-midflight">Continue in offline mode</button>
              </div>
            </div>
          </div>
        ` : ''}
        <div id="chat-end"></div>
      </div>
    ` : '';

    const answeredFbCount = state.fallbackQuestions.filter((q) => Boolean(state.fallbackSelections[q.id])).length;
    const fallbackHtml = (!state.showReport && state.fallbackQuestions.length > 0) ? `
      <div class="gates-grid" style="margin-top:12px;">
        ${state.fallbackQuestions.map((q) => {
          const picked = state.fallbackSelections[q.id] || '';
          const isUnansweredErr = state.fallbackAttempted && !picked;
          return `
            <fieldset class="clarify-card question-fieldset ${isUnansweredErr ? 'clarify-card-error' : ''}" data-clarify-card="${esc(q.id)}">
              <legend class="clarify-title question-legend">${esc(q.title)}</legend>
              <div class="clarify-sub">${esc(q.subtitle)}</div>
              ${isUnansweredErr ? '<div class="field-error" role="alert">Please choose an option (or "Don\'t know / not yet decided").</div>' : ''}
              <div class="gate-options">
                ${q.options.map((o) => `
                  <label class="gate-option ${picked === o.id ? 'selected' : ''}">
                    <input type="radio" name="${esc(q.id)}" data-fallback-q="${esc(q.id)}" value="${esc(o.id)}" ${picked === o.id ? 'checked' : ''} />
                    <div><div class="gate-opt-label">${esc(o.label)}</div><div class="gate-opt-hint">${esc(o.hint)}</div></div>
                  </label>
                `).join('')}
              </div>
            </fieldset>
          `;
        }).join('')}
      </div>
      <div class="assessor-actions" style="margin-top:10px;">
        <button type="button" class="btn-primary" id="btn-apply-fallback">See result →</button>
        <span class="answer-counter">${answeredFbCount} of ${state.fallbackQuestions.length} answered</span>
      </div>
    ` : '';

    const composerActive = state.messages.length === 0 || (live && !state.showReport);
    const placeholder = state.messages.length === 0
      ? 'Describe your project in plain English (e.g., "use Claude Code through AWS Bedrock to do data vetting for RRE AIRB model")...'
      : 'Reply naturally (or click quick-answer pills above)...';

    return `
      <section class="card-panel assessor-card chat-intake-card no-print">
        <div class="assessor-card-head">
          <div>
            <h2>Intake Assistant</h2>
            <p class="panel-sub" style="margin-bottom:0;">
              Describe your project — the assistant asks relevant clarifying questions, proposes gate answers for you to confirm, and applies <strong>deterministic rules</strong> to the answers you confirm.
            </p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;" class="no-print">
            <button type="button" class="conn-pill ${connClass}" id="btn-toggle-conn">
              <span class="conn-dot"></span>${esc(connLabel)} &nbsp;&#9881;
            </button>
            ${state.messages.length > 0 ? '<button type="button" class="btn-secondary" id="btn-reset">New Assessment</button>' : ''}
          </div>
        </div>

        ${renderConnPopover()}
        ${presetsHtml}
        ${threadHtml}
        ${fallbackHtml}

        ${(composerActive || (live && state.showReport)) ? `
          <div class="reply-composer no-print">
            <label for="chat-input" class="composer-label">${state.messages.length === 0 ? 'Describe your project' : 'Your reply'}</label>
            <textarea id="chat-input" class="assessor-textarea" rows="${state.messages.length === 0 ? 3 : 2}" placeholder="${esc(placeholder)}" ${state.loading ? 'disabled' : ''}>${esc(state.messages.length === 0 ? state.draftInput : state.replyInput)}</textarea>
            <div class="assessor-actions" style="margin-top:8px;">
              <button type="button" class="btn-primary" id="btn-send" ${state.loading ? 'disabled' : ''}>
                ${state.loading ? 'Sending...' : 'Send →'}
              </button>
              <span class="engine-note">${live ? 'Ctrl+Enter to send · Deterministic legal verdict' : 'Start server.py for direct Antigravity (agy) / Claude subscription chat'}</span>
            </div>
          </div>
        ` : ''}

        ${state.error ? `
          <div class="warn-box warn-critical" style="margin-top:12px;" role="alert">
            <div class="warn-title"><span><span class="warn-prefix">⛔ Critical</span>Assistant request failed</span></div>
            <div class="warn-detail">${esc(state.error)}</div>
            <div class="error-actions no-print">
              ${state.lastFailedText ? '<button type="button" class="btn-secondary" id="btn-retry-send">Retry</button>' : ''}
              <button type="button" class="btn-secondary" id="btn-switch-offline-err">Continue in offline mode</button>
            </div>
            ${state.errorDetail ? `<details class="tech-detail"><summary>Technical details</summary><pre class="mono">${esc(state.errorDetail)}</pre></details>` : ''}
          </div>
        ` : ''}
      </section>
    `;
  }

    function renderConfirmationCard() {
    if (!state.awaitingConfirmation) return '';
    const rel = getRelevantGates(state.answers);
    const missing = getMissingRelevantGates(state.answers);
    const conflictsHtml = state.conflicts.length > 0 ? `
      <div class="warn-box warn-warning" style="margin-bottom:12px;">
        <div class="warn-title">Follow-up Answer Conflicts — Manual Review Required</div>
        <div class="warn-detail">${state.conflicts.map((c) => esc(c.reason)).join(' ')}</div>
      </div>
    ` : '';
    const cardsHtml = rel.map((gid) => {
      const g = GATES.find((x) => x.id === gid);
      if (!g) return '';
      const ext = state.extracted[gid];
      const prov = provLabel(state.gateProvenance[gid]);
      const optsHtml = g.options.map((opt) => {
        if (g.type === 'multi') {
          const checked = Array.isArray(state.answers[gid]) && /** @type {string[]} */ (state.answers[gid]).includes(opt.value);
          return `<label class="gate-option ${checked ? 'selected' : ''}"><input type="checkbox" data-gate-multi="${esc(g.id)}" value="${esc(opt.value)}" ${checked ? 'checked' : ''} /><div><div class="gate-opt-label">${esc(opt.label)}</div>${opt.hint ? `<div class="gate-opt-hint">${esc(opt.hint)}</div>` : ''}</div></label>`;
        }
        const checked = state.answers[gid] === opt.value;
        return `<label class="gate-option ${checked ? 'selected' : ''}"><input type="radio" name="confirm_${esc(g.id)}" data-gate-single="${esc(g.id)}" value="${esc(opt.value)}" ${checked ? 'checked' : ''} /><div><div class="gate-opt-label">${esc(opt.label)}</div>${opt.hint ? `<div class="gate-opt-hint">${esc(opt.hint)}</div>` : ''}</div></label>`;
      }).join('');
      const ev = ext && ext.evidence && ext.evidence.length ? `<div class="gate-evidence">${esc(ext.evidence.join(' · '))}</div>` : '';
      return `
        <fieldset class="gate-card question-fieldset">
          <legend class="gate-head question-legend">
            <span><span class="gate-num">Question ${g.number}</span><span class="gate-title">${esc(g.plainTitle || g.title)}</span></span>
            <span class="badge ${prov === 'unset' ? 'badge-dora' : prov === 'overridden' ? 'badge-netnew' : 'badge-ai'}">${esc(prov)}</span>
          </legend>
          <div class="gate-q">${esc(g.question)}</div>
          ${ev}
          <div class="gate-options">${optsHtml}</div>
          <div class="gate-cite mono">${esc(g.citation)} · <span class="text-muted">G${g.number}</span></div>
        </fieldset>
      `;
    }).join('');
    return `
      <section class="card-panel assessor-card" id="step-2-confirm">
        <div class="assessor-card-head">
          <div>
            <div class="drawer-eyebrow">Human Confirmation Step</div>
            <h2 style="margin-top:2px;">Review your answers${missing.length ? ` (${missing.length} unanswered)` : ''}</h2>
            <p class="panel-sub" style="margin-bottom:0;">
              Deterministic rules run on the answers you confirm below. Edit any answer before generating the verdict (edits are recorded as <code>overridden</code>).
            </p>
          </div>
        </div>
        ${conflictsHtml}
        <div class="gates-grid" style="margin-top:12px;">${cardsHtml}</div>
        <div class="assessor-actions" style="margin-top:14px;">
          <button type="button" class="btn-primary" id="btn-confirm-gates">Confirm answers and see result →</button>
        </div>
      </section>
    `;
  }

  /** @param {EvaluationVerdict | null | undefined} verdict */
  function renderCollapsedGates(verdict) {
    const rel = getRelevantGates(state.answers);
    const missing = (verdict && Array.isArray(verdict.missingGates)) ? verdict.missingGates : getMissingRelevantGates(state.answers);
    const chips = rel.map((gid) => {
      const g = GATES.find((x) => x.id === gid);
      if (!g || g.type === 'multi') return '';
      const val = state.answers[gid];
      const opt = g.options.find((o) => o.value === val);
      const isMissing = isGateUnset(val);
      const prov = provLabel(state.gateProvenance[gid]);
      return `<span class="signal-chip ${isMissing ? 'signal-miss' : 'signal-ok'}">G${g.number}: ${esc(opt ? opt.label : (val || 'Unset'))} (${esc(prov)})</span>`;
    }).join('');

    const showExpanded = state.gatesExpanded;
    const expandedHtml = showExpanded ? `
      <div class="gates-grid" style="margin-top:12px;">
        ${rel.map((gid) => {
          const g = GATES.find((x) => x.id === gid);
          if (!g) return '';
          const ext = state.extracted[gid];
          const optsHtml = g.options.map((opt) => {
            if (g.type === 'multi') {
              const checked = Array.isArray(state.answers[gid]) && /** @type {string[]} */ (state.answers[gid]).includes(opt.value);
              return `<label class="gate-option ${checked ? 'selected' : ''}"><input type="checkbox" data-gate-multi="${esc(g.id)}" value="${esc(opt.value)}" ${checked ? 'checked' : ''} /><div><div class="gate-opt-label">${esc(opt.label)}</div>${opt.hint ? `<div class="gate-opt-hint">${esc(opt.hint)}</div>` : ''}</div></label>`;
            }
            const checked = state.answers[gid] === opt.value;
            return `<label class="gate-option ${checked ? 'selected' : ''}"><input type="radio" name="${esc(g.id)}" data-gate-single="${esc(g.id)}" value="${esc(opt.value)}" ${checked ? 'checked' : ''} /><div><div class="gate-opt-label">${esc(opt.label)}</div>${opt.hint ? `<div class="gate-opt-hint">${esc(opt.hint)}</div>` : ''}</div></label>`;
          }).join('');
          const ev = ext && ext.evidence && ext.evidence.length ? `<div class="gate-evidence">${esc(ext.evidence.join(' · '))}</div>` : '';
          return `
            <fieldset class="gate-card question-fieldset">
              <legend class="gate-head question-legend"><span><span class="gate-num">Question ${g.number}</span><span class="gate-title">${esc(g.plainTitle || g.title)}</span></span></legend>
              <div class="gate-q">${esc(g.question)}</div>
              ${ev}
              <div class="gate-options">${optsHtml}</div>
              <div class="gate-cite mono">${esc(g.citation)} · <span class="text-muted">G${g.number}</span></div>
            </fieldset>
          `;
        }).join('')}
      </div>
    ` : '';

    const conflictsHtml = state.conflicts.length > 0 ? `
      <div class="warn-box warn-warning" style="margin-top:10px;">
        <div class="warn-title">Follow-up Answer Conflicts — Manual Review Required</div>
        <div class="warn-detail">${state.conflicts.map((c) => esc(c.reason)).join(' ')}</div>
      </div>
    ` : '';

    return `
      <div class="gate-summary-bar">
        <div class="gate-summary-head">
          <div>
            <strong>${missing.length > 0 ? `Incomplete answers (${missing.length} unanswered)` : 'All relevant questions answered'}</strong>
            ${state.projectSummary ? `<span class="summary-note">${esc(state.projectSummary)}</span>` : ''}
          </div>
          <button type="button" class="btn-secondary no-print" id="btn-toggle-gates-panel">
            ${showExpanded ? 'Hide answers' : 'Review or change answers'}
          </button>
        </div>
        ${conflictsHtml}
        <div class="signal-strip" style="margin:8px 0 0;">${chips}</div>
        ${expandedHtml}
      </div>
    `;
  }

  function renderReport() {
    if (!state.showReport || !state.data) return '';
    const mrmData = state.data;
    const v = evaluateUseCase(state.answers, mrmData);
    const allReqs = /** @type {RequirementDelta[]} */ (v.triggeredReqIds.map(getReqById).filter(Boolean));
    const filteredIds = allReqs.filter((r) => {
      if (state.checklistFilter === 'AI') return r.layer === 'eu_ai_act';
      if (state.checklistFilter === 'DORA') return r.layer === 'dora';
      if (state.checklistFilter === 'BRIDGES') return Boolean(r.bridge_id);
      return true;
    }).map((r) => r.id);
    const checkedCount = allReqs.filter((r) => state.checkedReqs[r.id]).length;
    const pct = allReqs.length ? Math.round((checkedCount / allReqs.length) * 100) : 0;

    const summaryText = buildSummarySentence(v, state.answers);
    const topActions = pickTopActions(v, mrmData);
    const stageGroups = groupRequirementsByStage(filteredIds, mrmData);

    const priorityWarnings = v.warnings.filter((w) => w.severity === 'critical' || w.severity === 'warning');
    const infoWarnings = v.warnings.filter((w) => w.severity === 'info');

    /** @param {VerdictWarning[]} list @returns {string} */
    const renderWarningList = (list) => list.map((w) => {
      const prefix = w.severity === 'critical' ? '⛔ Critical' : w.severity === 'warning' ? '▲ Warning' : 'ℹ Note';
      return `
      <div class="warn-box warn-${w.severity}">
        <div class="warn-title"><span><span class="warn-prefix">${prefix}</span>${esc(w.title)}</span> <span class="mono warn-cite">${esc(w.citation)}</span></div>
        <div class="warn-detail">${esc(w.detail)}</div>
      </div>
    `;
    }).join('');

    const presetNoticeHtml = state.isPresetReport ? `
      <div class="preset-notice">
        <strong>Worked example (${esc(state.activePresetLabel)})</strong> &mdash; pre-filled answers (marked <code>preset example</code>). Edit any answer under Supporting Detail to test changes.
      </div>
    ` : '';

    const topActionsHtml = topActions.length > 0 ? `
      <div class="top-actions-card">
        <h3>What to do first</h3>
        <p class="panel-sub" style="margin-bottom:8px;">Top ${topActions.length} triggered requirement(s), selected by blocking gates &rarr; live-today obligations &rarr; earliest High-Risk prerequisites.</p>
        <ol class="top-actions-list">
          ${topActions.map((a) => `
            <li>
              <div class="top-action-head">
                <button type="button" class="req-pill-btn ${a.layer === 'dora' ? 'req-dora' : 'req-ai'}" data-open-req="${esc(a.id)}">${esc(a.id)}</button>
                <span class="badge ${a.type === 'Law' ? 'badge-law' : 'badge-design'}">${esc(a.reason)}</span>
              </div>
              <div class="top-action-text">${esc(a.requirement)}</div>
            </li>
          `).join('')}
        </ol>
      </div>
    ` : '';

    const stageGroupsHtml = stageGroups.length > 0
      ? stageGroups.map((group, idx) => {
          const groupDone = group.items.filter((it) => state.checkedReqs[it.req.id]).length;
          const detailsId = `stage_group_${group.id}`;
          const openAttr = isDetailsOpen(detailsId, idx === 0) ? 'open' : '';
          const stageTitle = group.unassigned ? group.name : `Stage ${group.order}: ${group.name}`;
          const itemsHtml = group.items.map(({ req: r, alsoInStages }) => {
            const done = Boolean(state.checkedReqs[r.id]);
            return `
              <div class="check-item ${done ? 'is-done' : ''}">
                <div class="check-row">
                  <input type="checkbox" id="chk-${esc(r.id)}" data-check-req="${esc(r.id)}" ${done ? 'checked' : ''} aria-label="Mark ${esc(r.id)} complete" />
                  <div class="check-req-body">
                    <div class="check-req-top">
                      <button type="button" class="req-pill-btn ${r.layer === 'dora' ? 'req-dora' : 'req-ai'}" data-open-req="${esc(r.id)}">${esc(r.id)}</button>
                      ${layerBadge(r.layer)} ${tagBadge(r.diff_tag)}
                      ${r.bridge_id ? `<span class="badge badge-bridge">${esc(formatBridgeLabel(r.bridge_id))}</span>` : ''}
                      <span class="mono check-meta">${esc(r.source)} &middot; v1.0: ${esc(r.target_section)}</span>
                    </div>
                    <label for="chk-${esc(r.id)}" class="check-req-text">${esc(r.requirement)}</label>
                    ${alsoInStages.length ? `<div class="also-stages">Also in: ${esc(alsoInStages.join(' · '))}</div>` : ''}
                  </div>
                </div>
              </div>
            `;
          }).join('');
          return `
            <details class="stage-check-group" data-details-id="${esc(detailsId)}" ${openAttr}>
              <summary class="stage-check-summary">
                <span class="stage-check-title">${esc(stageTitle)}</span>
                <span class="mono stage-check-count">${groupDone} / ${group.items.length} done</span>
              </summary>
              <div class="stage-check-body">${itemsHtml}</div>
            </details>
          `;
        }).join('')
      : '<p class="empty-msg">No requirements match this filter.</p>';

    const youBadge = '<span class="you-badge">★ YOUR USE CASE</span>';
    /** @param {EvaluationVerdict['quadrant']} q @returns {string} */
    const qMark = (q) => v.quadrant === q ? youBadge : '';

    const bridgesHtml = v.triggeredBridgeIds.length
      ? /** @type {ConvergenceBridge[]} */ (v.triggeredBridgeIds.map(getBridgeById).filter(Boolean)).map((br) => `
          <div class="bridge-card active" style="cursor:default;">
            <div class="bridge-id">${esc(br.id)} &middot; Shared Control</div>
            <h3>${esc(br.name)}</h3>
            <div class="bridge-hooks"><span class="hook-ai">${esc(br.ai_act_articles.join(', '))}</span><span>&harr;</span><span class="hook-dora">${esc(br.dora_articles.join(', '))}</span></div>
            <p>${esc(br.unified_control)}</p>
          </div>
        `).join('')
      : '<p class="empty-msg">No shared controls triggered for this use case.</p>';

    const krisHtml = v.triggeredKriIds.length
      ? mrmData.new_kris.filter((k) => v.triggeredKriIds.includes(k.id)).map((k) => `
          <tr>
            <td class="mono"><strong>${esc(k.id)}</strong></td>
            <td>${esc(k.indicator)}</td>
            <td><span class="rag-pill rag-green">${esc(k.green)}</span></td>
            <td><span class="rag-pill rag-amber">${esc(k.amber)}</span></td>
            <td><span class="rag-pill rag-red">${esc(k.red)}</span></td>
          </tr>
        `).join('')
      : '<tr><td colspan="5" class="text-muted">No new v2.0 KRIs triggered.</td></tr>';

    const testsSource = mrmData.new_validation_tests.filter((t) => {
      if (v.triggeredTestTypes === 'none') return false;
      if (v.triggeredTestTypes === 'both') return true;
      if (v.triggeredTestTypes === 'genai') return t.model.includes('GenAI');
      return t.model.includes('ML');
    });
    const testsHtml = testsSource.length
      ? testsSource.map((t) => `
          <tr>
            <td><strong>${esc(t.model)}</strong></td>
            <td>${esc(t.property)}</td>
            <td>${esc(t.metric)}</td>
            <td><span class="rag-pill rag-green">${esc(t.green)}</span></td>
            <td><span class="rag-pill rag-amber">${esc(t.amber)}</span></td>
            <td><span class="rag-pill rag-red">${esc(t.red)}</span></td>
          </tr>
        `).join('')
      : '<tr><td colspan="6" class="text-muted">No AI/ML or GenAI Appendix E.2 tests triggered.</td></tr>';

    const matrixInner = v.quadrant === 'BLOCKED'
      ? `<div class="warn-box warn-critical"><div class="warn-title">Blocked outside matrix — Article 5 Prohibited AI</div><div class="warn-detail">This use case cannot proceed under the EU AI Act.</div></div>`
      : `
        <div class="matrix-2x2">
          <div class="axis-head">EU AI Act &darr;<br/>DORA &rarr;</div>
          <div class="axis-head axis-head-dora">Moderate / Low DORA<span>(mostly internal stack)</span></div>
          <div class="axis-head axis-head-dora">High DORA<span>(external LLM API / SaaS / CTPP)</span></div>
          <div class="axis-head axis-head-ai">High AI Act<span>(Annex III 5(b))</span></div>
          <div class="quad-card ${v.quadrant === 'G.6' ? 'quad-you' : ''}" style="cursor:default;"><div class="quad-axes-mobile"><span class="badge badge-ai">High AI Act</span><span class="badge badge-dora">Mod/Low DORA</span></div><div class="quad-id"><span>G.6 Benchmark</span>${qMark('G.6')}</div><div class="quad-title">In-House Retail Mortgage ML Score</div><div class="quad-desc">High AI Act (Dec 2027) · Moderate DORA</div></div>
          <div class="quad-card ${v.quadrant === 'G.8' ? 'quad-you' : ''}" style="cursor:default;"><div class="quad-axes-mobile"><span class="badge badge-ai">High AI Act</span><span class="badge badge-dora">High DORA</span></div><div class="quad-id"><span>G.8 Benchmark</span>${qMark('G.8')}</div><div class="quad-title">Vendor SaaS Credit AI Platform</div><div class="quad-desc">High AI Act · High DORA (Dual Peak)</div></div>
          <div class="axis-head axis-head-ai">Lower / Out<span>(Non-5(b) / &sect;2.3.3)</span></div>
          <div class="quad-card ${v.quadrant === 'OOS' ? 'quad-you' : 'quad-oos'}" style="cursor:default;"><div class="quad-axes-mobile"><span class="badge badge-unchanged">Lower / Out</span><span class="badge badge-reused">Low/Mod DORA</span></div><div class="quad-id"><span>Lower / Out of Scope</span>${qMark('OOS')}</div><div class="quad-title">Non-Credit / Internal / Fixed-Rule Tools</div><div class="quad-desc">Lower AI Act · Low/Moderate DORA</div></div>
          <div class="quad-card ${v.quadrant === 'G.7' ? 'quad-you' : ''}" style="cursor:default;"><div class="quad-axes-mobile"><span class="badge badge-unchanged">Lower AI Act</span><span class="badge badge-dora">High DORA</span></div><div class="quad-id"><span>G.7 Benchmark</span>${qMark('G.7')}</div><div class="quad-title">Internal Regulatory RAG Copilot</div><div class="quad-desc">Lower AI Act · High DORA (Live Today)</div></div>
        </div>
      `;

    /** @param {string} id @param {boolean} def @returns {string} */
    const supportOpen = (id, def) => (isDetailsOpen(id, def) ? 'open' : '');

    const allFourUndetermined = (
      v.aiActLevel === 'UNDETERMINED' &&
      v.aiActRole === 'UNDETERMINED' &&
      v.doraLevel === 'UNDETERMINED' &&
      v.mrmTier === 'UNDETERMINED'
    );
    const missingGuidance = buildMissingQuestionsGuidance(v.missingGates);
    const missingGuidanceHtml = missingGuidance.length ? `
      <div class="missing-guidance-card">
        <h3>What we still need (${missingGuidance.length} question${missingGuidance.length === 1 ? '' : 's'})</h3>
        <p class="panel-sub">Answer these open questions to complete the compliance verdict. Click below to edit your answers.</p>
        <ul class="missing-guidance-list">
          ${missingGuidance.map((item) => `
            <li class="missing-guidance-item">
              <div class="missing-guidance-head"><strong>Question ${item.number}: ${esc(item.title)}</strong> <span class="meta-mono">G${item.number}</span></div>
              <div class="missing-guidance-why">${esc(item.whyItMatters)}</div>
              <div class="missing-guidance-owner"><strong>Who can usually answer:</strong> ${esc(item.whoCanAnswer)}</div>
            </li>
          `).join('')}
        </ul>
        <div class="no-print" style="margin-top:10px;">
          <button type="button" class="btn-primary" id="btn-answer-missing">Answer missing questions</button>
        </div>
      </div>
    ` : '';

    const verdictCardsHtml = allFourUndetermined ? missingGuidanceHtml : `
        <div class="verdict-grid">
          ${getVerdictCardMeta(v).map((c) => `
            <div class="verdict-card ${c.toneClass}">
              <div class="verdict-card-head">
                <div class="verdict-label">${esc(c.label)}</div>
                <span class="verdict-sev-tag">${esc(c.severityTag)}</span>
              </div>
              <div class="verdict-value">${esc(c.value)}</div>
            </div>
          `).join('')}
        </div>
        ${missingGuidanceHtml}
    `;

    const firstUserMsg = state.messages.find((m) => m.role === 'user');
    const printDate = new Date().toISOString().slice(0, 10);
    const printMetaHtml = `
      <div class="print-only print-meta-box">
        <div><strong>Assessment date:</strong> ${esc(printDate)} &middot; <strong>Source:</strong> MRM Framework v2.0 Use-Case Assessor</div>
        ${firstUserMsg ? `<div><strong>Project description:</strong> ${esc(firstUserMsg.text)}</div>` : ''}
        <div><strong>Answer sources:</strong> ${getRelevantGates(state.answers).map((gid) => {
          const g = GATES.find((x) => x.id === gid);
          return g ? `Q${g.number}=${esc(provLabel(state.gateProvenance[g.id]))}` : '';
        }).filter(Boolean).join(', ')}</div>
        <div class="print-disclaimer"><strong>Notice:</strong> Informational architectural reference only. Not legal or regulatory advice.</div>
      </div>
    `;

    return `
      <section class="card-panel assessor-card report-section" id="step-3-report">
        <div class="assessor-card-head">
          <div>
            <div class="drawer-eyebrow">Stage 1 Intake &amp; Compliance Determination</div>
            <h2 style="margin-top:2px;">${allFourUndetermined ? 'What we still need' : 'Assessment Verdict'}</h2>
          </div>
          <div class="no-print"><button type="button" class="btn-primary" id="btn-print">Print / Save as PDF</button></div>
        </div>

        ${printMetaHtml}
        ${presetNoticeHtml}

        <div class="verdict-summary-banner">${esc(summaryText)}</div>

        ${verdictCardsHtml}

        ${priorityWarnings.length ? `<div class="warn-stack">${renderWarningList(priorityWarnings)}</div>` : ''}

        ${topActionsHtml}

        <div class="two-col report-deadlines">
          <div class="list-box deadline-live">
            <h4>Live Today (No Grace Period)</h4>
            <ul>${v.deadlines.liveToday.length ? v.deadlines.liveToday.map((d) => `<li>${esc(d)}</li>`).join('') : '<li>None triggered.</li>'}</ul>
          </div>
          <div class="list-box deadline-2027">
            <h4>Build Runway (Due 2 December 2027)</h4>
            <ul>${v.deadlines.dueDec2027.length ? v.deadlines.dueDec2027.map((d) => `<li>${esc(d)}</li>`).join('') : '<li>No Annex III High-Risk Dec 2027 items triggered.</li>'}</ul>
          </div>
        </div>

        <div class="checklist-header">
          <div>
            <h3 style="margin:0;">Compliance Checklist by Lifecycle Stage (${allReqs.length} Triggered Requirements)</h3>
            <p class="panel-sub" style="margin:2px 0 0;">Each requirement appears once under its earliest stage. Click any ID pill to inspect source &amp; v1.0 clause.</p>
          </div>
          <div class="progress-wrap">
            <span class="progress-label">${checkedCount} / ${allReqs.length} (${pct}%)</span>
            <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
        </div>

        <div class="filter-bar no-print" style="margin-bottom:12px;">
          ${[
            { k: 'ALL', l: `All (${allReqs.length})` },
            { k: 'AI', l: `EU AI Act (${allReqs.filter((r) => r.layer === 'eu_ai_act').length})` },
            { k: 'DORA', l: `DORA (${allReqs.filter((r) => r.layer === 'dora').length})` },
            { k: 'BRIDGES', l: `Bridges (${allReqs.filter((r) => r.bridge_id).length})` }
          ].map((f) => `<button type="button" class="filter-btn ${state.checklistFilter === f.k ? 'active' : ''}" data-check-filter="${f.k}">${esc(f.l)}</button>`).join('')}
        </div>

        <div class="stage-groups-stack">${stageGroupsHtml}</div>

        <div class="support-section">
          <h3 class="support-heading">Supporting Detail</h3>

          <details class="support-details" data-details-id="support_gates" ${supportOpen('support_gates', v.missingGates.length > 0)}>
            <summary>Your answers &amp; override controls ${v.missingGates.length ? `(${v.missingGates.length} unanswered)` : `(${getRelevantGates(state.answers).length} relevant)`}</summary>
            <div class="support-body">${renderCollapsedGates(v)}</div>
          </details>

          ${v.quadrant !== 'UNDETERMINED' ? `
          <details class="support-details" data-details-id="support_matrix" ${supportOpen('support_matrix', false)}>
            <summary>2&times;2 Risk Asymmetry Matrix (Placement vs. Benchmarks G.6&ndash;G.8)</summary>
            <div class="support-body">${matrixInner}</div>
          </details>
          ` : ''}

          <details class="support-details" data-details-id="support_bridges" ${supportOpen('support_bridges', false)}>
            <summary>Shared controls (${v.triggeredBridgeIds.length})</summary>
            <div class="support-body"><div class="bridges-grid">${bridgesHtml}</div></div>
          </details>

          <details class="support-details" data-details-id="support_kris_tests" ${supportOpen('support_kris_tests', false)}>
            <summary>Triggered KRIs (${v.triggeredKriIds.length}) &amp; Validation Tests (${testsSource.length})</summary>
            <div class="support-body">
              <div class="stacked-tables">
                <div>
                  <h4 class="support-subhead">Triggered New KRIs (Appendix C)</h4>
                  <div class="data-table-wrap"><table class="data-table"><thead><tr><th>ID</th><th>Indicator</th><th>Green</th><th>Amber</th><th>Red</th></tr></thead><tbody>${krisHtml}</tbody></table></div>
                </div>
                <div>
                  <h4 class="support-subhead">Triggered Validation Tests (Appendix E.2)</h4>
                  <div class="data-table-wrap"><table class="data-table"><thead><tr><th>Model</th><th>Property</th><th>Metric</th><th>Green</th><th>Amber</th><th>Red</th></tr></thead><tbody>${testsHtml}</tbody></table></div>
                </div>
              </div>
            </div>
          </details>

          ${v.openLegalPoints && v.openLegalPoints.length ? `
          <details class="support-details" data-details-id="support_open_legal" ${supportOpen('support_open_legal', false)}>
            <summary>Open legal points (${v.openLegalPoints.length}) — require Legal / DPO confirmation</summary>
            <div class="support-body open-legal-list">
              ${v.openLegalPoints.map((pt) => `
                <div class="open-legal-item">
                  <div class="open-legal-head">
                    <strong>${esc(pt.topic)}</strong>
                    <span class="meta-mono">${esc(pt.req_ids.join(', '))}</span>
                  </div>
                  <p>${esc(pt.uncertainty)}</p>
                  <div class="open-legal-meta"><strong>Who should confirm:</strong> ${esc(pt.who_confirms)} &middot; <span class="mono">${esc(pt.reference)}</span></div>
                </div>
              `).join('')}
            </div>
          </details>
          ` : ''}

          <details class="support-details trace-box" data-details-id="support_audit" ${supportOpen('support_audit', false)}>
            <summary>Audit Trail: Rule Trace (${v.ruleTrace.length} steps), Notes &amp; Answer Sources</summary>
            <div class="support-body">
              ${infoWarnings.length ? `<div class="warn-stack" style="margin-bottom:12px;">${renderWarningList(infoWarnings)}</div>` : ''}
              <ol>${v.ruleTrace.map((line) => `<li>${esc(line)}</li>`).join('')}</ol>
              <div class="audit-prov">
                <strong>Answer sources:</strong>
                ${getRelevantGates(state.answers).map((gid) => {
                  const g = GATES.find((x) => x.id === gid);
                  return g ? `<span class="mono">Q${g.number} (G${g.number})=${esc(provLabel(state.gateProvenance[g.id]))}</span>` : '';
                }).join('')}
              </div>
            </div>
          </details>
        </div>
      </section>
    `;
  }

  function render() {
    const rootEl = document.getElementById('assessor-view');
    if (!rootEl) return;
    const snap = captureFocusSnapshot(rootEl);
    rootEl.innerHTML = renderChatCard() + renderConfirmationCard() + renderReport();
    bindEvents(rootEl);
    restoreFocusSnapshot(rootEl, snap);
  }

  function submitChatInput() {
    const inputEl = document.getElementById('chat-input');
    const txt = (inputEl instanceof HTMLTextAreaElement ? inputEl.value : '').trim();
    if (!txt || state.loading) return;
    if (isLiveBackend()) {
      sendToLlm(txt);
    } else if (state.messages.length === 0) {
      state.draftInput = txt;
      runOfflineFallback(txt);
    }
  }

  /** @param {Element} rootEl */
  function bindEvents(rootEl) {
    const toggleConn = rootEl.querySelector('#btn-toggle-conn');
    if (toggleConn) toggleConn.addEventListener('click', () => { state.connOpen = !state.connOpen; render(); });

    const closeConn = rootEl.querySelector('#btn-close-conn');
    if (closeConn) closeConn.addEventListener('click', () => { state.connOpen = false; render(); });

    rootEl.querySelectorAll('[data-backend]').forEach((el) => {
      el.addEventListener('change', () => {
        const inp = /** @type {HTMLInputElement} */ (el);
        const chosen = /** @type {BackendId} */ (inp.value);
        state.selectedBackend = chosen;
        state.error = '';
        state.errorDetail = '';
        const b = state.proxyConfig.backends || {};
        const needsKeyInput = (chosen === 'gemini_api' || chosen === 'openai_api') && !b[chosen] && !resolveClientApiKey(state.apiKeys, chosen);
        if (!needsKeyInput) {
          state.connOpen = false;
          render();
          const btn = document.getElementById('btn-toggle-conn');
          if (btn) btn.focus({ preventScroll: true });
          return;
        }
        render();
      });
    });

    const apiModel = rootEl.querySelector('#api-model');
    if (apiModel) {
      apiModel.addEventListener('input', (e) => {
        if (state.selectedBackend === 'gemini_api' || state.selectedBackend === 'openai_api') {
          state.apiModels[state.selectedBackend] = /** @type {HTMLInputElement} */ (e.target).value;
        }
      });
    }

    const apiKey = rootEl.querySelector('#api-key');
    if (apiKey) {
      apiKey.addEventListener('input', (e) => {
        const provider = state.selectedBackend;
        if (provider === 'gemini_api' || provider === 'openai_api') {
          state.apiKeys[provider] = /** @type {HTMLInputElement} */ (e.target).value;
          try { sessionStorage.setItem(getKeyStorageName(provider), state.apiKeys[provider]); } catch (_err) {}
        }
      });
    }

    rootEl.querySelectorAll('[data-preset-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = PRESETS.find((x) => x.id === btn.getAttribute('data-preset-id'));
        if (p) handlePreset(p);
      });
    });

    const resetBtn = rootEl.querySelector('#btn-reset');
    if (resetBtn) resetBtn.addEventListener('click', () => { resetAll(); render(); });

    const chatInput = rootEl.querySelector('#chat-input');
    if (chatInput) {
      chatInput.addEventListener('input', (e) => {
        const val = /** @type {HTMLTextAreaElement} */ (e.target).value;
        if (state.messages.length === 0) state.draftInput = val;
        else state.replyInput = val;
      });
      chatInput.addEventListener('keydown', (ev) => {
        const e = /** @type {KeyboardEvent} */ (ev);
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          submitChatInput();
        }
      });
    }

    const sendBtn = rootEl.querySelector('#btn-send');
    if (sendBtn) sendBtn.addEventListener('click', submitChatInput);

    rootEl.querySelectorAll('[data-append-reply]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const piece = chip.getAttribute('data-append-reply') || '';
        const cur = (state.replyInput || '').trim();
        state.replyInput = cur ? `${cur}; ${piece}` : piece;
        render();
        const ci = document.getElementById('chat-input');
        if (ci) ci.focus();
      });
    });

    rootEl.querySelectorAll('[data-fallback-q]').forEach((el) => {
      el.addEventListener('change', () => {
        const inp = /** @type {HTMLInputElement} */ (el);
        const qid = inp.getAttribute('data-fallback-q');
        if (qid) state.fallbackSelections[qid] = inp.value;
        render();
      });
    });

    const cancelBtn = rootEl.querySelector('#btn-cancel-request');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        if (state.abortController) state.abortController.abort();
      });
    }

    const retryBtn = rootEl.querySelector('#btn-retry-send');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        const txt = state.lastFailedText;
        if (txt && !state.loading) sendToLlm(txt);
      });
    }

    const switchOfflineMid = rootEl.querySelector('#btn-switch-offline-midflight');
    const switchOfflineErr = rootEl.querySelector('#btn-switch-offline-err');
    const doSwitchOffline = () => {
      if (state.abortController) state.abortController.abort();
      const firstUserMsg = state.messages.find((m) => m.role === 'user');
      const fallbackText = state.lastFailedText || state.draftInput || (firstUserMsg ? firstUserMsg.text : '');
      state.selectedBackend = 'offline';
      state.error = '';
      state.errorDetail = '';
      if (fallbackText && fallbackText.trim()) {
        state.messages = [];
        state.llmHistory = [];
        runOfflineFallback(fallbackText.trim());
      } else {
        render();
      }
    };
    if (switchOfflineMid) switchOfflineMid.addEventListener('click', doSwitchOffline);
    if (switchOfflineErr) switchOfflineErr.addEventListener('click', doSwitchOffline);

    const answerMissingBtn = rootEl.querySelector('#btn-answer-missing');
    if (answerMissingBtn) {
      answerMissingBtn.addEventListener('click', () => {
        state.openDetails.support_gates = true;
        state.gatesExpanded = true;
        render();
        const gatesEl = rootEl.querySelector('[data-details-id="support_gates"]');
        if (gatesEl) gatesEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    const applyFbBtn = rootEl.querySelector('#btn-apply-fallback');
    if (applyFbBtn) {
      applyFbBtn.addEventListener('click', () => {
        const unanswered = state.fallbackQuestions.filter((q) => !state.fallbackSelections[q.id]);
        if (unanswered.length > 0) {
          state.fallbackAttempted = true;
          announceStatus(`${unanswered.length} answer(s) needed`);
          render();
          const firstMissingCard = rootEl.querySelector(`[data-clarify-card="${unanswered[0].id}"]`);
          if (firstMissingCard) {
            firstMissingCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            const firstRadio = firstMissingCard.querySelector('input[type="radio"]');
            if (firstRadio instanceof HTMLInputElement) firstRadio.focus({ preventScroll: true });
          }
          return;
        }
        state.fallbackAttempted = false;
        state.error = '';
        state.errorDetail = '';
        /** @type {FollowUpConflict[]} */
        let allConflicts = [];
        /** @type {GateProvenanceMap} */
        const nextProv = { ...state.gateProvenance };
        state.fallbackQuestions.forEach((q) => {
          const picked = q.options.find((o) => o.id === state.fallbackSelections[q.id]);
          if (!picked) return;
          const applied = applyFollowUpSelection(state.answers, state.extracted, picked.maps, picked.label);
          state.answers = applied.answers;
          state.extracted = applied.extracted;
          allConflicts = allConflicts.concat(applied.conflicts);
          const conflictedIds = new Set(applied.conflicts.map((c) => c.gateId));
          Object.entries(picked.maps || {}).forEach(([k, val]) => {
            if (k === 'addFlags' || k === 'gate_9_clear_pii') {
              nextProv.gate_9_data_dynamic = 'confirmed';
            } else if (!conflictedIds.has(k)) {
              const gid = /** @type {GateId} */ (k);
              nextProv[gid] = isGateUnset(val) ? 'unset' : 'confirmed';
            }
          });
        });
        GATES.forEach((g) => {
          if (g.type !== 'multi' && isGateUnset(state.answers[g.id])) nextProv[g.id] = 'unset';
          else if (!nextProv[g.id]) nextProv[g.id] = g.type === 'multi' ? 'inferred' : 'inferred';
        });
        state.conflicts = allConflicts;
        state.fallbackQuestions = [];
        state.gateProvenance = nextProv;
        const missing = getMissingRelevantGates(state.answers);
        state.awaitingConfirmation = true;
        state.showReport = false;
        state.gatesExpanded = true;
        if (allConflicts.length > 0) {
          state.projectSummary = `Clarified offline with ${allConflicts.length} conflict(s) preserved at higher risk for review.`;
        } else if (missing.length > 0) {
          state.projectSummary = `Clarified offline with ${missing.length} unanswered question(s) — review before seeing the result.`;
        } else {
          state.projectSummary = 'Clarified offline — review your proposed answers before seeing the result.';
        }
        render();
        const el = document.getElementById('step-2-confirm');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    const confirmGatesBtn = rootEl.querySelector('#btn-confirm-gates');
    if (confirmGatesBtn) {
      confirmGatesBtn.addEventListener('click', () => {
        state.gateProvenance = confirmGateProvenance(state.answers, state.gateProvenance);
        state.awaitingConfirmation = false;
        state.showReport = true;
        state.gatesExpanded = getMissingRelevantGates(state.answers).length > 0;
        render();
        announceStatus('Verdict ready');
        const el = document.getElementById('step-3-report');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    const toggleGatesBtn = rootEl.querySelector('#btn-toggle-gates-panel');
    if (toggleGatesBtn) {
      toggleGatesBtn.addEventListener('click', () => { state.gatesExpanded = !state.gatesExpanded; render(); });
    }

    rootEl.querySelectorAll('[data-gate-single]').forEach((el) => {
      el.addEventListener('change', () => {
        const inp = /** @type {HTMLInputElement} */ (el);
        const gid = /** @type {GateId | null} */ (inp.getAttribute('data-gate-single'));
        if (!gid) return;
        /** @type {Record<string, any>} */ (state.answers)[gid] = inp.value;
        state.gateProvenance[gid] = 'overridden';
        render();
      });
    });

    rootEl.querySelectorAll('[data-gate-multi]').forEach((el) => {
      el.addEventListener('change', () => {
        const inp = /** @type {HTMLInputElement} */ (el);
        const gid = /** @type {GateId | null} */ (inp.getAttribute('data-gate-multi'));
        if (!gid) return;
        const val = /** @type {GateDataFlag} */ (inp.value);
        const current = state.answers[gid];
        /** @type {GateDataFlag[]} */
        const arr = Array.isArray(current) ? current.slice() : [];
        if (inp.checked && !arr.includes(val)) arr.push(val);
        if (!inp.checked) {
          const idx = arr.indexOf(val);
          if (idx >= 0) arr.splice(idx, 1);
        }
        /** @type {Record<string, any>} */ (state.answers)[gid] = arr;
        state.gateProvenance[gid] = 'overridden';
        render();
      });
    });

    rootEl.querySelectorAll('[data-check-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = /** @type {AssessorState['checklistFilter'] | null} */ (btn.getAttribute('data-check-filter'));
        if (filter) state.checklistFilter = filter;
        render();
      });
    });

    rootEl.querySelectorAll('[data-check-req]').forEach((el) => {
      el.addEventListener('change', () => {
        const chk = /** @type {HTMLInputElement} */ (el);
        const reqId = chk.getAttribute('data-check-req');
        if (reqId) state.checkedReqs[reqId] = chk.checked;
        render();
      });
    });

    rootEl.querySelectorAll('[data-open-req]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const reqId = btn.getAttribute('data-open-req');
        if (reqId) openReqDrawer(reqId);
      });
    });

    rootEl.querySelectorAll('details[data-details-id]').forEach((el) => {
      el.addEventListener('toggle', () => {
        const det = /** @type {HTMLDetailsElement} */ (el);
        const did = det.getAttribute('data-details-id');
        if (did) state.openDetails[did] = det.open;
      });
    });

    const printBtn = rootEl.querySelector('#btn-print');
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        expandReportForPrint();
        window.print();
        setTimeout(restoreReportAfterPrint, 300);
      });
    }
  }

  /** @type {PrePrintDetailsEntry[] | null} */
  let prePrintDetailsSnapshot = null;

  function expandReportForPrint() {
    const reportEl = document.getElementById('step-3-report');
    if (!reportEl) return;
    if (!prePrintDetailsSnapshot) {
      prePrintDetailsSnapshot = /** @type {HTMLDetailsElement[]} */ (Array.from(reportEl.querySelectorAll('details'))).map((d) => ({ el: d, open: d.open }));
    }
    reportEl.querySelectorAll('details').forEach((d) => { /** @type {HTMLDetailsElement} */ (d).open = true; });
  }

  function restoreReportAfterPrint() {
    if (!prePrintDetailsSnapshot) return;
    prePrintDetailsSnapshot.forEach(({ el, open }) => {
      if (el && el.isConnected) el.open = open;
    });
    prePrintDetailsSnapshot = null;
  }

  async function detectProxy() {
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
    try {
      const res = await fetch('/api/config', { cache: 'no-store' });
      if (!res.ok) return;
      const cfg = await res.json();
      if (cfg && cfg.proxyAvailable) {
        state.proxyConfig = {
          available: true,
          defaultBackend: cfg.defaultBackend || null,
          backends: cfg.backends || { agy_cli: false, claude_cli: false, gemini_api: false, openai_api: false }
        };
        if (cfg.defaultBackend) state.selectedBackend = cfg.defaultBackend;
        else if (resolveClientApiKey(state.apiKeys, 'gemini_api')) state.selectedBackend = 'gemini_api';
        else if (resolveClientApiKey(state.apiKeys, 'openai_api')) state.selectedBackend = 'openai_api';
      }
    } catch (_err) {
      // Static server / offline
    }
  }

  /** @returns {Promise<MrmDiffData>} */
  async function loadData() {
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      try {
        const res = await fetch('data/mrm_v1_to_v2_diff.json', { cache: 'no-store' });
        if (res.ok) return /** @type {MrmDiffData} */ (await res.json());
      } catch (_err) {}
    }
    if (window.MRM_DIFF_DATA) return window.MRM_DIFF_DATA;
    throw new Error('Could not load data/mrm_v1_to_v2_diff.json or data/mrm_v1_to_v2_diff.js');
  }

  async function init() {
    try {
      try {
        state.apiKeys.gemini_api = sessionStorage.getItem(getKeyStorageName('gemini_api')) || '';
        state.apiKeys.openai_api = sessionStorage.getItem(getKeyStorageName('openai_api')) || '';
      } catch (_err) {}
      state.data = await loadData();
      initEmptyAnswers();
      await detectProxy();
      const drawerClose = document.getElementById('drawer-close');
      const drawerBackdrop = document.getElementById('drawer-backdrop');
      if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
      if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
      document.addEventListener('keydown', handleDrawerKeydown);
      window.addEventListener('beforeprint', expandReportForPrint);
      window.addEventListener('afterprint', restoreReportAfterPrint);
      render();
    } catch (err) {
      const view = document.getElementById('assessor-view');
      const msg = err instanceof Error ? err.message : String(err);
      if (view) {
        view.innerHTML = `
        <div class="card-panel" style="border-color:#FCA5A5;background:#FEF2F2;color:#991B1B;">
          <h3>Failed to load assessor data</h3>
          <p>${esc(msg)}</p>
        </div>
      `;
      }
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})(typeof window !== 'undefined' ? window : globalThis);
