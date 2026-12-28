'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const vm = require('node:vm');

const mrmData = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'data', 'mrm_v1_to_v2_diff.json'), 'utf8')
);

const assessor = require(path.join(__dirname, '..', 'assessor.js'));

function emptyAnswers() {
  return {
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

function g6Complete() {
  return {
    gate_1_scope: 'ai_ml',
    gate_2_prohibited: 'no',
    gate_3_natural_person_credit: 'yes',
    gate_4_fraud_derogation: 'profiles_natural_persons',
    gate_5_role: 'in_house',
    gate_6_interaction_gpai: 'none',
    gate_7_autonomy_materiality: 'automated_core',
    gate_8_dora_hosting: 'internal_critical',
    gate_9_data_dynamic: []
  };
}

function g7Complete() {
  return {
    gate_1_scope: 'genai_rag',
    gate_2_prohibited: 'no',
    gate_3_natural_person_credit: 'no',
    gate_4_fraud_derogation: 'not_applicable',
    gate_5_role: 'vendor_as_is',
    gate_6_interaction_gpai: 'direct_interaction_gpai',
    gate_7_autonomy_materiality: 'low_support',
    gate_8_dora_hosting: 'external_critical',
    gate_9_data_dynamic: ['confidential_external_api']
  };
}

function fraudComplete() {
  return {
    gate_1_scope: 'ai_ml',
    gate_2_prohibited: 'no',
    gate_3_natural_person_credit: 'no',
    gate_4_fraud_derogation: 'pure_fraud',
    gate_5_role: 'in_house',
    gate_6_interaction_gpai: 'none',
    gate_7_autonomy_materiality: 'irb_or_medium',
    gate_8_dora_hosting: 'internal_critical',
    gate_9_data_dynamic: []
  };
}

test('A3: all-null answers produce UNDETERMINED with no fabricated facts', () => {
  const v = assessor.evaluateUseCase(emptyAnswers(), mrmData);
  assert.equal(v.aiActTier, 'UNDETERMINED');
  assert.equal(v.aiActLevel, 'UNDETERMINED');
  assert.equal(v.aiActRole, 'UNDETERMINED');
  assert.equal(v.doraLevel, 'UNDETERMINED');
  assert.equal(v.mrmTier, 'UNDETERMINED');
  assert.equal(v.isComplete, false);
  assert.ok(Array.isArray(v.missingGates) && v.missingGates.length >= 6);
  const traceJoined = v.ruleTrace.join(' ');
  assert.doesNotMatch(traceJoined, /Internal low-criticality tool/i);
  assert.doesNotMatch(traceJoined, /Off-the-shelf vendor/i);
});

test('A3: partial known answers still establish known conclusions', () => {
  const p = emptyAnswers();
  p.gate_2_prohibited = 'yes';
  const vp = assessor.evaluateUseCase(p, mrmData);
  assert.equal(vp.aiActLevel, 'PROHIBITED');
  assert.equal(vp.mrmTier, 'BLOCKED');
  assert.equal(vp.doraLevel, 'UNDETERMINED');
  assert.equal(vp.isComplete, false);

  const hr = emptyAnswers();
  hr.gate_1_scope = 'ai_ml';
  hr.gate_2_prohibited = 'no';
  hr.gate_3_natural_person_credit = 'yes';
  hr.gate_4_fraud_derogation = 'profiles_natural_persons';
  const vhr = assessor.evaluateUseCase(hr, mrmData);
  assert.equal(vhr.aiActLevel, 'HIGH');
  assert.equal(vhr.aiActRole, 'UNDETERMINED');
  assert.equal(vhr.doraLevel, 'UNDETERMINED');
  assert.equal(vhr.mrmTier, 'UNDETERMINED');
  assert.equal(vhr.isComplete, false);
});

test('A3: nulling each relevant gate marks it missing for G.6, G.7, and fraud', () => {
  for (const [label, base] of [
    ['G.6', g6Complete()],
    ['G.7', g7Complete()],
    ['Fraud', fraudComplete()]
  ]) {
    const full = assessor.evaluateUseCase(base, mrmData);
    assert.equal(full.isComplete, true, `${label} baseline should be complete`);
    assert.deepEqual(full.missingGates, [], `${label} baseline should have no missing gates`);

    const relevant = assessor.getRelevantGates(base).filter((gid) => {
      const g = assessor.GATES.find((x) => x.id === gid);
      return g && g.type !== 'multi';
    });
    assert.ok(relevant.includes('gate_4_fraud_derogation'), `${label} should check gate_4 alignment`);

    for (const gid of relevant) {
      const partial = { ...base, [gid]: null };
      const res = assessor.evaluateUseCase(partial, mrmData);
      assert.equal(res.isComplete, false, `${label} with ${gid}=null must be incomplete`);
      assert.ok(res.missingGates.includes(gid), `${label} with ${gid}=null must list ${gid} in missingGates`);
    }
  }
});

test('A3: parseLlmJson flags missing relevant gates on empty ready payload', () => {
  const parsed = assessor.parseLlmJson('{"status":"ready","gates":{}}');
  assert.equal(parsed.ok, true);
  assert.ok(Array.isArray(parsed.payload.missingGates) && parsed.payload.missingGates.length > 0);
});

test('A4: consumer credit scoring with data quality checks is High-Risk, not vetting', () => {
  const text = 'XGBoost credit scoring of consumers for loan approval, automated credit decisions, with data quality checks. Built in-house, hosted internally.';
  assert.equal(typeof assessor.isDataVettingOrCodingContext, 'function');
  assert.equal(assessor.isDataVettingOrCodingContext(text), false);
  const sig = assessor.extractSignals(text);
  assert.equal(sig.gate_3_natural_person_credit.value, 'yes');
  const answers = {};
  for (const g of assessor.GATES) {
    answers[g.id] = sig[g.id] ? sig[g.id].value : (g.type === 'multi' ? [] : null);
  }
  const v = assessor.evaluateUseCase(answers, mrmData);
  assert.equal(v.aiActLevel, 'HIGH');
});

test('A4: XGBoost approving personal loans with data validation pipeline is never Minimal Risk', () => {
  const text = 'XGBoost model approving personal loans; includes data validation pipeline.';
  assert.equal(assessor.isDataVettingOrCodingContext(text), false);
  const sig = assessor.extractSignals(text);
  assert.notEqual(sig.gate_3_natural_person_credit.value, 'no');
  const answers = {};
  for (const g of assessor.GATES) {
    answers[g.id] = sig[g.id] ? sig[g.id].value : (g.type === 'multi' ? [] : null);
  }
  const v = assessor.evaluateUseCase(answers, mrmData);
  assert.ok(v.aiActLevel === 'HIGH' || v.aiActLevel === 'UNDETERMINED');
});

test('A4: Claude Code via AWS Bedrock AIRB data vetting still follows vetting path', () => {
  const text = 'use claude code through aws bedrock to do the data vetting for RRE AIRB model';
  assert.equal(assessor.isDataVettingOrCodingContext(text), true);
  const sig = assessor.extractSignals(text);
  assert.equal(sig.gate_3_natural_person_credit.value, 'no');
  assert.equal(sig.gate_4_fraud_derogation.value, 'non_material_support');
});

test('A4: follow-up selection does not silently downgrade detected higher-risk gate', () => {
  assert.equal(typeof assessor.applyFollowUpSelection, 'function');
  const current = { gate_3_natural_person_credit: 'yes' };
  const extracted = { gate_3_natural_person_credit: { value: 'yes', inferred: true, evidence: ['Detected retail loan approval'] } };
  const res = assessor.applyFollowUpSelection(current, extracted, { gate_3_natural_person_credit: 'no' }, 'Human QA only');
  assert.equal(res.answers.gate_3_natural_person_credit, 'yes');
  assert.equal(res.conflicts.length, 1);
  assert.equal(res.conflicts[0].gateId, 'gate_3_natural_person_credit');
  assert.equal(res.conflicts[0].currentValue, 'yes');
  assert.equal(res.conflicts[0].proposedValue, 'no');
});

test('A5: detected emotion recognition overrides general denial as potential Art. 5', () => {
  const text = 'AI performs emotion recognition of employees. No prohibited practices.';
  const sig = assessor.extractSignals(text);
  assert.equal(sig.gate_2_prohibited.value, 'potential');
  assert.match(sig.gate_2_prohibited.evidence.join(' '), /emotion recognition/i);
  const answers = emptyAnswers();
  answers.gate_1_scope = 'ai_ml';
  answers.gate_2_prohibited = sig.gate_2_prohibited.value;
  answers.gate_8_dora_hosting = 'internal_low';
  const v = assessor.evaluateUseCase(answers, mrmData);
  assert.equal(v.aiActTier, 'NEEDS LEGAL REVIEW (Potential Art. 5)');
  assert.notEqual(v.aiActLevel, 'LOWER');
});

test('A5: specific negation of Art. 5 terms is not flagged', () => {
  const text = 'AI scoring model; does not use emotion recognition and has no social scoring.';
  const sig = assessor.extractSignals(text);
  assert.equal(sig.gate_2_prohibited.value, 'no');
});

test('A5: fixed_rules combined with prohibited yes or potential surfaces contradiction', () => {
  const vYes = assessor.evaluateUseCase({
    ...emptyAnswers(),
    gate_1_scope: 'fixed_rules',
    gate_2_prohibited: 'yes',
    gate_8_dora_hosting: 'internal_low'
  }, mrmData);
  assert.equal(vYes.aiActLevel, 'PROHIBITED');
  assert.equal(vYes.mrmTier, 'BLOCKED');
  assert.ok(vYes.warnings.some((w) => /contradiction/i.test(w.title) || /contradiction/i.test(w.detail)));

  const vPot = assessor.evaluateUseCase({
    ...emptyAnswers(),
    gate_1_scope: 'fixed_rules',
    gate_2_prohibited: 'potential',
    gate_8_dora_hosting: 'internal_low'
  }, mrmData);
  assert.equal(vPot.aiActTier, 'NEEDS LEGAL REVIEW (Potential Art. 5)');
  assert.ok(vPot.warnings.some((w) => /contradiction/i.test(w.title) || /contradiction/i.test(w.detail)));
});

test('B1: numeric percentage parsing for RWEA/ECL materiality', () => {
  assert.equal(typeof assessor.parseMaterialityPercentage, 'function');
  const cases = [
    ['0.5% of credit RWEA', 'low_support'],
    ['<1% RWEA', 'low_support'],
    ['1% of credit RWEA', 'irb_or_medium'],
    ['2.8% of credit RWEA', 'irb_or_medium'],
    ['4.9% of ECL', 'irb_or_medium'],
    ['5% of credit RWEA', 'automated_core'],
    ['18% of credit RWEA', 'automated_core'],
    ['25% of ECL', 'automated_core'],
    ['95% accuracy and 25% faster', null]
  ];
  for (const [text, expected] of cases) {
    assert.equal(assessor.extractSignals(text).gate_7_autonomy_materiality.value, expected, `Failed for: "${text}"`);
  }
  // Preserves IRB floor & automated-decision override
  assert.equal(assessor.extractSignals('0.5% RWEA IRB model').gate_7_autonomy_materiality.value, 'irb_or_medium');
  assert.equal(assessor.extractSignals('2.8% RWEA automated credit decisions').gate_7_autonomy_materiality.value, 'automated_core');
});

test('B2: negated fine-tuning and modification phrases stay vendor_as_is', () => {
  const cases = [
    'Vendor SaaS ML platform for consumer loans; we will not fine-tune it.',
    'Vendor SaaS AI model used without fine-tuning on internal data.',
    'Off-the-shelf vendor credit platform; no fine-tuning or repurposing.',
    'Third-party SaaS model; we never fine-tune or rebrand it.'
  ];
  for (const text of cases) {
    const sig = assessor.extractSignals(text);
    assert.equal(sig.gate_5_role.value, 'vendor_as_is', `Failed for: "${text}"`);
  }
});

test('B3: corporate creditworthiness is corporate_only; bare creditworthiness is null', () => {
  const corp = assessor.extractSignals('ML model scoring creditworthiness of large corporates');
  assert.equal(corp.gate_3_natural_person_credit.value, 'corporate_only');

  const ambig = assessor.extractSignals('ML model evaluating creditworthiness');
  assert.equal(ambig.gate_3_natural_person_credit.value, null);

  const retail = assessor.extractSignals('ML model evaluating creditworthiness of retail consumers');
  assert.equal(retail.gate_3_natural_person_credit.value, 'yes');
});

test('B4: CV screening tool is outside scope and non-5(b) labels never say Minimal Risk', () => {
  const text = 'In-house CV-screening tool for hiring candidates';
  const sig = assessor.extractSignals(text);
  assert.equal(sig.gate_3_natural_person_credit.value, 'out_of_domain');
  const v = assessor.evaluateUseCase({
    ...emptyAnswers(),
    gate_1_scope: 'ai_ml',
    gate_2_prohibited: 'no',
    gate_3_natural_person_credit: sig.gate_3_natural_person_credit.value,
    gate_8_dora_hosting: 'internal_low'
  }, mrmData);
  assert.equal(v.aiActTier, "OUTSIDE THIS TOOL'S SCOPE — Needs Separate Assessment");
  assert.equal(v.aiActLevel, 'OUT_OF_DOMAIN');
  assert.equal(v.mrmTier, 'Separate Assessment Required');

  const corp = assessor.evaluateUseCase({
    ...g6Complete(),
    gate_3_natural_person_credit: 'corporate_only',
    gate_4_fraud_derogation: null
  }, mrmData);
  assert.doesNotMatch(corp.aiActTier, /MINIMAL RISK/i);
  assert.match(corp.aiActTier, /Not High-Risk under Annex III 5\(b\)/i);

  const g7 = assessor.evaluateUseCase(g7Complete(), mrmData);
  assert.doesNotMatch(g7.aiActTier, /LIMITED RISK/i);
  assert.match(g7.aiActTier, /Not High-Risk under Annex III 5\(b\)/i);
});

test('B5: API keys are isolated per provider', () => {
  assert.equal(typeof assessor.getKeyStorageName, 'function');
  assert.equal(typeof assessor.resolveClientApiKey, 'function');
  assert.notEqual(assessor.getKeyStorageName('gemini_api'), assessor.getKeyStorageName('openai_api'));
  const keys = { gemini_api: 'GEM_KEY', openai_api: '' };
  assert.equal(assessor.resolveClientApiKey(keys, 'gemini_api'), 'GEM_KEY');
  assert.equal(assessor.resolveClientApiKey(keys, 'openai_api'), '');
  assert.equal(assessor.resolveClientApiKey(keys, 'claude_cli'), '');
});

test('C1: AIR-12 triggers for non-high-risk AI under liveToday and no Art. 10(5) refs remain', () => {
  const nonHr = {
    ...g7Complete(),
    gate_9_data_dynamic: ['confidential_external_api', 'special_category_bias']
  };
  const v = assessor.evaluateUseCase(nonHr, mrmData);
  assert.ok(v.triggeredReqIds.includes('AIR-12'));
  assert.ok(v.deadlines.liveToday.some((d) => /Art\. 4a/i.test(d)));
  assert.ok(!v.deadlines.dueDec2027.some((d) => /10\(5\)/.test(d)));

  const filesToScan = [
    '01_v1_to_v2_policy_redline.md',
    '02_delta_requirements_register.md',
    '04_use_case_assessor_plan.md',
    'assessor.js',
    path.join('data', 'mrm_v1_to_v2_diff.json'),
    path.join('data', 'mrm_v1_to_v2_diff.js')
  ];
  for (const rel of filesToScan) {
    const content = fs.readFileSync(path.join(__dirname, '..', rel), 'utf8');
    assert.doesNotMatch(content, /10\(5\)/, `Found stale 10(5) reference in ${rel}`);
  }
});

test('C2: high-risk verdicts include Art. 111(2) legacy caveat and AIR-25', () => {
  const v = assessor.evaluateUseCase(g6Complete(), mrmData);
  assert.ok(v.triggeredReqIds.includes('AIR-25'));
  assert.ok(v.warnings.some((w) => /Art\. 111\(2\)/i.test(w.title) || /Art\. 111\(2\)/i.test(w.citation)));
  assert.ok(v.warnings.some((w) => /not a blanket exemption/i.test(w.detail)));
});

test('C3 & C4: external_non_critical triggers DOR-09 (not DOR-06), external_critical triggers both and DOR-10 is Design', () => {
  const nonCrit = assessor.evaluateUseCase({
    ...g7Complete(),
    gate_8_dora_hosting: 'external_non_critical',
    gate_9_data_dynamic: []
  }, mrmData);
  assert.ok(nonCrit.triggeredReqIds.includes('DOR-09'));
  assert.ok(!nonCrit.triggeredReqIds.includes('DOR-06'));
  assert.ok(nonCrit.triggeredReqIds.includes('DOR-10'));

  const crit = assessor.evaluateUseCase(g7Complete(), mrmData);
  assert.ok(crit.triggeredReqIds.includes('DOR-09'));
  assert.ok(crit.triggeredReqIds.includes('DOR-06'));
  assert.ok(crit.triggeredReqIds.includes('DOR-10'));

  const dor10 = mrmData.requirements_delta.find((r) => r.id === 'DOR-10');
  assert.equal(dor10.type, 'Design');
});

test('C5: Art. 25 role-flip scoped to High-Risk and fine-tuning requires Art. 3(23) assessment', () => {
  const nonHrMod = assessor.evaluateUseCase({
    ...g7Complete(),
    gate_5_role: 'vendor_modified'
  }, mrmData);
  assert.equal(nonHrMod.art25Flip, false);
  assert.match(nonHrMod.aiActRole, /not triggered/i);

  const hrFineTune = assessor.evaluateUseCase({
    ...g6Complete(),
    gate_5_role: 'vendor_finetuned',
    gate_8_dora_hosting: 'external_critical'
  }, mrmData);
  assert.equal(hrFineTune.art25Flip, false);
  assert.match(hrFineTune.aiActRole, /3\(23\)/);

  const hrRepurpose = assessor.evaluateUseCase({
    ...g6Complete(),
    gate_5_role: 'vendor_rebranded_repurposed',
    gate_8_dora_hosting: 'external_critical'
  }, mrmData);
  assert.equal(hrRepurpose.art25Flip, true);
  assert.match(hrRepurpose.aiActRole, /Provider Flip/i);

  const g6Md = fs.readFileSync(path.join(__dirname, '..', '03_worked_examples_ai_dora.md'), 'utf8');
  assert.match(g6Md, /Arts\.\s*3\(23\)\s*and\s*43\(4\)/i);
  assert.match(g6Md, /may trigger/i);
});

test('C6: Art. 50 scoped by role (deployer GenAI gets AIR-26 Design banner, provider/synthetic gets AIR-19 Law)', () => {
  const g7 = assessor.evaluateUseCase(g7Complete(), mrmData);
  assert.ok(g7.triggeredReqIds.includes('AIR-26'));
  assert.ok(!g7.triggeredReqIds.includes('AIR-19'));
  assert.ok(g7.warnings.some((w) => /obviousness exception/i.test(w.title) || /obviousness exception/i.test(w.detail)));

  const inHouseChat = assessor.evaluateUseCase({
    ...g7Complete(),
    gate_5_role: 'in_house',
    gate_8_dora_hosting: 'internal_critical',
    gate_9_data_dynamic: []
  }, mrmData);
  assert.ok(inHouseChat.triggeredReqIds.includes('AIR-19'));

  const syntheticDeployer = assessor.evaluateUseCase({
    ...g7Complete(),
    gate_6_interaction_gpai: 'synthetic_content'
  }, mrmData);
  assert.ok(syntheticDeployer.triggeredReqIds.includes('AIR-19'));
});

test('C7, C8, C9: Art. 73(9) limit, Art. 4 wording, and G.7 4.0% arithmetic', () => {
  const g7Ex = mrmData.worked_examples.find((x) => x.id === 'G.7');
  assert.equal(g7Ex.key_numbers.hallucination_rate_pct, 4.0);
  const exMd = fs.readFileSync(path.join(__dirname, '..', '03_worked_examples_ai_dora.md'), 'utf8');
  assert.doesNotMatch(exMd, /4\.2%/);
  assert.match(exMd, /4\.0%/);
  assert.match(exMd, /73\(9\)/);
  assert.match(exMd, /3\(49\)\(c\)/);

  const skl05 = mrmData.requirements_delta.find((r) => r.id === 'SKL-05');
  assert.match(skl05.requirement, /no specific level/i);
  assert.equal(skl05.source, 'AIA Art. 4');

  const vG6 = assessor.evaluateUseCase(g6Complete(), mrmData);
  assert.ok(vG6.deadlines.dueDec2027.some((d) => /73\(9\)/.test(d)));
  assert.ok(vG6.deadlines.liveToday.some((d) => /no guaranteed individual level/i.test(d)));
});

function answersFromText(text) {
  const sig = assessor.extractSignals(text);
  const out = {};
  for (const g of assessor.GATES) {
    out[g.id] = sig[g.id] ? sig[g.id].value : (g.type === 'multi' ? [] : null);
  }
  return out;
}

test('D1: all 8 canonical banking scenarios pass expected verdicts and integrity checks', () => {
  const reqSet = new Set(mrmData.requirements_delta.map((r) => r.id));
  const brSet = new Set(mrmData.convergence_bridges.map((b) => b.id));
  const kriSet = new Set(mrmData.new_kris.map((k) => k.id));

  const canonical = [
    {
      name: '1. Social scoring / manipulative borrower engine',
      answers: { ...emptyAnswers(), gate_1_scope: 'ai_ml', gate_2_prohibited: 'yes', gate_8_dora_hosting: 'internal_critical' },
      check: (v) => { assert.equal(v.aiActLevel, 'PROHIBITED'); assert.equal(v.mrmTier, 'BLOCKED'); assert.ok(v.triggeredReqIds.includes('AIR-11')); }
    },
    {
      name: '2. In-house retail mortgage GBDT PD/scoring (G.6)',
      answers: g6Complete(),
      check: (v) => { assert.equal(v.aiActLevel, 'HIGH'); assert.equal(v.aiActRole, 'Provider + Deployer'); assert.equal(v.doraLevel, 'MODERATE'); assert.equal(v.mrmTier, 'Tier 1'); }
    },
    {
      name: '3. Corporate-only IRB PD model',
      answers: { ...g6Complete(), gate_3_natural_person_credit: 'corporate_only', gate_4_fraud_derogation: null, gate_7_autonomy_materiality: 'irb_or_medium' },
      check: (v) => { assert.equal(v.aiActLevel, 'LOWER'); assert.match(v.aiActTier, /Corporate Only/i); assert.equal(v.mrmTier, 'Tier 2'); }
    },
    {
      name: '4. Standalone payment-fraud detection ML',
      answers: fraudComplete(),
      check: (v) => { assert.equal(v.aiActLevel, 'LOWER'); assert.match(v.aiActTier, /CARVED OUT/i); assert.equal(v.mrmTier, 'Tier 2'); }
    },
    {
      name: '5. Deterministic LTV Excel calculator',
      answers: { ...emptyAnswers(), gate_1_scope: 'fixed_rules', gate_2_prohibited: 'no', gate_8_dora_hosting: 'internal_low' },
      check: (v) => { assert.equal(v.aiActLevel, 'NONE'); assert.equal(v.mrmTier, 'Fixed-Rule Tool (§2.3.3)'); assert.equal(v.doraLevel, 'LOW'); }
    },
    {
      name: '6. Internal regulatory RAG assistant on external LLM API (G.7)',
      answers: g7Complete(),
      check: (v) => { assert.equal(v.aiActLevel, 'LOWER'); assert.equal(v.doraLevel, 'HIGH'); assert.equal(v.mrmTier, 'Tier 2'); assert.ok(v.triggeredReqIds.includes('AIR-26')); }
    },
    {
      name: '7. Off-the-shelf vendor SaaS retail credit engine (as intended)',
      answers: { ...g6Complete(), gate_5_role: 'vendor_as_is', gate_8_dora_hosting: 'external_critical' },
      check: (v) => { assert.equal(v.aiActLevel, 'HIGH'); assert.equal(v.art25Flip, false); assert.match(v.aiActRole, /Deployer/i); assert.equal(v.doraLevel, 'HIGH'); assert.equal(v.mrmTier, 'Tier 1'); }
    },
    {
      name: '8. Vendor SaaS credit engine repurposed to sole proprietors (G.8)',
      answers: { ...g6Complete(), gate_5_role: 'vendor_rebranded_repurposed', gate_8_dora_hosting: 'external_critical' },
      check: (v) => { assert.equal(v.aiActLevel, 'HIGH'); assert.equal(v.art25Flip, true); assert.match(v.aiActRole, /Provider Flip/i); assert.equal(v.doraLevel, 'HIGH'); assert.equal(v.mrmTier, 'Tier 1'); }
    }
  ];

  for (const c of canonical) {
    const v = assessor.evaluateUseCase(c.answers, mrmData);
    c.check(v);
    for (const id of v.triggeredReqIds) assert.ok(reqSet.has(id), `${c.name}: unknown reqId ${id}`);
    for (const id of v.triggeredBridgeIds) assert.ok(brSet.has(id), `${c.name}: unknown bridgeId ${id}`);
    for (const id of v.triggeredKriIds) assert.ok(kriSet.has(id), `${c.name}: unknown kriId ${id}`);
  }
});

test('D1: all 5 presets extract cleanly and emit valid IDs', () => {
  const reqSet = new Set(mrmData.requirements_delta.map((r) => r.id));
  const brSet = new Set(mrmData.convergence_bridges.map((b) => b.id));
  const kriSet = new Set(mrmData.new_kris.map((k) => k.id));

  assert.equal(assessor.PRESETS.length, 5);
  for (const p of assessor.PRESETS) {
    const answers = answersFromText(p.text);
    const v = assessor.evaluateUseCase(answers, mrmData);
    for (const id of v.triggeredReqIds) assert.ok(reqSet.has(id), `Preset ${p.id}: unknown reqId ${id}`);
    for (const id of v.triggeredBridgeIds) assert.ok(brSet.has(id), `Preset ${p.id}: unknown bridgeId ${id}`);
    for (const id of v.triggeredKriIds) assert.ok(kriSet.has(id), `Preset ${p.id}: unknown kriId ${id}`);
  }

  assert.equal(assessor.evaluateUseCase(answersFromText(assessor.PRESETS.find((x) => x.id === 'preset_g6').text), mrmData).quadrant, 'G.6');
  assert.equal(assessor.evaluateUseCase(answersFromText(assessor.PRESETS.find((x) => x.id === 'preset_g7').text), mrmData).quadrant, 'G.7');
  const g8v = assessor.evaluateUseCase(answersFromText(assessor.PRESETS.find((x) => x.id === 'preset_g8').text), mrmData);
  assert.equal(g8v.quadrant, 'G.8');
  assert.equal(g8v.art25Flip, true);
  assert.match(assessor.evaluateUseCase(answersFromText(assessor.PRESETS.find((x) => x.id === 'preset_fraud').text), mrmData).aiActTier, /CARVED OUT/i);
  assert.equal(assessor.evaluateUseCase(answersFromText(assessor.PRESETS.find((x) => x.id === 'preset_ltv').text), mrmData).aiActLevel, 'NONE');
});

test('D1: JSON and generated JS bundle are deeply equal', () => {
  const jsSource = fs.readFileSync(path.join(__dirname, '..', 'data', 'mrm_v1_to_v2_diff.js'), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(jsSource, sandbox);
  assert.deepEqual(JSON.parse(JSON.stringify(sandbox.window.MRM_DIFF_DATA)), mrmData);
});

test('D3: Markdown delta register metadata matches JSON single source', () => {
  const md = fs.readFileSync(path.join(__dirname, '..', '02_delta_requirements_register.md'), 'utf8');
  const mdRows = new Map();
  for (const line of md.split(/\r?\n/)) {
    if (!line.startsWith('| ')) continue;
    const cols = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cols.length !== 9) continue;
    const id = cols[0];
    if (!/^(SKL-05|AIR-\d{2}|DOR-\d{2})$/.test(id)) continue;

    const cleanType = cols[2].replace(/\*.*?\*/g, '').trim();
    const cleanSource = cols[5].replace(/\*.*?\*/g, '').trim();
    const cleanTarget = cols[6]
      .replace(/\*.*?\*/g, '')
      .replace(/\s*\(KRI-\d+\)/g, '')
      .replace(/`/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    const cleanTag = cols[7].replace(/`/g, '').trim();
    const cleanBridge = cols[8].replace(/`/g, '').trim();

    mdRows.set(id, {
      id,
      type: cleanType,
      source: cleanSource,
      target_section: cleanTarget,
      diff_tag: cleanTag,
      bridge_id: (cleanBridge === '—' || cleanBridge === '-' || !cleanBridge) ? null : cleanBridge
    });
  }

  assert.equal(mdRows.size, mrmData.requirements_delta.length, `Row count mismatch: MD=${mdRows.size} vs JSON=${mrmData.requirements_delta.length}`);
  for (const jr of mrmData.requirements_delta) {
    const mr = mdRows.get(jr.id);
    assert.ok(mr, `Missing row in Markdown register: ${jr.id}`);
    assert.equal(mr.type, jr.type, `${jr.id} type mismatch`);
    assert.equal(mr.source, jr.source, `${jr.id} source mismatch`);
    assert.equal(mr.target_section, jr.target_section, `${jr.id} target_section mismatch`);
    assert.equal(mr.diff_tag, jr.diff_tag, `${jr.id} diff_tag mismatch`);
    assert.equal(mr.bridge_id, jr.bridge_id, `${jr.id} bridge_id mismatch`);
  }
});

test('D2: gate provenance tracks inferred, confirmed, overridden, and unset states', () => {
  const answers = { ...g6Complete(), gate_4_fraud_derogation: null };
  const initial = assessor.buildGateProvenance(answers, 'llm');
  assert.equal(initial.gate_1_scope, 'inferred');
  assert.equal(initial.gate_4_fraud_derogation, 'unset');

  initial.gate_5_role = 'overridden';
  const afterConfirm = assessor.confirmGateProvenance(answers, initial);
  assert.equal(afterConfirm.gate_1_scope, 'confirmed');
  assert.equal(afterConfirm.gate_5_role, 'overridden');
  assert.equal(afterConfirm.gate_4_fraud_derogation, 'unset');

  const assessorSrc = fs.readFileSync(path.join(__dirname, '..', 'assessor.js'), 'utf8');
  assert.doesNotMatch(assessorSrc, /100% deterministic/i);
  assert.match(assessorSrc, /deterministic rules.*confirm/i);
});

test('UIUX A1: presets, complete offline descriptions, and overrides track accurate provenance', () => {
  assert.equal(assessor.provLabel('preset'), 'preset example');

  for (const p of assessor.PRESETS) {
    const prep = assessor.preparePresetState(p);
    assert.equal(prep.isPresetReport, true);
    assert.equal(prep.showReport, true);
    assert.equal(prep.awaitingConfirmation, false);
    const rel = assessor.getRelevantGates(prep.answers);
    for (const gid of rel) {
      const g = assessor.GATES.find((x) => x.id === gid);
      if (g.type === 'multi') {
        assert.equal(prep.gateProvenance[gid], 'preset', `${p.id} ${gid} should be preset`);
      } else if (prep.answers[gid] !== null && prep.answers[gid] !== undefined) {
        assert.equal(prep.gateProvenance[gid], 'preset', `${p.id} ${gid} answered gate must not be unset`);
        assert.equal(assessor.provLabel(prep.gateProvenance[gid]), 'preset example');
      }
    }
  }

  // Complete offline description goes through confirmation step with 'inferred' provenance
  const g6Text = assessor.PRESETS.find((x) => x.id === 'preset_g6').text;
  const offlineComplete = assessor.prepareOfflineState(g6Text);
  assert.equal(offlineComplete.needsClarification, false);
  assert.equal(offlineComplete.awaitingConfirmation, true);
  assert.equal(offlineComplete.showReport, false);
  for (const gid of assessor.getRelevantGates(offlineComplete.answers)) {
    if (offlineComplete.answers[gid] !== null && offlineComplete.answers[gid] !== undefined) {
      assert.equal(offlineComplete.gateProvenance[gid], 'inferred', `Offline ${gid} must be inferred`);
    }
  }

  // Confirming transitions preset/inferred -> confirmed, preserving overridden
  const edited = { ...offlineComplete.gateProvenance, gate_5_role: 'overridden' };
  const confirmed = assessor.confirmGateProvenance(offlineComplete.answers, edited);
  assert.equal(confirmed.gate_1_scope, 'confirmed');
  assert.equal(confirmed.gate_5_role, 'overridden');
});

test('UIUX A2: summary sentence, top actions, and stage-grouped checklist work accurately', () => {
  const g6 = assessor.evaluateUseCase(g6Complete(), mrmData);
  assert.match(assessor.buildSummarySentence(g6, g6Complete()), /High-risk under the AI Act/i);
  assert.match(assessor.buildSummarySentence(g6, g6Complete()), /Tier 1/i);

  const g7 = assessor.evaluateUseCase(g7Complete(), mrmData);
  assert.match(assessor.buildSummarySentence(g7, g7Complete()), /Not high-risk under Annex III 5\(b\)/i);
  assert.match(assessor.buildSummarySentence(g7, g7Complete()), /high DORA exposure/i);

  const blocked = assessor.evaluateUseCase({ ...emptyAnswers(), gate_1_scope: 'ai_ml', gate_2_prohibited: 'yes' }, mrmData);
  assert.match(assessor.buildSummarySentence(blocked, { gate_2_prohibited: 'yes' }), /prohibited/i);

  const review = assessor.evaluateUseCase({ ...emptyAnswers(), gate_1_scope: 'ai_ml', gate_2_prohibited: 'potential' }, mrmData);
  assert.match(assessor.buildSummarySentence(review, { gate_2_prohibited: 'potential' }), /Legal\/Compliance review/i);

  const oos = assessor.evaluateUseCase({ ...emptyAnswers(), gate_1_scope: 'ai_ml', gate_2_prohibited: 'no', gate_3_natural_person_credit: 'out_of_domain' }, mrmData);
  assert.match(assessor.buildSummarySentence(oos, { gate_3_natural_person_credit: 'out_of_domain' }), /Outside this credit-MRM tool's scope/i);

  const fixed = assessor.evaluateUseCase({ ...emptyAnswers(), gate_1_scope: 'fixed_rules', gate_2_prohibited: 'no', gate_8_dora_hosting: 'internal_low' }, mrmData);
  assert.match(assessor.buildSummarySentence(fixed, { gate_1_scope: 'fixed_rules' }), /fixed deterministic rules/i);

  const undet = assessor.evaluateUseCase(emptyAnswers(), mrmData);
  assert.match(assessor.buildSummarySentence(undet, emptyAnswers()), /incomplete|cannot be determined/i);

  // Top actions <= 3 and strictly from triggeredReqIds
  for (const p of assessor.PRESETS) {
    const prep = assessor.preparePresetState(p);
    const v = assessor.evaluateUseCase(prep.answers, mrmData);
    const top = assessor.pickTopActions(v, mrmData);
    assert.ok(top.length <= 3);
    for (const act of top) {
      assert.ok(v.triggeredReqIds.includes(act.id), `${p.id}: top action ${act.id} not in triggeredReqIds`);
    }

    // Every triggered requirement appears exactly once across stage groups
    const groups = assessor.groupRequirementsByStage(v.triggeredReqIds, mrmData);
    const flat = [];
    for (const g of groups) {
      for (const it of g.items) flat.push(it.req.id);
    }
    assert.equal(flat.length, v.triggeredReqIds.length, `${p.id}: grouped count mismatch`);
    assert.equal(new Set(flat).size, v.triggeredReqIds.length, `${p.id}: duplicate requirement across stages`);
  }

  // Unmapped synthetic ID goes into unassigned group instead of guessing
  const unmappedGroups = assessor.groupRequirementsByStage(['ZZZ-99'], mrmData);
  assert.equal(unmappedGroups.length, 1);
  assert.equal(unmappedGroups[0].unassigned, true);
  assert.equal(unmappedGroups[0].items[0].req.id, 'ZZZ-99');
});

test('UIUX B1: severity color roles distinguish lower AI Act from high DORA and incomplete verdicts', () => {
  const g7 = assessor.evaluateUseCase(g7Complete(), mrmData);
  const g7Cards = assessor.getVerdictCardMeta(g7);
  const g7Ai = g7Cards.find((c) => c.id === 'ai_act');
  const g7Dora = g7Cards.find((c) => c.id === 'dora');
  assert.equal(g7Ai.toneClass, 'verdict-low');
  assert.equal(g7Dora.toneClass, 'verdict-high');
  assert.ok(g7Dora.severityRank > g7Ai.severityRank);

  const g8 = assessor.evaluateUseCase({ ...g6Complete(), gate_5_role: 'vendor_rebranded_repurposed', gate_8_dora_hosting: 'external_critical' }, mrmData);
  const g8Role = assessor.getVerdictCardMeta(g8).find((c) => c.id === 'role');
  assert.equal(g8Role.toneClass, 'verdict-blocked');

  const blocked = assessor.evaluateUseCase({ ...emptyAnswers(), gate_1_scope: 'ai_ml', gate_2_prohibited: 'yes' }, mrmData);
  assert.equal(assessor.getVerdictCardMeta(blocked).find((c) => c.id === 'ai_act').toneClass, 'verdict-blocked');
  assert.equal(assessor.getVerdictCardMeta(blocked).find((c) => c.id === 'mrm_tier').toneClass, 'verdict-blocked');

  const undet = assessor.evaluateUseCase(emptyAnswers(), mrmData);
  for (const card of assessor.getVerdictCardMeta(undet)) {
    assert.equal(card.toneClass, 'verdict-undetermined');
    assert.equal(card.severityRank, 0);
  }
});

test('UIUX B3-B5: plain-English labels, zero TO VERIFY / LinkedIn in UI and data, and openLegalPoints populated', () => {
  assert.equal(assessor.formatDiffTag('NET-NEW'), 'New in v2.0');
  assert.equal(assessor.formatBridgeLabel('bridge_2'), 'Shared control: vendors (bridge_2)');

  const g6 = assessor.evaluateUseCase(g6Complete(), mrmData);
  assert.ok(Array.isArray(g6.openLegalPoints) && g6.openLegalPoints.some((p) => p.id === 'olp_art73_dora'));
  assert.ok(g6.openLegalPoints.some((p) => p.id === 'olp_art111_legacy'));

  const g7 = assessor.evaluateUseCase(g7Complete(), mrmData);
  assert.ok(g7.openLegalPoints.some((p) => p.id === 'olp_art50_internal'));

  const uiAndData = [
    'index.html',
    'assessor.html',
    'app.js',
    'assessor.js',
    path.join('data', 'mrm_v1_to_v2_diff.json'),
    path.join('data', 'mrm_v1_to_v2_diff.js')
  ];
  for (const rel of uiAndData) {
    const content = fs.readFileSync(path.join(__dirname, '..', rel), 'utf8');
    assert.doesNotMatch(content, /TO VERIFY/i, `Found TO VERIFY in ${rel}`);
    assert.doesNotMatch(content, /LinkedIn/i, `Found LinkedIn wording in ${rel}`);
  }
  const mdReg = fs.readFileSync(path.join(__dirname, '..', '02_delta_requirements_register.md'), 'utf8');
  assert.doesNotMatch(mdReg, /TO VERIFY/i, 'Found TO VERIFY in 02_delta_requirements_register.md');
});

test('UIUX C1-C5: missing guidance, plain-English request errors, and no raw asterisks in messages', () => {
  const guidance = assessor.buildMissingQuestionsGuidance(['gate_3_natural_person_credit', 'gate_8_dora_hosting']);
  assert.equal(guidance.length, 2);
  assert.equal(guidance[0].number, 3);
  assert.ok(guidance[0].whyItMatters.length > 10);
  assert.ok(guidance[0].whoCanAnswer.length > 5);

  const errAbort = assessor.formatRequestError('Request aborted by user');
  assert.match(errAbort.plainMessage, /cancelled/i);
  assert.equal(errAbort.technicalDetail, 'Request aborted by user');

  const errNet = assessor.formatRequestError('TypeError: Failed to fetch');
  assert.match(errNet.plainMessage, /Could not reach/i);

  const errRate = assessor.formatRequestError('HTTP 429 rate limit exceeded');
  assert.match(errRate.plainMessage, /rate limit/i);

  // Confirm no raw ** markdown asterisks in assistant message builders or presets
  for (const p of assessor.PRESETS) {
    assert.doesNotMatch(p.text, /\*\*/, `Raw ** in preset ${p.id}`);
    assert.doesNotMatch(p.shortLabel, /\*\*/, `Raw ** in preset label ${p.id}`);
  }
  const assessorSrc = fs.readFileSync(path.join(__dirname, '..', 'assessor.js'), 'utf8');
  const pushLines = assessorSrc.split(/\r?\n/).filter((l) => /messages\.push\(/.test(l) || /text:\s*`/.test(l));
  for (const line of pushLines) {
    assert.doesNotMatch(line, /\*\*/, `Raw ** in message line: ${line}`);
  }
});
