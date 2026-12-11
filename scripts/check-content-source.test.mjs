import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import test from "node:test";

const script = resolve(import.meta.dirname, "check-content-source.mjs");

function runCheck(dir) {
  return spawnSync(process.execPath, [script, dir], { encoding: "utf-8" });
}

test("passes when migrated entry omits duplicated summary", () => {
  const dir = mkdtempSync(join(tmpdir(), "portfolio-check-"));
  try {
    mkdirSync(join(dir, "src/content/projects"), { recursive: true });
    mkdirSync(join(dir, "src/data"), { recursive: true });
    writeFileSync(
      join(dir, "src/content/projects/demo.md"),
      "---\nsummary: Resumen editorial\ntechnologyGroups:\n  - label: Web\n---\n"
    );
    writeFileSync(
      join(dir, "src/data/portfolio.ts"),
      'export const portfolio = [\n  {\n    slug: "demo",\n    title: "Demo",\n  },\n];\n'
    );
    const res = runCheck(dir);
    assert.equal(res.status, 0, res.stderr);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("rejects duplicated summary and technologies in portfolio.ts", () => {
  const dir = mkdtempSync(join(tmpdir(), "portfolio-check-"));
  try {
    mkdirSync(join(dir, "src/content/projects"), { recursive: true });
    mkdirSync(join(dir, "src/data"), { recursive: true });
    writeFileSync(
      join(dir, "src/content/projects/demo.md"),
      "---\nsummary: Resumen editorial\ntechnologyGroups:\n  - label: Web\n---\n"
    );
    writeFileSync(
      join(dir, "src/data/portfolio.ts"),
      'export const portfolio = [\n  {\n    slug: "demo",\n    summary: "Duplicado",\n    technologies: ["TS"],\n  },\n];\n'
    );
    const res = runCheck(dir);
    assert.notEqual(res.status, 0);
    assert.match(res.stderr, /summary ya vive/);
    assert.match(res.stderr, /technologyGroups ya vive/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
