---
name: memos-and-proposals
description: "Writes short business documents that lead with the answer. Use for an executive summary, one-pager, board or decision memo, consulting proposal, or statement of work (.docx), even if someone only asks for a summary for the boss. Do not use for slides."
---

# Memos and proposals

Each method holds rules that a direct answer misses, so open one before you answer, even when the request looks simple.

1. Pick the one method below that best matches the request.
2. Open its `SKILL.md` and follow it.
3. When the method you use is not the one the person named, or the file says the request belongs to another method, tell the person so in the first line of your answer, with the reason. Then use the method that fits.
4. When no method here fits, open `${EAI_PLUGIN_ROOT}/skills/eai/SKILL.md`, which lists every method.

A method needs no sign-in and no EAI connector.

## Methods

- `executive-summary`: Condenses a finished deck or report into a one-page, answer-first summary with next steps. Use as the front page. Open `${EAI_PLUGIN_ROOT}/skills/executive-summary/SKILL.md`.
- `decision-memo`: Writes a stand-alone memo asking for one decision: options, recommendation, risks and deadline. Use when approval is needed. Open `${EAI_PLUGIN_ROOT}/skills/decision-memo/SKILL.md`.
- `engagement-proposal`: Writes a consulting proposal or statement of work: objectives, scope, approach, team, timeline and fees. Use to win work. Open `${EAI_PLUGIN_ROOT}/skills/engagement-proposal/SKILL.md`.

`${EAI_PLUGIN_ROOT}` is the folder two levels above this file: the one that holds `skills/` and `gofer/`. Codex does not fill in that name. Write the folder in full when you open a file or run a command.
