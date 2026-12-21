---
disable-model-invocation: true
name: eai-update
description: "Update the Enterprise AI plugin through Claude."
---

# EAI Update

This plugin updates through Claude. It has no update script, and an update changes no file in the repository.

## Claude Code

1. Run `claude plugin list` and find the installed `eai` plugin. Its id is `eai@<marketplace>`.
2. Ask the person, then run `claude plugin update eai@<marketplace>`.
3. Tell the person to restart Claude Code. The update applies after the restart.

## Chat and Cowork

Open **Customize > Plugins**, open **Enterprise AI**, and update it there.

## Organizations

An Owner controls which version an organization receives. If the person cannot update, ask them to contact their Owner.
