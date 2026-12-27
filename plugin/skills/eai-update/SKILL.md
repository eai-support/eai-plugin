---
disable-model-invocation: true
name: eai-update
description: "Update the Enterprise AI plugin through the AI app where it is installed."
---

# EAI Update

This plugin updates through the AI app where it is installed. It has no update script, and an update changes no file in the repository.

## Claude Code

1. Run `claude plugin list` and find the installed `eai` plugin. Its id is `eai@<marketplace>`.
2. Ask the person, then run `claude plugin update eai@<marketplace>`.
3. Tell the person to restart Claude Code. The update applies after the restart.

## Other AI apps

Use the plugin or extension settings of the AI app where the person installed Enterprise AI. If the person installed a downloaded package, ask them to replace it with the new package for that service.

## Chat and Cowork

Open **Customize > Plugins**, open **Enterprise AI**, and update it there.

## Organizations

An Owner controls which version an organization receives. If the person cannot update, ask them to contact their Owner.
