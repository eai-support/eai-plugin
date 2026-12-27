# Enterprise AI for Claude

Enterprise AI (EAI) is one product for use across AI services.

This plugin gives Claude the Enterprise AI consulting methods, the EAI delivery stages, and one remote connector to the EAI platform. The method and stage files stay in this plugin. The connector returns workspace data and action results. It does not return skill text.

Enterprise AI makes an edition of this plugin for each AI app it supports. This edition is for Claude. The [release repository](https://github.com/eai-support/eai-plugin) lists every edition.

## In 30 seconds

Ask in your own words:

> Build the business case for automating picking in our warehouse. It costs 900 now and 120 a year to run. The old system costs 40 a year. We expect savings of 380, 520, 560 and 560. Our discount rate is 10%.

Claude opens the business case method and returns a one-page case: an NPV of 424.84, an IRR of 28.63%, payback in 2.33 years, and the finding that the case fails if the savings start one year late. In Claude Code it also writes a spreadsheet with live formulas, so you can change an input and see the result.

The work follows one loop: **frame** the problem, **analyse** it, **decide**, then **specify**, **build** and **validate** the app that delivers the decision. The first three steps are consulting methods and need no account. The last three are delivery stages in Claude Code.

## Tested

The plugin passes 68 of 68 test cases. Without the plugin, Claude passes 22 of 68.

## Install

In Claude Code 2.1.275 or later:

```
/plugin install eai --marketplace eai-support/eai-plugin
```

## Use it

Describe the client work or the platform task. Claude opens the one method file that matches, such as a business case, an AI opportunity scan, or a change plan, and follows it. When the task needs workspace data, Claude calls the connector.

Connect the connector from the plugin's **Connectors** tab and sign in with your existing EAI account. Then select one workspace. The connector can set up workspaces, invite people and change their roles, and read and change records. Every tool is offered to everyone. EAI checks your role on each call, and a refusal names the role you need. Before anything changes, Claude asks for your yes, or follows the tool approval settings you chose in your AI app. The connector can also register an app, take a file upload, and read the status of a deployment. Scaffolding an app, checking a template, and deploying a full app use the EAI CLI in Claude Code. See "Put screens live" for the connector's own deployment.

You do not need to name a skill. Claude sees 17 job skills, such as `investment-case`, `deck-storyline` and `app-build`, and opens the one that fits the request. `/eai:eai` opens any method or stage by name.

Claude Code also has four short commands:

| Command | What it does |
| --- | --- |
| `/eai:method` | Opens one consulting method by name, or lists them |
| `/eai:start` | Starts or continues app delivery in the repository |
| `/eai:status` | Shows where delivery stands |
| `/eai:deploy` | Deploys the app, after your yes |


## Example prompts

- "Which EAI workspace am I working in? If none is selected, show me my workspaces so I can pick one."
- "List the 10 newest Note records in my EAI workspace and summarise what they cover."
- "Create a child workspace called Client One under my company workspace, then invite pat@example.com to it as a Tenant Admin."
- "Find the records of type Project and Risk in my EAI workspace whose status is open, and group the risks by project."
- "Update the status of that Note record to closed." Claude shows the change and waits for your yes.
- "Draft a business case for automating invoice approval, using the EAI method."
- In Claude Code: "Build me a simple app to track customer repair jobs."
- In Claude Code: "Start EAI delivery for this repository and take it to a plan."

## See an app quickly

In Claude Code or Cowork, describe an app in a sentence, such as "Build me a simple app to track customer repair jobs." Claude builds the first screens on the latest EAI app template, with sample data, and opens them in a few minutes. This needs no EAI account.

The screens are a preview. When you want sign-in, real data and deployment, Claude creates a registered EAI app after your yes and moves the screens into it. In chat, Claude gives a clickable prototype and a screen plan. The plan carries over to Claude Code or Cowork; the prototype's code does not.

## Put screens live

When the EAI connector offers the tool `eai_app_deploy`, Claude can send the screens of an app to EAI from chat, Cowork or Claude Code. EAI builds the app and puts it behind EAI sign-in. You need no folder, no command-line tool and no GitHub account. Claude asks for your yes first, because a deployment uses the workspace's credits. The screens show sample data.

This route is new, and it can stop at a step. It works only when the connector you are signed in to offers the tool. If Claude says that it has no tool to deploy, ask EAI. A company single sign-on account cannot use it.

If a step is refused, Claude stops and shows you the reason. If Claude says that a tool is unknown, reconnect the EAI connector and ask Claude to read the status.

## Deliver an app

In Claude Code, ask Claude to start EAI delivery in a repository. Claude opens the matching stage, such as research, specify, plan, implement, or validate. A stage runs the scripts in this plugin's `gofer` folder on your machine or cloud session, and it may start the specialist agents in the `agents` folder. Stages do not run in chat.

Scripts and templates stay in this plugin. Your repository holds delivery state only: `.specify/specs`, `.specify/memory`, and `.specify/logs`. Claude asks before it creates those folders. It adds runtime entries to `.gitignore`. It offers a short `CLAUDE.md` note and writes it only after a yes. Scaffolding an app, checking a template, and deploying still need the EAI CLI in the repository.

## Connect to EAI

Connect the EAI server and sign in. EAI uses the home region assigned to your company. The connector address is `https://mcp.myenterprise.ai/mcp`.

## Data

The connector address is `https://mcp.myenterprise.ai/mcp`. Workspace data stays in its own region. The connector sends the record type, filter, and record data you ask for to your EAI account through that address, after you sign in. It does not send your Claude sign-in token to the platform, and it does not return workspace identifiers. The EAI account terms govern the workspace data.

Read the [privacy policy](https://www.enterpriseaigroup.com/privacy-policy) and [terms of use](https://www.enterpriseaigroup.com/terms-of-use). For help, use the [documentation](https://www.enterpriseaigroup.com/docs/eai) or [support](https://www.enterpriseaigroup.com/support).
