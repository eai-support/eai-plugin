---
name: app-build
description: "Builds a business web app and its first screens in minutes on the EAI template, ready to move to the EAI platform. Use when someone wants an app, internal tool, portal, dashboard, form, prototype, mock-up or UI, or says generated screens look generic or AI-made, even if they do not name EAI. Do not use for unrelated existing codebases."
---

# App build

1. When the person wants screens to look at quickly (a prototype, a mock-up, a first version, or an app described in a sentence or two), open `gofer_fast_screens` and follow it. It needs no EAI account and it also covers chat.
2. When the person wants the full app (a specification, tests, sign-in, real data or deployment), open `0_gofer_start`. It checks that the repository is ready and routes to the right stage.
3. When the app is already in EAI delivery and the person wants the next part built, open `5_gofer_implement`. After UI screens exist, that stage runs the de-slop check before it reports.
4. When screens exist and the person wants them on EAI (sign-in or live), open `gofer_fast_screens`. When the EAI connector lists `eai_app_deploy`, follow "Put the screens live with the EAI connector", and its "When a step stops" if a step is refused or a tool answers "Unknown tool". Otherwise, or when the person wants real data, follow "Move the screens onto EAI".
5. Ask before you create any folder.
6. When the app needs business thinking first, such as a business case, a process map or a KPI tree, say which EAI consulting method fits and offer it.

## Stages

- `gofer_fast_screens`: Build the first screens of an app on the EAI app template in minutes, with sample data, before specification or sign-in. Open `${EAI_PLUGIN_ROOT}/skills/gofer_fast_screens/SKILL.md`.
- `0_gofer_start`: Start Gofer, confirm EAI readiness, and route the delivery pipeline. Open `${EAI_PLUGIN_ROOT}/skills/0_gofer_start/SKILL.md`.
- `5_gofer_implement`: Execute all tasks from tasks.md phase by phase with feedback loops and engineering review. Open `${EAI_PLUGIN_ROOT}/skills/5_gofer_implement/SKILL.md`.

`${EAI_PLUGIN_ROOT}` is the folder two levels above this file: the one that holds `skills/` and `gofer/`. Codex does not fill in that name. Write the folder in full when you open a file or run a command.
