# Social Media Research Brief: Anthropic Editorial Style Adapted for The Tangison Studio

Date: 2026-12-18  
Studio: The Tangison Studio (`studio.tangison.com`) — Windhoek, Namibia  
Joint Venture: Tangison Technologies × Oryx Polytechnic Institute

## 1. Key Findings from Anthropic's Social Media Identity

1. **Restrained Editorial Palette (Zero Tech Neon)**
   - Anthropic avoids saturated cyan/magenta gradients and busy SaaS tropes, anchoring feeds on **warm paper neutrals**, **deep charcoal**, and **one disciplined accent**.
   - **Tangison Adaptation (Strictly Our Brand Tokens):**
     - Canvas Light: Warm Paper `#f8f8f7`
     - Canvas Dark: Espresso Ink `#140700`
     - Primary Accent: Studio Teal `#0f766e` (5.15:1 contrast on Paper, 5.4:1 with white text — WCAG AA)
     - Secondary Neutral: Muted Ink `#5e5855` (6.58:1 contrast on Paper)
     - Hairline Divider: Stone Rule `#d0d0c8`

2. **Editorial Serif + Clean Geometric Sans Pairing**
   - Anthropic pairs an authoritative editorial serif with a calm geometric sans-serif to read like a monograph or research journal rather than an ad.
   - **Tangison Adaptation (Strictly Our Installed Fonts):**
     - Display Headlines: **Radley** (`--font-radley`, weight 400, tight tracking `-0.025em`, unbolded)
     - Body & Supporting Copy: **Plus Jakarta Sans** (`--font-jakarta`, weights 300–500, generous line-height)
     - Index / Spec / Domain Markers: **JetBrains Mono** (`--font-mono-code`, tabular figures)

3. **Carousel & Slide Rhythm (LinkedIn PDF & Instagram 4:5)**
   - Alternates **high-contrast dark and light slides** (`#140700` → `#f8f8f7` → `#0f766e` accent slide → `#f8f8f7` → `#140700` close) to sustain swipe completion.
   - One thesis per slide, generous outer margins (10–12% canvas width), strictly **left-aligned** typography, hairline horizontal rules instead of boxy shadows.
   - Real studio photography and live client builds anchor proof slides instead of generic stock art.

4. **Copywriting Tone & Structure**
   - **Voice:** Calm, thoughtful, specific, builder-first. No hype words ("revolutionary", "game-changer", "unlock", "supercharge").
   - **LinkedIn:** Strong single-line hook before the ~210-character fold, short 1–2 sentence paragraphs, real Windhoek/Namibia engineering lessons, honest trade-offs, direct question/CTA, and 3–5 focused hashtags.
   - **X (Twitter):** Crisp `1/🧵` threads under 280 chars per post, concrete evidence and architecture notes, max 2 hashtags per tweet.
   - **Instagram / LinkedIn Carousel:** 5–7 slides with 1 sharp headline + 1–2 sentence explanation per slide, closing with `studio.tangison.com`.

## 2. Existing Real Studio & Client Assets Available

From `/public/images/studio/`:
- `oryx_studio_showreel_1796483711978.webp`
- `oryx_institute_plate_1796483713387.webp`
- `ai_mind_blueprint_1796483716443.webp`
- `intelligence_compute_collage_1796483712439.webp`
- `namibia_horizon_collage_1796483716578.webp`
- `studio_naming_collage_1796483716819.webp`
- `times_studio_tourism_magazine.webp`
- `desert_lodge_monograph_1796560411038.webp`
- `namibian_architecture_staff_1796560410333.webp`
- `skeleton_coast_shipwreck_1796560411236.webp`

From `/public/work/` (29 verified live client sites across Namibia, including 12 featured case studies):
- Smart H2O, Big Brother Guesthouse, C4 Restaurant & Bar, Mundesha, Kalinasho, C4 Student Stay, Mendozer Investments, Weca Offroad, Oryx Institute, Hola Credit, God's Hope Children Kitchen, Truly Tours Namibia, and 17 additional live client builds.

## 3. Campaign Architecture (6 Flagship Drops)

### LinkedIn Posts (`linkedin/<slug>/`)
1. `brand-systems-that-ship` — Why identity guidelines fail when they ignore mobile screens and real code.
2. `whatsapp-first-conversion` — Designing Namibian websites for how buyers actually inquire (WhatsApp + fast loads).
3. `sovereign-ai-ownership` — Why full source ownership and private AI retrieval beat rented SaaS wrappers.

### X / Twitter Threads (`tweets/<slug>/`)
1. `times-studio-namibia-direction` — Behind the evolution toward Times Studio Namibia, tourism media, and editorial craft.
2. `na-vs-com-domains` — Choosing `.na` vs `.com` for Namibian businesses without guessing.
3. `twenty-nine-live-sites` — What shipping 29 live websites across Namibia taught us about speed, logos, and restraint.

### Branded Carousel Deck (Inside `/brand/social` Template Studio)
- Interactive 5-slide carousel builder (1:1 Square `1080×1080`, 4:5 Portrait `1080×1350`, 16:9 X Card `1200×675`) using **real Radley + Plus Jakarta Sans + JetBrains Mono**, alternating **Espresso Ink `#140700`**, **Warm Paper `#f8f8f7`**, and **Studio Teal `#0f766e`**, supporting real studio/client photography and instant PNG download.

## 4. Platform Publishing Note
- External social platform APIs (LinkedIn, X, Instagram) require authenticated account OAuth credentials not connected in this workspace. All campaign copy, visual assets, carousel layouts, and exportable high-resolution PNG templates are prepared and organized for direct publishing or scheduling.
