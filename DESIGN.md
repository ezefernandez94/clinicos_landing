---
name: Thalasoma
description: Software for work that has to be proven. Company site, with clinicOS as product one.
colors:
  navy-black: "#060b16"
  navy-black-2: "#08101f"
  panel: "#0c1527"
  panel-lit: "#101b31"
  hairline: "rgba(160, 185, 230, 0.12)"
  hairline-strong: "rgba(160, 185, 230, 0.22)"
  ink: "#e8eef9"
  ink-muted: "#b0bbd2"
  ink-quiet: "#8592ad"
  cobalt: "#2f5bf0"
  cobalt-light: "#6f93ff"
  cobalt-glow: "rgba(79, 124, 255, 0.35)"
  signed-teal: "#3dd6b5"
  amended-amber: "#f5b84a"
  denied-coral: "#ff8a80"
typography:
  display:
    fontFamily: "Urbanist, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 6.4vw, 5.5rem)"
    fontWeight: 300
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Urbanist, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.2vw, 3.4rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Urbanist, Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 500
    lineHeight: 1.3
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.74rem"
    fontWeight: 600
    lineHeight: 1
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.76rem"
    fontWeight: 500
    lineHeight: 1.45
    fontFeature: "tnum"
rounded:
  chip: "6px"
  sm: "8px"
  field: "10px"
  md: "14px"
  lg: "20px"
  pill: "999px"
spacing:
  gutter: "clamp(16px, 4vw, 48px)"
  max: "1240px"
  wall-gap: "14px"
  panel-pad: "20px"
  section-top: "clamp(96px, 12vw, 160px)"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "#3a66ff"
  button-ghost:
    backgroundColor: "rgba(160, 185, 230, 0.06)"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-ghost-hover:
    backgroundColor: "rgba(160, 185, 230, 0.12)"
  case-link:
    backgroundColor: "rgba(79, 124, 255, 0.1)"
    textColor: "{colors.cobalt-light}"
    typography: "{typography.mono}"
    rounded: "{rounded.chip}"
    padding: "5px 8px"
  case-link-active:
    backgroundColor: "{colors.cobalt}"
    textColor: "#ffffff"
  tag:
    backgroundColor: "rgba(160, 185, 230, 0.08)"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "5px 8px"
  tag-signed:
    backgroundColor: "rgba(61, 214, 181, 0.08)"
    textColor: "{colors.signed-teal}"
  tag-amended:
    backgroundColor: "rgba(245, 184, 74, 0.08)"
    textColor: "{colors.amended-amber}"
  fragment:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.lg}"
    padding: "{spacing.panel-pad}"
  input:
    backgroundColor: "{colors.navy-black}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
    height: "48px"
  nav:
    height: "72px"
---

# Design System: Thalasoma

## Overview

**Creative North Star: "The Lit Record Room"**

A navy-black room with one cold cobalt light falling across it on a diagonal, and in that light, working pieces of the product laid out on a wall. Nothing on the surface is decoration for its own sake. Every panel is a fragment of a real record, a real Phase list, a real audit line, and they are tied together by one Case the visitor can follow. The system exists to make traceability visible: history, signature and amendment each have their own colour, and the page lets you watch them connect.

Density is medium. Sections breathe (96 to 160px between them), but inside a panel the information is compact and tabular, like a product screen. Type is light and large at the top, quiet and functional below. Depth comes from tonal stacking of dark solid panels with a top-lit hairline, never from glass or bright glow. Motion is one orchestrated entrance (light sweeps, copy rises, panels assemble) plus a single signature interaction: the trace.

The world was pinned by the user from a dark, technical bento reference. It is cold and exact, never playful.

**Key Characteristics:**
- Navy-black ground with a diagonal cobalt light shaft (118deg), fading out before the hero ends. No texture: the binary tile was tried and removed.
- Dark solid panels, top-lit gradient (lit panel to panel at 60%), 1px cool hairline, 20px corners.
- Three semantic colours mapped to record states: cobalt acts, teal is signed or verified, amber is amended.
- Urbanist light display, Hanken Grotesk body, JetBrains Mono reserved for record IDs, timestamps and values.
- Pill-shaped actions; small 6px chips for in-record data.
- One linking device: the Case ID chip, which lights its whole trace across the wall.

## Colors

A cold, near-monochrome navy field where colour is spent only on meaning: action, signature, amendment, denial.

### Primary
- **Cobalt** (cobalt): the action colour. Primary buttons, the current Phase node, the active Case chip, approve buttons in the agent panel. If something is clickable and primary, it is cobalt.
- **Cobalt Light** (cobalt-light): cobalt raised for legibility on dark. Brand mark stroke, focus rings, the trace lines, the current-Phase dot, Case ID text, icon strokes, roadmap markers.
- **Cobalt Glow** (cobalt-glow): the light itself. Appears in the hero shaft, section washes and selection, always as diffuse light, never as a hard edge.

### Secondary
- **Signed Teal** (signed-teal): signed, verified, done, allowed, live. Completed Phase dots, "signed" audit lines, permission granted, the live indicator, success messages.

### Tertiary
- **Amended Amber** (amended-amber): amended or needs attention. Amended audit lines, the previous-value layer in the record anatomy, warning rows on the board.
- **Denied Coral** (denied-coral): denied or invalid. Permission denied, denied audit lines, form errors. Used least of all.

### Neutral
- **Navy Black** (navy-black): page ground, input wells, empty Phase dots, flow nodes at rest.
- **Navy Black 2** (navy-black-2): a second ground step, reserved.
- **Panel** (panel): the base of every panel and form surface.
- **Panel Lit** (panel-lit): the top of the panel gradient; the "lit from above" edge.
- **Hairline** (hairline): default 1px borders, dividers, list rules.
- **Hairline Strong** (hairline-strong): borders that must read, such as ghost buttons, inputs, Phase rails, dashed future states.
- **Ink** (ink): headings and primary text.
- **Ink Muted** (ink-muted): body copy, ledes, secondary values.
- **Ink Quiet** (ink-quiet): metadata, panel titles, timestamps, placeholders. About 6:1 on navy-black, so still AA.

### Named Rules
**The State Colour Rule.** Teal, amber and coral mean record states and nothing else. Never use them as decoration, section accents or brand colour. A reader should be able to scan the page and know every teal thing is signed and every amber thing was changed.

**The Tinted Fill Rule.** State colours appear as text on a tint of the same hue at 8% with a border at 25 to 35%. Solid state fills appear only on small status markers (Phase dots, the live dot, 15px or less); larger solid fills are reserved for cobalt on the single active or primary element.

**The One Light Rule.** Cobalt light falls on one diagonal (118deg). Washes elsewhere on the page follow the same angle or sit as soft radial pools at the edges. No competing light directions, no neon.

## Typography

**Display Font:** Urbanist (with Hanken Grotesk, system-ui)
**Body Font:** Hanken Grotesk (with system-ui)
**Label/Mono Font:** JetBrains Mono (with ui-monospace), tabular figures

**Character:** a light geometric display face that reads technical and new at large sizes, set over a quiet, sturdy grotesk that never competes. Mono marks things that are data.

### Hierarchy
- **Display** (300, clamp 2.6 to 5.5rem, 1.02, -0.035em): the hero headline only, centred.
- **Headline** (400, clamp 2 to 3.4rem, 1.08, -0.03em): section titles. Tightens to clamp 2 to 2.8rem inside the product split.
- **Title** (Urbanist 500, 1.1 to 1.45rem, 1.25 to 1.3): panel names, rule and capability headings, roadmap steps. Market names step up to Urbanist 400 at 2rem.
- **Body** (Hanken 400, 1rem, 1.6): running copy. Ledes at 1.08rem, max 64ch; hero subcopy max 72ch; rule copy max 58ch.
- **Label** (Hanken 600, 0.74 to 0.95rem, 1): buttons, tags, permissions, segmented options, state lines. Sentence case, no tracking.
- **Mono** (JetBrains Mono 500, 0.7 to 0.86em, tabular): Case IDs, audit feed, timestamps, record values.

### Named Rules
**The Data Is Mono Rule.** Mono is used only for identifiers, timestamps and recorded values. Headings, labels and prose are never mono.

**The Light At The Top Rule.** The weight steps up as size steps down: display 300, headline 400, titles 500, labels 600. Never set the display in bold.

## Layout

Content sits in a 1240px container with a fluid gutter (16 to 48px). Sections are spaced by clamp(96px, 12vw, 160px) from the top, with section heads capped at 780px.

The hero is centred: headline, one line of subcopy, two actions, then the **wall** 80px below: a 12-column bento grid with a 14px gap holding six product panels in three rows (Protocol, History, Audit, Access, Case status, Agent). At 1080px it collapses to two columns; at 640px to one, with a 56px top margin.

Below the hero, sections alternate between an asymmetric two-column split (5fr / 6fr for anatomy and contact, 4fr / 7fr for product) with a sticky left column at top 112px, and full-width ruled lists. At 860px all splits stack and sticky columns release. The nav is fixed at 72px; anchors offset by 88px.

Lists are ruled, not carded: rules, capabilities and the roadmap use 1px top borders between items. Only the wall, the wide capability, markets and the form are bordered surfaces.

## Elevation & Depth

Depth is tonal first. Panels are opaque dark surfaces lifted off the ground by a vertical gradient (panel-lit at top to panel at 60%), a 1px inset white highlight at 4%, and one long soft drop shadow. Nested items inside panels (history rows, board rows) sink instead of lifting: navy-black at 45 to 50% with a hairline. The nav goes translucent only once scrolled.

### Shadow Vocabulary
- **Panel lift** (`box-shadow: 0 1px 0 rgba(255,255,255,0.04) inset, 0 24px 48px -24px rgba(0,0,0,0.6)`): every wall panel.
- **Button lift** (`box-shadow: 0 8px 20px -10px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.18)`): primary button at rest; deepens to `0 12px 26px -10px rgba(0,0,0,0.75)` with a 1px rise on hover.
- **Focus halo** (`box-shadow: 0 0 0 3px rgba(79,124,255,0.25)`): focused form fields.

### Named Rules
**The Top-Lit Rule.** Every raised surface is lit from above: gradient lighter at the top, 4% white inset line at the top edge. Shadows fall downward and are dark, never coloured.

**The Trace Rule.** When a Case is traced, focus is made by dimming the rest (opacity 0.38, saturation 0.5) and raising the traced panels with a cobalt border, never by adding glow.

## Shapes

Three radius families. Actions and toggles are full pills (999px). Surfaces are softly rounded: 20px for panels, cards and the form, 14px for record layers, 10px for fields and flow nodes, 8px for nested rows. In-record data chips (tags, Case IDs, permissions) are small and nearly square at 5 to 6px. Status markers are circles: Phase dots (15px), roadmap markers (11px), the live dot (7px).

Borders are always 1px. **Solid means recorded; dashed means not yet or not current**: the dashed edge marks the previous value in the record anatomy, the pending agent approval, the next Phase edge, and markets not yet entered. Icons are 24px stroke line icons (1.6 stroke, round caps) in a 40px cobalt-tinted tile.

## Components

### Buttons
Confident, rounded and calm.
- **Shape:** full pill (999px), 48px tall, 22px horizontal padding; small variant 38px tall, 16px padding.
- **Primary:** cobalt fill, white Hanken 600 label, button lift shadow. Hover brightens the fill, deepens the shadow and rises 1px; active returns to rest.
- **Ghost:** cool translucent fill at 6% with the strong hairline; hover raises fill to 12% and the border to 36%.
- **Disabled:** 55% opacity, no motion.
- **Mini (agent approvals):** 0.78rem pill, hairline-strong border; the approve variant is solid cobalt.

### Chips
- **Tag:** 0.74rem Hanken 600 on a cool 8% tint, 6px radius. State variants: signed (teal), amended (amber), soon (cobalt-light), each on its own 8 to 10% tint with matching border.
- **Permission:** the same shape without border; teal for allowed, coral for denied.
- **Segmented control (language, form intent):** a pill track with a hairline border and 3 to 4px inset; the selected option gets a pill of cool or cobalt tint and ink text.

### Cards / Containers
- **Corner Style:** 20px.
- **Background:** top-lit gradient from panel-lit to panel.
- **Shadow Strategy:** panel lift (see Elevation).
- **Border:** 1px hairline; cobalt at 60% when traced.
- **Internal Padding:** 20px in the wall, 28px for the wide capability, 26 by 24px for markets.
- **Panel head:** a quiet 0.82rem title in ink-quiet at left, a status tag or Case chip at right, then the content.

### Inputs / Fields
- **Style:** navy-black well, 1px hairline-strong border, 10px radius, 48px min height, 12 by 14px padding, Hanken 1rem. Labels sit above in 0.86rem Hanken 500 ink-muted.
- **Focus:** border turns cobalt-light with a 3px cobalt halo at 25%. Hover lifts the border to 36%.
- **Error:** coral border; messages in coral, success in teal.

### Navigation
Fixed, 72px, transparent over the hero; once scrolled, navy-black at 86% with a 14px blur and a hairline bottom border. Brand mark (28px, cobalt-light stroke) plus Urbanist 600 wordmark, links in 0.92rem ink-muted that brighten to ink, then the language segmented control and a small primary button. Under 860px links fold into a burger (40px, 10px radius) that opens a full-width ruled list.

### Case Chip (signature)
The one linking device. A mono Case ID (for example CASE-0412) in cobalt-light on a cobalt tint with a 6px radius. It appears in several panels; hovering or tapping any instance puts the wall into trace mode: the chip goes solid cobalt, linked panels gain a cobalt border and a deeper lit gradient, the rest dim, and a dashed cobalt line (4 / 6 dash, animated) draws between them.

### Record Anatomy (signature)
A stack of 14px-radius layers, each offset 10px to the right of the one above, that settle flush on hover. The value layer is cobalt-lit; the previous-value layer is dashed amber. It shows what one record keeps.

### Audit Feed
Mono 0.76rem lines in a 58px time column and a message column, separated by hairlines. Verbs are coloured by state (amber amended, teal signed, coral denied). New lines arrive with a cobalt flash that fades over 0.7s.

## Do's and Don'ts

### Do:
- **Do** make every panel on a product surface a working fragment of the product with labelled demo data, tied together by one Case.
- **Do** keep teal, amber and coral strictly for signed, amended and denied states (The State Colour Rule).
- **Do** light raised surfaces from above: gradient panel-lit to panel, 4% white inset top line, dark downward shadow.
- **Do** use dashed borders for previous, pending or future states, and solid borders for what is recorded.
- **Do** set Case IDs, timestamps and values in JetBrains Mono with tabular figures, and nothing else.
- **Do** keep the cobalt light on the 118deg diagonal. Don't add digit or code wallpaper behind copy.
- **Do** keep a single orchestrated entrance (sweep, rise, assemble with 70ms stagger, easing cubic-bezier(0.16, 1, 0.3, 1)) and honour reduced motion.

### Don't:
- **Don't** fill large areas or chips with a solid state colour; state colours are text on an 8% tint, solid only on status dots.
- **Don't** add coloured glows, neon or outer glow shadows; focus and tracing work by contrast and dimming.
- **Don't** set the display headline heavier than 300 or set headings in mono.
- **Don't** add a second light direction or a decorative gradient that ignores the diagonal.
- **Don't** put tiles on the wall that are decoration rather than product.
- **Don't** fabricate customer names, logos, metrics or certifications in any fragment or panel.
