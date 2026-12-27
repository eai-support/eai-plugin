---
name: gofer_fast_screens
description: "Build the first screens of an app on the EAI app template in minutes, with sample data, before specification or sign-in."
---

> `${EAI_PLUGIN_ROOT}` is the folder two levels above this file: the one that holds `skills/`, `library/` and `gofer/`. Write that folder in full when you open a file or run a command.

# EAI Fast Screens

Show the person working screens of their app in about a minute. Build them on the latest EAI app template, so the same files move into a registered EAI app.

Use this for a first look: a prototype, a mock-up, "show me what it could look like". It needs no EAI account. It is not a finished app. For a specification, tests, sign-in, real data and deployment, continue with `${EAI_PLUGIN_ROOT}/library/0_gofer_start/SKILL.md`.

## Where this runs

- **an AI app that can work in a repository and run commands, with a folder and a shell:** follow "Steps".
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
5. **Use EAI's own parts.** Import interface components from `@enterpriseaigroup/core`: Card, Button, Input, Label, Table, Badge, Tabs, Select, Dialog, Alert. For example: `import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@enterpriseaigroup/core';` The parts of the larger components have these names: `Select, SelectContent, SelectItem, SelectTrigger, SelectValue`; `Tabs, TabsContent, TabsList, TabsTrigger`; `Alert, AlertDescription, AlertTitle`; `Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter`; and `Textarea`. Style with the semantic theme classes the template already has, such as `bg-background`, `text-foreground`, `bg-primary`, and `text-primary-foreground`. Do not write a hex colour, a custom logo, or a theme file. Follow `${EAI_PLUGIN_ROOT}/gofer/references/platform/eai-tenant-app-branding.md` and `${EAI_PLUGIN_ROOT}/gofer/references/platform/eai-ui-deslop.md`. Keep the template font. Use sentence case, left-aligned body, and real sample data. Do not use a purple gradient, three equal cards, nested cards, emoji, sparkle icons, or filler verbs. Add no package. Run `eai blocks list` if the EAI CLI is installed, to see larger blocks.
6. **Keep sample data honest.** Each screen that shows sample data says so in one line, such as "Sample data. Nothing is saved yet." A form in the preview confirms and saves nothing. For today's date use the local date: `toISOString()` gives the date in UTC, which can be one day off.
7. **Open the screens in a browser and check them.** The address is `http://localhost:<port>` plus the value of `APP_BASE_PATH` in `.env.local` (`/my-app` in a new copy) plus the page, such as `/my-app/requests`. Load each page, click one action on each, and look at the result. The page text arrives only after the browser loads the app, so a status code or the page source proves nothing. If you cannot open a browser, say that the screens are unchecked.
8. **Run the quick checks.** Run `npx tsc --noEmit` and `npm run check:object-types`. Do not run `npm run build` while the preview is running, because both write the same `.next` folder.
9. **Run the de-slop check.** After the screens exist, run `node ${EAI_PLUGIN_ROOT}/gofer/scripts/node/eai-ui-deslop-check.mjs --root <app-folder>`. If it finds a slop tell, fix the screen and run it again. Do not report the screens while it fails. Then look at type scale, spacing, and colour weight in the browser.
10. **Report in five lines or fewer:** the address of each screen, what works, what is sample data, the de-slop check result, and the next step.

## Rules

1. **Do not change the protected parts.** Leave `src/auth.ts`, `src/middleware.ts`, `src/app/api/`, `src/app/globals.css`, `src/app/layout.tsx`, `src/eai.config/default.ts`, `src/lib/platform/`, `eai.runtime.json` and the `.github/` folder as they are. EAI owns sign-in, the platform calls, the theme and deployment.
2. **No direct calls to a backend.** A preview screen reads `sample-data.ts`. Later, the same screen reads the workspace through the template hook `useResources('<ObjectType>')`. Do not call a database, a model provider or another service from a page.
3. **Do not use the starter page's layout config for new screens.** The starter page draws only the blocks its own package registers, so a block you add in `src/eai.blocks.tsx` does not appear there. Pages under `src/app/` always render.
4. **Expect sign-in errors in the browser console.** A new copy has no sign-in settings, so the session check fails. The screens still work. Do not "fix" this by editing sign-in files. Sign-in is set up in EAI delivery.
5. **Speed comes from order, not from skipping checks.** Start the app before you write, write a few screens well, and open them before you report.
6. **The template is the authority.** The template changes over time. If a command or a path named here is missing in the copy, read the copy's `package.json` scripts and its `README.md`, use what they give, and tell the person that this stage is out of date.
7. **A logo stays on the workspace record.** If the person asks to add a logo, say: "Upload the workspace logo in Workspace settings, on Workspace Overview, under Branding." Keep the stock theme. Do not copy the logo into a screen. If EAI is not connected, keep building. This stage needs no EAI account. The workspace logo stays unset until a signed-in workspace admin uploads it.

## In chat

1. Write the screen plan from step 1.
2. Build one clickable prototype of the screens. Each screen says "Sample data. Nothing is saved yet." An action may change what the page shows. Nothing is stored, so a reload starts again. Use semantic theme classes. Do not hardcode a hex colour or a custom logo. Follow `${EAI_PLUGIN_ROOT}/gofer/references/platform/eai-ui-deslop.md`. If the prototype files are on disk, run `node ${EAI_PLUGIN_ROOT}/gofer/scripts/node/eai-ui-deslop-check.mjs --root <folder>`. If they are not, read the prototype against that guide and say the checker could not run. If the person asks to add a logo, say: "Upload the workspace logo in Workspace settings, on Workspace Overview, under Branding." If EAI is not connected, keep building with the stock theme.
3. End with a block that the person can carry to an AI app that can work in a repository and run commands. Use this exact shape:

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

4. Say what comes next, by what the EAI connector offers in this chat:
   - **The connector lists `eai_app_deploy`:** say "I can send these screens to EAI from this chat, to put them live behind EAI sign-in. The build takes about six minutes, and sign-in setup follows. This route is new, so it may stop at a step. If it does, I show you the reason." On a yes, follow "Put the screens live with the EAI connector".
   - **Otherwise:** say plainly: "The prototype is not on the EAI template, and its code does not move. The screen plan moves. In an AI app that can work in a repository and run commands with this plugin, paste the plan and ask to build these screens. They are then built on the EAI template with the same names and fields."

## Put the screens live with the EAI connector

Use this when the EAI connector lists the tool `eai_app_deploy`. The steps are the same in chat, an AI app that can work in a repository and run commands, except how you wait. The connector holds a copy of the EAI app template. It adds the screens, puts each one behind EAI sign-in, and has EAI build and deploy the app. It needs no folder, no command-line tool and no GitHub account. When the tool is not listed, use "Move the screens onto EAI".

1. **Check the account.** Call `eai_whoami` and `eai_workspace_current`. If the person is not signed in, ask them to connect the EAI connector. The person does the sign-in themself. A company single sign-on account cannot deploy yet: say so and stop.
2. **Get the screens as EAI page files.**
   - **Screens built on the template** (a preview folder or a registered app): read the files from "Steps" step 4: each `src/app/<screen>/page.tsx` and everything under `src/lib/screens/` and `src/components/screens/`.
   - **A prototype built in chat, or an app built somewhere else:** write each screen again as `src/app/<screen>/page.tsx`. Keep the same layout, wording, fields and sample records. Follow "Steps" steps 4 to 6 and 9: `'use client'` on a page with state, parts from `@enterpriseaigroup/core`, sample records in `src/lib/screens/sample-data.ts`, then the de-slop check. Tell the person this is a rewrite onto the EAI template and name anything that did not carry over.
3. **Know what the tool takes.** Screens as `src/app/<screen>/page.tsx` with a default export. Helper files under `src/lib/screens/` and `src/components/screens/`. Public files (`.json`, `.txt`, `.css`) under `public/screens/`. At most 40 text files and about 700 KB. It refuses a layout, loading, route or API file, a server action (`'use server'`), an SVG file, any file the template already has, and text that looks like a secret. A screen folder is a plain name or one `[name]` part. Each screen page needs sign-in, but a public file and the text inside a screen's code can be read without sign-in, so send sample data only. It does not take new Object Types, so the screens show sample data. Do not send a real name, real client data or a secret.
4. **Ask once, then send.** Say: "This registers the app `<app-key>` in the workspace `<workspace>`, builds it and puts it live behind EAI sign-in. It uses the workspace's deployment credits. Continue?" After a yes, call `eai_app_deploy` with the app key (lower-case letters, numbers and dashes), the name, the files and a new `operation_id`. The connector shows its own approval. It says whether the app is new or replaces an app that exists. Each deployment replaces all screens of the app, so send every screen, not only the changed one. Keep the operation it returns.
5. **Follow the build.** The build takes about six minutes. Read the status with `eai_deploy_check`, the app key and the operation. Tell the person the status in one line when it changes. Never read twice without a wait between the reads. How you wait depends on where you run:
   - **With a shell (an AI app that can work in a repository and run commands):** wait 60 seconds with one shell command, `sleep 60`, then read once. If the app refuses that command, run it in the background and read when it ends. Repeat until the status changes what you do next. After 20 reads with no such change, stop, give the person the app key and the operation, and say that the build is slower than expected.
   - **In chat, with no shell:** you cannot wait. Read once after the send, then end your turn. Give the app key and the operation, and say: "The build takes about six minutes. Write 'check' after that and I will read the status." Read once each time the person writes. When a tool says "read again in a minute", that is for the next turn, not for now. Sign-in setup still needs a step from you after the build, so ask the person to come back within 24 hours.
6. **Set up sign-in when the build is done.** When `eai_deploy_check` says to call `eai_app_go_live`, call it once with the same app key and operation. It needs no second approval. Then read `eai_deploy_check` until the status is ready, about two minutes more, with the same waits as step 5. If the setup is refused or not confirmed, follow "When a step stops". Do not report the app as live before the status is ready.
7. **Report.** Give the app's address and the path of each screen. Say that people sign in with their EAI account, that the screens show sample data, and that nothing is saved yet. If the status is failed, show the reason, fix the screen, and send again with a new `operation_id` after a yes.
8. **Say what comes next.** Real data, tests and a specification need the full delivery in Claude Code: `/eai:start`. To change a screen, send the whole set of screens again under the same app key.

### When a step stops

- **The sign-in setup is refused.** Stop. Show the person the reason in the tool's own words, with the app key and the operation. Say that the app is built and is not live. Do not call `eai_app_go_live` again by yourself, and do not send the screens again: a new build uses credits and does not fix sign-in. When the reason names something the person can fix, say what it is. Otherwise ask them to send the reason and the operation to EAI support. Call `eai_app_go_live` once more only after the person says the cause is fixed.
- **The sign-in setup is not confirmed.** This is not a refusal. Read `eai_deploy_check`, with the waits from step 5. If the status is still deploying ten minutes after the call, call `eai_app_go_live` once more. If that is not confirmed either, stop and report it as above.
- **A tool is listed, but the call answers "Unknown tool".** The connector changed after this session connected, so the tool list is old. The call did nothing. Do not repeat it and do not try another tool in its place. Ask the person to reconnect the EAI connector: in Claude Code with `/mcp`, in chat on the Connectors page in the settings. After that, read the status before anything else: `eai_deploy_check` with the app key and the operation. If no operation was returned yet, call `eai_whoami` and `eai_workspace_current` instead. Then continue from the step that the status names. If the tool is now missing, or still answers "Unknown tool", say that this connector does not offer the step today and stop.

Say what is not certain: this route is new and it can stop at a step, so do not promise that the app will be live. It exists only when the EAI connector lists the tool. A company single sign-on account is refused.

## Move the screens onto EAI

A preview is a copy of the template. EAI can deploy only an app that `eai init` created, because the first commit of that app is the reviewed template. So the screens move into such an app as a change on top of it. Do this when the person wants sign-in, real data or deployment.

1. **Ask first.** "This registers a new app in your EAI workspace. Continue?" Wait for a yes. Registration is a change outside this computer.
2. **Check the EAI CLI before you create the app.** Run `eai update --check`. If a newer CLI exists, say: "Your EAI CLI is out of date. An app created with it can be refused at deployment. Update it first?" After a yes, run `eai update --no-project-refresh`. Without that option, the command also rewrites the EAI delivery files in the current project. After a no, do not run `eai init`. Do not use `--template-version` to get a newer template: EAI deploys only the template release it has approved.
3. **Create the registered app beside the preview.** Follow the account, workspace and template steps in `${EAI_PLUGIN_ROOT}/library/0_gofer_start/SKILL.md`. They check sign-in and the workspace, and they run `eai init <name>` after the yes. Run it in the folder that holds `<name>-preview`, so the app is created as `<name>`. The person does the sign-in themself.
4. **Show the move, then make it.** Run `node ${EAI_PLUGIN_ROOT}/gofer/scripts/node/eai-fast-screens-move.mjs --from <name>-preview --to <name> --dry-run` and show the list. Then run it again without `--dry-run`. The tool copies the new screen files, adds the new Object Types to the app's list with the app's own table names, and rebuilds the generated files. It never replaces or deletes a file in the app, and it never writes to a path that EAI owns.
5. **Read the report to the person.** A conflict, a changed template file, or an Object Type that was not moved needs a decision from them. The tool exits with 2 when one of these exists. Do not solve it by replacing a file.
6. **Check the app.** In `<name>`, run `npx tsc --noEmit` and `node ${EAI_PLUGIN_ROOT}/gofer/scripts/node/eai-ui-deslop-check.mjs --root <name>`, start the app, and open each screen. The address now uses the app's own `APP_BASE_PATH`. Say which template versions the report names when they differ. Do not continue while the de-slop check fails.
7. **Leave the change for review.** The moved files are uncommitted changes in the app. Continue with `/eai:start` in that folder. It writes the specification and design documents, replaces sample data with workspace data, adds sign-in, tests the app and deploys it after a yes.

Say what is not proven: the move is tested on a local copy of an `eai init` app, where the EAI CLI's own source check passed. A deployment of moved screens has not been tested.
