---
name: Masterman Painting
description: Family run interior and exterior painting by brothers Matt and Justin, Lackawanna and the Southtowns
colors:
  charcoal: "#17202B"        # text, hero field, dark band, footer (final.html)
  charcoal-soft: "#4A5563"   # secondary text (7.4:1 on white)
  wall-white: "#FFFFFF"      # main surface
  primer: "#EEF2F5"          # alternate sections, reviews panel background
  hairline: "#D3DAE1"
  tape-green: "#7CC242"      # the painted band, Call buttons, footer word. Text on it is always charcoal
  tape-green-hover: "#94D163"
  trim-blue: "#1F4E79"       # links, step numbers, focus rings, roller handle tone (8.6:1 on white)
  trim-blue-dark: "#163A5C"
  on-dark: "#EEF2F5"
  on-dark-soft: "#C9D3DD"    # small labels on charcoal
  star: "#96600F"            # review stars (5.3:1 on white)
  field: "#87909B"           # form field borders
  error: "#A3261B"
  reply-bg: "#E1EAF3"        # owner reply box in the reviews panel
  # service swatches (content, one per job): Hallway Gray #C9CCC6, Lake Erie Blue #3E6A8A, Trim Green #1F5C4A, Porch Cedar #8A5A3B, Parlor Rose #C9A39A, Driveway Gray #7F8C8D
typography:
  display: { fontFamily: "Sofia Sans Condensed, Arial Narrow, sans-serif", fontWeight: 800, fontSize: "clamp(2.6rem, 1.6rem + 4.6vw, 5rem)", lineHeight: 0.95, letterSpacing: "-0.01em" }
  headline: { fontFamily: "Sofia Sans Condensed", fontWeight: 800, fontSize: "clamp(2rem, 1.4rem + 2.6vw, 3.25rem)", lineHeight: 1 }
  title: { fontFamily: "Sofia Sans Condensed", fontWeight: 700, fontSize: "1.6rem", lineHeight: 1.1 }
  body: { fontFamily: "Public Sans, Segoe UI, Arial, sans-serif", fontWeight: 400, fontSize: "1.0625rem", lineHeight: 1.6 }
  lead: { fontFamily: "Public Sans", fontWeight: 400, fontSize: "clamp(1.125rem, 1rem + .4vw, 1.3rem)", lineHeight: 1.5 }
  button: { fontFamily: "Public Sans", fontWeight: 700, fontSize: "1.125rem" }
rounded: { none: "0px", sm: "4px", chip: "6px", full: "999px" }
spacing: { s-1: "4px", s-2: "8px", s-3: "12px", s-4: "16px", s-5: "24px", s-6: "32px", s-7: "48px", s-8: "64px", s-9: "96px" }
components:
  button-call: { backgroundColor: "{colors.tape-green}", textColor: "{colors.charcoal}", rounded: "{rounded.sm}", height: "64px", padding: "0 28px" }
  button-secondary: { backgroundColor: "transparent", border: "2px solid {colors.charcoal}", textColor: "{colors.charcoal}", rounded: "{rounded.sm}", height: "56px" }
  paint-chip: { backgroundColor: "{colors.wall-white}", border: "1px solid {colors.hairline}", rounded: "{rounded.chip}", swatchHeight: "88px" }
  photo-placeholder: { backgroundColor: "{colors.primer}", border: "2px dashed {colors.hairline}", label: "Photo from Matt: <what it shows>" }
  call-bar-mobile: { backgroundColor: "{colors.charcoal}", button: "{components.button-call}", position: "fixed bottom, under 760px only" }
---

# Masterman Painting: "The Clean Cut Line"

## The idea
A painter is judged by one thing a customer can see from across the room: the line where the wall meets the trim. Clean lines come from painter's tape. The whole site is built on that: crisp white walls, one deep painted color, and strips of blue painter's tape doing the jobs a label or highlight would normally do.

Swap test: only a painter would peel tape off a wall, show services as paint chips, or call a color "Trim Green". Another business's name would not fit.

**Reference:** a paint company fan deck and a freshly cut-in room (flat color fields with razor edges, no gradients, no soft blobs). Layout borrows from our own Skulski demo (DESIGN.md format, quick info after the hero, bottom call bar) and TT Concrete (a local trade crew, big type, real facts row), but the look is new.

## Rules
- Surfaces are flat: white, primer gray, trim green, charcoal. No gradients. One shadow only (the reviews panel).
- Tape blue is for **calling** and for tape strips. Never put white text on it.
- Corners are nearly square (4px); paint chips get 6px like real chip cards.
- Headings: Sofia Sans Condensed 800, sentence case (no ALL CAPS labels above headings).
- Text never below 16px. Line length about 60 characters.
- Real copy only. Every claim comes from research.md (Google, Nextdoor). Things to confirm are listed below.

## Sections (and why)
1. **Header:** wordmark + brush-stroke mark, "Call (716) 464-0532" button. On phones the button stays and the links hide; the call bar takes over.
2. **Hero (type-led, with the wall):** headline names the service and the place: "Interior and exterior painting in Lackawanna and the Southtowns." One line about the brothers, the big call button, a free quote link, and the 5.0 Google chip that opens the reviews panel. Right side (below on phones): the wall, half primer, half trim green, with a strip of blue tape on the line.
3. **Facts row:** 5.0 on Google, Nextdoor Neighborhood Favorite 2025, interior and exterior, open 7 days 8 to 5. Real facts only.
4. **Services as paint chips:** interior, exterior, cabinets/trim/doors, deck and fence staining, wallpaper removal and installation, pressure washing. Each chip has a swatch and a "paint name".
5. **Recent jobs:** the porch stain and the vinyl-on-gypsum whole house job from their Nextdoor posts. Photo placeholders say "Photo from Matt".
6. **Reviews:** three real Google quotes, then "Read all 5 reviews" opens the Google style panel (rule: every demo; 1 and 2 star left off; this listing has none).
7. **Realtors and investors:** short band, because two reviews come from agents and an investor.
8. **How a job goes:** a real sequence (call, walkthrough and quote, paint and clean up), so numbered steps are allowed here.
9. **Free quote form:** name, phone, town, type of job, details. Web3Forms key is a placeholder until Mario sets it up.
10. **Service area and hours:** list of towns, hours. No street address (it is a home address).
11. **Footer** + **mobile call bar**.

## Motion (one moment)
- On load, the tape strip on the hero wall peels off to the right (clip-path + slight rotate, 800ms, ease-out, 300ms delay), leaving the clean line. The wall is fully visible without the animation.
- Buttons press to 0.98 (150ms). Paint chip swatch lifts 4px on hover (200ms, desktop only).
- Nothing animates on scroll. `prefers-reduced-motion`: the tape is simply not shown peeling; it starts gone.

## SEO
- Title: "Masterman Painting | House Painters in Lackawanna, NY". Meta description names the services, the area and the phone.
- Schema: HousePainter with telephone, areaServed towns, opening hours, locality Lackawanna NY 14218 (no street).
- `noindex` stays on while it is a demo.

## To confirm with Matt
- Service area towns (taken from where Nextdoor neighbors and reviewers are: Lackawanna, Buffalo, Hamburg, Orchard Park, Kenmore). Ask which towns they cover.
- Years in business (not stated anywhere; oldest review Feb 2024).
- Hours 8 to 5 seven days (from Google; may be "by appointment").
- Insured? Do not claim it until Matt confirms.
- All photos: see the "Photo from Matt" placeholders.

## Hero test (HERO-2): what changed
- First screen is one flat charcoal field (#1B1F23, header included) cut by a razor-straight vertical line into a flat-shaded photo field, the "clean cut line" made screen-sized. A huge Sofia Sans Condensed headline, "Interior & exterior painting in Lackawanna.", runs across the line; Call in tape blue and Get a free quote outlined are both visible at 375px. Still flat colors only, no gradients.
- Photo: free Unsplash shot of a roller and tray (images/PHOTO-CREDITS.txt), mood only, not Matt and Justin or their work. It is scaled from a CSS size container so the sleeve print, the pole label and the printed boxes stay out of frame at every width. Phones load the 800px file, wide screens the 1800px one, each preloaded only where shown.
- Motion: on load a full-height strip of blue painter's tape peels off the line (the old wall's peel, made big) and the lines rise; then the photo drifts with the pointer (touch and scroll on phones). Reduced motion hides the tape and keeps it still; nothing needs JS.
- The primer/green wall drawing left the hero; the lead and the Google chip (still opens the reviews panel) sit under the buttons. The phone logo no longer wraps. Everything below the hero, the form and its key are unchanged.
- Palette: Green tape and harbor blue (#17202B, tape #7CC242, trim #1F4E79, page #FFFFFF, photo shade .76).

## Polish (final.html, from v-c)
- Hero: roller cleaned (no paint spots on the handle, smooth frame), nap darkened so it reads against the green band, soft offset shadow under it; nav and logo line in sentence case; the review chip is now a big 5.0 with an underlined link instead of a bordered box.
- Below the hero, one language: the hero's 40px (phones 20px) edges carry down, flat white/primer/charcoal fields, hairlines instead of cards, huge Sofia Sans headings with no tape labels above them.
- Services are a fan-deck list (number, name, line, swatch at the row end). Jobs are two flat placeholders set off the grid. Reviews: one big quote, two small, hairlines. Steps: big numbers. Service area: towns as a big list, hours in hairline rows. Footer repeats MASTERMAN in tape green.
- Reviews panel heading reads "Selected reviews" (still "Showing 5 of 5"); panel corners squared; star color fixed (it was a self-referencing variable).
