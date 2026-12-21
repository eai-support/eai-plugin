---
disable-model-invocation: true
name: gofer:bootstrap-workspace
description: "Create the EAI delivery folders in this repo after a yes."
title: "EAI Workspace Bootstrap"
category: control
---

# EAI Workspace Bootstrap

The delivery tooling ships in this plugin. A repository holds delivery state only.

1. Run `node ${CLAUDE_PLUGIN_ROOT}/gofer/scripts/node/gofer-workspace-bootstrap.mjs --dry-run --json`.
2. Show the person what would be created, and wait for a yes.
3. After a yes, run the same command without `--dry-run`.
4. Report what was created.

This creates `.specify/specs`, `.specify/memory`, and `.specify/logs`, copies the model policy, and adds runtime entries to `.gitignore`.

It does not copy plugin files into the repository. It does not change `CLAUDE.md`, `AGENTS.md`, or any settings file. The `eai` skill offers the project note separately, and only after a yes.
