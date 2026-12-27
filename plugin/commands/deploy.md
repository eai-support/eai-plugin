---
description: Deploy the app in this repository to EAI, after a yes.
---

When the person has only screens to put live and the EAI connector lists `eai_app_deploy`, open `skills/gofer_fast_screens/SKILL.md` in this plugin, under `${CLAUDE_PLUGIN_ROOT}`, and follow "Put the screens live with the EAI connector". Do not use the steps below.

Otherwise deployment uses the EAI CLI in this repository. A connector without that tool can register an app, take an upload and read a deployment's status. It cannot deploy.

1. Open `skills/0_gofer_start/SKILL.md` in this plugin, under `${CLAUDE_PLUGIN_ROOT}`. Follow it to the deployment step for this repository.
2. Before any command that deploys, show the app, the workspace and the region, and wait for a yes.
3. After the deploy, read its status and report the result as it is. If it failed, show the reason.

If the validate stage has not passed, say so first and ask whether to go on.
