// Runs every rubric criterion's SAM against the PIQI payload and builds a FHIR MeasureReport (score)
// and OperationOutcome (detail log).
import { LAB_CLASS, fieldForMnemonic, model } from './model.js';

export function runAssessment(payload, rubric, sams) {
  const item = payload?.[LAB_CLASS]?.[0] ?? {};

  const results = rubric.criteria.map((criterion) => {
    const sam = sams.find((s) => s.mnemonic === criterion.samMnemonic);
    const field = fieldForMnemonic(criterion.mnemonic);
    const location = field ? `${LAB_CLASS}.${field}` : criterion.mnemonic;
    let outcome;
    try {
      outcome = sam
        ? sam.run(field ? item[field] : undefined, criterion.params ?? {})
        : { pass: false, message: `SAM ${criterion.samMnemonic} not found.` };
    } catch (e) {
      outcome = { pass: false, message: `SAM threw an error: ${e.message}` };
    }
    return { criterion, sam, location, hdqt: sam?.hdqtDimensionMnemonic ?? 'Unclassified', ...outcome };
  });

  const total = results.reduce((n, r) => n + r.criterion.weight, 0);
  const earned = results.reduce((n, r) => n + (r.pass ? r.criterion.weight : 0), 0);
  const score = total ? earned / total : 0;

  return {
    results,
    measureReport: buildMeasureReport(results, rubric, earned, total, score),
    operationOutcome: buildOperationOutcome(results)
  };
}

function buildMeasureReport(results, rubric, earned, total, score) {
  const now = new Date().toISOString();
  return {
    resourceType: 'MeasureReport',
    status: 'complete',
    type: 'summary',
    measure: `urn:piqi:rubric:${rubric.id}`,
    date: now,
    period: { start: now, end: now },
    group: [
      {
        id: 'overall',
        measureScore: { value: Number(score.toFixed(4)), unit: 'score' },
        population: [
          { code: { text: 'Earned points' }, count: earned },
          { code: { text: 'Possible points' }, count: total }
        ],
        stratifier: [
          {
            code: [{ text: `Rubric criteria (model ${model.mnemonic})` }],
            stratum: results.map((r) => ({
              value: { text: r.criterion.id },
              displayName: r.criterion.label,
              measureScore: { value: r.pass ? r.criterion.weight : 0, unit: `of ${r.criterion.weight}` }
            }))
          },
          {
            code: [{ text: 'Healthcare Data Quality Taxonomy (HDQT) dimension' }],
            stratum: byDimension(results)
          }
        ]
      }
    ]
  };
}

// Weighted pass rate per HDQT dimension
function byDimension(results) {
  const dims = {};
  for (const r of results) {
    const d = (dims[r.hdqt] ??= { earned: 0, total: 0 });
    d.total += r.criterion.weight;
    if (r.pass) d.earned += r.criterion.weight;
  }
  return Object.entries(dims).map(([dimension, d]) => ({
    value: { text: dimension },
    measureScore: { value: Number((d.earned / d.total).toFixed(4)), unit: `${d.earned} of ${d.total}` }
  }));
}

function buildOperationOutcome(results) {
  const issue = results
    .filter((r) => !r.pass)
    .map((r) => ({
      severity: 'error',
      code: 'invalid',
      details: {
        coding: [{ system: 'urn:piqi:hdqt', code: r.hdqt }],
        text: r.message
      },
      diagnostics: `${r.criterion.label} (${r.criterion.mnemonic}, SAM: ${r.criterion.samMnemonic}, HDQT: ${r.hdqt})`,
      expression: [r.location]
    }));

  // OperationOutcome.issue is 1..*, so report success explicitly when there are no errors
  if (!issue.length) {
    issue.push({ severity: 'information', code: 'informational', details: { text: 'All checks passed.' } });
  }
  return { resourceType: 'OperationOutcome', issue };
}
