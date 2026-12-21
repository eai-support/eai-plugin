---
name: investment-case
description: "Builds a business case or financial model with a live Excel workbook (.xlsx). Use for ROI, NPV, IRR, payback, unit economics, CAC, LTV, breakeven or sensitivity, even if someone only gives the cost to win a customer and what the customer pays, or asks whether a project or business makes money. Do not use to track a live AI pilot."
---

# Investment case

Each method holds rules that a direct answer misses, so open one before you answer, even when the request looks simple.

1. Pick the one method below that best matches the request.
2. Open its `SKILL.md` and follow it.
3. When the method you use is not the one the person named, or the file says the request belongs to another method, tell the person so in the first line of your answer, with the reason. Then use the method that fits.
4. When no method here fits, open `${EAI_PLUGIN_ROOT}/skills/eai/SKILL.md`, which lists every method.

A method needs no sign-in and no EAI connector.

## Methods

- `business-case`: Builds an investment case against a base case with NPV, IRR, payback and the funding ask. Use to justify funding a decision. Open `${EAI_PLUGIN_ROOT}/skills/business-case/SKILL.md`.
- `financial-model`: Designs a driver-based financial model with P&L and cash flow outputs and checks. Use to project financial performance. Open `${EAI_PLUGIN_ROOT}/skills/financial-model/SKILL.md`.
- `unit-economics`: Calculates per-unit economics: contribution margin, CAC, LTV, CAC payback and breakeven. Use to test if a business model makes money. Open `${EAI_PLUGIN_ROOT}/skills/unit-economics/SKILL.md`.
- `sensitivity-analysis`: Flexes key drivers one or two at a time to rank impact and find where the decision flips. Use to stress-test a case. Open `${EAI_PLUGIN_ROOT}/skills/sensitivity-analysis/SKILL.md`.

`${EAI_PLUGIN_ROOT}` is the folder two levels above this file: the one that holds `skills/` and `gofer/`. Codex does not fill in that name. Write the folder in full when you open a file or run a command.
