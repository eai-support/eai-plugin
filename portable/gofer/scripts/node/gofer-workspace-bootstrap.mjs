#!/usr/bin/env node

import { bootstrapWorkspace, parseArgs } from './plugin-workspace-lib.mjs';

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const report = await bootstrapWorkspace(args.workspace, args.dryRun);
  if (args.json) {
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  } else {
    const created = report.created.length > 0 ? report.created.join(', ') : 'nothing';
    process.stdout.write(`${report.status}: ${report.workspaceRoot}. Created: ${created}.\n`);
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
