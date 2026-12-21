---
name: customers-and-pricing
description: "Defines customer segments, maps the customer journey and sets prices. Use when someone asks who to target, why customers leave, what to charge, or how to structure discounts, tiers or packages. Do not use for market size."
---

# Customers and pricing

Each method holds rules that a direct answer misses, so open one before you answer, even when the request looks simple.

1. Pick the one method below that best matches the request.
2. Open its `SKILL.md` and follow it.
3. When the method you use is not the one the person named, or the file says the request belongs to another method, tell the person so in the first line of your answer, with the reason. Then use the method that fits.
4. When no method here fits, open `${EAI_PLUGIN_ROOT}/skills/eai/SKILL.md`, which lists every method.

A method needs no sign-in and no EAI connector.

## Methods

- `customer-segmentation`: Defines needs- or behavior-based customer segments with size, value and priority. Use to choose target customers. Open `${EAI_PLUGIN_ROOT}/skills/customer-segmentation/SKILL.md`.
- `customer-journey-map`: Maps a customer journey and service blueprint: stages, touchpoints, pain points, moments that matter and back-office causes. Use to improve customer experience. Open `${EAI_PLUGIN_ROOT}/skills/customer-journey-map/SKILL.md`.
- `pricing-strategy`: Sets price metric, structure, level and discount rules from value, competitors and costs. Use for pricing decisions. Open `${EAI_PLUGIN_ROOT}/skills/pricing-strategy/SKILL.md`.

`${EAI_PLUGIN_ROOT}` is the folder two levels above this file: the one that holds `skills/` and `gofer/`. Codex does not fill in that name. Write the folder in full when you open a file or run a command.
