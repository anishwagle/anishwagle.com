---
name: Wagle D. Anish
description: Five-colour cotton prayer flags on a string over the real Mardi Himal sky; the story is hung, chapter by chapter, as woven cloth between open-air nights.
colors:
  flag-blue: "#2c4c86"
  flag-white: "#e6e3d9"
  flag-red: "#a2403a"
  flag-green: "#2f654a"
  flag-yellow: "#d6ac42"
  print-ink: "#141414"
  sky-ink: "#ffffff"
  sky-fallback: "#17409f"
  dusk-night: "#07122e"
  mask-black: "#000000"
  soft-on-dark: "rgba(255, 255, 255, .82)"
  soft-on-light: "rgba(20, 20, 20, .74)"
  rule-on-dark: "rgba(255, 255, 255, .75)"
  cord-on-sky: "rgba(255, 255, 255, .9)"
  scrim-sky-foot: "rgba(8, 20, 50, .78)"
  scrim-night-strong: "rgba(5, 12, 30, .8)"
  scrim-night-mid: "rgba(5, 12, 30, .45)"
  scrim-night-mobile: "rgba(5, 12, 30, .5)"
  scrim-night-clear: "rgba(5, 12, 30, 0)"
  scrim-sky-clear: "rgba(8, 20, 50, 0)"
  halo-night-strong: "rgba(5, 12, 30, .7)"
  halo-night: "rgba(5, 12, 30, .6)"
  shade-sky: "rgba(8, 20, 50, .35)"
  shade-sky-deep: "rgba(8, 20, 50, .5)"
  shade-print-night: "rgba(5, 10, 30, .6)"
  shade-print-night-deep: "rgba(5, 10, 30, .65)"
  shade-print-cloth: "rgba(40, 30, 0, .45)"
  shade-print-grass: "rgba(0, 20, 10, .7)"
  flagcloth-blue: "#3a5fa8"
  flagcloth-white: "#ecebe4"
  flagcloth-red: "#b0463d"
  flagcloth-green: "#367556"
  flagcloth-yellow: "#dcb24a"
  string-cord: "#f2efe8"
typography:
  display-hero:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(104px, 14.5vw, 240px)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.005em"
  display-d:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(160px, 26vw, 420px)"
    fontWeight: 400
    lineHeight: 0.78
  display-motto:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(64px, 10vw, 168px)"
    fontWeight: 400
    lineHeight: 0.84
  headline-chapter:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(52px, 7.4vw, 120px)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0.005em"
  headline-titles:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(44px, 6vw, 100px)"
    fontWeight: 400
    lineHeight: 0.9
  headline-titles-mobile:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "46px"
    fontWeight: 400
    lineHeight: 0.9
  title-port:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(40px, 6vw, 100px)"
    fontWeight: 400
    lineHeight: 0.9
  title-closing:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(40px, 5.4vw, 88px)"
    fontWeight: 400
    lineHeight: 0.95
  title-item:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(32px, 3.4vw, 56px)"
    fontWeight: 400
    lineHeight: 0.95
  spoken-lead:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(28px, 2.6vw, 42px)"
    fontWeight: 400
    lineHeight: 1.2
  spoken-lead-large:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(30px, 3vw, 48px)"
    fontWeight: 400
    lineHeight: 1.2
  spoken-motto:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(30px, 3.4vw, 56px)"
    fontWeight: 400
    lineHeight: 0.9
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "clamp(17px, .55vw + 14px, 21px)"
    fontWeight: 400
    lineHeight: 1.55
  body-big:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1.2em"
    fontWeight: 500
    lineHeight: 1.4
  body-aside:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: ".88em"
    fontWeight: 400
    lineHeight: 1.55
  label-link:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontWeight: 600
  label-footer:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
  label-credit:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
rounded:
  peg: "2px"
spacing:
  page: "clamp(20px, 5vw, 80px)"
  chapter: "clamp(110px, 20vh, 220px)"
  hem: "14px"
  column-gap: "6vw"
  pile-gap: "8px"
  pile-gap-mobile: "5px"
components:
  print-mat:
    backgroundColor: "{colors.flag-white}"
    padding: "7px"
  print-mat-pile:
    backgroundColor: "{colors.sky-ink}"
    padding: "5px"
  cloth-yellow:
    backgroundColor: "{colors.flag-yellow}"
    textColor: "{colors.print-ink}"
    padding: "{spacing.chapter}"
  cloth-white:
    backgroundColor: "{colors.flag-white}"
    textColor: "{colors.print-ink}"
    padding: "{spacing.chapter}"
  cloth-green:
    backgroundColor: "{colors.flag-green}"
    textColor: "{colors.sky-ink}"
    padding: "{spacing.chapter}"
  cloth-red:
    backgroundColor: "{colors.flag-red}"
    textColor: "{colors.sky-ink}"
    padding: "{spacing.chapter}"
  cloth-blue:
    backgroundColor: "{colors.flag-blue}"
    textColor: "{colors.sky-ink}"
    padding: "{spacing.chapter}"
  port-row:
    textColor: "{colors.sky-ink}"
    typography: "{typography.title-port}"
    padding: "4.5vh 0"
  skip-link:
    backgroundColor: "{colors.flag-white}"
    textColor: "{colors.print-ink}"
    padding: "10px 16px"
---

# Design System: Wagle D. Anish

## Overview

**Creative North Star: "The String on the Pass"**

This is one long page told under the real Mardi Himal sky. A fixed photograph of the pass sits behind everything. A transparent WebGL string of five-colour cotton prayer flags crosses it and runs past both screen edges, and a navy night settles over the photo as the reader scrolls. The story alternates between two kinds of chapter. In open-air chapters the words stand directly on the sky, behind a night scrim. Cloth chapters are full-width panels of woven cotton, one flag colour each, hung with a frayed top hem.

The type is carved and spoken. League Gothic does the carving (uppercase heads, the name, the motto) and also speaks the long sentence-case lines. Public Sans carries the reading text. Photographs are treated as physical prints: matted in white, slightly tilted and casting soft shadows, either hung on a cord or dropped in a loose pile. Nothing is rounded, glassy or floating in a card.

**Key Characteristics:**
- A real photo sky (the pass, the clouds) is the open-air ground. A navy night overlay deepens with scroll (dusk goes 0 to .58 to .78).
- The five flag colours fill whole chapter grounds. They are never scattered as small accents over one surface.
- Every cloth chapter has a woven cotton texture (two feTurbulence thread layers) and a frayed hem.
- League Gothic is used at 400 only; Public Sans at 400, 500 and 600 only.
- Prints have white mats and a tilt of about 2deg. Depth comes from soft, low, tinted shadows.

## Colors

The palette is the five prayer-flag colours over a navy night. Print ink and white mats are the only neutrals.

### Primary
- **Flag Blue** (flag-blue): the page ground behind everything (the html background) and the final links chapter.
- **Flag Yellow** (flag-yellow): the D in the name, the yellow D chapter, the second half of the closing line, and the focus ring.
- **Flag Red** (flag-red): the Where I stand chapter, and the big D printed on yellow cloth.
- **Flag Green** (flag-green): the How I mean to spend it chapter, under the print pile.
- **Flag White** (flag-white): the quit chapter's cloth, print mats and the skip link.

### Secondary
- **Flag Cloth tones** (flagcloth-blue/white/red/green/yellow, string-cord): the slightly brighter printed-cotton colours of the WebGL flags, plus the cord colour. They are defined in main.js and belong to the string only. Chapter grounds use the flag-* set.

### Neutral
- **Print Ink** (print-ink): text on white and yellow cloth, the black peg on the hung portrait, and the woodblock marks on the flags.
- **Sky Ink** (sky-ink): all text on the sky and on dark cloth. Also the 5px mats in the print pile and the mats on prints that sit on light cloth.
- **Soft On Dark / Soft On Light**: secondary lines (asides, the footer, descriptions) on dark and light grounds.
- **Rule On Dark**: the 1.5px hairlines between list items and between link rows. **Cord On Sky**: the hung portrait's cord.
- **Sky Fallback** (sky-fallback): the colour shown under the pass photo while it loads. **Dusk Night** (dusk-night): the full-sky overlay. Its opacity is the `--dusk` variable.
- **Mask Black** (mask-black): used only inside CSS masks (the hem, backdrop fades). It is never painted.

### Scrims and shadows (named roles)
- **Sky foot scrim** (scrim-sky-foot, fading to scrim-sky-clear at 42%): darkens the base of the pass photo under the name.
- **Night scrim** (scrim-night-strong, scrim-night-mid, fading to scrim-night-clear): runs bottom-up behind the short titles gap and left-to-right behind the motto. Under 760px, scrim-night-mobile is a flat scrim behind the motto.
- **Night halo** (halo-night, halo-night-strong): soft text-shadows that lift reading text off the photo.
- **Sky shade** (shade-sky, shade-sky-deep): the name's drop-shadow, the heading glows and the hung portrait's shadow.
- **Print shadows**, each tinted to its ground: shade-print-night(-deep) on the sky, shade-print-cloth on yellow and white cloth, shade-print-grass in the green pile.

### Named Rules
**The One Flag Per Chapter Rule.** A cloth chapter is a single flag colour, edge to edge. Flag colours never mix inside one chapter. The only exceptions are the red D on yellow and the yellow line on green.

**The Tinted Shadow Rule.** Shadows are never neutral grey. They are navy on the sky, olive-brown on light cloth and deep green in the green pile.

## Typography

**Display Font:** League Gothic 400 (with Arial Narrow, sans-serif)
**Body Font:** Public Sans 400/500/600 (with system-ui, sans-serif)

**Character:** A condensed, carved woodblock face paired with a plain civic sans. The carving shouts; the sans explains.

### Hierarchy
- **Display** (400; hero clamp(104px, 14.5vw, 240px) / 1; the D clamp(160px, 26vw, 420px) / .78; motto clamp(64px, 10vw, 168px) / .84): uppercase, each used once.
- **Headline** (400; chapter heads clamp(52px, 7.4vw, 120px) / .9): uppercase, with text-wrap balance.
- **Title** (400; link names clamp(40px, 6vw, 100px) / .9; closing line clamp(40px, 5.4vw, 88px) / .95; list items clamp(32px, 3.4vw, 56px) / .95): uppercase.
- **Spoken lines** (League Gothic 400; clamp(28px, 2.6vw, 42px) / 1.2 and clamp(30px, 3vw, 48px) / 1.2; motto lead clamp(30px, 3.4vw, 56px)): sentence case, max 28ch.
- **Body** (Public Sans 400, clamp(17px, .55vw + 14px, 21px) / 1.55): measures run from 30rem to 62ch. The lead paragraph is 500 at 1.2em / 1.4, asides are .88em, and the hero line is 500.
- **Label** (Public Sans 600 for link URLs; 400 at 15px for the footer).

### Named Rules
**The Carved And Spoken Rule.** League Gothic is uppercase when it names something and sentence case when it says something. Public Sans is never set in uppercase.

## Layout

The page is a single column of full-viewport chapters, with page padding (spacing.page) on both sides. The hero is 100svh; the titles gap after it is 55svh, with one line at its bottom-left. Sky chapters pad vertically by spacing.chapter. The motto chapter is 100svh, with the motto capped at 6.2em wide so it ends left of his figure. Chapters that pair text with a print use a grid with a 6vw gap (7fr / 4fr for the D, 6fr / 5fr for quitting), and the print stays sticky beside the text; the list chapter uses 1fr / 1.25fr. The name hangs right-aligned, and reading blocks sit on the left. The print pile is a dense 14-column grid with 4.6vw rows (6 columns and 15vw rows under 760px). Each print is offset and rotated by its own variables. There is one breakpoint, 760px. Below it, all grids collapse to one column and prints shrink to 72-74% width, aligned right.

## Elevation & Depth

Depth here is atmospheric and physical, not UI elevation. There are three planes. At the back is the fixed photo sky with its dusk overlay (z 0). Next is the flag string canvas (z 0), which fades out by the D chapter. In front is the story (z 1-2), where each cloth chapter overlaps the one before it by the 14px hem. Only prints and type are lifted.

### Shadow Vocabulary
- **Hung print** (`box-shadow: 0 24px 40px -12px` shade-sky-deep): the hero portrait.
- **Print on sky** (`0 24px 40px -16px` shade-print-night; `0 30px 50px -18px` shade-print-night-deep): framed prints in open-air settings.
- **Print on light cloth** (`0 30px 50px -18px` shade-print-cloth).
- **Pile print** (`0 18px 34px -14px` shade-print-grass).
- **Carved name** (`filter: drop-shadow(0 8px 30px` shade-sky`)`); **heading glow** (`text-shadow: 0 6px 40px` shade-sky); **reading halo** (`0 1px 16-18px` halo-night / halo-night-strong). Text-shadows are removed on white and yellow cloth.

### Named Rules
**The Prints Only Rule.** Only photographs cast box-shadows. Text gets a soft halo on the sky and none on cloth.

## Shapes

Everything is square. Prints have square white mats (7px; 5px in the pile; 3px in the pile on mobile) and tilt between about -4deg and 4deg. The only radius is the 2px peg on the hung portrait. Cloth chapters have a frayed, zig-zag top hem (a 120 x 16px SVG mask tile). Full-bleed photos fade in and out through vertical gradient masks. Lists and link rows are separated by 1.5px rule-on-dark hairlines.

## Components

### Cloth chapter
- A woven texture (`--weave`, 240px tile) over one flag colour, with a frayed hem, pulled up 14px over the previous chapter. White and yellow cloth switch text to print ink and soft-on-light. Their prints switch to pure white mats and take the cloth shadow.

### Hung portrait
- A 7px flag-white mat, rotated 2.5deg from the top. Above it are a 1.5px cord-on-sky line and a 14 x 22px print-ink peg with a 2px radius.

### Print pile
- 36 white-matted prints in a dense grid. Each print has its own span, rotation, offset, z-index and scroll speed (data-speed parallax). A hovered print rises to z 9.

### Introduction and company tree (ports)
- The last section opens with a full introduction: two tilted white-bordered prints (founder, maker) beside a carved greeting, title chips (the Founder and CEO chip filled flag-white with blue text, the rest outlined) and a short soft-on-dark paragraph. Below it, Wagle Universal Solutions is the parent row; client work, Prayogsala, AstroEngine and Seal Social hang off one vertical hairline in a two-column grid (one column on phones).
- Link rows sit between hairlines. Each row holds a carved name, a soft-on-dark description and a 600-weight URL with an SVG-mask arrow. On hover or focus, the name moves .12em right and the arrow 3px up and right, over .5s on `cubic-bezier(.16, 1, .3, 1)`.

### Focus and skip
- Focus ring: a 3px flag-yellow outline with a 4px offset, everywhere. Skip link: a flag-white block with print-ink 600 text, hidden above the viewport until focused.

## Do's and Don'ts

### Do:
- **Do** give each new chapter one flag colour as its whole ground, with the weave and the frayed hem.
- **Do** put words that stand on the photo behind the night scrim, with a night halo.
- **Do** mat every photograph in white and tilt it slightly, and tint its shadow to the ground it sits on.
- **Do** keep reduced-motion parity. Without motion, the string stays on the pass and the sky is dimmed from the start.

### Don't:
- **Don't** use rounded corners, cards or glass panels. The only radius is the 2px peg.
- **Don't** introduce a sixth hue or grey shadows.
- **Don't** set Public Sans in uppercase or use League Gothic at any weight but 400.
