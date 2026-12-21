---
name: research-and-evidence
description: "Turns reports, interview notes and survey results into sourced findings and one answer. Use when someone shares transcripts, expert calls, questionnaire data (.csv, .xlsx) or articles and asks what they say, what the themes are, whether a source is reliable, or whether a survey percentage or sample size supports a claim. Do not use for codebase research."
---

# Research and evidence

Each method holds rules that a direct answer misses, so open one before you answer, even when the request looks simple.

1. Pick the one method below that best matches the request.
2. Open its `SKILL.md` and follow it.
3. When the method you use is not the one the person named, or the file says the request belongs to another method, tell the person so in the first line of your answer, with the reason. Then use the method that fits.
4. When no method here fits, open `${EAI_PLUGIN_ROOT}/skills/eai/SKILL.md`, which lists every method.

A method needs no sign-in and no EAI connector.

## Methods

- `research-synthesis`: Synthesizes desk research such as reports, articles and filings into sourced findings. Use for secondary research. Open `${EAI_PLUGIN_ROOT}/skills/research-synthesis/SKILL.md`.
- `interview-synthesis`: Codes interview, expert-call or focus-group notes into themes with counts and quotes. Use for qualitative research. Open `${EAI_PLUGIN_ROOT}/skills/interview-synthesis/SKILL.md`.
- `survey-analysis`: Analyzes survey data: sample checks, weighting, cross-tabs, significance and open-ends. Use for questionnaire results. Open `${EAI_PLUGIN_ROOT}/skills/survey-analysis/SKILL.md`.
- `source-validation`: Rates sources and claims for credibility, recency, method and bias. Use before any evidence enters an analysis. Open `${EAI_PLUGIN_ROOT}/skills/source-validation/SKILL.md`.
- `insight-synthesis`: Combines findings across workstreams into ranked so-what insights and one answer. Use to form a point of view. Open `${EAI_PLUGIN_ROOT}/skills/insight-synthesis/SKILL.md`.

`${EAI_PLUGIN_ROOT}` is the folder two levels above this file: the one that holds `skills/` and `gofer/`. Codex does not fill in that name. Write the folder in full when you open a file or run a command.
