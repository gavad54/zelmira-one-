#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const DIMENSIONS = ["architecture", "implementation", "verification", "security", "release"];
const STATUSES = new Set(["PASS", "PARTIAL", "FAIL", "UNVERIFIED", "NOT_APPLICABLE"]);

export function calculateScorecard(config, productKey) {
  if (!config || !config.weights || !config.assessments) throw new Error("Invalid scorecard config");
  const weightTotal = DIMENSIONS.reduce((sum, key) => sum + Number(config.weights[key] || 0), 0);
  if (weightTotal !== 100) throw new Error("Dimension weights must total exactly 100");
  const assessment = config.assessments[productKey];
  if (!assessment) throw new Error(`Unknown product: ${productKey}`);

  let points = 0;
  let coverage = 0;
  let assessedCriteria = 0;
  const dimensions = {};

  for (const dimension of DIMENSIONS) {
    const criteria = Array.isArray(assessment[dimension]) ? assessment[dimension] : [];
    const dimensionWeight = Number(config.weights[dimension]);
    const criterionWeightTotal = criteria.reduce((sum, item) => sum + Number(item.weight || 0), 0);
    if (criteria.length && criterionWeightTotal !== 100) {
      throw new Error(`${productKey}/${dimension}: criterion weights must total 100`);
    }
    let dimensionPoints = 0;
    let dimensionCoverage = 0;
    let applicableWeight = 0;
    for (const item of criteria) {
      if (!STATUSES.has(item.status)) throw new Error(`Invalid status for ${item.id}`);
      if (!Number.isFinite(item.weight) || item.weight <= 0) throw new Error(`Invalid weight for ${item.id}`);
      const evidence = Array.isArray(item.evidence) ? item.evidence : [];
      let score = 0;
      if (item.status === "PASS") {
        if (evidence.length === 0) throw new Error(`PASS requires evidence: ${item.id}`);
        score = 100;
      } else if (item.status === "PARTIAL") {
        if (!Number.isInteger(item.score) || item.score < 1 || item.score > 99 || evidence.length === 0 || !item.scope) {
          throw new Error(`PARTIAL requires score 1-99, scope and evidence: ${item.id}`);
        }
        score = item.score;
      } else if (item.status === "FAIL") {
        if (evidence.length === 0) throw new Error(`FAIL requires failure evidence: ${item.id}`);
      } else if (item.status === "NOT_APPLICABLE") {
        if (!item.ownerApproval || !item.rationale || evidence.length === 0) {
          throw new Error(`NOT_APPLICABLE requires owner approval, rationale and evidence: ${item.id}`);
        }
      }
      if (item.status !== "NOT_APPLICABLE") {
        applicableWeight += item.weight;
        if (item.status !== "UNVERIFIED") dimensionCoverage += item.weight;
        dimensionPoints += item.weight * score / 100;
      }
    }
    const dimensionScore = applicableWeight > 0 ? (dimensionPoints / applicableWeight) * 100 : null;
    const dimensionEvidenceCoverage = applicableWeight > 0 ? (dimensionCoverage / applicableWeight) * 100 : 0;
    points += dimensionWeight * (dimensionScore ?? 0) / 100;
    coverage += dimensionWeight * dimensionEvidenceCoverage / 100;
    assessedCriteria += criteria.filter(x => x.status !== "UNVERIFIED").length;
    dimensions[dimension] = {
      scoreWithinDimension: dimensionScore,
      evidenceCoverage: dimensionEvidenceCoverage,
      configuredCriteria: criteria.length
    };
  }

  const dimensionCoverageFloor = Number(config.publishability?.minimumDimensionCoverage ?? 60);
  const overallCoverageFloor = Number(config.publishability?.minimumEvidenceCoverage ?? 80);
  const dimensionCoverageValues = Object.values(dimensions).map(x => x.evidenceCoverage);
  const publishable = coverage >= overallCoverageFloor &&
    dimensionCoverageValues.every(value => value >= dimensionCoverageFloor) &&
    assessedCriteria > 0;
  const anyCriteria = Object.values(dimensions).some(x => x.configuredCriteria > 0);

  return {
    product: productKey,
    status: anyCriteria ? (publishable ? "PUBLISHED" : "PROVISIONAL_NOT_RATED") : "NOT_RATED",
    verifiedLowerBoundScore: anyCriteria ? Number(points.toFixed(2)) : null,
    evidenceCoverage: Number(coverage.toFixed(2)),
    publishableHeadlinePercentage: publishable ? Number(points.toFixed(2)) : null,
    dimensions,
    releaseStatus: "BLOCKED_UNTIL_ALL_RELEASE_GATES_HAVE_FRESH_EVIDENCE"
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const file = process.argv[2] || "governance/product-progress-scorecard.v1.json";
  const config = JSON.parse(fs.readFileSync(file, "utf8"));
  const keys = process.argv.slice(3);
  const selected = keys.length ? keys : Object.keys(config.assessments);
  const output = selected.map(key => calculateScorecard(config, key));
  process.stdout.write(JSON.stringify({version: config.version, results: output}, null, 2) + "\n");
}
