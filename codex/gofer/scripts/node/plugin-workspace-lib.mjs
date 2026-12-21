// Delivery state for a repository. Tooling ships in this plugin, so a repository holds state only.
// This writes under `.specify/` and adds to `.gitignore`. It does not touch CLAUDE.md, AGENTS.md, or any settings file.

import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const PLUGIN_ROOT = fileURLToPath(new URL('../../../', import.meta.url));

export const STATE_FOLDERS = [
  path.join('.specify', 'specs'),
  path.join('.specify', 'memory'),
  path.join('.specify', 'logs'),
];

const MODEL_POLICY = path.join('.specify', 'memory', 'gofer-model-policy.yaml');
const MODEL_POLICY_TEMPLATE = path.join(PLUGIN_ROOT, 'gofer', 'templates', 'gofer-model-policy.yaml');

const WORKSPACE_MARKERS = ['.git', 'package.json', 'pyproject.toml', 'go.mod', 'Cargo.toml', '.specify'];

const GITIGNORE_HEADER = '# EAI delivery runtime files';
const GITIGNORE_ENTRIES = [
  '.specify/memory/local.json',
  '.specify/memory/dependency-graph.json',
  '.specify/memory/checkpoints/',
  '.specify/memory/context-health-state.json',
  '.specify/memory/observation-cache/',
  '.specify/specs/*/.branch-info.json',
  '.specify/specs/*/research-index.json',
  '.specify/logs/',
  '.specify/secrets/',
];

export function parseArgs(argv) {
  const args = { workspace: process.cwd(), json: false, dryRun: false };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--workspace') {
      args.workspace = argv[index + 1];
      index += 1;
    } else if (arg === '--json') {
      args.json = true;
    } else if (arg === '--dry-run') {
      args.dryRun = true;
    } else if (arg === '--host') {
      index += 1;
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }
  if (!args.workspace) throw new Error('--workspace needs a path');
  return args;
}

async function pathKind(target) {
  try {
    const entry = await fs.lstat(target);
    if (entry.isSymbolicLink()) return 'link';
    return entry.isDirectory() ? 'folder' : 'file';
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

export async function findWorkspaceRoot(startDir) {
  const start = path.resolve(startDir);
  let current = start;
  for (;;) {
    for (const marker of WORKSPACE_MARKERS) {
      if (await pathKind(path.join(current, marker))) return current;
    }
    const parent = path.dirname(current);
    if (parent === current) return start;
    current = parent;
  }
}

async function pluginVersion() {
  const manifest = await fs.readFile(path.join(PLUGIN_ROOT, '.claude-plugin', 'plugin.json'), 'utf8');
  return JSON.parse(manifest).version;
}

async function assertOutsidePlugin(target) {
  const inside = path.relative(await fs.realpath(PLUGIN_ROOT), await fs.realpath(target));
  if (inside === '' || (!inside.startsWith('..') && !path.isAbsolute(inside))) {
    throw new Error('The workspace is inside the plugin folder. Run this from the repository.');
  }
}

export async function checkWorkspace(startDir) {
  const workspaceRoot = await findWorkspaceRoot(startDir);
  const missing = [];
  for (const folder of STATE_FOLDERS) {
    if ((await pathKind(path.join(workspaceRoot, folder))) !== 'folder') missing.push(folder);
  }
  const healthy = missing.length === 0;
  return {
    status: healthy ? 'healthy' : 'missing',
    workspaceRoot,
    pluginVersion: await pluginVersion(),
    missing,
    recommendation: healthy
      ? 'The delivery folders exist. Continue.'
      : 'Ask the person, then run gofer-workspace-bootstrap.mjs.',
  };
}

export async function bootstrapWorkspace(startDir, dryRun) {
  await assertOutsidePlugin(startDir);
  const workspaceRoot = await findWorkspaceRoot(startDir);
  await assertOutsidePlugin(workspaceRoot);
  if ((await pathKind(path.join(workspaceRoot, '.specify'))) === 'link') {
    throw new Error('.specify is a symbolic link. Nothing was changed.');
  }
  const created = [];

  for (const folder of STATE_FOLDERS) {
    const target = path.join(workspaceRoot, folder);
    if (await pathKind(target)) continue;
    created.push(folder);
    if (!dryRun) await fs.mkdir(target, { recursive: true });
  }

  const policy = path.join(workspaceRoot, MODEL_POLICY);
  if (!(await pathKind(policy))) {
    created.push(MODEL_POLICY);
    if (!dryRun) await fs.copyFile(MODEL_POLICY_TEMPLATE, policy);
  }

  const gitignore = path.join(workspaceRoot, '.gitignore');
  const current = (await pathKind(gitignore)) ? await fs.readFile(gitignore, 'utf8') : '';
  const lines = new Set(current.split('\n').map((line) => line.trim()));
  const additions = GITIGNORE_ENTRIES.filter((entry) => !lines.has(entry));
  if (additions.length > 0) {
    created.push('.gitignore entries');
    if (!dryRun) {
      const separator = current === '' || current.endsWith('\n') ? '' : '\n';
      await fs.writeFile(gitignore, `${current}${separator}\n${GITIGNORE_HEADER}\n${additions.join('\n')}\n`);
    }
  }

  return { status: dryRun ? 'planned' : 'ready', workspaceRoot, created };
}
