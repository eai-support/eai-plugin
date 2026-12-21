---
name: gofer:fast-screens
description: "Build the first screens of an app on the EAI app template in minutes, with sample data, before specification or sign-in."
title: "EAI Fast Screens"
category: utility
---

> `${EAI_PLUGIN_ROOT}` is the folder two levels above this file: the one that holds `skills/` and `gofer/`. Codex does not fill in that name. Write the folder in full when you open a file or run a command.

# EAI Fast Screens

Show the person working screens of their app in about a minute. Build them on the latest EAI app template, so the same files move into a registered EAI app.

Use this for a first look: a prototype, a mock-up, "show me what it could look like". It needs no EAI account. It is not a finished app. For a specification, tests, sign-in, real data and deployment, continue with `${EAI_PLUGIN_ROOT}/skills/0_gofer_start/SKILL.md`.

## Where this runs

- **Codex, Claude Code or Cowork, with a folder and a shell:** follow "Steps".
- **Chat, with no folder:** you cannot run the template. Follow "In chat".

## Steps

1. **Write the screen plan first, in under ten lines.** Name the people who use the app, two to four screens, what each screen shows and does, and the business objects with their main fields. If the person gives an `EAI screen plan` block from a chat, use it as the plan: keep its names and fields, and do not ask again. Ask one question only if you cannot guess what the app is for. Mark each guess [Assumption]. Do not wait for approval of the plan. Show it and continue.
2. **Get the latest template.**
   - **A registered EAI app** (the folder has `.eai-manifest.json`): use it. Nothing needs to move later. Run `eai template check`. It shows what the template changed since the app was created, and it writes nothing. EAI does not merge template changes into a registered app by itself. Tell the person the result in one line.
   - **A preview made earlier** (the folder has `src/eai.config/` and no `.eai-manifest.json`): run `git pull --ff-only` in it first. This brings in the latest template and keeps the screens. Step 3 installs any package the new template needs. If git refuses, say so and continue on the copy as it is. Do not force it.
   - **Otherwise** ask once: "Create a preview in a new folder named `<name>-preview` here?" After a yes, run `git clone https://github.com/eai-support/eai-app-template.git <name>-preview`, then copy `.env.example` to `.env.local` in that folder. The clone always fetches the latest template. Keep its `.git` folder, because the move to EAI reads it. The folder name ends in `-preview` because the registered app takes the plain name later.
   - Do not run `eai init`, `eai create` or `eai login` here. They register an app in a workspace. That belongs to "Move the screens onto EAI".
3. **Start the app at once, in the background.** Check that port 3001 is free. If it is in use, take the next free port. In the app folder run one command: `npm ci && npm run dev:local -- --port <port>`. The first page is ready in about a minute. Do not use `./run.sh` for a preview: it builds the whole app first, which takes about two minutes, and it stops any process that listens on its port. Do not wait for the app. Write the screens while it starts.
4. **Write the screens while the app starts.** Touch only these places:
   - `src/app/<screen>/page.tsx`: one page for each screen. Begin a page that has state with `'use client'`. A page for one record reads its id from the address, such as `/jobs/detail?id=<id>`. Link between screens with `next/link` and a path such as `/jobs`, without the base path.
   - `src/lib/screens/sample-data.ts`: typed sample records. Name people "Sample Person A". Never use a real name or real client data.
   - `src/eai.config/object-types.ts`: add one Object Type for each business object in the plan, at the end of the first list, with the same field names as the sample data. Copy the shape of the entries already there. Give a select field lowercase values with readable labels, as the template does: `{ label: 'Open', value: 'open' }`. Once the first page answers, run `npm run build:object-types`, which updates the two generated files beside it. Without that, the next build fails with "object-types.json is stale".
5. **Use EAI's own parts.** Import interface components from `@enterpriseaigroup/core`: Card, Button, Input, Label, Table, Badge, Tabs, Select, Dialog, Alert. For example: `import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@enterpriseaigroup/core';` The parts of the larger components have these names: `Select, SelectContent, SelectItem, SelectTrigger, SelectValue`; `Tabs, TabsContent, TabsList, TabsTrigger`; `Alert, AlertDescription, AlertTitle`; `Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter`; and `Textarea`. Style with the Tailwind classes the template already has. Add no package. Run `eai blocks list` if the EAI CLI is installed, to see larger blocks.
6. **Keep sample data honest.** Each screen that shows sample data says so in one line, such as "Sample data. Nothing is saved yet." A form in the preview confirms and saves nothing. For today's date use the local date: `toISOString()` gives the date in UTC, which can be one day off.
7. **Open the screens in a browser and check them.** The address is `http://localhost:<port>` plus the value of `APP_BASE_PATH` in `.env.local` (`/my-app` in a new copy) plus the page, such as `/my-app/requests`. Load each page, click one action on each, and look at the result. The page text arrives only after the browser loads the app, so a status code or the page source proves nothing. If you cannot open a browser, say that the screens are unchecked.
8. **Run the quick checks.** Run `npx tsc --noEmit` and `npm run check:object-types`. Do not run `npm run build` while the preview is running, because both write the same `.next` folder.
9. **Report in five lines or fewer:** the address of each screen, what works, what is sample data, and the next step.

## Rules

1. **Do not change the protected parts.** Leave `src/auth.ts`, `src/middleware.ts`, `src/app/api/`, `src/lib/platform/`, `eai.runtime.json` and the `.github/` folder as they are. EAI owns sign-in, the platform calls and deployment.
2. **No direct calls to a backend.** A preview screen reads `sample-data.ts`. Later, the same screen reads the workspace through the template hook `useResources('<ObjectType>')`. Do not call a database, a model provider or another service from a page.
3. **Do not use the starter page's layout config for new screens.** The starter page draws only the blocks its own package registers, so a block you add in `src/eai.blocks.tsx` does not appear there. Pages under `src/app/` always render.
4. **Expect sign-in errors in the browser console.** A new copy has no sign-in settings, so the session check fails. The screens still work. Do not "fix" this by editing sign-in files. Sign-in is set up in EAI delivery.
5. **Speed comes from order, not from skipping checks.** Start the app before you write, write a few screens well, and open them before you report.
6. **The template is the authority.** The template changes over time. If a command or a path named here is missing in the copy, read the copy's `package.json` scripts and its `README.md`, use what they give, and tell the person that this stage is out of date.

## In chat

1. Write the screen plan from step 1.
2. Build one clickable prototype of the screens. Each screen says "Sample data. Nothing is saved yet." An action may change what the page shows. Nothing is stored, so a reload starts again.
3. End with a block that the person can carry to Codex, Claude Code or Cowork. Use this exact shape:

   ```text
   EAI screen plan
   App: <name>
   Screens:
   - <path>: <what it shows> | actions: <actions>
   Objects:
   - <ObjectName>: <field> (<text|number|boolean|date|select: a, b>), ...
   Sample records:
   - <one line for each record, with a value for every field of its object; name people "Sample Person A">
   ```

4. Say plainly: "The prototype is not on the EAI template, and its code does not move. The screen plan moves. In Codex, Claude Code or Cowork with this plugin, paste the plan and ask to build these screens. They are then built on the EAI template with the same names and fields."

## Move the screens onto EAI

A preview is a copy of the template. EAI can deploy only an app that `eai init` created, because the first commit of that app is the reviewed template. So the screens move into such an app as a change on top of it. Do this when the person wants sign-in, real data or deployment.

1. **Ask first.** "This registers a new app in your EAI workspace. Continue?" Wait for a yes. Registration is a change outside this computer.
2. **Create the registered app beside the preview.** Follow the account, workspace and template steps in `${EAI_PLUGIN_ROOT}/skills/0_gofer_start/SKILL.md`. They check sign-in and the workspace, and they run `eai init <name>` after the yes. Run it in the folder that holds `<name>-preview`, so the app is created as `<name>`. The person does the sign-in themself.
3. **Say which template the app gets.** `eai init` uses the template release that the installed EAI CLI ships with. `eai update --check` shows whether a newer CLI exists. A newer CLI brings a newer template. Ask before you update the CLI.
4. **Show the move, then make it.** Run `node ${EAI_PLUGIN_ROOT}/gofer/scripts/node/eai-fast-screens-move.mjs --from <name>-preview --to <name> --dry-run` and show the list. Then run it again without `--dry-run`. The tool copies the new screen files, adds the new Object Types to the app's list with the app's own table names, and rebuilds the generated files. It never replaces or deletes a file in the app, and it never writes to a path that EAI owns.
5. **Read the report to the person.** A conflict, a changed template file, or an Object Type that was not moved needs a decision from them. The tool exits with 2 when one of these exists. Do not solve it by replacing a file.
6. **Check the app.** In `<name>`, run `npx tsc --noEmit`, start the app, and open each screen. The address now uses the app's own `APP_BASE_PATH`. Say which template versions the report names when they differ.
7. **Leave the change for review.** The moved files are uncommitted changes in the app. Continue with `/eai:start` in that folder. It writes the specification and design documents, replaces sample data with workspace data, adds sign-in, tests the app and deploys it after a yes.

Say what is not proven: the move is tested on a local copy of an `eai init` app, where the EAI CLI's own source check passed. A deployment of moved screens has not been tested.
