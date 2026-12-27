---
name: app-check
description: "Checks an EAI app against its specification before release. Use when someone asks if an app is ready, wants acceptance tests, a security review or proof it meets requirements, or reports a fault in an EAI app. Do not use to review a deck."
---

# App check

App delivery runs in AI apps that can work in a repository and run commands. In chat, say so and offer the consulting methods instead.

1. To show documents that exist, look in `.specify/specs/` in the repository and open `gofer_spec_summary` when it is listed below. Show what is there and say what is missing. Do not write a new document when the person only asked to see one.
2. When the repository has no EAI delivery yet, open `0_gofer_start` first. It checks that the repository is ready and routes to the right stage.
3. Otherwise open the one stage below that matches the request, and follow it.
4. Ask before you create any folder in the repository.
5. When no stage here fits, open `${EAI_PLUGIN_ROOT}/skills/eai/SKILL.md`, which lists every stage.

## Stages

- `6_gofer_validate`: Validate implemented work with evidence-backed scoring, blast-radius analysis, and engineering review. Open `${EAI_PLUGIN_ROOT}/library/6_gofer_validate/SKILL.md`.
- `9_gofer_tests`: Generate comprehensive test suites from four testing perspectives for a target component. Open `${EAI_PLUGIN_ROOT}/library/9_gofer_tests/SKILL.md`.
- `gofer_diagnose`: Run a reproduce-minimize-instrument-fix loop for bugs and failing tests. Open `${EAI_PLUGIN_ROOT}/library/gofer_diagnose/SKILL.md`.

`${EAI_PLUGIN_ROOT}` is the folder two levels above this file: the one that holds `skills/`, `library/` and `gofer/`. Write that folder in full when you open a file or run a command.
