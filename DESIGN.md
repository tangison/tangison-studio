# The Tangison Studio — Design System (`DESIGN.md`)

Read this document before making any visual, layout, or motion change to `studio.tangison.com`. Every token below is defined in `src/app/globals.css` (`:root` and `@theme`) and mirrored in `src/lib/site.ts` (`DESIGN_TOKENS`). Keep colour inside photography and studio imagery — never in interface chrome.

---

## 1. Colour Tokens

Strict monochrome interface. Every section is either fully light (`--color-white`, `--color-surface`, `--color-surface-soft`) or fully ink (`--color-ink`). Zero gradients on UI surfaces. Zero intermediate dark shades.

| Token | Value | Contrast | Use |
| --- | --- | --- | --- |
| `--color-ink` | `#1E2124` | 16.0:1 on white (AAA) | Primary text on light, solid buttons, rules on light, full dark sections (Solutions, menu, footer, Case Studies) |
| `--color-white` | `#FFFFFF` | 16.0:1 on ink (AAA) | Main page background, primary text on ink, inverted buttons on ink |
| `--color-surface` | `#F3F3F3` | — | Secondary panels, secondary buttons, hover fills on light |
| `--color-surface-soft` | `#F9F9F9` | — | Quiet cards, recessed editorial bands, form surfaces |
| `--color-border` | `#E5E5E5` | — | Soft hairline dividers and input borders on light |
| `--color-muted` | `#636363` | 6.0:1 on white / 5.4:1 on surface (AA) | Secondary text, metadata, captions, breadcrumbs on light |
| `--color-muted-on-ink` | `#9B9B9B` | 5.6:1 on ink (AA) | Secondary text, metadata, captions, footer links on ink |
| `--color-border-on-ink` | `color-mix(in srgb, var(--color-white) 16%, transparent)` | — | Hairline dividers on full `--color-ink` sections (no extra dark hex) |

### Rules for Ink
- Never use `#141413`, `#1B1A18`, `#140700`, `#1d1d1d`, `#f8f8f7`, teal accents (`#0f766e`), or any un-tokenised hex in UI components.
- Alternate bands cleanly between `--color-white` (or `--color-surface-soft`) and full `--color-ink`.
- Header, full-screen navigation menu, Solutions page, and footer use `--color-ink` where dark is called for; scrolled header uses `--color-white` with a `1px` `--color-border` bottom rule.
- Colour belongs inside editorial plates, film frames, client logos, and photography.

---

## 2. Typography Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--font-family-display` | `var(--font-radley), Georgia, serif` | Headings `h1`–`h3`, editorial titles (always weight `400`) |
| `--font-family-sans` | `var(--font-jakarta), ui-sans-serif, system-ui, -apple-system, sans-serif` | Body copy, navigation, buttons, labels |
| `--font-family-mono` | `var(--font-mono-code), ui-monospace, SFMono-Regular, monospace` | Coordinates, numeric indices, technical specs |

### Type Scale
| Token | Value | Use |
| --- | --- | --- |
| `--text-display-xl` | `clamp(2.75rem, 6vw, 4.75rem)` | Hero & editorial cover titles |
| `--text-display-lg` | `clamp(2.25rem, 4.5vw, 3.75rem)` | Page `h1` titles (Solutions, Contact, Insights, About) |
| `--text-display-md` | `clamp(1.75rem, 3vw, 2.5rem)` | Section `h2` headings |
| `--text-display-sm` | `clamp(1.375rem, 2vw, 1.75rem)` | Entry titles, feature rows |
| `--text-body-lg` | `1.125rem` (18px) | Lead paragraphs and intros |
| `--text-body` | `1rem` (16px) | Standard body prose |
| `--text-body-sm` | `0.875rem` (14px) | Secondary descriptions, table cells, buttons |
| `--text-caption` | `0.75rem` (12px) | Labels, metadata, breadcrumbs |
| `--text-micro` | `0.6875rem` (11px) | Mono index tags, timestamps |

### Weights, Line Heights & Tracking
| Token | Value | Use |
| --- | --- | --- |
| `--weight-light` | `300` | Default body prose (`Plus Jakarta Sans`) |
| `--weight-regular` | `400` | All display headings (`Radley`, `font-synthesis-weight: none`) |
| `--weight-medium` | `500` | Buttons, row titles, nav links, form labels |
| `--weight-semibold` | `600` | Rare inline emphasis only |
| `--leading-display` | `1.04` | Hero & page `h1` |
| `--leading-heading` | `1.15` | Section headings `h2`–`h3` |
| `--leading-snug` | `1.35` | Card titles, compact rows |
| `--leading-body` | `1.6` | Body paragraphs |
| `--leading-tight` | `1.2` | Buttons and labels |
| `--tracking-display` | `-0.025em` | Display serif headings |
| `--tracking-heading` | `-0.02em` | Sub-headings |
| `--tracking-body` | `0em` | Standard prose |
| `--tracking-label` | `0.08em` | Uppercase metadata labels |
| `--tracking-wide` | `0.14em` | Wordmark and section kickers |

---

## 3. Spacing, Grid, Borders & Corners

### Spacing Scale
`--space-1` (0.25rem), `--space-2` (0.5rem), `--space-3` (0.75rem), `--space-4` (1rem), `--space-5` (1.25rem), `--space-6` (1.5rem), `--space-8` (2rem), `--space-10` (2.5rem), `--space-12` (3rem), `--space-16` (4rem), `--space-20` (5rem), `--space-24` (6rem).
- `--space-section-y`: `clamp(4rem, 7vw, 6.5rem)` vertical section padding.
- `--space-page-x`: `clamp(1rem, 4vw, 3rem)` horizontal page gutter.
- `--space-header-offset`: `6.5rem` top clearance beneath fixed header.

### Grid & Container Widths
- `--container-max`: `72.5rem` (`1160px`) standard content container.
- `--container-wide`: `80rem` (`1280px`) hero / gallery / wide photographic frame.
- `--container-prose`: `48rem` (`768px`) long-form reading measure.
- `--container-narrow`: `40rem` (`640px`) intro copy measure.
- `--grid-gap`: `1.5rem` / `--grid-gap-lg`: `2.5rem`.

### Borders & Radii
- `--border-width`: `1px`.
- `--border-rule`: `1px solid var(--color-border)` (light sections).
- `--border-rule-ink`: `1px solid var(--color-border-on-ink)` (ink sections).
- `--radius-none`: `0px` (editorial plates, film frame, full-bleed rows).
- `--radius-xs`: `2px` | `--radius-sm`: `4px` | `--radius-md`: `8px` | `--radius-lg`: `12px`.
- `--radius-pill`: `9999px` (buttons only).

### Image Aspect Ratios
| Token | Ratio | Use |
| --- | --- | --- |
| `--ratio-film` | `16 / 9` | Hero showreel video & poster |
| `--ratio-wide` | `21 / 9` | Contact wide studio photograph |
| `--ratio-editorial` | `16 / 10` | Insights feature entry plates & article heroes |
| `--ratio-card` | `4 / 3` | Case study previews & leadership portraits |
| `--ratio-portrait` | `4 / 5` | Featured tall masonry card (Truly Tours Namibia) |
| `--ratio-square` | `1 / 1` | Social templates & compact thumbnails |

### Breakpoints
`--bp-sm`: `640px` | `--bp-md`: `768px` | `--bp-lg`: `1024px` | `--bp-xl`: `1280px` | `--bp-2xl`: `1536px`.

---

## 4. Motion Rules

- **Primary curve**: `--ease-studio: cubic-bezier(0.19, 1, 0.22, 1)` (exponential settle, zero bounce). Exported to Framer Motion as `STUDIO_EASE = [0.19, 1, 0.22, 1]` in `src/components/MotionReveal.tsx`.
- **Durations**: `--duration-fast` (`180ms`, buttons/toggles), `--duration-base` (`320ms`, hovers/links/accordions), `--duration-slow` (`600ms`, reveals/drawers), `--duration-reveal` (`720ms`, section entrances).
- **Stagger**: `--stagger-step` (`70ms`) between sequential list items.
- **Reduced motion**: Under `prefers-reduced-motion: reduce`, smooth scroll, transform scaling, keyframe animations, and hero video autoplay are disabled; the hero falls back to its optimized WebP poster.
- **Hover gating**: All pointer-hover effects sit inside `@media (hover: hover) and (pointer: fine)` to prevent sticky hovers on touch devices.

---

## 5. Components & States

### Buttons (`--btn-min-h: 44px`)
- **Primary on light**: `bg-ink text-white rounded-full px-6 py-3` — Hover: `opacity: 0.88` — Active: `scale(0.98)` — Focus: `2px solid var(--color-ink)` with `2px` offset — Disabled: `opacity: 0.5`.
- **Primary on ink**: `bg-white text-ink rounded-full px-6 py-3` — Hover: `opacity: 0.88` — Focus: `2px solid var(--color-white)`.
- **Secondary on light**: `bg-surface text-ink border border-border rounded-full px-6 py-3` — Hover: `bg-border`.
- **Secondary on ink**: `bg-transparent text-white border border-white/25 rounded-full px-6 py-3` — Hover: `border-white`.
- **Text / Row link**: Inline underline or trailing `CollinsArrow`, subtle sibling dim (`opacity: 0.48`) on fine pointer hover.

### Header & Navigation Menu
- **Top of page**: Transparent or solid `--color-ink` when hero film sits underneath; logo and menu trigger in crisp `--color-white` (or `--color-ink` on light inner pages).
- **Scrolled**: Solid `--color-white` with `border-b border-border` and `--color-ink` text/controls.
- **Full-screen Menu**: Full `--color-ink` background, large `Radley` links separated by hairline `border-white/15` rules, zero gradients.

### Forms & Inputs
- Minimum height `44px`, `bg-surface-soft`, `border border-border`, `text-ink`, `placeholder:text-muted`, radius `--radius-sm` or `--radius-md`.
- Focus: `border-ink` with visible outline.
- Error state: crisp inline text with clear label and `aria-invalid` + `aria-describedby` (monochrome ink weight/border distinction, no neon fills).

### Cards & Media Frames
- Sharp editorial framing (`rounded-none` or `rounded-md`), zero drop shadows, zero gradient text scrims over photos.
- Always render titles, client names, and metadata **below** the image on solid `--color-white`, `--color-surface-soft`, or `--color-ink`.

### Dividers & Rosters
- `1px` rules (`border-border` on light, `border-white/15` on ink). Used for capability lists, 31-client roster, Solutions rows, Insights entries, FAQ accordions, and footer columns.

### Dialogs (Search, Cookie Preferences, Legal Hub)
- Solid `--color-ink` (footer modals) or `--color-white` (search overlay) with `1px` hairline border. Escape key closes and restores focus.

---

## 6. Page Patterns

| Route | Surface | Pattern |
| --- | --- | --- |
| `/` (Home) | White + Ink | Single looping hero film (`public/media/tangison-film.webm` / `.mp4`) with poster and Play/Pause toggle; minimal 10-logo client strip; capabilities row list; full-ink case studies carousel (Truly Tours Namibia first); minimal 31-client hairline roster; full-ink insights preview; full-ink footer. |
| `/programs` (Solutions) | **Full `--color-ink`** | Palantir-style monochrome index: large `Radley` title, compact search, **one row per item** (`name` · `one line` · `Learn more →`) separated by thin `border-white/15` dividers, followed by pricing tiers and FAQ on ink. |
| `/contact` (Contact) | Light (`--color-white`) | Large `Radley` title, **wide editorial photograph** (`--ratio-wide`), **“Ways to reach us” in two columns** (Project brief / Direct WhatsApp & Email), then **Locations** (`Windhoek West, Namibia`, coordinates, hours), followed by the scoped brief form. |
| `/insights` (Insights) | Light (`--color-white`) | Large `Radley` title with short intro, then **big image-led entries separated by thin dividers** (`border-border`) with category, date, title, single-line summary, and read link. |
| `/case-studies` (Work) | Full `--color-ink` | Masonry editorial gallery using styled studio collage plates and film stills (zero raw website screenshots). Truly Tours Namibia pinned first in `4/5` portrait framing. |
| `/case-studies/[slug]` | White + Ink | Editorial hero plate on solid background, crisp facts bar, visual direction diptych (secondary plate + 3-swatch colour study derived from artwork), and related studies. |
| `/about` (About) | Light (`--color-white`) | Minimal statement, studio photograph, three concise operating principles, tight 3-principal grid (name, role, entity, one line), joint venture partners, and open roles. |

---

## 7. Do / Don't

**Do**
- Reference `var(--color-*)` tokens or `@theme` utility classes (`bg-ink`, `text-ink`, `bg-white`, `bg-surface`, `bg-surface-soft`, `border-border`, `text-muted`, `text-muted-on-ink`).
- Keep UI chrome completely monochrome and let archival studio plates and client imagery supply all colour.
- Place captions and titles below imagery on solid ground.
- Keep copy tight: one-line row descriptions, minimal client roster, crisp staff bios.
- Use `cubic-bezier(0.19, 1, 0.22, 1)` for every transition and reveal.
- Keep every interactive control at least `44px` tall with keyboard focus visibility.

**Don't**
- Don't add hard-coded hex values, `rgb()`/`rgba()`/`hsl()` literals, or teal/espresso/amber UI accents.
- Don't use gradients (`bg-gradient-*`) on buttons, cards, overlays, or section backgrounds.
- Don't invent intermediate dark surfaces (`#141413`, `#1B1A18`, `#1d1d1d`, `#0e3c38`).
- Don't lay white text over colourful photos using gradient scrims when a solid surface below the frame is cleaner.
- Don't introduce `Inter`, `Grotesk`, or `DM Sans`, or apply emojis / marketing filler in captions.
