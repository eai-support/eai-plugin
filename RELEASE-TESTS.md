# Release tests for the Enterprise AI plugin

These tests run on every release of this plugin. They follow the tests Anthropic names for a plugin.

## Automatic, on every push

The `Plugin check` workflow in `.github/workflows/plugin-check.yml` checks the package, validates it, and installs it in a clean Claude profile. It signs nobody in.

| Check | What it proves |
|---|---|
| Connection profile | The package contains either skills only, three distinct regional connections, or one HTTPS connection with no region-switch hook |
| `claude plugin validate` on the plugin and on the marketplace file | The files and the manifest are well formed |
| A clean install from this marketplace | Claude installs the plugin and loads every skill and agent, and checks for zero loaded hooks when the package has no hook manifest |

To run the same checks on your computer, from the root of this repository:

```bash
claude plugin validate ./plugin
```

```bash
claude plugin validate .
```

Both should end with `Validation passed`.

## By a person, after each release

1. Add the marketplace and install the plugin, as the edition's README says (`plugin/README.md` for Claude).
2. Start a new session, or type `/reload-plugins`.
3. Ask for one consulting method, for example "Use the issue tree method on this problem: our renewals fell 8%."
4. In a test repository, type `/eai:eai start delivery for a small feature: add a contact form`.

5. If the release has a connector, type `/mcp`. A release with a connector lists one entry, `eai`, for the shared address. Sign in to one, and ask "Which EAI workspace am I working in?"

Expected: the method opens without an error, the delivery request opens the start stage, `0_gofer_start`, and the connector names your workspace.

## Before a listing changes

Run Anthropic's **Validate** step on this repository in its submission portal, and fix every blocking finding. A result applies to one commit.

## Not covered yet

Skill quality, in part. Anthropic names `claude plugin eval`, which compares results with and without the plugin. There are 75 eval cases, and they are kept with the plugin's build tools, not in this repository.

- 68 cases cover the 66 consulting methods. In the last recorded result, of 21 December 2026, all 68 pass with the plugin and 22 pass without it. Each figure is one run, so it is not a rate.
- 7 cases cover the delivery stages: fast screens, specify, plan, validate, sign-in and deployment. They were written on 24 December 2026 and have not run against a model.

This check does not call the connector, so it does not count the connector's tools. The number depends on the address and on what is switched on there.

## Single-address connector qualification

This section applies to a release for the common address. Version 0.7.5, of 21 December 2026, was the first in this repository. A skills-only package can still be built and installed on its own.

1. Use localhost eai-lab with independent AU and EU sign-ins. Read a known record in each home and deny the other account access. Report any Configurator metadata requests to Australia separately.
2. Verify the generated single-address package exposes exactly one HTTP MCP entry and includes no regional switch hook. The release workflow checks this shape when such a package is built.
3. Qualify the Azure rules and ordinary-user broker consent in Azure Test. Record two computers, two logins, regional reads, renewal, restart and wrong-region denial. Canada is outside localhost Lab coverage.
4. Merging the connector to main runs its checks. To deploy to Azure Test, run the Connector workflow on main and select the `test` destination. Production requires a separate deployment choice. Publishing the one-address package requires an actual working common endpoint, review of the qualification evidence and a regional rollback package. Track the build, configuration and receipts in Enterprise AI's private delivery issue.


For a common-address candidate, validate the generated skill's confirmation and retry instructions, two-step regional upload and repository workflow. Verify that an older host receives the read catalogue. In a repository-capable customer session exercise scaffolding, template check, deploy and deploy doctor; record the real operation ID and readiness result privately. The generated-package check only verifies that the instructions shipped. Publication follows the two-account Azure Test qualification recorded in that private delivery issue.
