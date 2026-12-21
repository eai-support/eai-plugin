---
description: Show where EAI delivery stands in this repository, and the selected workspace.
---

1. Run `bash "${CLAUDE_PLUGIN_ROOT}/gofer/scripts/bash/pipeline-state.sh" read --json` in the repository. If there is no delivery state yet, say so and name `/eai:start`.
2. Report the current stage, the stages completed, and the next stage, in three lines.
3. Only if the person asked about the workspace or a deployment: call the EAI connector for the selected workspace, or for the deployment status. These are reads and need no approval.

Change nothing.
