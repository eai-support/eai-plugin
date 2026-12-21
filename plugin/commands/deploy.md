---
description: Deploy the app in this repository to EAI, after a yes.
---

Deployment uses the EAI CLI in this repository. The EAI connector can register an app, take an upload and read a deployment's status. It cannot deploy.

1. Open `skills/0_gofer_start/SKILL.md` in this plugin, under `${CLAUDE_PLUGIN_ROOT}`. Follow it to the deployment step for this repository.
2. Before any command that deploys, show the app, the workspace and the region, and wait for a yes.
3. After the deploy, read its status and report the result as it is. If it failed, show the reason.

If the validate stage has not passed, say so first and ask whether to go on.
