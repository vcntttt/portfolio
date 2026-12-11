#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const repoRoot = resolve(process.argv[2] ?? join(import.meta.dirname, ".."));
const projectsDir = join(repoRoot, "src", "content", "projects");
const portfolioFile = join(repoRoot, "src", "data", "portfolio.ts");

const errors = [];
if (existsSync(projectsDir) && existsSync(portfolioFile)) {
  const tsText = readFileSync(portfolioFile, "utf-8");
  // Remove block/line comments so commented-out entries are ignored
  const cleanTs = tsText.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
  // Split rough entry blocks by `slug:`
  const entryRegex = /slug:\s*["']([^"']+)["']([\s\S]*?)(?=\n\s*\{\s*\n\s*slug:|\n\];)/g;
  const entries = new Map();
  for (const m of cleanTs.matchAll(entryRegex)) {
    entries.set(m[1], m[2]);
  }

  for (const fn of readdirSync(projectsDir).sort()) {
    if (!fn.endsWith(".md")) continue;
    const slug = fn.replace(/\.md$/, "");
    const md = readFileSync(join(projectsDir, fn), "utf-8");
    const fmMatch = md.match(/^---\n([\s\S]*?)\n---/);
    if (!fmMatch) continue;
    const fm = fmMatch[1];
    const body = entries.get(slug);
    if (!body) continue;

    if (/^summary:/m.test(fm) && /\bsummary\s*:/m.test(body)) {
      errors.push(`${slug}: summary ya vive en src/content/projects/${fn}; quita summary de src/data/portfolio.ts`);
    }
    if (/^technologyGroups:/m.test(fm) && /\btechnologies\s*:/m.test(body)) {
      errors.push(`${slug}: technologyGroups ya vive en src/content/projects/${fn}; elimina technologies de src/data/portfolio.ts`);
    }
  }
}

if (errors.length > 0) {
  for (const e of errors) console.error(`check-content-source: ${e}`);
  process.exit(1);
}
console.log("check-content-source: ok");
