# Enterprise AI plugin

Enterprise AI (EAI) is one product for use across AI services.

Version 0.7.8. This portable package provides the Enterprise AI consulting methods and the EAI delivery stages. It uses the open [Agent Plugins](https://agent-plugins.org/specification) and [Agent Skills](https://agentskills.io/specification) standards.

## Install

- **Plugin:** load this folder in an AI app that supports Agent Plugins. The folder holds `plugin.json`.
- **GitHub Copilot and Grok:** load this folder as a plugin. It also holds the compatible `.claude-plugin/plugin.json` manifest.
- **GitHub Copilot:** use the signed-in remote connector in local VS Code or GitHub Copilot CLI. GitHub Copilot cloud agent does not support this connector.
- **Grok Business and Enterprise:** a team admin must provision the connector before team members can use it.
- **Individual skills:** copy the folders you need into the skills folder of your AI app. Each consulting method in `library/` carries its own references and scripts. The 18 skills in `skills/` open files from the rest of this package, so install the whole package to use them.

| AI service | How to use Enterprise AI |
| --- | --- |
| [Claude and Claude Code](https://code.claude.com/docs/en/skills) | Use the Claude package and the Claude install steps. |
| [ChatGPT](https://learn.chatgpt.com/docs/build-skills) | Use the portable package where ChatGPT supports plugins, or upload individual consulting skills. |
| [OpenAI Codex](https://learn.chatgpt.com/docs/build-skills) | Use the portable package, or the Codex package when the release includes the EAI connector. |
| [GitHub Copilot](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills) | Use the portable package. The Claude package is also readable by this service. |
| [Microsoft 365 Copilot](https://learn.microsoft.com/en-us/plugins/declarative-agent-skills) | Upload individual consulting skills within Microsoft's limits. The Microsoft 365 Copilot connector package is available for testing. |
| [Grok](https://docs.grok.com/build/features/skills-plugins-marketplaces) | Use the portable package. The Claude package is also readable by this service. |
| [Google Gemini and Antigravity](https://geminicli.com/docs/cli/skills/) | Use the portable Agent Plugins package. |
| [Cursor](https://cursor.com/docs/context/skills) | Use the portable Agent Plugins package. |
| [Visual Studio Code](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference) | Use the portable Agent Plugins package. |
| [Perplexity](https://agent-plugins.org/compatible-clients) | Use the portable package in Perplexity Computer. |
| [Mistral Vibe](https://github.com/mistralai/mistral-vibe) | Copy the skills you need from the portable package into the service's skills folder. |
| [OpenCode](https://opencode.ai/docs/skills/) | Copy the skills you need from the portable package into the service's skills folder. |
| [Kiro](https://kiro.dev/docs/skills/) | Use the portable Agent Plugins package. |
| [Goose](https://block.github.io/goose/docs/guides/context-engineering/using-skills/) | Copy the skills you need from the portable package into the service's skills folder. |
| [OpenHands](https://docs.openhands.dev/overview/skills) | Use the portable Agent Plugins package. |

This package is prepared for ChatGPT, OpenAI Codex, GitHub Copilot, Grok, Google Gemini and Antigravity, Cursor, Visual Studio Code, Perplexity, Mistral Vibe, OpenCode, Kiro, Goose, OpenHands. The available features depend on the AI app. Delivery stages need an AI app that can work in a repository and run commands.

## Use it

Describe the client work, or name Enterprise AI. The AI app opens one of the 18 skills in `skills/`. Those skills open the consulting methods and delivery stages in `library/`. Consulting methods need no EAI account.

## Data

The EAI connector address is `https://mcp.myenterprise.ai/mcp`. After you sign in with your EAI account, it sends the record type, filter, and record data you ask for to your EAI account. Your AI app needs a sign-in registration with EAI before it can connect. A change waits for your yes.

The plugin has no hooks. A delivery stage writes its records to your own repository. The EAI CLI sends data to the EAI platform when you use it. An optional TypeSafe review sends delivery documents to TypeSafe only when you have set up a TypeSafe key.

Read the [privacy policy](https://www.enterpriseaigroup.com/privacy-policy) and [terms of use](https://www.enterpriseaigroup.com/terms-of-use). For help, use the [documentation](https://www.enterpriseaigroup.com/docs/eai) or [support](https://www.enterpriseaigroup.com/support).
