# Enterprise AI plugin: OpenAI Codex

Enterprise AI (EAI) is one product for use across AI services. This package is for OpenAI Codex.

Version 0.7.8. This folder is a Codex marketplace with one plugin, `eai`. It holds 18 skills that Codex can choose, the method and stage files they open, and the EAI connector.

## Install

You need the Codex CLI. Run these two commands:

```bash
codex plugin marketplace add eai-support/eai-plugin
```

```bash
codex plugin add eai@enterprise-ai
```

Start a new Codex session. Type `$` to see the skills, or ask in plain words, for example "Is this project worth the money?".

## Sign in to EAI (only for workspace data)

The methods and the first app screens need no sign-in. To read or change an EAI workspace, sign in once. There is one address for every region, `https://mcp.myenterprise.ai/mcp`, and EAI sends you to your company's home region:

```bash
codex mcp login eai
```

Codex signs in as `https://chatgpt.com/oauth/codex/client.json` and returns to `http://127.0.0.1:53280/callback`. Keep port 53280 free while you sign in.

## Ask your AI to install it

Paste this into Codex:

> Install the Enterprise AI plugin in Codex from eai-support/eai-plugin. Run `codex plugin marketplace add eai-support/eai-plugin`, then `codex plugin add eai@enterprise-ai`, then `codex plugin list` and `codex mcp list`, and show me the lines for eai. Do not sign in to anything and do not change any other setting.

## Remove

```bash
codex plugin remove eai@enterprise-ai
```

```bash
codex plugin marketplace remove enterprise-ai
```
