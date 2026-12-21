---
name: problem-structuring
description: "Breaks a business problem into a clear question, issue tree and workplan. Use when someone asks where to start, wants root causes of falling profit, a hypothesis tree, or a MECE check, even if they only say a problem feels vague. Do not use for software bugs."
---

# Problem structuring

Each method holds rules that a direct answer misses, so open one before you answer, even when the request looks simple.

1. Pick the one method below that best matches the request.
2. Open its `SKILL.md` and follow it.
3. When the method you use is not the one the person named, or the file says the request belongs to another method, tell the person so in the first line of your answer, with the reason. Then use the method that fits.
4. When no method here fits, open `${EAI_PLUGIN_ROOT}/skills/eai/SKILL.md`, which lists every method.

A method needs no sign-in and no EAI connector.

## Methods

- `problem-framing`: Turns a vague business ask into one key question with scope, success criteria and constraints. Use before analysis starts. Open `${EAI_PLUGIN_ROOT}/skills/problem-framing/SKILL.md`.
- `issue-tree`: Breaks a key question into a MECE logic tree of answerable sub-questions. Use after framing and before planning analyses. Open `${EAI_PLUGIN_ROOT}/skills/issue-tree/SKILL.md`.
- `hypothesis-map`: Assigns each issue-tree branch a hypothesis, analysis, data source and priority. Use to build a hypothesis-driven workplan. Open `${EAI_PLUGIN_ROOT}/skills/hypothesis-map/SKILL.md`.
- `mece-check`: Audits any list, tree, segmentation or framework for overlaps, gaps and mixed logic. Use to test a structure before use. Open `${EAI_PLUGIN_ROOT}/skills/mece-check/SKILL.md`.

`${EAI_PLUGIN_ROOT}` is the folder two levels above this file: the one that holds `skills/` and `gofer/`. Codex does not fill in that name. Write the folder in full when you open a file or run a command.
