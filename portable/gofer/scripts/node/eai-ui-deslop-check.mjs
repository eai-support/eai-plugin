#!/usr/bin/env node

// Checks generated EAI screen files for AI-slop tells before a preview is reported.
// Skills run this after they write screens. A finding blocks the report until it is fixed.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const SCREEN_EXT = new Set([".tsx", ".jsx", ".ts", ".js", ".css", ".html"]);

const RULES = [
  { id: "hex-colour", re: /#[0-9a-fA-F]{3,8}\b/, message: "Hardcoded hex colour. Use a semantic theme class." },
  { id: "pure-black-white", re: /\b(?:bg-black|text-white|bg-white|text-black)\b/, message: "Pure black or white class. Use semantic theme classes." },
  { id: "purple-gradient", re: /\b(?:from|via|to|bg)-(?:purple|indigo|violet|fuchsia)-/, message: "Purple, indigo, or violet colour. Do not use the AI-slop palette." },
  { id: "gradient-text", re: /\bbg-clip-text\b/, message: "Gradient text. Keep type a solid semantic colour." },
  { id: "stock-font", re: /\b(?:Inter|Roboto|Open Sans|system-ui)\b/, message: "Stock UI font. Keep the template font." },
  { id: "placeholder-copy", re: /\b(?:lorem ipsum|john doe|jane doe|acme(?:\s+corp)?)\b/i, message: "Placeholder name or brand. Use real sample data." },
  { id: "round-stat", re: /\b10,?000\+\s*(?:users|customers|teams)\b/i, message: "Round-number marketing stat. Use a real sample figure." },
  { id: "filler-verb", re: /\b(?:empower|leverage|unlock|seamless(?:ly)?)\b/i, message: "Filler verb. Write an action-specific label." },
  { id: "sparkle", re: /\bsparkles?\b/i, message: "Sparkle icon or word. Use one plain icon set." },
  { id: "emoji", re: /\p{Extended_Pictographic}/u, message: "Emoji in the screen. Use text or one icon set." },
  { id: "bounce-motion", re: /\b(?:animate-bounce|animate-pulse|ease-bounce)\b/, message: "Bounce or pulse motion. Animate only a state change." },
  { id: "left-accent", re: /\bborder-l-(?:2|4|8)\b/, message: "Coloured left-border accent. Use spacing or type for hierarchy." },
  { id: "equal-cards", re: /\bgrid-cols-3\b/, message: "Three-column equal card grid. Vary size or span to match the content." },
];

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return SCREEN_EXT.has(path.extname(entry.name)) ? [full] : [];
  });
}

export function collectScreenFiles(root) {
  const files = [];
  const appRoot = path.join(root, "src/app");
  if (existsSync(appRoot)) {
    for (const file of walk(appRoot)) {
      if (path.basename(file) === "page.tsx" || path.basename(file) === "page.jsx" || file.includes(`${path.sep}screens${path.sep}`)) {
        files.push(file);
      }
    }
  }
  files.push(...walk(path.join(root, "src/components/screens")));
  files.push(...walk(path.join(root, "src/lib/screens")));
  return [...new Set(files)].sort();
}

function lineOf(source, index) {
  return source.slice(0, index).split("\n").length;
}

function nestedCards(source) {
  const findings = [];
  const tokens = [...source.matchAll(/<\/?Card\b[^>]*>/g)];
  let depth = 0;
  for (const token of tokens) {
    if (token[0].startsWith("</")) {
      depth = Math.max(0, depth - 1);
      continue;
    }
    if (token[0].endsWith("/>")) continue;
    depth += 1;
    if (depth > 1) {
      findings.push({
        id: "nested-card",
        line: lineOf(source, token.index),
        message: "Nested card. Use one card, or none, around a block.",
      });
    }
  }
  return findings;
}

function manyBlur(source) {
  const matches = [...source.matchAll(/\bbackdrop-blur(?:-\w+)?\b/g)];
  if (matches.length < 2) return [];
  return [{
    id: "glass-everywhere",
    line: lineOf(source, matches[1].index),
    message: "Glassmorphism on more than one element. Keep it on one focal element at most.",
  }];
}

export function checkSource(file, source) {
  const findings = [];
  for (const rule of RULES) {
    const match = rule.re.exec(source);
    if (!match) continue;
    findings.push({
      file,
      id: rule.id,
      line: lineOf(source, match.index),
      message: rule.message,
      excerpt: match[0],
    });
  }
  for (const extra of [...nestedCards(source), ...manyBlur(source)]) {
    findings.push({ file, ...extra });
  }
  return findings;
}

export function checkRoot(root) {
  const files = collectScreenFiles(root);
  const findings = files.flatMap((file) => checkSource(path.relative(root, file), readFileSync(file, "utf8")));
  return { root, files: files.map((file) => path.relative(root, file)), findings };
}

function usage() {
  console.error("Usage: node eai-ui-deslop-check.mjs --root <app-folder> [--json]");
  process.exit(2);
}

function parseArgs(argv) {
  const args = { root: "", json: false };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--root") args.root = argv[++i] ?? "";
    else if (argv[i] === "--json") args.json = true;
    else usage();
  }
  if (!args.root) usage();
  return args;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const root = path.resolve(args.root);
  if (!existsSync(root) || !statSync(root).isDirectory()) {
    console.error(`No app folder at ${root}`);
    process.exit(2);
  }
  const result = checkRoot(root);
  if (result.files.length === 0) {
    console.error("No screen files found under src/app, src/components/screens, or src/lib/screens.");
    process.exit(2);
  }
  if (args.json) {
    console.log(JSON.stringify(result, null, 2));
  } else if (result.findings.length === 0) {
    console.log(`De-slop check passed for ${result.files.length} screen file(s).`);
  } else {
    console.log(`De-slop check found ${result.findings.length} issue(s):`);
    for (const finding of result.findings) {
      console.log(`- ${finding.file}:${finding.line} [${finding.id}] ${finding.message}`);
    }
  }
  process.exit(result.findings.length === 0 ? 0 : 1);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
