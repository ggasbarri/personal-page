# PRODUCT.md

## Product

**GianOS** — the personal page of Gianfranco Gasbarri, built as an explorable fake phone OS. Visitors arrive at a lock screen, unlock to a home grid, and open full-screen apps that each cover a different aspect of who he is: career story (Messages), journey (Maps), side study (Ledger), stack (Terminal), contact (Mail), and a theme toy (Settings). A hidden bonus app (Notes) unlocks when all six are visited.

**Register:** brand. Design IS the product. This is a portfolio; the visitor's impression is the deliverable. The content is intentionally light (a bio, a few real work projects, a stack), so the design and the exploration loop carry the weight.

**Signature mechanic (the hook):** the site is a working phone OS — explorable, not scrolled through. The visitor picks iOS or Android; the whole device re-skins (Liquid Glass vs Material 3 Expressive). A collection meta-game (badge dots, Live Activity discovery tracker, completion reward) rewards curiosity. The Messages app preserves the original streaming chat story as the narrative spine. The build is itself a sample of the work: mobile engineers know exactly how these surfaces should look. See **OS-feature layer** below, and DESIGN.md for the visual and navigation spec.

## Users

- **People who want to know Gian's work.** They scan fast, on a phone or a laptop, often between meetings.
- **Peer engineers** (mobile, platform). They reward technical detail and a clever build.
- **Gianfranco himself**, who wants a page that feels unmistakably his.

## Writing rules

- **Accurate.** State only what is true, in plain words.
- **Understated.** Real facts, no marketing filler.
- **Short.** Lead with visual elements; bold only the words that matter.
- **No job titles** on the page.

## Brand voice

Three words, as physical objects: **machined** (a precisely milled aluminum phone), **conversational** (a warm spoken answer, not a brochure), **contemporary** (built with the newest tools, unmistakably 2026).

Tone in copy: first person, as Gian answering directly. Specific and **understated**; never buzzword-padded. Metrics are context, not identity. A little dry wit is welcome; corporate gloss is not.

**Name:** the story uses **"Gian"** where it reads naturally and warm (e.g. "Hey, I'm Gian"). The formal **"Gianfranco Gasbarri"** is reserved for identity surfaces: page title, wordmark, profile name, the contact poster. Both coexist.

## Strategic principles

- The exploration is the hook. The lock screen, badge dots, discovery tracker, and completion reward are the interaction — not just the chat. Every app opened should feel like a reward.
- Specific beats grand. Real work ideas, real metrics where they add context, real tools, stated plainly (see Writing rules). No internal company project names in visible copy.
- Minimal text; the design and the visual modules carry the weight, not paragraphs.
- It must read as hand-built, not generated. The bar is "how was this made?", not "which AI made this?"
- Fast and frictionless. Static, no build step, loads instantly, works on a phone first. Hash router enables deep-linking into any app.
- **The phone must read as a *real* phone.** Platform chrome (status bar, Live Activity, notifications, gesture nav, materials, wallpaper, icon shapes) must resemble the *actual current* OS, iOS 26 Liquid Glass and Android Material 3 Expressive, not a generic approximation. Research the current OS design when unsure: wrong-looking native UI is worse than none, because the audience includes mobile engineers who know exactly how these surfaces should look.
- **Messages:** chips drive the story; no free-text input. Navigation is the suggested-prompt chips plus the per-answer "continue" button. The opening question types itself into the outgoing bubble. The final beat includes a "explore the rest →" CTA back to the home grid.

## OS-feature layer

The site is a phone OS with multiple launchable apps. A platform selector (iOS / Android) reskins the whole device; the reskin touches only chrome (status bar, Live Activity, notifications, icon shapes, materials, wallpaper) — app content keeps the brand type and clay-red accent. Requirements:

- **Platform selector.** iOS / Android, auto-detected from the visitor's device, switchable, and remembered (`localStorage`, key `gg-os-v1`). On desktop it sits *outside* the phone on the right stage; on mobile it lives in Settings.
- **Navigation.** Boot → lock screen (once per session, skipped on deep links) → home grid → app (View Transition zoom-from-icon). Nav indicator always goes home. Hash router (`#m/<appid>`) enables direct deep-linking.
- **Collection meta-game.** Each app icon wears a badge until first open. The Live Activity acts as a discovery tracker outside Messages ("3/6 explored", expand card with checklist). All 6 visited → LA pulses, Notes icon appears on the grid. State in `localStorage`.
- **Live Activity spine (Messages).** Inside Messages the LA reverts to the story-beat role (tracks the chat arc, wakes/expands/shows per-beat state). On Messages close it restores to the discovery tracker.
- **A native feature per Messages beat**, chosen for narrative meaning:
  - hero, the activity *wakes*; challenge, it *starts* (blocked); build, it *expands* (long-press detail).
  - ai, **Apple Intelligence** edge-glow (iOS) / **Circle-to-Search → Gemini** (Android), tied to his AI-tooling work.
  - setback, **Focus / Do Not Disturb** dims the room and silences a notification.
  - conclusion (**the marquee**), a cascade of notifications framed as outcomes: clearer constraints, reusable patterns, fewer bespoke exceptions, decisions that stay decided.
  - contact, **Contact Poster** (iOS) / **Quick Share** sheet (Android).
- **Theme toy (Settings).** A hue slider and preset swatches re-seed `--seed` on `:root`, re-deriving the accent family, M3 tonal palette, and wallpaper tint live via CSS relative color syntax. Per-app committed palettes (Maps blue, Ledger green, Terminal dark) are immune. Hue persists.
- **Fidelity is the point** (see Strategic principles): Liquid Glass vs Material 3 Expressive, real status-bar glyphs per platform, gesture-nav indicators, platform corner radii, wallpaper that animates on switch.
- **Accessible.** Lock screen always has a real button. Every feature has a complete `prefers-reduced-motion` end state (no goo/glow/spring/route-draw/VT; cascade falls back to static chips; Maps route pre-drawn).

## Anti-references

- A generic ChatGPT/Perplexity clone (AI-purple/teal, lavender gradients, the assistant-app default look).
- **The AI-generated dark theme:** dark mode + a single glowing accent + monospace "tech" labels + grain. This was the first version; it read as "AI made this" and was explicitly rejected in favor of the light "paper" theme (see DESIGN.md).
- The editorial-typographic lane (display-serif italic + mono labels + ruled columns).
- The hero-metric SaaS template (big number, small label, gradient accent, identical cards).
- **Overstated copy**, job titles, and marketing lines (see Writing rules).
- Buzzword bio copy ("passionate, results-driven, synergy").
- Cartoonish or generic OS chrome that doesn't match the real platform; native components that a mobile engineer would clock as fake (see OS-feature layer).
