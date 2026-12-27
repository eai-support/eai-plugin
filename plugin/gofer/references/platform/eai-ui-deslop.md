# EAI UI De-slop

Use this guide when Gofer writes or checks EAI app screens.

AI slop is generic UI. The usual tell is a purple or indigo gradient, Inter, a centred hero, and three equal cards. Follow these rules while you write. Then run the checker before you report the screens.

## Colour

1. Style with semantic theme classes such as `bg-background`, `text-foreground`, `bg-primary`, and `text-primary-foreground`.
2. Do not write a hex colour, `text-white`, `bg-black`, or pure `#000` / `#fff`.
3. Do not use a purple, indigo, or violet gradient. Do not use gradient text (`bg-clip-text`).
4. Use one accent. Colour carries meaning. Build hierarchy with type size and weight first.
5. Follow `${CLAUDE_PLUGIN_ROOT}/gofer/references/platform/eai-tenant-app-branding.md`. Do not stamp workspace branding into an app at generation time.

## Type

1. Keep the template font. Do not add Inter, Roboto, Open Sans, or `system-ui`.
2. Use sentence case. Do not use Title Case or ALL CAPS for headings and buttons.
3. Use monospace only for literal machine text, such as an id or a code value.
4. Keep body and most headings left-aligned.

## Layout

1. Do not centre every block.
2. Do not lay out three equal cards in a row. Vary size or span to match the content.
3. Use a 4- and 8-pixel spacing scale. Do not use one spacing value everywhere.
4. Use as few borders as possible. Do not nest cards. Do not use a coloured left-border accent.
5. Do not put `rounded-2xl` and a soft shadow on every box.

## Components, content, and motion

1. Keep primary, secondary, and tertiary button tiers. Do not style every button as primary.
2. Use one icon set. Do not use emoji as headings or icons. Do not use sparkle icons.
3. Use glassmorphism or `backdrop-blur` on one focal element at most.
4. Use real sample data. Name people "Sample Person A". Do not use Lorem ipsum, John Doe, Acme, or round-number stats such as "10,000+ users".
5. Write action-specific labels. Do not use filler verbs such as empower, leverage, unlock, or seamless. Do not add a subtitle that restates the heading.
6. Animate only to show a state change. Do not use bounce or elastic motion. Do not fade every block up.
7. Charts use straight lines, square marks, and brand or semantic colours. Do not use library default colours.

## Check before you report

After the screens exist, and before you report them, run:

```bash
node ${CLAUDE_PLUGIN_ROOT}/gofer/scripts/node/eai-ui-deslop-check.mjs --root <app-folder>
```

The checker reads `src/app/**/page.tsx`, `src/components/screens/`, and `src/lib/screens/`. It exits 0 when it finds no slop tell. It exits 1 when it finds one. Fix every finding and run it again. Do not report the screens as ready while it fails.

In chat, with no folder, apply these rules to the prototype by reading it. Say that the checker could not run.

A passing checker does not replace a browser check. Open each screen and look at type scale, spacing, and colour weight.
