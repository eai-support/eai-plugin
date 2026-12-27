---
name: gofer_check_workspace
description: "Check whether this repo has the EAI delivery folders."
---

> `${EAI_PLUGIN_ROOT}` is the folder two levels above this file: the one that holds `skills/`, `library/` and `gofer/`. Write that folder in full when you open a file or run a command.

# EAI Workspace Check

The delivery tooling ships in this plugin. A repository holds delivery state only.

1. Run `node ${EAI_PLUGIN_ROOT}/gofer/scripts/node/gofer-workspace-check.mjs --json`.
2. Report the status, the workspace root, and any missing folder.
3. If the status is `missing`, offer `gofer_bootstrap_workspace`. Do not create anything without a yes.
4. This check does not change any file.
