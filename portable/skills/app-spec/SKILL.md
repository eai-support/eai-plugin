---
name: app-spec
description: "Writes and shows the specification, design and task documents for an app. Use for a PRD, requirements, spec-driven development, user stories, architecture, data model, or implementation plan (.md), or when someone asks to see the design documents. Do not use for a business roadmap."
---

# App spec

App delivery runs in AI apps that can work in a repository and run commands. In chat, say so and offer the consulting methods instead.

1. To show documents that exist, look in `.specify/specs/` in the repository and open `gofer_spec_summary` when it is listed below. Show what is there and say what is missing. Do not write a new document when the person only asked to see one.
2. When the repository has no EAI delivery yet, open `0_gofer_start` first. It checks that the repository is ready and routes to the right stage.
3. Otherwise open the one stage below that matches the request, and follow it.
4. Ask before you create any folder in the repository.
5. When no stage here fits, open `${EAI_PLUGIN_ROOT}/skills/eai/SKILL.md`, which lists every stage.

## Stages

- `gofer_spec_summary`: Generate a business-friendly summary of feature value and scope. Open `${EAI_PLUGIN_ROOT}/library/gofer_spec_summary/SKILL.md`.
- `0a_problem_validation`: Validate the business problem using 5 Whys root-cause analysis and stakeholder mapping. Open `${EAI_PLUGIN_ROOT}/library/0a_problem_validation/SKILL.md`.
- `1_gofer_research`: Research codebase, CLI integrations, and technology landscape for the target feature. Open `${EAI_PLUGIN_ROOT}/library/1_gofer_research/SKILL.md`.
- `2_gofer_specify`: Generate a feature specification from research findings and any supporting review context. Open `${EAI_PLUGIN_ROOT}/library/2_gofer_specify/SKILL.md`.
- `3_gofer_plan`: Create a detailed technical implementation plan with architecture, data model, and contracts. Open `${EAI_PLUGIN_ROOT}/library/3_gofer_plan/SKILL.md`.
- `4_gofer_tasks`: Break down the implementation plan into dependency-ordered, parallelisable tasks. Open `${EAI_PLUGIN_ROOT}/library/4_gofer_tasks/SKILL.md`.

`${EAI_PLUGIN_ROOT}` is the folder two levels above this file: the one that holds `skills/`, `library/` and `gofer/`. Write that folder in full when you open a file or run a command.
