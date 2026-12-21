#!/usr/bin/env node
// EAI region hook for Claude Code (decisions.md D050).
//
// The EAI connectors cannot hand a call to another region: an MCP token belongs to one server.
// So this hook does in Claude Code what the EAI CLI does after sign-in. It reads each EAI
// connector result, learns each workspace's home region, and tells Claude which connector to
// use with a JSON directive. It never sees or writes a token, and it cannot start a sign-in.
//
// Events (https://code.claude.com/docs/en/hooks):
// - PostToolUse and PostToolUseFailure: read the result or error text of an EAI tool.
// - PreToolUse: stop a call when the workspace is known to live in another region.
// - SessionStart: remind Claude of the regions seen before.
// Without the plugin's .mcp.json (the public release) every event does nothing.

import { existsSync, mkdirSync, readFileSync, renameSync, rmdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// The only three connectors. A region or address outside this list is ignored.
export const SERVERS = Object.freeze({
  // Labels stay Australia/Canada/Europe so refusals from the live connector still parse.
  "eai-australasia": Object.freeze({ region: "au", label: "Australia", url: "https://mcp.au.myenterprise.ai/mcp" }),
  "eai-americas": Object.freeze({ region: "ca", label: "Canada", url: "https://mcp.ca.myenterprise.ai/mcp" }),
  "eai-europe": Object.freeze({ region: "eu", label: "Europe", url: "https://mcp.eu.myenterprise.ai/mcp" }),
});

export const PLUGIN = "eai";
// Claude Code names a plugin's MCP tools mcp__plugin_<plugin>_<server>__<tool>.
const TOOL_NAME = /^mcp__plugin_eai_(eai-australasia|eai-americas|eai-europe)__([A-Za-z0-9_-]+)$/;

// Tools that never name a workspace in another region, or that must stay usable to sign in and look around.
export const NEVER_BLOCK = new Set([
  "eai_actions_list",
  "eai_whoami",
  "eai_workspaces_list",
  "eai_workspace_current",
  "eai_workspace_join",
]);

// Tools that take a workspace name. A retry on another connector names the workspace, so it reaches the right one.
const WORKSPACE_ARGUMENT = new Set([
  "eai_member_invite",
  "eai_member_role_set",
  "eai_members_list",
  "eai_roles_list",
  "eai_workspace_check",
  "eai_workspace_delete",
  "eai_workspace_info",
  "eai_workspace_join",
  "eai_workspace_select",
]);

// A child create and an admin repair act under a parent workspace: the named `parent`, or the selected workspace.
// Their region is the parent's, and a retry must name the same parent. A main create has no parent.
export function parentTool(tool, args) {
  return tool === "eai_workspace_admin_repair" || (tool === "eai_workspace_create" && args?.main !== true);
}

// Tools that use the selected workspace when no workspace is named.
const USES_SELECTED = new Set([
  "eai_data_create",
  "eai_data_delete",
  "eai_data_get",
  "eai_data_list",
  "eai_data_query",
  "eai_data_update",
  "eai_member_invite",
  "eai_member_role_set",
  "eai_members_list",
  "eai_roles_list",
  "eai_workspace_check",
  "eai_workspace_info",
]);

const LABELS = "Australia|Canada|Europe";
// connector/src/platform.mjs regionRefusal, in the wording used before 22 November 2026
const REFUSAL = new RegExp(
  `^(.+?) is in EAI (${LABELS})\\. Its data stays in that region, so use the EAI (${LABELS}) connector at (\\S+?)\\. This connector serves EAI (?:${LABELS}) workspaces\\.`,
  "gm",
);
// The same refusal in the wording used from 22 November 2026: home region, the connector in use, the connector to use.
const HOME_REFUSAL = new RegExp(
  `^(.+?)'s home region is EAI (${LABELS})\\.(?: Its data stays in that region\\.)? You are connected to the EAI (?:${LABELS}) connector\\. Use the EAI (${LABELS}) connector at (\\S+?)\\.(?=\\s|$)`,
  "gm",
);
// connector/src/admin.mjs, creating a main workspace in another region, in the earlier and the current wording
const CREATE_REFUSAL = new RegExp(`A workspace in EAI (${LABELS}) must be created with the EAI (${LABELS}) connector at (\\S+?)\\.(?=\\s|$)`, "g");
const HOME_CREATE_REFUSAL = new RegExp(
  `A main workspace with home region EAI (${LABELS}) must be created there\\. You are connected to the EAI (?:${LABELS}) connector\\. Use the EAI (${LABELS}) connector at (\\S+?)\\.(?=\\s|$)`,
  "g",
);
// connector/src/server.mjs accountText, the eai_workspaces_list line for another region
const LIST_LINE = new RegExp(`^- (.+?)(?: \\((?:EAI (${LABELS}), use the EAI (${LABELS}) connector|(no home region set))\\))?$`);
// Sign-in failures from Claude Code and the connector (server.mjs TOKEN_FAILURES, admin.mjs, exchange.mjs).
// This broad form is used only on a failed call, so record data such as "status=401" never asks for a sign-in.
const AUTH_FAILURE =
  /\b401\b|\bUnauthorized\b|needs? authentication|invalid_token|The sign-in has expired|token (?:audience|issuer|signature) is not verified|EAI did not accept the sign-in|Sign in (?:to EAI )?again|The sign-in did not name a person/i;

const MAX_TEXT = 200_000;
const MAX_NAME = 200;
const MAX_SUGGESTIONS = 8;
const MAX_ARGUMENTS = 2_000;
// Claude Code caps additionalContext at 10,000 characters.
const MAX_CONTEXT = 9_000;
const MAX_WORKSPACES = 500;

export function serverOfTool(name) {
  const match = TOOL_NAME.exec(typeof name === "string" ? name : "");
  return match ? { server: match[1], tool: match[2] } : null;
}

export function toolName(server, tool) {
  return `mcp__plugin_${PLUGIN}_${server}__${tool}`;
}

function serverOfRegion(region) {
  return Object.keys(SERVERS).find((server) => SERVERS[server].region === region) || "";
}

// A region counts only when the label and the exact address name the same connector.
function serverOfLabelAndUrl(label, url) {
  return Object.keys(SERVERS).find((server) => SERVERS[server].label === label && SERVERS[server].url === url) || "";
}

function serverOfLabel(label) {
  return Object.keys(SERVERS).find((server) => SERVERS[server].label === label) || "";
}

function cleanName(value) {
  if (typeof value !== "string") return "";
  const name = value.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  return name.length > 0 && name.length <= MAX_NAME ? name : "";
}

// Gathers every string in a tool result, whatever its shape, without repeats.
export function textOf(value) {
  const seen = new Set();
  const parts = [];
  let size = 0;
  const visit = (item, depth) => {
    if (size > MAX_TEXT || depth > 8 || item == null) return;
    if (typeof item === "string") {
      if (!seen.has(item)) {
        seen.add(item);
        parts.push(item);
        size += item.length;
      }
      return;
    }
    if (Array.isArray(item)) return item.forEach((entry) => visit(entry, depth + 1));
    if (typeof item === "object") Object.values(item).forEach((entry) => visit(entry, depth + 1));
  };
  visit(value, 0);
  return parts.join("\n").slice(0, MAX_TEXT);
}

// Connector refusals in a text. With `whole`, a refusal counts only when the text starts with it,
// so record data that happens to contain the sentence is not read as a refusal.
export function parseRefusals(text, { whole = false } = {}) {
  const found = [];
  const at = (match) => !whole || match.index === 0;
  for (const pattern of [REFUSAL, HOME_REFUSAL]) {
    for (const match of text.matchAll(pattern)) {
      if (!at(match) || match[2] !== match[3]) continue;
      const server = serverOfLabelAndUrl(match[2], match[4]);
      if (server) found.push({ workspace: cleanName(match[1]), server });
    }
  }
  for (const pattern of [CREATE_REFUSAL, HOME_CREATE_REFUSAL]) {
    for (const match of text.matchAll(pattern)) {
      if (!at(match) || match[1] !== match[2]) continue;
      const server = serverOfLabelAndUrl(match[1], match[3]);
      if (server) found.push({ workspace: "", server, create: true });
    }
  }
  return found;
}

// Reads the eai_workspaces_list text. A plain line is in the answering connector's region.
export function parseWorkspaceList(text, currentServer) {
  const lines = text.split(/\r?\n/);
  const start = lines.findIndex((line) => line.trim() === "Workspaces:");
  if (start < 0) return [];
  const entries = [];
  for (const line of lines.slice(start + 1)) {
    const match = LIST_LINE.exec(line.trimEnd());
    if (!match) break;
    const workspace = cleanName(match[1]);
    if (!workspace) continue;
    if (match[4]) entries.push({ workspace, server: "" });
    else if (match[2]) {
      if (match[2] !== match[3]) continue;
      entries.push({ workspace, server: serverOfLabel(match[2]) });
    } else entries.push({ workspace, server: currentServer });
  }
  return entries;
}

export function parseSelection(text) {
  const set = /(?:^|\n)Active workspace(?: set to|:) (.+)\.(?:\n|$)/.exec(text);
  if (set) return cleanName(set[1]);
  if (/(?:^|\n)No workspace is selected\./.test(text)) return "";
  return null;
}

// On a result not marked as failed, only a whole connector sign-in message at the start counts.
const AUTH_MESSAGE =
  /^(?:The sign-in has expired\.|EAI did not accept the sign-in\. Sign in to EAI again\.|EAI could not turn your sign-in into EAI access just now\. Sign in again, or try later\.|The sign-in did not name a person\.|token (?:audience|issuer|signature) is not verified)/;

export function isAuthFailure(text, failed = true) {
  return failed ? AUTH_FAILURE.test(text) : AUTH_MESSAGE.test(text.trimStart());
}

// The text blocks of a tool result: a plain string, a list of content blocks, or an object with content.
function textBlocks(response) {
  if (typeof response === "string") return [response];
  const blocks = Array.isArray(response) ? response : Array.isArray(response?.content) ? response.content : [];
  return blocks.map((block) => (typeof block === "string" ? block : typeof block?.text === "string" ? block.text : "")).filter(Boolean);
}

function signInStep(server) {
  return `ask the person to run /mcp, choose ${server} (under the eai plugin), authenticate, then retry`;
}

// The refused call's arguments, unless they are too long to repeat.
function sameArguments(args) {
  const value = args && typeof args === "object" ? args : {};
  return JSON.stringify(value).length <= MAX_ARGUMENTS ? value : "the same arguments as the refused call";
}

// A retry must reach the same workspace on the other connector. A tool that takes a workspace name gets it.
// A record tool uses that connector's own selected workspace, so the directive selects and checks it first.
export function retryDirective({ workspace, server, tool, args, parent = "" }) {
  const target = SERVERS[server];
  const given = args && typeof args === "object" ? args : {};
  // The workspace and the parent are carried over, so the other connector does not fall back to its own selection.
  const overrides = {
    ...(workspace && WORKSPACE_ARGUMENT.has(tool) && !cleanName(given.workspace) ? { workspace } : {}),
    ...(parent ? { parent } : {}),
  };
  const named = { ...given, ...overrides };
  const retryArguments = sameArguments(named);
  const selectFirst = !WORKSPACE_ARGUMENT.has(tool) && USES_SELECTED.has(tool);
  return {
    action: "retry_on_server",
    workspace: workspace || null,
    ...(parent ? { parent } : {}),
    home_region: target.region,
    target_server: server,
    target_url: target.url,
    ...(selectFirst
      ? {
          select_first: {
            tool: toolName(server, "eai_workspace_select"),
            arguments: workspace ? { workspace } : "ask the person which workspace",
            check_tool: toolName(server, "eai_workspace_current"),
            check_expects: workspace ? `Active workspace: ${workspace}.` : "the workspace the person named",
          },
        }
      : {}),
    retry_tool: toolName(server, tool),
    retry_arguments: retryArguments,
    // When the arguments are too long to repeat, the routing values still travel, and must be set on the retry.
    ...(typeof retryArguments === "string" && Object.keys(overrides).length ? { set_arguments: overrides } : {}),
    if_not_signed_in: `if ${toolName(server, tool)} is not in your tools or fails with a sign-in error, ${signInStep(server)}`,
  };
}

export function suggestDirective({ workspace, server, note = "" }) {
  const target = SERVERS[server];
  return {
    action: "suggest_server",
    workspace: workspace || null,
    ...(note ? { note } : {}),
    home_region: target.region,
    target_server: server,
    target_url: target.url,
    if_not_signed_in: `if the ${server} tools are not in your tools, ${signInStep(server)}`,
  };
}

export function signInDirective({ server, tool }) {
  const target = SERVERS[server];
  return {
    action: "sign_in_required",
    target_server: server,
    target_url: target.url,
    retry_tool: toolName(server, tool),
    user_step: `${signInStep(server)}. A hook cannot open the sign-in, and another region's sign-in does not carry over`,
  };
}

export function fence(directive) {
  return "```json\n" + JSON.stringify({ eai_region_directive: directive }) + "\n```";
}

function imperative(directive) {
  if (directive.action === "retry_on_server") {
    const who = directive.workspace ? ` for workspace ${JSON.stringify(directive.workspace)}` : "";
    const first = directive.select_first
      ? `first select that workspace with ${directive.select_first.tool} and check that ${directive.select_first.check_tool} shows it, then `
      : "";
    const how = directive.set_arguments
      ? `the same arguments as the refused call, with ${Object.entries(directive.set_arguments).map(([key, value]) => `${key} set to ${JSON.stringify(value)}`).join(" and ")},`
      : "retry_arguments";
    return `EAI region directive: ${first}call ${directive.retry_tool} with ${how} now${who}, and keep using ${directive.target_server} for it. Do not retry on this connector.`;
  }
  if (directive.action === "suggest_server") {
    if (directive.note) return `EAI region directive: ${directive.note}`;
    return `EAI region directive: use ${directive.target_server} for workspace ${JSON.stringify(directive.workspace)}. Its data is in EAI ${SERVERS[directive.target_server].label}.`;
  }
  return `EAI region directive: ${directive.target_server} needs sign-in. Ask the person to run /mcp and authenticate ${directive.target_server}, then retry ${directive.retry_tool}.`;
}

function render(directives) {
  const blocks = [];
  let size = 0;
  for (const directive of directives) {
    const block = `${imperative(directive)}\n${fence(directive)}`;
    if (size + block.length > MAX_CONTEXT) {
      blocks.push("More EAI workspaces are in other regions. Call eai_workspaces_list again for the rest.");
      break;
    }
    blocks.push(block);
    size += block.length + 1;
  }
  return blocks.join("\n");
}

// Claude Code's session id, from the common hook input fields.
function sessionOf(input) {
  return typeof input?.session_id === "string" ? input.session_id.trim().slice(0, 200) : "";
}

// State: workspace names and regions, and each connector's selected workspace with the session that saw it. Never a token.
export function statePath(env) {
  const dir = typeof env.CLAUDE_PLUGIN_DATA === "string" ? env.CLAUDE_PLUGIN_DATA.trim() : "";
  return dir ? path.join(dir, "eai-region-map.json") : "";
}

export function loadState(env) {
  const empty = { version: 1, workspaces: {}, selected: {} };
  const file = statePath(env);
  if (!file) return empty;
  try {
    const data = JSON.parse(readFileSync(file, "utf8"));
    const state = { version: 1, workspaces: {}, selected: {} };
    for (const [name, entry] of Object.entries(data?.workspaces ?? {})) {
      const region = typeof entry === "string" ? entry : entry?.region;
      if (cleanName(name) && serverOfRegion(region)) state.workspaces[name] = { region };
    }
    for (const [server, entry] of Object.entries(data?.selected ?? {})) {
      // A selection counts only with the session that saw it. An older plain name has no session, so it is dropped.
      if (SERVERS[server] && typeof entry?.name === "string" && typeof entry?.session === "string") state.selected[server] = { name: entry.name, session: entry.session };
    }
    return state;
  } catch {
    return empty;
  }
}

export function saveState(env, state) {
  const file = statePath(env);
  if (!file) return false;
  try {
    const names = Object.keys(state.workspaces).slice(-MAX_WORKSPACES);
    const workspaces = Object.fromEntries(names.map((name) => [name, state.workspaces[name]]));
    mkdirSync(path.dirname(file), { recursive: true });
    const temp = `${file}.${process.pid}.tmp`;
    writeFileSync(temp, JSON.stringify({ version: 1, workspaces, selected: state.selected }, null, 2) + "\n", { mode: 0o600 });
    renameSync(temp, file);
    return true;
  } catch {
    return false;
  }
}

// One hook process at a time changes the map, so parallel tool calls do not overwrite each other's updates.
// A lock older than a few seconds is from a process that stopped, and is removed. Without the lock the update is skipped.
const LOCK_WAIT_MS = 2_000;
const LOCK_STALE_MS = 5_000;

function pause(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

export function updateState(env, change) {
  const file = statePath(env);
  if (!file) return false;
  const lock = `${file}.lock`;
  try {
    mkdirSync(path.dirname(file), { recursive: true });
  } catch {
    return false;
  }
  const deadline = Date.now() + LOCK_WAIT_MS;
  for (;;) {
    try {
      mkdirSync(lock);
      break;
    } catch (error) {
      if (error?.code !== "EEXIST") return false;
      try {
        if (Date.now() - statSync(lock).mtimeMs > LOCK_STALE_MS) rmdirSync(lock);
      } catch {
        // Another process removed it first.
      }
      if (Date.now() > deadline) return false;
      pause(10 + Math.floor(Math.random() * 20));
    }
  }
  try {
    const state = loadState(env);
    if (change(state) === false) return true;
    return saveState(env, state);
  } finally {
    try {
      rmdirSync(lock);
    } catch {
      // Already gone.
    }
  }
}

function connectorsInstalled(env) {
  const root = typeof env.CLAUDE_PLUGIN_ROOT === "string" && env.CLAUDE_PLUGIN_ROOT.trim()
    ? env.CLAUDE_PLUGIN_ROOT.trim()
    : path.dirname(path.dirname(fileURLToPath(import.meta.url)));
  return existsSync(path.join(root, ".mcp.json"));
}

function afterTool(input, env, called) {
  const event = input.hook_event_name;
  const session = sessionOf(input);
  const text = event === "PostToolUseFailure" ? textOf(input.error) : textOf(input.tool_response);
  if (!text) return null;
  const args = input.tool_input && typeof input.tool_input === "object" ? input.tool_input : {};
  // A result the server marked as successful is never a refusal or a sign-in failure.
  const response = input.tool_response;
  const succeeded = event === "PostToolUse" && response && typeof response === "object" && response.isError === false;
  const failed = event === "PostToolUseFailure" || (response && typeof response === "object" && response.isError === true);
  const changes = [];
  const directives = [];

  // A failed call is read in full. Otherwise only a text block that is itself a refusal counts.
  const refusals = succeeded ? [] : failed ? parseRefusals(text) : textBlocks(response).flatMap((block) => parseRefusals(block.trimStart(), { whole: true }));
  for (const refusal of refusals) {
    if (refusal.server === called.server) continue;
    // The create refusal answers only a workspace create.
    if (refusal.create && called.tool !== "eai_workspace_create") continue;
    const learn = (name) => changes.push((state) => { state.workspaces[name] = { region: SERVERS[refusal.server].region }; });
    if (!refusal.create && parentTool(called.tool, args)) {
      // The refused workspace is the parent: the one the refusal names, or the named parent.
      // The child's name is never given the parent's region.
      const parent = refusal.workspace || cleanName(args.parent);
      if (parent) learn(parent);
      if (!parent) {
        const tool = toolName(refusal.server, called.tool);
        directives.push(suggestDirective({
          server: refusal.server,
          note: `the parent workspace is in EAI ${SERVERS[refusal.server].label}, but its name could not be read, so ${called.tool} is not retried. Ask the person which parent workspace to use, then call ${tool} with parent set to that name.`,
        }));
        continue;
      }
      directives.push(retryDirective({ workspace: parent, parent, server: refusal.server, tool: called.tool, args }));
      continue;
    }
    const workspace = refusal.workspace || cleanName(args.workspace) || (refusal.create ? cleanName(args.name) : "");
    if (workspace && !refusal.create) learn(workspace);
    directives.push(retryDirective({ workspace, server: refusal.server, tool: called.tool, args }));
  }

  if (called.tool === "eai_workspaces_list") {
    const entries = parseWorkspaceList(text, called.server);
    for (const entry of entries) {
      changes.push((state) => {
        if (entry.server) state.workspaces[entry.workspace] = { region: SERVERS[entry.server].region };
        else delete state.workspaces[entry.workspace];
      });
    }
    const elsewhere = entries.filter((entry) => entry.server && entry.server !== called.server);
    for (const entry of elsewhere.slice(0, MAX_SUGGESTIONS)) directives.push(suggestDirective(entry));
  }

  if (called.tool === "eai_workspace_select" || called.tool === "eai_workspace_current") {
    const selected = parseSelection(text);
    if (selected !== null) {
      changes.push((state) => {
        if (selected && session) state.selected[called.server] = { name: selected, session };
        else delete state.selected[called.server];
      });
    }
  }

  const signInFailed = failed ? isAuthFailure(text) : textBlocks(response).some((block) => isAuthFailure(block, false));
  if (!directives.length && !succeeded && signInFailed) directives.push(signInDirective(called));
  // After a sign-in failure the next account may differ, so that connector's saved selection is forgotten.
  if (!succeeded && signInFailed) changes.push((state) => { delete state.selected[called.server]; });

  if (changes.length) updateState(env, (state) => changes.forEach((change) => change(state)));
  if (!directives.length) return null;
  const servers = [...new Set(directives.map((directive) => directive.target_server))].join(", ");
  return {
    systemMessage: directives.some((directive) => directive.action === "sign_in_required")
      ? `EAI: ${servers} needs sign-in. Run /mcp and authenticate it, then retry.`
      : `EAI: this workspace data is served by ${servers}.`,
    hookSpecificOutput: { hookEventName: event, additionalContext: render(directives) },
  };
}

function beforeTool(input, env, called) {
  if (NEVER_BLOCK.has(called.tool)) return null;
  const state = loadState(env);
  const args = input.tool_input && typeof input.tool_input === "object" ? input.tool_input : {};
  if (called.tool === "eai_workspace_create" && args.main === true) return null;
  // A child create and an admin repair go by their parent, never by the child's name.
  const byParent = parentTool(called.tool, args);
  const named = byParent ? cleanName(args.parent) : cleanName(args.workspace);
  // The saved selection is used only in the session that saw it, because another session may be signed in as someone else.
  const seen = state.selected[called.server];
  const current = seen && sessionOf(input) && seen.session === sessionOf(input) ? seen.name : "";
  const workspace = named || (byParent || USES_SELECTED.has(called.tool) ? current : "");
  if (!workspace) return null;
  const region = state.workspaces[workspace]?.region;
  const server = serverOfRegion(region);
  if (!server || server === called.server) return null;
  const directive = retryDirective({ workspace, server, tool: called.tool, args, ...(byParent ? { parent: workspace } : {}) });
  return {
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "deny",
      permissionDecisionReason: `${workspace} is in EAI ${SERVERS[server].label}, so ${called.server} will refuse it. ${imperative(directive)}\n${fence(directive)}`,
    },
  };
}

function atStart(env) {
  const state = loadState(env);
  const names = Object.keys(state.workspaces).slice(0, 30);
  if (!names.length) return null;
  const lines = names.map((name) => `- ${JSON.stringify(name)} -> ${serverOfRegion(state.workspaces[name].region)}`);
  return {
    hookSpecificOutput: {
      hookEventName: "SessionStart",
      additionalContext: [
        "EAI workspace regions seen before, from the EAI connectors' workspace lists. Use that connector for that workspace.",
        "Try eai-australasia first for a workspace not listed here. Follow any eai_region_directive exactly.",
        ...lines,
      ].join("\n"),
    },
  };
}

export function handle(input, env = process.env) {
  if (!input || typeof input !== "object" || !connectorsInstalled(env)) return null;
  const event = input.hook_event_name;
  if (event === "SessionStart") return atStart(env);
  const called = serverOfTool(input.tool_name);
  if (!called) return null;
  // Only the plugin's own servers (mcp_server.source), when Claude Code says where the server came from.
  if (input.mcp_server?.source && input.mcp_server.source !== "plugin") return null;
  if (event === "PreToolUse") return beforeTool(input, env, called);
  if (event === "PostToolUse" || event === "PostToolUseFailure") return afterTool(input, env, called);
  return null;
}

async function main() {
  let raw = "";
  for await (const chunk of process.stdin) raw += chunk;
  let output = null;
  try {
    output = handle(JSON.parse(raw));
  } catch {
    output = null;
  }
  if (output) process.stdout.write(JSON.stringify(output));
  process.exit(0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
