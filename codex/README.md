# Enterprise AI for OpenAI Codex

Version 0.7.1. This folder is a Codex marketplace with one plugin, `eai`. It holds 18 skills that Codex can choose, the method and stage files they open, and the three EAI connectors.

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

The methods and the first app screens need no sign-in. To read or change an EAI workspace, sign in to the connector for your region:

```bash
codex mcp login eai-australasia
```

```bash
codex mcp login eai-americas
```

```bash
codex mcp login eai-europe
```

EAI's customer sign-in app for OpenAI accepts these Codex return addresses:

- `http://127.0.0.1/callback/HiZI-JdfzAc_`
- `http://127.0.0.1/callback/gPiFTB7RR3jV`
- `http://127.0.0.1/callback/HY7yhtqzMLSe`

## Ask your AI to install it

Paste this into Codex:

> Install the Enterprise AI plugin for Codex from eai-support/eai-plugin. Run `codex plugin marketplace add eai-support/eai-plugin`, then `codex plugin add eai@enterprise-ai`, then `codex plugin list` and `codex mcp list`, and show me the lines for eai. Do not sign in to anything and do not change any other setting.

## Remove

```bash
codex plugin remove eai@enterprise-ai
```

```bash
codex plugin marketplace remove enterprise-ai
```
