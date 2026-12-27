#!/usr/bin/env node

import { checkWorkspace, parseArgs } from './plugin-workspace-lib.mjs';

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const report = await checkWorkspace(args.workspace);
  if (args.json) {
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  } else {
    const missing = report.missing.length > 0 ? ` Missing: ${report.missing.join(', ')}.` : '';
    process.stdout.write(`${report.status}: ${report.workspaceRoot}.${missing} ${report.recommendation}\n`);
  }
  process.exit(report.status === 'healthy' ? 0 : 2);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
