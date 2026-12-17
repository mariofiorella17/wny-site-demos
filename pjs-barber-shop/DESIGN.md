# Hero rollout (HERO-3): what changed
- First screen is one deep navy (#1B2A41, the site's own) from header to hero bottom, about 100svh, with a huge cream Alfa Slab One headline "Old school cuts in Orchard Park." ("Old school cuts" is the shop's own Facebook name) under a brass "In memory of PJ" line.
- Behind it: a stock photo (barber with comb and scissors, Unsplash, see images/PHOTO-CREDITS.txt; not this shop or its barbers), top trimmed and the small maker's print on the comb smoothed out (hero-cut-800/1800.jpg). Shaded navy; it drifts with the mouse, and with touch and scroll on phones.
- Signature: a short red, white and navy barber-pole stripe under the headline that turns on load and as you move or scroll. Reduced motion = still; nothing depends on JS.
- Call to book (red, 6:1) and Build your cut (cream outline) are on the first screen at 375px. The header is navy with the striped edge kept; the phone logo now stays on one line (header Call drops its icon under 400px).
- The drawn pole sign and round badge were removed; everything below the hero is unchanged.
- Palette: Navy, red and cream (#1B2A41, #B22234, #C9A227, page #F5EEDF). Phone photo shade .9/.8/.92 so the small text passes 4.5:1.

# Hero v2 test (v-a, v-b, v-c), 2026-12-16
- Objects: stock clippers, a straight razor and a barber pole, each cut out from a free Unsplash photo (see images/PHOTO-CREDITS.txt). Mood only, not the shop's tools. Maker's marks on the clippers painted out.
- v-a: cream #F5EEDF, giant navy BARBER edge to edge in Alfa Slab One, the clippers tilted across it; "Old school cuts" and "in Orchard Park" sit at the two ends of the word, tiny labels in the corners, red Call button. Clippers drift and tilt with the pointer and rise and turn on scroll.
- v-b: navy #1B2A41, quiet: the razor inside two thin gold rings, small numbered services (01-03) and address on hairlines, a small headline bottom left, gold Call button. Razor tilts with the pointer and swings on scroll.
- v-c: brass gold #C9A227 like a memorial plate: "In memory of PJ", a giant navy PJ's, the shop's story line, and the barber pole on the right whose navy, red and cream stripes really turn (CSS), faster as you scroll or move the pointer.
- All three: a flat background and one accent, no gradients or glows; the old photo hero, pole stripe bar and the striped header edge are gone from the first screen. Everything below the hero is unchanged.
- Reduced motion: objects and stripes still. Text contrast measured (lowest 5.5:1).
- Built by _build/gen.py from index.html (keeps CRLF); cut-out clean-up in _build/debrand.py, _build/pole.py and _build/export.py.

# Polish (final.html, from v-a), 2026-12-17
- Hero: clippers without the clear guard; on phones the stage is sized to the clippers, so the empty cream area above them is gone. "Old school cuts" and "in Orchard Park" now sit under BARBER in sentence case (no tracked labels above the heading); corner info in sentence case, no 01. The proof line reads exactly as the live page: "4.7★ from 75 reviews on BestProsInTown".
- Below the hero, one language: 40px (phones 20px) edges, flat cream and navy fields, hairlines instead of cards, big Alfa Slab headings, nearly square buttons without offset shadows, no fade-in on every section, no striped backgrounds.
- Services as three ruled columns (no icon, no colored tabs or dots). Build your cut: square chips, a flat ticket. Story: flat emblem panel, quote on a rule. Proof: ruled stats row, one big quote and one small. FAQ: ruled list with drawn plus marks. Contact: giant phone number, the shop on a rule, vCard link kept.
- Detector pass: the scrolling services strip is now one still line (a grid below 1280px). The drawn razor-and-comb emblem in the story (a made-up drawing, not the shop's logo) is replaced by the straight razor cut-out on flat navy.
