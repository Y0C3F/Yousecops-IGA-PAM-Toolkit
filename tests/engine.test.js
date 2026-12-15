const assert = require('assert');
const Catalog = require('../assets/js/catalog.js');
const Engine = require('../assets/js/engine.js');

console.log('Running Yousecops-IGA-PAM-Toolkit v2 unit tests...');

// 1. Empty workspace starts with zero fake data
const ws = Catalog.createEmptyWorkspace();
assert.strictEqual(ws.applications.length, 0, 'Must start with 0 fake apps');
assert.strictEqual(ws.raciRows.length, 0, 'Must start with 0 fake RACI rows');
assert.strictEqual(ws.checklist.length, 0, 'Must start with 0 fake checklist items');
assert.strictEqual(ws.lang, 'fr', 'Default language should be FR');
assert.strictEqual(ws.theme, 'light', 'Default theme should be FlowTask light');

// 2. Bilingual dictionary parity & 53 scoping questions
assert(Catalog.I18N.fr.nav.questionnaire && Catalog.I18N.en.nav.questionnaire);
assert(Catalog.I18N.fr.docs && Catalog.I18N.en.docs, 'Docs & ModOp translations must exist');
assert(Catalog.SCOPING_QUESTIONNAIRE.length === 6, 'Should have 6 scoping sections');
const totalQuestions = Catalog.SCOPING_QUESTIONNAIRE.reduce((acc, s) => acc + s.questions.length, 0);
assert.strictEqual(totalQuestions, 53, 'Should have 53 comprehensive scoping questions');
Catalog.SCOPING_QUESTIONNAIRE.forEach(s => {
  s.questions.forEach(q => {
    assert(q.fr && q.en, `Question ${q.id} missing FR/EN translation`);
  });
});

// 3. Questionnaire progress
const qProg0 = Engine.calculateQuestionnaireProgress(ws);
assert.strictEqual(qProg0.pct, 0);
ws.answers.q_client = 'Acme Corp';
const qProg1 = Engine.calculateQuestionnaireProgress(ws);
assert.strictEqual(qProg1.answered, 1);

// 4. Formula-injection sanitization
assert.strictEqual(Engine.sanitizeCell('=CMD()'), "'=CMD()");
assert.strictEqual(Engine.sanitizeCell('+1+1'), "'+1+1");
assert.strictEqual(Engine.sanitizeCell('-2+3'), "'-2+3");
assert.strictEqual(Engine.sanitizeCell('@SUM(A1)'), "'@SUM(A1)");

// 5. Effort formula: Base * Complexity * Environments
const app = { id: 'a1', name: 'ERP', connectorType: 'scim', complexity: 'High', environments: 2 };
const eff = Engine.calculateAppEffort(app, Catalog.ESTIMATION_DEFAULTS);
assert.strictEqual(eff.days, Number((4.0 * 2.3 * 1.15).toFixed(2)));
const est = Engine.calculateProjectEstimate([app], Catalog.ESTIMATION_DEFAULTS);
assert(est.bestCaseDays < est.mostLikelyDays && est.mostLikelyDays < est.worstCaseDays);

// 6. RACI validation
const raciRes = Engine.validateRaci([
  { id: '1', assignments: { Sponsor: 'A', 'Chef de Projet / PM': 'R' } },
  { id: '2', assignments: { Sponsor: 'R' } }
]);
assert.strictEqual(raciRes.isValid, false);
assert.strictEqual(raciRes.validCount, 1);

// 7. Go-Live checklist blocking
const blockedEval = Engine.evaluateGoLiveChecklist([
  { id: 'c1', mandatory: true, status: 'pass' },
  { id: 'c2', mandatory: true, status: 'todo' }
]);
assert.strictEqual(blockedEval.ready, false);
const readyEval = Engine.evaluateGoLiveChecklist([
  { id: 'c1', mandatory: true, status: 'pass' },
  { id: 'c2', mandatory: true, status: 'pass' }
]);
assert.strictEqual(readyEval.ready, true);
assert.strictEqual(readyEval.pct, 100);

// 8. Vendor Comparator: Unknown never penalizes
const vScores = Engine.calculateVendorScores(
  ['v1'],
  [{ id: 'c1', weight: 5 }, { id: 'c2', weight: 5 }],
  { 'v1:c1': { score: 5, provenance: 'verified' }, 'v1:c2': { score: 0, provenance: 'unknown' } }
);
assert.strictEqual(vScores[0].weightedScore, 5);
assert.strictEqual(vScores[0].coveragePct, 50);

// 9. Multi-client statistics & empty savedClients start
assert.strictEqual(ws.savedClients.length, 0, 'savedClients must start empty');
const emptyStats = Engine.calculateClientStats([]);
assert.strictEqual(emptyStats.totalClients, 0);
assert.strictEqual(emptyStats.avgCompletionPct, 0);

const clientA = { id: 'c1', clientName: 'Client A', programType: 'IGA', answers: { q_client: 'Client A', q_type: 'IGA', q_hr: 'Workday' }, customQuestions: [] };
const clientB = { id: 'c2', clientName: 'Client B', programType: 'PAM', answers: { q_client: 'Client B', q_type: 'PAM' }, customQuestions: [] };
const multiStats = Engine.calculateClientStats([clientA, clientB]);
assert.strictEqual(multiStats.totalClients, 2);
assert.strictEqual(multiStats.byType.IGA, 1);
assert.strictEqual(multiStats.byType.PAM, 1);
assert(multiStats.avgCompletionPct > 0);
assert.strictEqual(multiStats.sectionAverages.length, 6);

console.log('ALL V2 TESTS PASSED!');
