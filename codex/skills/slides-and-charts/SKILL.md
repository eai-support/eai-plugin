---
name: slides-and-charts
description: "Chooses and builds the right chart, and fixes one slide. Use when someone asks which chart to use, pie or bar, wants a graph from data (.csv, .xlsx), or says a slide is too busy or too wordy, even if the question looks simple. Do not use to plan a whole deck."
---

# Slides and charts

Each method holds rules that a direct answer misses, so open one before you answer, even when the request looks simple.

1. Pick the one method below that best matches the request.
2. Open its `SKILL.md` and follow it.
3. When the method you use is not the one the person named, or the file says the request belongs to another method, tell the person so in the first line of your answer, with the reason. Then use the method that fits.
4. When no method here fits, open `${EAI_PLUGIN_ROOT}/skills/eai/SKILL.md`, which lists every method.

A method needs no sign-in and no EAI connector.

## Methods

- `chart-selection`: Chooses the chart type that best proves one message for the data's shape. Use before building any chart. Open `${EAI_PLUGIN_ROOT}/skills/chart-selection/SKILL.md`.
- `data-visualization`: Builds an accessible chart as code or a portable spec with correct encoding and labels. Use to render a chosen chart. Open `${EAI_PLUGIN_ROOT}/skills/data-visualization/SKILL.md`.
- `exhibit-builder`: Builds a full exhibit from a chart or table: callouts, units, legend, source and footnotes. Use to make a chart slide-ready. Open `${EAI_PLUGIN_ROOT}/skills/exhibit-builder/SKILL.md`.
- `slide-layout`: Picks the layout pattern, grid, hierarchy and reading order for one slide. Use when arranging content on a single slide. Open `${EAI_PLUGIN_ROOT}/skills/slide-layout/SKILL.md`.
- `slide-copy-editor`: Edits slide body text for brevity, parallel bullets, plain words and consistent numbers. Use to tighten slide body text. Open `${EAI_PLUGIN_ROOT}/skills/slide-copy-editor/SKILL.md`.

`${EAI_PLUGIN_ROOT}` is the folder two levels above this file: the one that holds `skills/` and `gofer/`. Codex does not fill in that name. Write the folder in full when you open a file or run a command.
