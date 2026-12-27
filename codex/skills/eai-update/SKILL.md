---
name: eai-update
description: "Update the Enterprise AI plugin in Codex."
---

# EAI Update

This plugin updates through Codex. It has no update script, and an update changes no file in the repository.

## Codex

1. Ask the person, then run `codex plugin marketplace upgrade enterprise-ai`. It fetches the latest Enterprise AI release.
2. Run `codex plugin add eai@enterprise-ai` to install that release. If step 1 says the marketplace is not a Git marketplace, the plugin came from a folder on this computer: ask the person to update that folder first.
3. Tell the person to start a new Codex session. The update applies there.

## ChatGPT

A ChatGPT workspace admin controls which EAI actions the workspace has. New actions can start turned off. If an EAI action is missing, ask the person to contact their workspace admin, who can refresh the EAI app in the workspace settings and turn the action on.

## Organizations

An admin controls which version an organization receives. If the person cannot update, ask them to contact their admin.
