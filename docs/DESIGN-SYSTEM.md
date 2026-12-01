# Design system: "Financial Clarity"

Internal document. Tokens live in `src/app/globals.css` (`@theme`).

## Principles
- **Clarity over decoration.** Big type and generous space; one idea per section.
- **Warm, not cold.** Ivory instead of white, and an editorial serif for emphasis.
- **Premium but approachable.** No luxury cues that suggest high fees.
- **Every section composed differently.** The rhythm alternates: light, image-led, dark, warm, light, navy, light, image-led, dark.

## Colour

The brand anchor is the existing logo navy. The suggested teal was dropped because it competed with the logo.

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `ink` | #0B1426 | Dark sections, body text | 17.4:1 on ivory |
| `navy` | #001E67 | Logo, primary buttons, serif accents | 14.5:1 on ivory |
| `ivory` | #F7F6F2 | Page background | n/a |
| `paper` | #FFFFFF | Alternate light background, cards | n/a |
| `sand` | #EFEADF | Warm alternate (insurance, notes) | n/a |
| `champagne` | #C5AB78 | Accents **on dark only** | 8.6:1 on ink |
| `champagne-ink` | #7D6334 | Eyebrows and numerals on light | ≈4.9:1 on ivory |
| `slate` | #59636D | Secondary text on light | ≈5.9:1 on ivory |
| `mist` | #AAB3C2 | Secondary text on dark | ≈8.3:1 on ink |
| `line` / `line-dark` | #E3DFD5 / #253049 | Hairlines | Decorative |

## Typography
- **Display and headings:** Manrope 600, tracking −0.03 to −0.035em, line-height 0.98–1.04. Fluid sizes via `clamp()`.
- **Editorial accent:** Instrument Serif italic, for the second clause of a heading ("Made simple.", "Without the stress."). Never used for body text.
- **Body:** Inter, 16–20px, line-height 1.6.
- **Eyebrow:** Inter 600, 12px, uppercase, tracking 0.18em.

All fonts are self-hosted via `next/font` with `display: swap`.

## Layout and spacing
- Container: max 88rem; gutter 20px (mobile), 40px (tablet), 64px (desktop).
- Section padding: 80px mobile, 112px tablet, 144px desktop.
- 12-column asymmetric grids: 7/5 hero, 7+5/5 bento, 5/7 sticky splits, full-bleed 50/50 for insurance and location.
- Radius: 6, 10 and 14px. Pill shapes only for buttons and chips.

## Components
- `.btn-primary` (navy), `.btn-light` (white on dark), `.btn-ghost` (outline in the current colour). Minimum height 48px.
- **Hairline lists:** numbered editorial rows instead of boxed cards.
- **Image tiles:** full-bleed photo, bottom gradient, title and lede, circular arrow.
- **Accordion:** native `<details>/<summary>`, keyboard-accessible with no JavaScript.
- **Booking:** radio cards (native radios, visually styled), date chips, time grid, and a dark summary rail.

## Motion
- CSS-only. The hero fades up on load. Sections reveal on scroll through `animation-timeline: view()` as a progressive enhancement; unsupported browsers show content immediately.
- `prefers-reduced-motion: reduce` disables all reveals, smooth scrolling and skeleton shimmer.

## Photography
- **Subjects:** real-life moments (households, small shops, students, Ottawa landmarks). No handshakes and no fake "team" shots.
- **One consistent grade:** slightly desaturated with a warm lift.
- **No reuse:** each photo appears exactly once. Stock people are never presented as staff or clients.
- Replace with authorized Feroza office and team photography when supplied.
