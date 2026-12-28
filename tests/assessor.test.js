'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');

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
