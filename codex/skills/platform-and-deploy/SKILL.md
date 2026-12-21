---
name: platform-and-deploy
description: "Puts an app on the EAI platform and manages its workspace through the EAI connector. Use to deploy, host or publish an app, sign in to EAI, choose a workspace, invite people, set roles, or read and change workspace records, even if someone only says make it live. Do not use for other hosts."
---

# Platform and deploy

1. When the folder is a preview (it has `src/eai.config/` and no `.eai-manifest.json`), it is not registered with EAI yet. Open `${EAI_PLUGIN_ROOT}/skills/gofer_fast_screens/SKILL.md` and follow "Move the screens onto EAI" first.
2. To deploy, open `${EAI_PLUGIN_ROOT}/skills/0_gofer_start/SKILL.md` and follow it to the deployment step for this repository. Deployment uses the EAI CLI in a terminal.
3. Before any command that deploys, show the app, the workspace and the region, and wait for a yes. If the validate stage has not passed, say so first.
4. For sign-in, a workspace, people, roles or records, open `${EAI_PLUGIN_ROOT}/skills/eai/SKILL.md` and follow its workspace steps.
5. A create, update, upload, deploy, or delete waits for a yes. A read does not.
6. Report the result as it is. If it failed, show the reason.

`${EAI_PLUGIN_ROOT}` is the folder two levels above this file: the one that holds `skills/` and `gofer/`. Codex does not fill in that name. Write the folder in full when you open a file or run a command.
