#!/usr/bin/env node
/**
 * Zero-dependency validator for eu-dpp-jsonld-examples.
 * Checks JSON syntax, JSON-LD envelope fields, GS1-14 check digits,
 * RFC 9264 linkset shape, and demo placeholder hygiene (GS1 952 prefix).
 *
 * Maintained by İzSor (https://izsor.org) — Apache-2.0.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const errors = [];
const assert = (cond, msg) => {
  if (!cond) errors.push(msg);
};

function isValidGtin14(code) {
  if (!/^[0-9]{14}$/.test(code)) return false;
  let sum = 0;
  for (let i = 0; i < 13; i++) {
    sum += Number(code[i]) * (i % 2 === 0 ? 3 : 1);
  }
  const expected = (10 - (sum % 10)) % 10;
  return expected === Number(code[13]);
}

function readJson(relPath) {
  const full = path.join(ROOT, relPath);
  const raw = fs.readFileSync(full, "utf8");
  try {
    return JSON.parse(raw);
  } catch (err) {
    errors.push(`${relPath}: invalid JSON (${err.message})`);
    return null;
  }
}

// 1. Validate schema file itself
const schema = readJson("schemas/dpp-core-envelope.schema.json");
if (schema) {
  assert(Array.isArray(schema.required) && schema.required.length > 0, "schema: missing required array");
  console.log("OK  schemas/dpp-core-envelope.schema.json");
}

// 2. Validate every file in examples/
const examplesDir = path.join(ROOT, "examples");
const files = fs.readdirSync(examplesDir).sort();
assert(files.length >= 7, `examples/: expected at least 7 files, found ${files.length}`);

for (const file of files) {
  const rel = `examples/${file}`;
  const data = readJson(rel);
  if (!data) continue;

  const raw = fs.readFileSync(path.join(ROOT, rel), "utf8");
  // Ensure synthetic GTINs (0952...) are valid whenever present
  const gtinMatches = [...raw.matchAll(/"gtin14"\s*:\s*"([0-9]+)"/g)];
  for (const m of gtinMatches) {
    const gtin = m[1];
    assert(isValidGtin14(gtin), `${rel}: invalid GS1-14 check digit for ${gtin}`);
    assert(gtin.startsWith("0952"), `${rel}: example GTIN ${gtin} should use GS1 demo prefix 0952`);
  }

  if (file.endsWith(".jsonld")) {
    for (const key of schema?.required || []) {
      assert(data[key] !== undefined && data[key] !== null, `${rel}: missing required key "${key}"`);
    }
    assert(["model", "batch", "item"].includes(data.granularity), `${rel}: invalid granularity "${data.granularity}"`);
    assert(
      ["active", "archived", "recalled", "end_of_life"].includes(data.status),
      `${rel}: invalid status "${data.status}"`
    );
    assert(typeof data["@id"] === "string" && data["@id"].startsWith("https://"), `${rel}: @id must be https URI`);
    assert(
      typeof data.uniqueProductIdentifier?.uri === "string" &&
        data.uniqueProductIdentifier.uri.includes(`/01/${data.uniqueProductIdentifier.gtin14}`),
      `${rel}: GS1 Digital Link URI must contain /01/<gtin14>`
    );
  }

  if (file === "gs1-digital-link-linkset.json") {
    assert(Array.isArray(data.linkset) && data.linkset.length >= 1, `${rel}: RFC 9264 linkset array missing`);
    assert(typeof data.linkset?.[0]?.anchor === "string", `${rel}: linkset[0].anchor missing`);
    assert(Array.isArray(data.linkset?.[0]?.["https://gs1.org/voc/dpp"]), `${rel}: gs1:dpp link relation missing`);
  }

  if (file === "registry-submission-payload.json") {
    assert(typeof data.uniqueProductIdentifier === "string", `${rel}: uniqueProductIdentifier missing`);
    assert(typeof data.economicOperatorIdentifier === "string", `${rel}: economicOperatorIdentifier missing`);
    assert(typeof data.backupCopyProviderIdentifier === "string", `${rel}: backupCopyProviderIdentifier missing`);
    assert(typeof data.commodityCode === "string", `${rel}: commodityCode missing`);
  }

  if (file === "dpp-export-portability.json") {
    assert(Array.isArray(data.records) && data.records.length >= 1, `${rel}: records array missing`);
    assert(
      Array.isArray(data.portabilityBasis) &&
        data.portabilityBasis.some((s) => String(s).includes("2023/2854")),
      `${rel}: should reference Data Act (EU) 2023/2854`
    );
  }

  console.log(`OK  ${rel}`);
}

// 3. Check required governance/citation files
for (const reqFile of ["LICENSE", "NOTICE", "CITATION.cff", "README.md"]) {
  const full = path.join(ROOT, reqFile);
  assert(fs.existsSync(full), `Missing required root file: ${reqFile}`);
  const text = fs.readFileSync(full, "utf8");
  assert(text.length > 100, `Root file looks empty: ${reqFile}`);
  if (reqFile !== "LICENSE") {
    assert(text.includes("https://izsor.org"), `${reqFile}: missing attribution link to https://izsor.org`);
  }
  console.log(`OK  ${reqFile}`);
}

// 4. Verify docs exist
for (const doc of [
  "docs/eu-dpp-standards-reference.md",
  "docs/blockchain-and-dpp-persistence.md",
  "docs/dppsp-evaluation-checklist.md",
  "docs/gs1-digital-link-guide.md",
]) {
  assert(fs.existsSync(path.join(ROOT, doc)), `Missing doc: ${doc}`);
  console.log(`OK  ${doc}`);
}

if (errors.length > 0) {
  console.error(`\nValidation FAILED with ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log("\nAll checks passed (0 errors).");
