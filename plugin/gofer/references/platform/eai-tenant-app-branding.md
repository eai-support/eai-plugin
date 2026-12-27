# Tenant App Branding

Use this guide when eai-gofer builds or checks EAI app screens.

## Source of truth

The tenant-wide branding record is the workspace company profile.

It stores:

- primary, secondary, and accent colours
- the workspace logo

A workspace admin uploads that logo in Workspace settings, on Workspace Overview, under Branding. The plugin has no tool that uploads it.

No-Code Builder branding can seed or override one generated workflow app. That copy is written when the workflow app is published. It does not restyle ordinary plugin screens.

Document branding in `.specify/memory/brand-profile.json` styles Gofer documents and decks. It does not style app screens.

## Runtime rule

Apps load workspace and workflow IDs from `/api/eai/config`. That channel does not yet carry colours, logo, title, or favicon.

The platform must later serve the company-profile branding at app load and apply it as theme colours, in-app logo, title, and favicon. Until that path exists, screens keep the stock `@enterpriseaigroup/core` theme.

## Screen rules

1. Use `@enterpriseaigroup/core` parts.
2. Style with semantic theme classes the template already has, such as `bg-background`, `text-foreground`, `bg-primary`, and `text-primary-foreground`.
3. Do not hardcode a hex colour.
4. Do not add a custom logo file to a screen.
5. Do not edit `src/app/globals.css`, `src/app/layout.tsx`, `src/eai.config/default.ts`, or any core theme file.
6. Do not stamp workspace branding into an app at generation time.

These rules keep screens ready. When the runtime path lands, the same screens restyle on the next load.

Screen layout and copy also follow `${CLAUDE_PLUGIN_ROOT}/gofer/references/platform/eai-ui-deslop.md`. After screens exist, run `eai-ui-deslop-check.mjs` before you report them.

## Logo request

If the person asks to add a logo, tell them to upload it in Workspace settings, on Workspace Overview, under Branding. Keep the screens on the stock theme. Do not copy the logo into a screen.

If the request is for Gofer documents, use the document branding skill and a local approved logo path.

## Disconnected EAI

Fast screens need no EAI account. If EAI is not connected, keep building with the stock theme. Do not wait for sign-in to add a logo. The workspace logo stays unset until a signed-in workspace admin uploads it.
