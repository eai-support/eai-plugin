#!/usr/bin/env node

// Moves the screens of a fast-screens preview into a registered EAI app.
//
// A preview is a copy of the EAI app template made with git clone. EAI can
// deploy only an app that `eai init` created, because the first commit of that
// app is the reviewed template. So the screens move into such an app as a
// change on top of it.
//
// INVARIANT: this tool adds new files and new Object Types. It never replaces
// or deletes a file in the app, and it never writes to a path that EAI owns.

import { execFileSync } from 'node:child_process';
import { existsSync, promises as fs } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const OBJECT_TYPES = 'src/eai.config/object-types.ts';
const GENERATOR = 'scripts/generate-object-types-json.mjs';
const MANIFEST = '.eai-manifest.json';
const GENERATED = new Set([
  'src/eai.config/object-types.json',
  'src/eai.config/object-types.provisioning.json',
]);
// These lists mirror the managed-source rules of the EAI CLI.
const RESERVED_PREFIXES = [
  'src/app/api/', 'src/app/auth/', 'src/app/health/',
  'src/components/generated-workflow/', 'src/lib/generated-workflow/', 'src/lib/platform/',
];
const RESERVED_FILES = new Set([
  'src/auth.ts', 'src/middleware.ts', 'src/lib/api-helpers.ts',
  'src/eai.config/register.ts', 'src/eai.config/deployment-contract.ts',
]);
const LOCAL_ONLY = new Set(['.last_package_hash', 'next-env.d.ts', 'tsconfig.tsbuildinfo', '.DS_Store']);
const SCREEN_ROOTS = ['src/app', 'src/lib/screens', 'public'];

export function parseArgs(argv) {
  const args = { json: false, dryRun: false, generate: true, objectTypes: null };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--json') args.json = true;
    else if (arg === '--dry-run') args.dryRun = true;
    else if (arg === '--no-generate') args.generate = false;
    else if (arg === '--from' || arg === '--to' || arg === '--object-types') {
      const value = argv[++index];
      if (!value || value.startsWith('--')) throw new Error(`${arg} needs a value.`);
      if (arg === '--from') args.from = value;
      else if (arg === '--to') args.to = value;
      else args.objectTypes = value.split(',').map((name) => name.trim()).filter(Boolean);
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }
  return args;
}

function isCredentialPath(file) {
  return file.split('/').some((part) => /^\.env/i.test(part) || ['.npmrc', '.netrc', '.pypirc'].includes(part.toLowerCase()))
    || /\.(?:pem|key|p12|pfx)$/i.test(file);
}

/** A path that an app author owns, so a screen may live there. */
export function screenPathProblem(file) {
  const parts = file.split('/');
  if (file.startsWith('/') || file.includes('\\') || parts.some((part) => !part || part === '..' || part === '.')) return 'not a plain path inside the app';
  if (isCredentialPath(file)) return 'it can hold a secret';
  if (!file.startsWith('src/') && !file.startsWith('public/')) return 'outside src/ and public/';
  if (RESERVED_FILES.has(file) || RESERVED_PREFIXES.some((prefix) => file.startsWith(prefix))) return 'EAI owns this path';
  return null;
}

// ─── A small reader for the Object Types file ───────────────────────────────

function endOfString(text, start) {
  const quote = text[start];
  for (let index = start + 1; index < text.length; index += 1) {
    if (text[index] === '\\') index += 1;
    else if (text[index] === quote) return index;
    else if (quote === '`' && text[index] === '$' && text[index + 1] === '{') {
      index = matchBracket(text, index + 1);
      if (index < 0) return -1;
    }
  }
  return -1;
}

/** After a string or a comment that starts at `index`, or `index` when there is none. */
function skipToken(text, index) {
  const pair = text.slice(index, index + 2);
  if (pair === '//') {
    const end = text.indexOf('\n', index);
    return end < 0 ? text.length : end + 1;
  }
  if (pair === '/*') {
    const end = text.indexOf('*/', index + 2);
    return end < 0 ? -1 : end + 2;
  }
  if (text[index] === "'" || text[index] === '"' || text[index] === '`') {
    const end = endOfString(text, index);
    return end < 0 ? -1 : end + 1;
  }
  return index;
}

/** The index of the bracket that closes the one at `open`, or -1. */
export function matchBracket(text, open) {
  let depth = 0;
  for (let index = open; index < text.length;) {
    const next = skipToken(text, index);
    if (next < 0) return -1;
    if (next !== index) { index = next; continue; }
    const char = text[index];
    if (char === '{' || char === '[' || char === '(') depth += 1;
    else if (char === '}' || char === ']' || char === ')') {
      depth -= 1;
      if (depth === 0) return index;
    }
    index += 1;
  }
  return -1;
}

function skipSpace(text, index) {
  for (;;) {
    while (index < text.length && /\s/.test(text[index])) index += 1;
    const pair = text.slice(index, index + 2);
    if (pair !== '//' && pair !== '/*') return index;
    index = skipToken(text, index);
    if (index < 0) return text.length;
  }
}

/** The index after the value that starts at `index`: after its comma, or at `end`. */
function skipValue(text, index, end) {
  while (index < end) {
    const next = skipToken(text, index);
    if (next < 0) return end;
    if (next !== index) { index = next; continue; }
    const char = text[index];
    if (char === ',') return index + 1;
    if (char === '{' || char === '[' || char === '(') {
      const close = matchBracket(text, index);
      if (close < 0) return end;
      index = close + 1;
    } else index += 1;
  }
  return end;
}

function readKey(text, index) {
  if (text[index] === "'" || text[index] === '"') {
    const end = endOfString(text, index);
    return end < 0 ? null : { key: text.slice(index + 1, end), after: end + 1 };
  }
  const match = /^[A-Za-z_$][\w$-]*/.exec(text.slice(index, index + 200));
  return match ? { key: match[0], after: index + match[0].length } : null;
}

/** The first list in `export const objectTypes = { key: [ ... ] }`. */
export function findObjectTypeList(text) {
  const declared = /export\s+const\s+objectTypes\b[^=]*=/.exec(text);
  if (!declared) return null;
  const objectOpen = text.indexOf('{', declared.index + declared[0].length);
  if (objectOpen < 0 || matchBracket(text, objectOpen) < 0) return null;
  let index = skipSpace(text, objectOpen + 1);
  const key = readKey(text, index);
  if (!key) return null;
  index = skipSpace(text, key.after);
  if (text[index] !== ':') return null;
  const open = skipSpace(text, index + 1);
  if (text[open] !== '[') return null;
  const close = matchBracket(text, open);
  return close < 0 ? null : { key: key.key, open, close };
}

function entryName(text, start, end) {
  let index = start + 1;
  while (index < end) {
    index = skipSpace(text, index);
    const key = readKey(text, index);
    if (!key) { index = skipValue(text, index, end); continue; }
    const colon = skipSpace(text, key.after);
    if (text[colon] !== ':') { index = skipValue(text, index, end); continue; }
    const value = skipSpace(text, colon + 1);
    if (key.key === 'name' && (text[value] === "'" || text[value] === '"')) {
      const close = endOfString(text, value);
      return close < 0 ? null : text.slice(value + 1, close);
    }
    index = skipValue(text, value, end);
  }
  return null;
}

/** Each Object Type in the first list, with its name and its text. */
export function readObjectTypes(text) {
  const list = findObjectTypeList(text);
  if (!list) return null;
  const entries = [];
  let index = list.open + 1;
  while (index < list.close) {
    index = skipSpace(text, index);
    if (index >= list.close) break;
    if (text[index] !== '{') { index = skipValue(text, index, list.close); continue; }
    const end = matchBracket(text, index);
    if (end < 0) return null;
    entries.push({ name: entryName(text, index, end), text: text.slice(index, end + 1) });
    index = skipValue(text, end + 1, list.close);
  }
  return { ...list, entries };
}

/**
 * The template names a table with a helper that reads the environment. A
 * registered app names it with fixed text. Rewrite the first form as the second.
 */
export function fitStorage(entryText, appText) {
  const helper = /(^[ \t]*)?\.\.\.appSqlStorage\(\s*(['"])([a-z0-9_]+)\2\s*\)/m.exec(entryText);
  if (helper && !/function\s+appSqlStorage\b/.test(appText)) {
    const prefix = /tableName:\s*['"]([a-z0-9_]+?)_tenant_resources['"]/.exec(appText)?.[1];
    if (!prefix) return { problem: 'the app does not show its storage table prefix' };
    const pad = helper[1] ?? '';
    const lines = [
      'schemaVersion: 1,',
      "storageBackend: 'postgresql' as const,",
      "storageMetadataStatus: 'ready' as const,",
      'storageBinding: {',
      '  sql: {',
      "    databaseAlias: 'tenant-postgres' as const,",
      "    tenantSchemaStrategy: 'per-tenant-schema' as const,",
      `    tableName: '${prefix}_${helper[3]}',`,
      '  },',
      '}',
    ];
    return { text: entryText.replace(helper[0], lines.map((line) => pad + line).join('\n')) };
  }
  for (const [used, defined] of [
    [/\.\.\.postgresqlResourceStorage\b/, /const\s+postgresqlResourceStorage\b/],
    [/\.\.\.appSqlStorage\(/, /function\s+appSqlStorage\b/],
  ]) {
    if (used.test(entryText) && !defined.test(appText)) return { problem: 'it uses a storage helper that the app does not have' };
  }
  return { text: entryText };
}

function insertObjectTypes(appText, list, texts) {
  const head = appText.slice(0, list.close).replace(/\s*$/, '');
  const comma = head.endsWith(',') || head.endsWith('[') ? '' : ',';
  const block = texts.map((text) => `    ${text},`).join('\n');
  return `${head}${comma}\n    // Moved from the fast-screens preview.\n${block}\n  ${appText.slice(list.close)}`;
}

// ─── Files ───────────────────────────────────────────────────────────────────

function git(root, args) {
  try {
    return execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 16 * 1024 * 1024 });
  } catch {
    return null;
  }
}

/** True when `root` is the top folder of its own git repository. */
function ownsGit(root) {
  const top = git(root, ['rev-parse', '--show-toplevel']);
  if (top === null) return false;
  try {
    return path.resolve(top.trim()) === path.resolve(root) || existsSync(path.join(root, '.git'));
  } catch {
    return false;
  }
}

async function walk(root, relative) {
  const found = [];
  let entries;
  try {
    entries = await fs.readdir(path.join(root, relative), { withFileTypes: true });
  } catch {
    return found;
  }
  for (const entry of entries) {
    const child = `${relative}/${entry.name}`;
    if (entry.isDirectory()) found.push(...await walk(root, child));
    else if (entry.isFile()) found.push(child);
  }
  return found;
}

/** What the preview added and changed since the template copy was made. */
async function previewChanges(from, to) {
  const added = [];
  const changed = [];
  const status = ownsGit(from) ? git(from, ['status', '--porcelain=v1', '-z', '--untracked-files=all']) : null;
  if (status !== null) {
    const parts = status.split('\0');
    for (let index = 0; index < parts.length; index += 1) {
      const record = parts[index];
      if (record.length < 4) continue;
      const code = record.slice(0, 2);
      const file = record.slice(3);
      if (code[0] === 'R' || code[0] === 'C') index += 1;
      if (code === '??' || code.includes('A') || code[0] === 'R' || code[0] === 'C') added.push(file);
      else if (code.includes('M')) changed.push(file);
    }
    return { source: 'git', added: added.sort(), changed: changed.sort() };
  }
  for (const root of SCREEN_ROOTS) {
    for (const file of await walk(from, root)) {
      if (!existsSync(path.join(to, file))) added.push(file);
    }
  }
  return { source: 'compare', added: added.sort(), changed };
}

async function sameBytes(one, two) {
  const [left, right] = await Promise.all([fs.readFile(one), fs.readFile(two)]);
  return left.equals(right);
}

async function readJson(file) {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'));
  } catch {
    return null;
  }
}

function refuse(reason, next) {
  return { status: 'refused', reason, next: [next] };
}

/** Moves the screens. Returns a report; writes nothing when `dryRun` is set. */
export async function moveScreens({ from, to, dryRun = false, generate = true, objectTypes = null }) {
  if (!from || !to) return refuse('Give both folders.', 'Run again with --from <preview folder> --to <registered app folder>.');
  const fromRoot = path.resolve(from);
  const toRoot = path.resolve(to);
  const inside = (parent, child) => !path.relative(parent, child).startsWith('..') && !path.isAbsolute(path.relative(parent, child));
  if (inside(fromRoot, toRoot) || inside(toRoot, fromRoot)) return refuse('The two folders must be separate.', 'Create the registered app beside the preview, not inside it.');
  if (!existsSync(path.join(fromRoot, OBJECT_TYPES))) return refuse('The preview folder is not a copy of the EAI app template.', 'Check the --from folder.');
  const manifest = await readJson(path.join(toRoot, MANIFEST));
  if (!manifest || !existsSync(path.join(toRoot, OBJECT_TYPES))) {
    return refuse('The target folder is not a registered EAI app.', 'Create the app with eai init, then run this again with that folder as --to.');
  }

  const changes = await previewChanges(fromRoot, toRoot);
  const files = { copied: [], alreadyThere: [], conflicts: [], changedInPreview: [], skipped: [] };
  const toCopy = [];
  for (const file of changes.added) {
    if (GENERATED.has(file) || file === OBJECT_TYPES || LOCAL_ONLY.has(file)) continue;
    const problem = screenPathProblem(file);
    if (problem) { files.skipped.push({ path: file, reason: problem }); continue; }
    const source = path.join(fromRoot, file);
    const target = path.join(toRoot, file);
    const info = await fs.lstat(source).catch(() => null);
    if (!info?.isFile()) { files.skipped.push({ path: file, reason: 'not a regular file' }); continue; }
    if (!existsSync(target)) toCopy.push(file);
    else if (await sameBytes(source, target)) files.alreadyThere.push(file);
    else files.conflicts.push(file);
  }
  for (const file of changes.changed) {
    if (GENERATED.has(file) || file === OBJECT_TYPES) continue;
    files.changedInPreview.push(file);
  }

  // Object Types: move the ones the preview added.
  const types = { tenantKey: null, moved: [], alreadyThere: [], notMoved: [] };
  const previewText = await fs.readFile(path.join(fromRoot, OBJECT_TYPES), 'utf8');
  const appPath = path.join(toRoot, OBJECT_TYPES);
  let appText = await fs.readFile(appPath, 'utf8');
  const preview = readObjectTypes(previewText);
  const app = readObjectTypes(appText);
  let wanted = [];
  if (!preview || !app) {
    types.notMoved.push({ name: '(all)', reason: 'the Object Types file could not be read; move them by hand' });
  } else {
    types.tenantKey = app.key;
    const baselineText = changes.source === 'git' ? git(fromRoot, ['show', `HEAD:${OBJECT_TYPES}`]) : null;
    const baseline = baselineText === null ? null : readObjectTypes(baselineText);
    if (objectTypes) wanted = preview.entries.filter((entry) => objectTypes.includes(entry.name));
    else if (baseline) wanted = preview.entries.filter((entry) => entry.name && !baseline.entries.some((old) => old.name === entry.name));
    else types.notMoved.push({ name: '(all)', reason: 'the preview has no git history to show which Object Types are new; name them with --object-types' });
    for (const name of objectTypes ?? []) {
      if (!preview.entries.some((entry) => entry.name === name)) types.notMoved.push({ name, reason: 'the preview has no Object Type with this name' });
    }
  }
  const fitted = [];
  for (const entry of wanted) {
    if (app.entries.some((existing) => existing.name === entry.name)) { types.alreadyThere.push(entry.name); continue; }
    const fit = fitStorage(entry.text, appText);
    if (fit.problem) types.notMoved.push({ name: entry.name, reason: fit.problem });
    else { fitted.push(fit.text); types.moved.push(entry.name); }
  }

  let generated = 'not needed';
  if (!dryRun) {
    for (const file of toCopy) {
      await fs.mkdir(path.dirname(path.join(toRoot, file)), { recursive: true });
      await fs.copyFile(path.join(fromRoot, file), path.join(toRoot, file), fs.constants.COPYFILE_EXCL);
    }
    if (fitted.length > 0) {
      appText = insertObjectTypes(appText, app, fitted);
      await fs.writeFile(appPath, appText, 'utf8');
      if (!generate) generated = 'skipped';
      else if (!existsSync(path.join(toRoot, GENERATOR))) generated = 'failed: the app has no Object Type generator';
      else {
        try {
          execFileSync(process.execPath, [GENERATOR], { cwd: toRoot, stdio: 'ignore', timeout: 120_000 });
          generated = 'ran';
        } catch {
          generated = 'failed: run npm run build:object-types in the app and read the error';
        }
      }
    }
  }
  files.copied = toCopy;

  const previewCommit = git(fromRoot, ['rev-parse', 'HEAD'])?.trim() || null;
  const previewTag = git(fromRoot, ['describe', '--tags', '--exact-match', 'HEAD'])?.trim() || null;
  const template = {
    preview: changes.source === 'git' ? { commit: previewCommit, version: previewTag } : null,
    app: { commit: manifest.template?.commit ?? null, version: manifest.template?.version ?? null },
  };
  template.differs = Boolean(template.preview?.commit && template.app.commit && template.preview.commit !== template.app.commit);

  const next = [];
  if (files.conflicts.length > 0) next.push('The app already has a different file at each conflict path. Compare the two files and decide which one to keep.');
  if (files.changedInPreview.length > 0) next.push('The preview changed template files. This tool does not replace files in the app. Make each change in the app by hand if it is still needed.');
  if (types.notMoved.length > 0) next.push('Add each Object Type that was not moved to the app by hand, then run npm run build:object-types in the app.');
  if (generated.startsWith('failed')) next.push('Run npm run build:object-types in the app.');
  // A different template version is usual, because eai init uses the release its CLI ships with. It is a note, not a fault.
  const attention = next.length > 0;
  if (template.differs) next.push('The preview and the app come from different template versions. Open each screen in the app and check it.');
  const movedAnything = toCopy.length > 0 || fitted.length > 0;
  if (movedAnything || dryRun) next.push('In the app, run npx tsc --noEmit, start the app, and open each screen. The address now uses the app\'s own APP_BASE_PATH.');

  return {
    status: dryRun ? 'dry_run' : movedAnything ? 'moved' : 'nothing_to_move',
    attention,
    from: fromRoot,
    to: toRoot,
    foundBy: changes.source,
    template,
    files,
    objectTypes: types,
    generated,
    next,
  };
}

function printReport(report) {
  const lines = [];
  if (report.status === 'refused') {
    lines.push(`Refused: ${report.reason}`, ...report.next);
  } else {
    const verb = report.status === 'dry_run' ? 'Would copy' : 'Copied';
    lines.push(`${verb} ${report.files.copied.length} file(s) into ${report.to}.`);
    for (const file of report.files.copied) lines.push(`  + ${file}`);
    for (const file of report.files.alreadyThere) lines.push(`  = ${file} (already there)`);
    for (const file of report.files.conflicts) lines.push(`  ! ${file} (the app has a different file; not replaced)`);
    for (const file of report.files.changedInPreview) lines.push(`  ! ${file} (changed in the preview; not copied)`);
    for (const item of report.files.skipped) lines.push(`  - ${item.path} (${item.reason})`);
    const types = report.objectTypes;
    lines.push(`Object Types ${report.status === 'dry_run' ? 'to move' : 'moved'}: ${types.moved.join(', ') || 'none'}${types.tenantKey ? ` (list: ${types.tenantKey})` : ''}.`);
    for (const name of types.alreadyThere) lines.push(`  = ${name} (already there)`);
    for (const item of types.notMoved) lines.push(`  ! ${item.name}: ${item.reason}`);
    if (report.generated !== 'not needed') lines.push(`Generated Object Type files: ${report.generated}.`);
    if (report.template.preview) lines.push(`Template: preview ${report.template.preview.version || report.template.preview.commit?.slice(0, 7) || 'unknown'}, app ${report.template.app.version || report.template.app.commit?.slice(0, 7) || 'unknown'}.`);
    if (report.next.length > 0) lines.push('Next:', ...report.next.map((step) => `  ${step}`));
  }
  process.stdout.write(`${lines.join('\n')}\n`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const report = await moveScreens(args);
  if (args.json) process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  else printReport(report);
  process.exit(report.status === 'refused' ? 1 : report.attention ? 2 : 0);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  });
}
