---
name: Skulski Motors & Collision
description: Collision repair, paint matching and used cars on South Park Avenue, Lackawanna and Buffalo
colors:
  racing-navy: "#0A2A5E"
  signal-amber: "#FFB400"
  signal-amber-hover: "#FFC63D"
  amber-ink: "#8A5A00"
  action-blue: "#1A5FC4"
  ink: "#0D1B2E"
  ink-soft: "#3D4756"
  siding-steel: "#F2F4F7"
  white: "#FFFFFF"
  hairline: "#D5DCE6"
  field-edge: "#7A8699"
  on-navy: "#E8F0FD"
  on-navy-soft: "#B9C8E2"
  link-on-dark: "#FFD35C"
  hairline-dark: "#2B3D57"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, Segoe UI, Arial, sans-serif"
    fontSize: "clamp(2.222rem, 1.2rem + 3.9vw, 4rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, Segoe UI, Arial, sans-serif"
    fontSize: "clamp(1.778rem, 1rem + 2.6vw, 2.667rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, Segoe UI, Arial, sans-serif"
    fontSize: "clamp(1.333rem, 1rem + 0.9vw, 1.556rem)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0em"
  stat:
    fontFamily: "Archivo, ui-sans-serif, system-ui, Segoe UI, Arial, sans-serif"
    fontSize: "clamp(1.556rem, 1rem + 1.6vw, 2.222rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.005em"
  lead:
    fontFamily: "Barlow, ui-sans-serif, system-ui, Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "clamp(1.111rem, 1rem + 0.3vw, 1.222rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Barlow, ui-sans-serif, system-ui, Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Barlow, ui-sans-serif, system-ui, Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.4
  button:
    fontFamily: "Barlow, ui-sans-serif, system-ui, Segoe UI, Roboto, Arial, sans-serif"
    fontSize: "1.111rem"
    fontWeight: 500
    lineHeight: 1
rounded:
  none: "0px"
  sm: "4px"
  full: "999px"
spacing:
  s-1: "4px"
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-5: "24px"
  s-6: "32px"
  s-7: "48px"
  s-8: "64px"
  s-9: "96px"
  s-10: "128px"
components:
  button-primary:
    backgroundColor: "{colors.signal-amber}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.signal-amber-hover}"
    textColor: "{colors.ink}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.racing-navy}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "56px"
  button-secondary-on-navy:
    backgroundColor: "{colors.racing-navy}"
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    height: "56px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "56px"
  service-tile:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "32px"
  location-plate:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "32px"
  rating-chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "48px"
  nav-bar:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    height: "72px"
  call-bar:
    backgroundColor: "{colors.white}"
    height: "80px"
---

<!-- SEED: written 2026-12-07 before the redesign is built, from the audit under Decisions and history, PRODUCT.md, brand\BRAND.md, the design-taste-frontend system and impeccable's DESIGN.md format. Re-run $impeccable document once the redesign is coded to capture the real tokens and write the .impeccable/design.json sidecar. -->

# Design System: Skulski Motors & Collision

## Overview

**Creative North Star: "The Straight Panel Gap"**

A finished body repair is judged by its edges: panels line up, gaps run even, the paint can't be told from the factory coat. The page is held to the same standard. Every block sits on the same two edge lines, corners are square, depth comes from flat bands of colour and 1px lines, and nothing is tilted, glossed or floating. The calm is the proof of care.

The page belongs to the real shop on South Park Avenue: grey steel siding, red brick, white roll-up doors and the house numbers painted down the door post. Racing Navy and Signal Amber come from the logo and carry the brand. The interface itself stays about 90% neutral (white and Siding Steel) so the photographs of the shop and its work, the Google ratings and the two phone numbers do the persuading. Amber means one thing on every screen: call or ask for a quote.

The density is low and the type is big, because the visitor is usually on a phone, outdoors, in a hurry, sometimes just after an accident. Body text never goes under 18px, and every control is at least 48px tall.

The world was reached from the audit of the earlier demo, kept under Decisions and history below: 11 radii, 10 shadows, rotated photos, animated stripes and an italic amber word in most headlines. That look is the anti-reference. The outside reference is BMW's system (getdesign.md/bmw): one action colour, square corners, hairlines and colour blocks instead of shadows, an 8px spacing scale.

Motion is quiet and answers the hand. Once, on load, the storefront photo reveals left to right like a panel being wiped clean (clip-path, 800ms, ease-out) while the headline is already in place; under reduced motion it simply shows. Everything else is a response to a pointer or a tap at 120 to 180ms ease-out: buttons step and press, linked tiles lift 2px, linked photographs zoom 1.02 inside their frame, underlines draw. Nothing moves because the page scrolled, nothing loops, nothing tilts. The before-and-after slider returns only with Skulski's own before and after photographs.

**Key Characteristics:**
- Square, engineered and calm; edges that line up like panel gaps.
- Navy and amber from the logo; amber reserved for the call to action.
- Flat: one shadow in the whole system, on the reviews dialog.
- Large condensed headlines in sentence case; 18px body text minimum.
- Real photographs of the shop and its work carry the page.

## Colors

A neutral white and steel page with one deep brand navy and one signal amber, both taken from the Skulski logo.

### Primary
- **Racing Navy** (#0A2A5E): the brand ground. The logo, one full-width band in the second half of the page, and the footer's closing band. Never a gradient, never the hero ground.
- **Signal Amber** (#FFB400): the call-to-action fill only: the call buttons, the quote button, the phone call bar. Text on it is always Ink. On white grounds the button carries a 1px Amber Ink edge so the button reads at 3:1 against the page. Hover is **Signal Amber Hover** (#FFC63D).
- **Amber Ink** (#8A5A00): amber when it has to sit on white or Siding Steel as text or a glyph: review stars, the primary button's edge. 5.9:1 on white, 5.4:1 on Siding Steel.

### Secondary
- **Action Blue** (#1A5FC4): links in running text and the focus ring on light grounds, plus the selected state of choices (the open FAQ row, the picked option). 6.0:1 on white and 5.5:1 on Siding Steel. Darkened from the brand sheet's #1D6FE0, which drops to 4.3:1 on Siding Steel and fails AA for body links there.

### Neutral
- **Ink** (#0D1B2E): every heading and paragraph on light grounds, and the footer ground. 17.3:1 on white.
- **Ink Soft** (#3D4756): secondary text on light grounds (dates, notes, hours labels). 9.4:1 on white, 8.5:1 on Siding Steel.
- **Siding Steel** (#F2F4F7): the alternate section ground, a cool grey like the shop's steel siding. Replaces the sky tint #EAF2FF.
- **White** (#FFFFFF): the page ground, cards and fields.
- **Hairline** (#D5DCE6): 1px dividers and card edges on light grounds. Decorative only; never the only edge of a control.
- **Field Edge** (#7A8699): the border of every input, select and textarea. 3.7:1 on white, 3.4:1 on Siding Steel (WCAG 1.4.11).
- **On Navy** (#E8F0FD): body text on Racing Navy (12.2:1) and Ink (15.1:1).
- **On Navy Soft** (#B9C8E2): secondary text on Racing Navy (8.3:1) and Ink (10.2:1).
- **Link on Dark** (#FFD35C): links on Racing Navy (9.8:1) and Ink (12.1:1).
- **Hairline Dark** (#2B3D57): 1px dividers on Racing Navy and Ink. Decorative only.

### Named Rules
**The One Signal Rule.** Signal Amber marks the action and nothing else: no amber words in headlines, no amber rules, badges, bullets or icon plates. Outside the buttons it covers under 3% of any screen.

**The Ring Swap Rule.** The focus ring is 2px Action Blue on light grounds and 2px Signal Amber on Racing Navy and Ink (Action Blue is only 2.3:1 on navy). It shows at once and never animates.

**The AA Floor Rule.** Every text pair in this file passes WCAG AA at the size it is used; most pass AAA. A new pair is checked before it ships, in sunlight terms: if it is under 4.5:1 it does not go on the page.

## Typography

**Display Font:** Archivo at width 75 (with ui-sans-serif, Segoe UI, Arial)
**Body Font:** Barlow (with ui-sans-serif, Segoe UI, Roboto, Arial)

**Character:** Archivo is the design-taste-frontend type library's face for vehicles and equipment; narrowed to width 75 it echoes the tall condensed lettering on the Skulski sign and fits "Collision repair in Lackawanna and Buffalo" on a phone in three lines. Barlow, drawn from road signs and plates, carries the reading text in plain, sturdy shapes. Both are self-hosted woff2 (the client server blocks Google Fonts): one Archivo variable file and Barlow 400 and 500, four files at most.

### Hierarchy
- **Display** (500, 40 to 72px, line height 1.05, tracking -1.5%): the h1 only, once a page, in the hero. At most three lines at every width.
- **Headline** (500, 32 to 48px, 1.1, tracking -1%): every section's h2, the first thing in its section.
- **Title** (500, 24 to 28px, 1.2): h3s, which are card titles, location names, FAQ questions and footer column heads.
- **Stat** (500, 28 to 40px, 1.0, tabular figures): the rating numbers, the phone numbers on the location plates and the house numbers. Always smaller than the h2 above it.
- **Lead** (400, 20 to 22px, 1.5): the hero line and a section's one-sentence intro, 62 characters a line at most.
- **Body** (400, 18px, 1.6): all reading text, 62 characters a line at most.
- **Label** (500, 18px, 1.4): form labels, hours rows, the rating chip, notes in Ink Soft. Same size as body; set apart by weight and colour, never by size.
- **Button** (500, 20px, 1.0): every button and the nav links.

Each heading level is at least 1.3x the next from 1024px wide (72 / 48 / 28 / 18), and at least 1.2x below it (40 / 32 / 24 / 18).

### Named Rules
**The Heading Ladder Rule.** One h1 in the hero; every section opens with one h2; h3s live only inside a section (cards, plates, FAQ rows, footer columns, the reviews dialog's entries). Levels never skip, and a size never stands in for a level: big text that is not a heading is a Stat.

**The Eighteen Rule.** Nothing a visitor reads is under 18px: not the legal line, the review date, the form hint or the hours. Softer means Ink Soft, never smaller.

**The Sentence Case Rule.** Every heading, button and label is in sentence case. No all-caps labels, no tracked capitals, no eyebrow line above a heading, no italic except quoted reviews.

## Layout

The page sits on one container for the header, every section and the footer: 1280px wide and centred, with side gutters of at least 48px on tablets and 24px on phones (at 1440 the centring leaves 80px a side; that is a result, not a token). A 12-column grid with 24px gaps (12px on phones) places everything; every block starts on the left edge line or a column start and ends on a column end or the right edge line. Text sits left and the picture right in every split, never mirrored. Centred text is not used beyond the width of a single button.

Spacing runs on an 8px base with one 4px half step: 4, 8, 12, 16, 24, 32, 48, 64, 96 and 128px, with no other values for padding, gaps or margins. Component heights (48, 56, 64, 72 and 80px) are multiples of 8 as well. Section rhythm uses the same steps: 96px above a section's h2 (64 on phones), 64px below its last content (48 on phones), 48px from a heading to its content (32 on phones), 24px between cards (12 on phones), 32px card padding (24 on phones).

Each section is exactly one or two screens tall at 1440x900, its h2 at the top of its screen, so a visitor scrolling a screen at a time sees one complete idea. The hero is the first screen alone with its call button inside it. Sections are separated by a change of ground (White, Siding Steel, one Racing Navy band) or by space, never by lines or boxes. Under 640px everything stacks into one column, text before pictures, and buttons run full width.

### Named Rules
**The Two Edges Rule.** Every left edge on the page is one of two lines: the container's left line or the split line. If a block starts anywhere else, it is wrong.

**The One Screen Rule.** A section is one or two screens, never between. A short block joins the section above it; it never gets a strip of its own.

## Elevation & Depth

The system is flat. Depth comes from three grounds (White, Siding Steel, Racing Navy) and 1px hairlines. Cards, buttons, photographs, the header and the phone call bar have no shadow. The one shadow is for the reviews dialog, the only thing that truly sits above the page.

### Shadow Vocabulary
- **Dialog** (`box-shadow: 0 24px 64px rgba(13, 27, 46, 0.35)`): the Google reviews dialog only, over a backdrop of rgba(7, 20, 45, 0.7).

### Named Rules
**The Flat Shop Rule.** If you want something to stand out, change its ground or its size. Never add a shadow, glow, gradient or blur.

## Shapes

Square by default, like a panel edge: photographs, cards, service tiles, location plates and full-width bands have 0px corners. Controls a finger presses get a slight 4px corner (buttons, inputs, selects, the rating chip, the dialog) so they read as pressable. Only small round things are round (999px): avatar initials, the before-and-after slider knob, carousel-free dot indicators. Borders are 1px; a selected or open state switches to a 2px Action Blue edge. No dashed borders, no rotated or skewed shapes, no clipped corners.

## Components

### Buttons
Big, plain and sure of themselves; a button looks like the thing you tap to call the shop.
- **Shape:** slightly eased corners (4px), 56px tall, 24px side padding, label in Button type.
- **Primary:** Signal Amber fill, Ink label, 1px Amber Ink edge on light grounds. Used for "Call repairs", "Call used cars" and "Request a quote". One primary per view.
- **Hover / Focus:** hover fills Signal Amber Hover and steps up 1px; press returns it and scales to 0.98, 120ms. Focus shows the 2px ring 2px outside the edge (Ring Swap Rule).
- **Secondary:** White fill, Racing Navy label, 2px Racing Navy edge. On Racing Navy: transparent fill, White label, 2px White edge. Used for directions, Facebook and "Read all the reviews".
- No third style, no ghost text buttons, no arrows, no shadows.

### Chips
One chip exists: the Google rating chip.
- **Style:** White fill, 1px Hairline edge, 4px corners, 48px tall. Five Amber Ink stars, the rating in Label weight and "Google reviews". On Racing Navy: transparent with a 1px Hairline Dark edge, stars in Signal Amber.
- **State:** a button. It opens the reviews dialog; hover darkens the edge to Field Edge.

### Cards / Containers (service tiles)
- **Corner Style:** square (0px).
- **Background:** White on Siding Steel sections, Siding Steel on White sections.
- **Shadow Strategy:** none (Flat Shop Rule).
- **Border:** 1px Hairline.
- **Internal Padding:** 32px (24px on phones). A title in Title type and one line of body; detail opens on tap. One height per row.
- **Hover:** a tile that opens or links lifts 2px and its edge goes to Field Edge, 180ms. A linked photograph zooms to 1.02 inside its square frame. Nothing tilts.

### Inputs / Fields
- **Style:** White fill, 1px Field Edge, 4px corners, 56px tall, 18px text, label above in Label type. Never a placeholder as the label.
- **Focus:** the edge becomes 2px Action Blue plus the focus ring.
- **Error:** the edge becomes 2px Ink with the message under the field in Ink, starting with the field's name; errors show on submit, never while typing.

### Navigation
- **Style:** a White bar 72px tall (64 on phones), a 1px Hairline under it from the first paint, fixed, with no blur, shrink or shadow. The colour logo (skulski-horizontal.svg) on the left line, four or five one-word links in Button type, and the primary "Call repairs" button ending on the right line.
- **States:** hover draws a 2px Ink underline under the link; the current section is not marked.
- **Mobile:** under 1024 the links fold into a "Menu" button (secondary style); the menu opens a full-screen White sheet of 56px rows with the two phone numbers and the hours at its foot.

### Call bar (phones)
- **Style:** fixed at the foot under 640px, White with a 1px Hairline top edge, holding two 56px buttons side by side: "Call repairs" (primary) and "Call used cars" (secondary). It appears once the hero's call button has scrolled away.

### Location plate (signature component)
The shop's own door lettering, used as a type moment. Each of the two locations is a square-cornered White plate with a 1px Hairline: the house number ("3228", "3244") set tall in Stat type at display weight, stacked like the "3244" painted down the door post, then the business name in Title type, the street, the phone number in Stat type as a call link, and the hours as Label rows. The plate repeats in the footer's closing band in On Navy. It can't be moved onto another business, which is the point.

## Do's and Don'ts

### Do:
- **Do** keep Signal Amber (#FFB400) for call and quote buttons only, with Ink text on it.
- **Do** set every headline in Archivo width 75 at weight 500 in sentence case, and every paragraph in Barlow 400 at 18px or larger.
- **Do** use only the spacing steps 4, 8, 12, 16, 24, 32, 48, 64, 96 and 128px.
- **Do** use 0px corners for photographs, cards and bands, and 4px for buttons and fields.
- **Do** give every field a 1px Field Edge (#7A8699) border so it reads at 3:1.
- **Do** switch the focus ring to Signal Amber on Racing Navy and Ink grounds.
- **Do** lead with real photographs of the shop and Skulski's own repairs, square-cornered and on the column lines.

### Don't:
- **Don't** colour a word inside a headline amber or blue, or set it in italics.
- **Don't** rotate, tilt or skew any photo, badge or card, and don't run looping gloss, stripe or shine animations.
- **Don't** fade or slide sections in as the page scrolls; only the hero enters once on load.
- **Exception, added 2026-12-14 at Mario's request (`3d.css`, `3d.js`):** the hero photo turns in space in front of a flat navy panel (mouse, or scroll on phones), service tiles, steps and rating cards flip up once as they arrive, and tiles and rating cards lean toward a mouse. This overrides the two rules above for these effects only. Still square, no shadows, and all of it off under reduced motion.
- **Don't** use any shadow except the dialog shadow, and no gradients, glows or blurred headers.
- **Don't** put a 3px border, a dashed border or a radius between 4px and 999px on anything.
- **Don't** set text under 18px, put a small all-caps label above a heading, or skip a heading level.
- **Don't** write a caption or note under a picture; photo credits go in one line in the footer.
- **Don't** use the AI-generated hero car, the AI before-and-after bumper pair, or any picture with people who aren't the Skulski crew.

## Decisions and history

Not design guidance: the record of how this system was reached. The sections above win.

### Decisions confirmed 2026-12-07

Mario confirmed all four open questions:

1. Headings switch from Kanit to Archivo at width 75 (weight 500). Body stays Barlow. Add one self-hosted Archivo variable woff2 to `fonts\` (the server blocks Google Fonts) and drop the three Kanit files and Barlow 600 and 700 if nothing else uses them.
2. The AI hero (`images/hero-repaired-sedan.jpg`, from `brand\images\hero-ai-original-higgsfield.webp`) and the AI before-and-after bumper pair are dropped. The hero leads with the real storefront, `images/skulski-motors-storefront.jpg`. It is only 960x522, so ask Dak for a larger daylight photo of the shop; until then keep it at or under its natural width rather than stretching it edge to edge.
3. Siding Steel #F2F4F7 replaces Sky #EAF2FF, and Action Blue #1A5FC4 replaces Electric Blue #1D6FE0 (4.3:1 on Steel, fails AA).
4. This file is the one design system for Skulski. `brand\BRAND.md` keeps identity facts and points here; `brand\DESIGN.md` is only a pointer.

### Reference: BMW (awesome-design-md, Automotive)

Checked against getdesign.md/bmw/design-md on 2026-12-07: light canvas, one blue action colour, dark navy hero bands, 0px radius on buttons, cards and inputs, no drop shadows, 4 to 48px spacing with 80px sections.

Why BMW and not the others:

- **It matches the brand we already have.** BMW runs one blue action color on white with dark navy-grey hero bands. Skulski's logo is deep blue and amber, so the structure carries over; we just give the action role to amber.
- **Its rules are the cleanup this site needs.** Zero radius on buttons, cards and inputs; no drop shadows (depth from color blocks and 1px hairlines); an 8px spacing scale (4 to 80); one weight for display, one for body. Each one answers a problem in the audit above.
- **It sells trust, not speed.** BMW looks engineered and exact, which is what a body shop promises: panels that line up and paint that matches.
- **The others fit worse.** BMW M and Lamborghini are black with one bright accent (a pro-design reject, and wrong for a family shop). Ferrari is red luxury editorial. Tesla and Bugatti hide everything but the car, while this page must put two phone numbers up front. Renault's gradients fight the flat logo.

What we take from BMW: zero and near-zero radii, no shadows on content, hairline dividers, flat color bands for rhythm, 8px spacing, one action color, large tight display type.

What we leave: BMW Type Next (licensed; we use Barlow Condensed), the Light 300 body (too thin for phones in sunlight; we keep 400 at 18px), the 14px and 12px text sizes and uppercase labels (PRODUCT.md bans tiny text and eyebrow labels), BMW blue as the CTA (amber stays the call color), and the luxury quiet. This page still needs big phone buttons and a sticky call bar.

### Audit of the earlier demo (the anti-reference)

Written 2026-12-07 from the live `styles.css` before the redesign; counts re-checked the same day.

#### Audit: Colors

| Token | Hex | Role today |
|---|---|---|
| `--navy` | #0A2A5E | Dark band gradient end, selected picker option, tile icon plate, review avatars, rating bars |
| `--navy2` | #071E45 | Header (at 94% opacity), dark band gradient start, mobile menu, mobile call bar |
| `--ink` | #0D1B2E | All body and heading text, top strip, footer, outline button border |
| `--blue` | #1D6FE0 | Links, focus ring, open tile and FAQ border, hover borders, list bullets, FAQ plus sign |
| `--blue-hi` | #7DB1FF | Defined, never used |
| `--amber` | #FFB400 | Primary buttons, header bottom rule, fact rules, step number badges, stars on dark, italic highlight words in headings |
| `--amber-hi` | #FFC63D | Primary button hover |
| `--amber-dark` | #8A5A00 | Stars on white, active review dot border |
| `--sky` | #EAF2FF | Alt sections, input fill, picker option fill |
| `--line` | #C9D7EE | Every card, input and tile border (3px) |
| `--muted` | #3D4756 | Secondary text |
| `--white` | #FFFFFF | Page background, cards |

Hardcoded values outside the tokens: #E8F0FD (text on dark), #D4E2FA (hero lead), #DCE7F9 (top strip text), #FFD35C (links on dark, top strip and footer), #BFD0EE (before and after note), #2B3D57 (footer divider), #C5D3EA (legal line), #F4F8FF (reviews dialog background), #FFF0C2 (form notice), plus a dozen rgba overlays.

#### Audit: Type

- Fonts: Kanit 600, 700 and 700 italic for headings and buttons; Barlow 400, 600 and 700 for body. Self-hosted woff2.
- Root is 112.5%, so 1rem = 18px.

| Element | Size | Weight / line height |
|---|---|---|
| h1 | clamp(2.4rem, 5.6vw, 4.3rem), 43 to 77px | Kanit 700 / 1.1 |
| h2 | clamp(2rem, 4.2vw, 3.1rem), 36 to 56px | Kanit 700 / 1.1 |
| Fact numbers | clamp(1.7rem, 3.2vw, 2.4rem), 31 to 43px | Kanit 700 / 1.1 |
| h3, tile titles, card headings | 1.3 to 1.8rem, 23 to 32px (six different sizes) | Kanit 700 |
| Lead | 1.28rem, 23px | Barlow 400 / 1.6 |
| Buttons | 1.05 to 1.2rem, 19 to 22px | Kanit 600 |
| Body | 1rem, 18px | Barlow 400 / 1.6 |
| Small | 1.02 to 1.12rem, 18 to 20px | Barlow |

#### Audit: Spacing

Container 1200px with 24px gutters (18px on phones). Section padding 76px desktop, 56px tablet, 44px phone. Gaps and paddings in use: 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 40, 44, 48, 56, 64px. No scale; values were chosen one at a time.

#### Audit: Corner radii

4 (focus ring), 12 (menu button), 14 (buttons, inputs, step badge, form notice), 16 (hero badge, tile icon), 18 (`--radius`: tiles, steps, FAQ, cards, picker options), 20 (review cards), 22 (photos, before and after), 24 (picker result), 26 (form, reviews dialog), 999 (pills), 50% (dots, knob, avatars). Eleven values.

#### Audit: Shadows

| Where | Value |
|---|---|
| Primary button | 0 10px 24px rgba(255,180,0,.32) |
| Step badge | 0 10px 22px rgba(255,180,0,.35) |
| Hero photo | 0 30px 70px rgba(0,0,0,.45) |
| Hero badge | 0 14px 30px rgba(0,0,0,.35) |
| Before and after | 0 26px 60px rgba(0,0,0,.4) |
| Storefront photo | 0 26px 60px rgba(0,0,0,.35) |
| Slider knob | 0 8px 22px rgba(0,0,0,.4) |
| Tile hover | 0 18px 36px rgba(10,42,94,.12) |
| Quote form | 0 24px 56px rgba(10,42,94,.12) |
| Reviews dialog | 0 30px 80px rgba(0,0,0,.5) |

#### Audit: What the audit says

- The palette is good and matches the logo. The problem is everything around it: 11 radii, 10 shadows, no spacing scale, 3px borders on everything, rotated photos and badges, animated stripes, a looping gloss and a fade-up on every block. It reads as busy, not as a precise body shop.
- Patterns pro-design rejects that are present: one italic amber word in most headlines (`.hl`), identical rounded bordered cards, a hover lift on every card, fade-and-slide on every section.
- Photos: `images/hero-repaired-sedan.jpg` appears to be the AI image from `brand\images\hero-ai-original-higgsfield.webp`. It shows a made-up sign and three men at the bay who are not the crew. PRODUCT.md rules that out ("never people posing as the crew"). The real asset is `skulski-motors-storefront.jpg`: grey siding, dark lettering, red brick, two white roll-up doors, "3244" stacked down the door post.


## Hero test (HERO-5): bold first screen
- Header and hero are now one solid navy (--c-navy #0A2A5E) at about 100svh, with the reversed logo, white nav links and a much larger Archivo headline, "Collision repair in Lackawanna & Buffalo." (matches the page title). Call repairs (amber) and Call used cars (white outline) stay visible at 375px.
- The 3D storefront is kept as it was (turns with the mouse on desktop, with scroll on phones, still under reduced motion). Its back panel became a 2px amber line, since a navy panel disappears on a navy hero. On phones the photo now sits above the headline so it is clearly visible.
- The intro line moved under the buttons and now names both towns. The stylesheet links carry ?v=hero5f so browsers fetch the new CSS. Everything below the hero is unchanged.

## Hero v2 final (final.html, 2026-12-17)
Applies to final.html only. Where it differs from the rules above, this section wins for that page.
- **Colors:** no new colors. The header and hero hairline use Hairline Dark (#2B3D57); the hero's name, step numbers and door numbers use Signal Amber on Racing Navy (about 7.6:1).
- **Type, new roles** (Archivo at width 62, weight 800, all caps; the Sentence Case Rule is lifted for these only):
  - **Giant** (30 to 33vw): the hero name "SKULSKI", once, aria-hidden.
  - **Section display** (52 to 108px, line height 0.86): every section h2 and the insurance line.
  - **Row** (30 to 48px, weight 700, line height 0.95): service names in the ruled service list.
  - **Number** (64 to 108px, line height 0.78, tabular): repair steps 1 to 4, the ratings 5.0 and 4.1, the door numbers 3228 and 3244.
- **Hero h1** uses the Headline size (32 to 48px), not Display, because the giant name is the display element on this screen.
- **Hero corner labels** (13px, caps, 0.08em tracking) are an exception to the Eighteen Rule: short location and hours labels in the corners, all repeated in 18px text lower on the page.
- **Hairlines:** sections use rules instead of cards: a 2px Racing Navy rule on top of each list, 1px Hairline between rows, 1px Hairline Dark on navy.
