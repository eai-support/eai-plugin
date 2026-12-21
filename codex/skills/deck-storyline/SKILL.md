---
name: deck-storyline
description: "Plans and reviews a consulting deck (.pptx). Use for a storyline, Minto pyramid, SCQA, ghost deck, action titles, speaker notes, appendix, or a review of slides before they go out. Do not use for one chart or one slide's layout."
---

# Deck storyline

Each method holds rules that a direct answer misses, so open one before you answer, even when the request looks simple.

1. Pick the one method below that best matches the request.
2. Open its `SKILL.md` and follow it.
3. When the method you use is not the one the person named, or the file says the request belongs to another method, tell the person so in the first line of your answer, with the reason. Then use the method that fits.
4. When no method here fits, open `${EAI_PLUGIN_ROOT}/skills/eai/SKILL.md`, which lists every method.

A method needs no sign-in and no EAI connector.

## Methods

- `audience-brief`: Profiles the audience for one deliverable: decision needed, beliefs, objections and format. Use before writing a deck or memo. Open `${EAI_PLUGIN_ROOT}/skills/audience-brief/SKILL.md`.
- `scqa-storyline`: Writes the Situation, Complication, Question, Answer opening of a storyline. Use to start any deck, memo or presentation. Open `${EAI_PLUGIN_ROOT}/skills/scqa-storyline/SKILL.md`.
- `pyramid-structure`: Structures an argument as a Minto pyramid: governing thought, MECE key lines and support. Use to organize a recommendation. Open `${EAI_PLUGIN_ROOT}/skills/pyramid-structure/SKILL.md`.
- `recommendation-deck`: Turns a storyline into a ghost deck: slide-by-slide titles, exhibits and sources, main and appendix. Use to plan a deck. Open `${EAI_PLUGIN_ROOT}/skills/recommendation-deck/SKILL.md`.
- `data-storytelling`: Turns one analysis into a data narrative: big idea, right comparison and plain numbers. Use to explain data to non-experts. Open `${EAI_PLUGIN_ROOT}/skills/data-storytelling/SKILL.md`.
- `action-titles`: Writes full-sentence insight headlines and checks that titles read as the storyline. Use for slide titles and headlines. Open `${EAI_PLUGIN_ROOT}/skills/action-titles/SKILL.md`.
- `speaker-notes`: Writes presenter notes per slide: message, talk track, transitions, timing and likely questions. Use to prepare a live talk. Open `${EAI_PLUGIN_ROOT}/skills/speaker-notes/SKILL.md`.
- `appendix-builder`: Structures backup material into an appendix with numbering, cross-references and sources. Use after the main deck is planned. Open `${EAI_PLUGIN_ROOT}/skills/appendix-builder/SKILL.md`.
- `visual-consistency`: Audits a deck for consistent fonts, colors, chart styles, alignment, terms and number formats. Use before a deck is shared. Open `${EAI_PLUGIN_ROOT}/skills/visual-consistency/SKILL.md`.
- `deck-quality-check`: Runs a deck's final readiness review: answer, figure tie-out, sources and routed fixes. Use as the last gate before sending. Open `${EAI_PLUGIN_ROOT}/skills/deck-quality-check/SKILL.md`.

`${EAI_PLUGIN_ROOT}` is the folder two levels above this file: the one that holds `skills/` and `gofer/`. Codex does not fill in that name. Write the folder in full when you open a file or run a command.
