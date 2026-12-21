---
description: Open one EAI consulting method by name, or list the methods.
argument-hint: "[method name, or the task in a few words]"
---

The person asked for: $ARGUMENTS

1. If that names a method, such as `business-case` or `issue-tree`, open `skills/<name>/SKILL.md` in this plugin, under `${CLAUDE_PLUGIN_ROOT}`, and follow it.
2. If it describes a task, open `skills/eai/SKILL.md` in this plugin, pick the one method that fits, say which you picked, and follow it.
3. If it is empty, list the methods from `skills/eai/SKILL.md` in groups, one line each, and ask which one.

Do not call the EAI connector for a method. A method needs no sign-in.
