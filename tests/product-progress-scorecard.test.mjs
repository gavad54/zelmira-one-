import test from "node:test";
import assert from "node:assert/strict";
import { calculateScorecard } from "../scripts/score-product-progress.mjs";
import config from "../governance/product-progress-scorecard.v1.json" with { type: "json" };

test("the five dimension weights total 100", () => {
  assert.equal(Object.values(config.weights).reduce((a, b) => a + b, 0), 100);
});

test("unpopulated product assessments are NOT_RATED, not falsely complete", () => {
  const result = calculateScorecard(config, "VAYRO");
  assert.equal(result.status, "NOT_RATED");
  assert.equal(result.publishableHeadlinePercentage, null);
  assert.equal(result.releaseStatus, "BLOCKED_UNTIL_ALL_RELEASE_GATES_HAVE_FRESH_EVIDENCE");
});

test("PASS without immutable evidence is rejected", () => {
  const sample = structuredClone(config);
  sample.assessments.VAYRO.architecture = [{id:"arch-1",weight:100,status:"PASS",evidence:[]}];
  assert.throws(() => calculateScorecard(sample, "VAYRO"), /PASS requires evidence/);
});

test("PARTIAL without explicit scope and evidence is rejected", () => {
  const sample = structuredClone(config);
  sample.assessments.VAYRO.implementation = [{id:"impl-1",weight:100,status:"PARTIAL",score:40,evidence:[]}];
  assert.throws(() => calculateScorecard(sample, "VAYRO"), /PARTIAL requires/);
});

test("a fully evidenced score is deterministic and separately reports coverage", () => {
  const sample = structuredClone(config);
  for (const dimension of Object.keys(sample.weights)) {
    sample.assessments.VAYRO[dimension] = [{
      id: dimension + "-criterion",
      weight: 100,
      status: "PASS",
      evidence: [{commit:"0123456789abcdef0123456789abcdef01234567",runId:"12345",observedAt:"2026-12-02T00:00:00Z"}]
    }];
  }
  const result = calculateScorecard(sample, "VAYRO");
  assert.equal(result.verifiedLowerBoundScore, 100);
  assert.equal(result.evidenceCoverage, 100);
  assert.equal(result.publishableHeadlinePercentage, 100);
  assert.equal(result.status, "PUBLISHED");
});

test("owner-approved NOT_APPLICABLE criteria are excluded from score and coverage denominators", () => {
  const sample = structuredClone(config);
  for (const dimension of Object.keys(sample.weights)) {
    sample.assessments.VAYRO[dimension] = [{
      id: dimension + "-pass",
      weight: 80,
      status: "PASS",
      evidence: [{commit:"0123456789abcdef0123456789abcdef01234567",runId:"12345",observedAt:"2026-12-02T00:00:00Z"}]
    },{
      id: dimension + "-na",
      weight: 20,
      status: "NOT_APPLICABLE",
      ownerApproval: "owner-decision-2026-12-02",
      rationale: "Explicitly outside this product's approved scope",
      evidence: [{reference:"approved-product-boundary"}]
    }];
  }
  const result = calculateScorecard(sample, "VAYRO");
  assert.equal(result.verifiedLowerBoundScore, 100);
  assert.equal(result.evidenceCoverage, 100);
  assert.equal(result.publishableHeadlinePercentage, 100);
});
