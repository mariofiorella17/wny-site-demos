# Hero test (HERO-1): what changed and why
- First screen is now one deep base color (#163A2B, Village's darkest green) from header to hero bottom, with a full-height hero (about 100svh) and a huge Saira Condensed headline, "Collision repair in Hamburg.", so the trade and town read in under 3 seconds.
- Behind it, a stock mood photo (polishing a dark car, Unsplash, see images/PHOTO-CREDITS.txt; not Village's shop or staff) is mirrored, cropped and shaded in the base color. The top fifth of the picture is always cut off so the shirt logo never shows, and every text sits at 4.5:1 or better.
- Interactive layer in CSS and plain JS: the photo drifts with the mouse, the headline drifts slightly the other way, and a light streak glides across the paint. On phones, touch and scroll move and zoom it. Reduced motion shows it still, and nothing depends on JS.
- Call (solid) and Request an estimate (outlined) are both in the yellow accent and visible without scrolling at 375px. Phones load the 800px photo (70 KB) and wide screens the 1800px one, each preloaded only where shown.
- Everything below the hero is unchanged: the strip, sections, Call + Quote bar, form quote and Google figures. The old animated door drawing was removed.
- Palette: Garage green and yellow (#163A2B, #1F4D3A, #F2B705 call, page #F7F3E8).

# Hero v2 test (v-a, v-b, v-c), 2026-12-16
- Object: a white scale-model sedan cut out from an Unsplash photo (see images/PHOTO-CREDITS.txt). Mood only, not the shop's work. Its two rims are separate layers, so the wheels roll whenever the car moves.
- v-a: green #163A2B, giant yellow HAMBURG edge to edge, car over its lower half; car drifts with the pointer and rises on scroll; tiny labels in the corners.
- v-b: cream #F7F3E8, flat green disc with the car across it, small numbered services and address in the corners, small headline at the left; car follows the pointer (scroll on phones).
- v-c: yellow #F2B705, giant green 4258 (the street number) with a road line; the car rolls in and parks, then drives on as you scroll.
- Built by _build/gen.py from index.html; everything below the hero is unchanged. Reduced motion: car still and parked.
