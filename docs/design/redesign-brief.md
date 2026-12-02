# Chronicle — redesign brief (for implementation)

Chronicle is an iPhone app that shows quotes ("clippings") collected from news articles. It has two screens: the **Quote** screen (one clipping at a time) and the **Filters** screen (contents by year). This brief covers a visual redesign of both, a new app icon, and a new **night mode**. No new features beyond night mode; data, navigation and behaviour otherwise stay as they are today.

Design source (canvas, for reference): https://claude.ai/code/artifact/7cd0373f-3b75-46a5-ae18-36d528184b07 — page "Quote screen", boards "1 – Paper (chosen) · day", "· night mode" and "Filters". The app icon is board "D" on the "App icon" page.

Stack is not specified here — implement in whatever the app already uses. Values below are in iOS points (pt), designed at 390 × 844.

---

## 1. Assets (in `assets/`)

| File | Use |
|---|---|
| `app-icon-1024.png` | App Store / asset-catalog icon. 1024×1024, opaque RGB, square corners (iOS applies the mask). |
| `app-icon-1024.svg` | Vector source of the same icon. |
| `quote-mark-day.svg` | Quote mark for the Quote screen, day colour (#A2352A). |
| `quote-mark-night.svg` | Same, night colour (#F5F2EA). |
| `quote-mark-template.svg` | Same in black, for use as a template / tintable image (preferred: tint it from the theme rather than shipping two colours). |

The quote mark is a custom shape (not a font glyph) — use the SVG, don't substitute a typographic “.

## 2. Fonts

- **Newsreader** (serif; Google Fonts, OFL) — weights 400, 500, plus 400 italic. Used for the wordmark, quote text, years, source name.
- **Inter** (sans; Google Fonts, OFL) — weights 500, 600. Used for small UI labels (year filter, dates, “Contents”, “Night mode”).

Bundle both in the app. Fall back to the system serif / system sans if loading fails.

## 3. Colour tokens

| Token | Day | Night | Used for |
|---|---|---|---|
| `ground` | `#F3EFE8` | `#111111` | Screen background |
| `ink` | `#1A1916` | `#F5F2EA` | Wordmark, lead sentence, years, source name, icons |
| `body` | `#4A463F` | `#BDB8AD` | Quote text after the lead sentence |
| `meta` | `#6B665C` | `#A8A397` | Dates, year filter, clipping counts, small labels |
| `faint` | `#A39E93` | `#6A665E` | Disabled rows (“Favourites — Coming soon”) |
| `rule` | `#1A1916` | `#2E2D2A` | Header and footer rules (1pt) |
| `hairline` | `#DCD5C8` | `#2E2D2A` | Divider above the Night mode row |
| `leader` | `#B9B2A5` | `#4A4842` | Dotted leaders on the Filters screen |
| `accent` | `#A2352A` | `#F5F2EA` | Quote mark, “Close”, new-clippings dot |
| `switchTrack` | `#CFC8BB` | `#F5F2EA` | Night mode switch track |
| `switchKnob` | `#FFFFFF` | `#111111` | Night mode switch knob |

All text pairs meet WCAG AA (4.5:1) against `ground`, except `faint`, which is intentionally low-contrast for a disabled item.

## 4. Quote screen

Layout, top to bottom. Horizontal padding 24pt. Respect safe areas (content starts below the status bar; bottom padding above the home indicator).

1. **Header** — row, baseline-aligned, 14pt padding below, then a 1pt `rule` line full width.
   - Left: “Chronicle”, Newsreader italic 26pt, `ink`, letter-spacing −0.2.
   - Right: the current year filter, e.g. “2026” + a small chevron-down (12pt, 1.5pt stroke), Inter 500 13pt, `meta`. Tap target ≥ 44pt. Tapping opens the Filters screen (replaces today's “Filter · 2026”).
2. **Quote** — 22pt below the header rule.
   - Quote mark image, 44 × 34pt, tinted `accent`, 16pt below it.
   - **Lead sentence**: the first sentence of the clipping, Newsreader 500, 27pt / 33pt line height, letter-spacing −0.3, `ink`, balanced wrapping if available. 14pt gap below.
   - **Rest of the clipping**: Newsreader 400, 18pt / 27pt, `body`.
   - Split rule: lead = text up to and including the first sentence terminator (`.`, `?`, `!`, optionally followed by a closing quote). If the clipping is a single sentence, show it all as the lead and omit the body paragraph. If the first sentence is very long (> ~140 characters), show the whole clipping as body (no lead) — judgement call, flag if unsure.
   - The quote area fills the space between header and footer and **scrolls** if the clipping is too long. (The current app clips long text; it must not.)
3. **Footer** — 1pt `rule` line, 14pt padding above content. Row, space-between, centred vertically.
   - Left (stacked, 2pt gap): source name as a link to the article (Newsreader italic 18pt, `ink`, underlined, 3pt underline offset); date below (Inter 12pt, `meta`, format “7 Apr 2026”).
   - Right: favourite heart, 24pt outline (1.6pt stroke, `ink`), 44pt tap target. Keep current favourite behaviour; filled state = same shape filled `ink`.
   - **Removed**: the publication logo circle, the share button, and any progress indicator.

## 5. Filters screen

Same header structure as the Quote screen, but the right-hand item is “Close” (Inter 500 13pt, `accent`) which returns to the Quote screen.

- **Contents list**, vertically centred in the remaining space:
  - Label “CONTENTS”: Inter 600 11pt, uppercase, letter-spacing 1.4, `meta`, 10pt below.
  - One row per year, ≥ 56pt tall, baseline-aligned: year (Newsreader 34pt, `ink`) · dotted leader filling the gap (1pt dotted, `leader`) · count in italic (“47 clippings”, Newsreader italic 17pt, `meta`) · optional 6pt dot in `accent` when the year has new clippings (as the current red dot). Tapping a row sets the year filter and returns to the Quote screen.
  - “Favourites … Coming soon” row, same layout, all in `faint`, not tappable (keep as today).
- **Night mode row** — deliberately low-key, pinned to the bottom: 1pt `hairline` divider, 12pt above; label “Night mode” (Inter 500 12pt, `meta`) on the left, a small switch on the right (track 36 × 22pt, radius 11, 2pt padding, 18pt knob; colours from the table). Tap target ≥ 44pt. Use a real switch control with an accessible label “Night mode”.

## 6. Night mode behaviour

- A single app-wide boolean setting, **off by default**, toggled only from the Filters screen.
- Persist it across launches (e.g. UserDefaults / local storage).
- When on, every screen uses the Night column of the token table. Switch the theme immediately when toggled, with a short cross-fade (~250ms, ease) on background and text colours; respect Reduce Motion (no animation).
- Status bar style follows the theme (dark content in day, light content in night).
- Not tied to the system Dark Mode setting. (Open question for the product owner: should it default to following the system? Not in scope unless confirmed.)

## 7. App icon

Replace the current icon with `app-icon-1024.png` (black `#111111` ground, cream `#F5F2EA` double quote mark). Generate any other sizes your toolchain needs from it. No transparency, no pre-rounded corners.

## 8. Acceptance checklist

- [ ] Quote screen matches section 4 in day and night; share button, progress bar and publication logo are gone.
- [ ] First sentence is rendered as the lead; the rest follows in the body style; long clippings scroll rather than clip.
- [ ] Year filter in the header opens Filters; Close and year rows return to the Quote screen.
- [ ] Filters screen matches section 5; new-clippings dot still appears where it does today.
- [ ] Night mode switch on Filters flips the whole app, persists after relaunch, defaults to off.
- [ ] All interactive elements have ≥ 44pt targets and accessibility labels (“Add to favourites”, “Night mode”, year filter).
- [ ] New app icon installed.
- [ ] Newsreader and Inter bundled and rendering.
