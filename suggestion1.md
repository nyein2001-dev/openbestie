# FELVERN: design suggestions

## Assumptions (so I don't have to ask)

1. The characters are stylized (not photoreal) full-body figures, and the 3 PNG views are front, side and back. If not, rename my "turnaround" idea.
2. You already have at least one finished test Bestie, even though none is listed. The hero needs it, and I'd label it "Preview".
3. The "Share feedback" link goes to a form that also accepts suggestions.
4. "My Squad" is the buyer's library of owned packs.
5. The stack is Next.js, and everything is static except the catalog.
6. There is no audio anywhere on the page.

## A. Design direction

### Concept 1: Casting Studio

- **Mood:** backstage and film-set. The language of your product already points here ("main character", "squad").
- **Palette:** keep your navy and mint, and add one warm "spotlight" amber, used on under 3% of pixels, for proof/play accents.
  - Page `#0A0E17`, surface `#0F1524`, card `#151D30`, raised `#1D2740`.
  - Line `rgba(160,180,220,.14)`, text `#F3F6FB`, muted `#A9B4C9`.
  - Mint `#6CF2D0` (dark text `#07211B` on it), mint-deep `#2DB89A`, amber `#FFC86B`.
  - Give each Bestie a signature tint from a fixed set of six at equal lightness: coral `#FF8A7A`, violet `#A394FF`, sky `#6CC3FF`, lemon `#F4E26B`, rose `#FF8FC2`, lime `#B6F36A`. This is how a rich catalog stays harmonious.
- **Type:** Bricolage Grotesque 700 for display (tight, -0.03em), Geist Sans for body, Geist Mono 12px uppercase for micro-labels. Both are SIL OFL fonts, which are free for commercial use. Self-host them and confirm the license on each font's Google Fonts page.
- **Cards:** 4:5 "casting cards" with a tinted spotlight behind a cut-out character, a mono label strip, and 16px radius with a 1px line border.
- **Motion:** confident and theatrical. Things "deal in" like cards on a table, with one slow ambient light drift.

### Concept 2: Squad Cards

- **Mood:** collectible and playful. It fits the "My Squad" language.
- **Palette:** navy plus mint, with a coral and violet gradient foil on card edges.
- **Type:** a chunky rounded display face plus a neutral sans.
- **Cards:** trading-card frames with holographic tilt, and badges.
- **Motion:** bouncy, with pointer-driven tilt and sparkles.
- **Risk:** it implies rarity and a game economy you don't have, and it can look like a kids' product, which hurts the "premium and trustworthy" goal.

### Concept 3: Control Room

- **Mood:** precise developer-tool, like Linear or Vercel.
- **Palette:** near-black with mint glow lines and a mono-heavy type system.
- **Layout:** bento grid, schematic line-draw animations, and UI-window chrome.
- **Risk:** it is cold, and the characters become secondary to the interface.

### Recommendation: Concept 1, with Concept 3's bento grid in the pack and trust sections

- Your 3 PNG views are literally a character turnaround sheet. That is a universal, wordless visual for "the same character from every angle", and the casting language lets it carry the page.
- It makes the empty state a feature ("casting in progress") instead of a flaw.
- It keeps your mint and navy, so there is no rebrand.

## B. Page structure

Every headline is 5 words or fewer, and everything else is a label.

| #   | Section                    | Goal                             | Key visual and animation                                                                                                                                                                                                                                                                                                                       | Text                                                                       |
| --- | -------------------------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 0   | **Header** (sticky, blur)  | Orient                           | Logo, "How it works", "My Squad" as a pill with a count badge, and a small mint "Share feedback". Mobile: logo plus My Squad icon-pill plus a menu button.                                                                                                                                                                                     | –                                                                          |
| 1   | **Hero**                   | State the product in 3 seconds   | Right side: the "turnaround stage". Three PNG cards (front, side, back) fan out under a mint-lit floor ellipse. A 9:16 phone frame overlaps them, looping a proof clip of the same character. A dotted mint line with a travelling dot links the cards to the phone, meaning references become video.                                          | H1 "Meet your next main character." Label: "Character packs for AI video". |
| 1b  | **Pack ribbon**            | Make the contents scannable      | A single row of 4 duotone icon tiles: 3 views, 2 prompts, 1 guide, 1 license. Each pops in on a 60ms stagger.                                                                                                                                                                                                                                  | Labels only                                                                |
| 2   | **Meet the Besties**       | The marketplace                  | Grid of casting cards. **Empty state:** 3 ghost cards, each a dashed mint silhouette traced from your hero Bestie with a slow scan line sweeping down. Chip on the first: "In testing". Below it, a button: "Suggest a Bestie". With 1 or 2 real Besties, the remaining slots stay as ghosts labelled "Next Bestie" until there are 3 or more. | H2 "Meet the Besties". Empty: "First Besties arriving soon."               |
| 3   | **Inside every pack**      | What you get                     | An exploded-view animation. A ZIP tile opens and 6 items fan out: three PNG cards labelled Front/Side/Back, two prompt chips with a shimmer bar (no real text), a guide booklet, and a license seal. Hovering or tapping an item highlights it and pops a one-line tooltip.                                                                    | Labels: "3 views · 2 prompts · Quick-start · License"                      |
| 4   | **From pack to video**     | How it works                     | Four steps joined by a line that draws as you scroll: Pick, Unzip, Upload, Generate. Each step has its own 3-second looping vignette (see C).                                                                                                                                                                                                  | Step labels of 1 or 2 words                                                |
| 5   | **Proof, in motion**       | Trust that results are real      | Three vertical proof clips in phone frames, lazy-loaded and autoplaying muted. Under each: reference thumbnails → clip, and a "Made with the pack" tag. A small "Results vary" chip stays visible.                                                                                                                                             | H2 plus tags                                                               |
| 6   | **Buy with confidence**    | License, refund and requirements | A strip of 5 icon tiles: Commercial use, 14-day refund, Paid Kling plan needed, Results vary, Secure checkout (Gumroad). Tap a tile to expand one sentence plus its link (license, refund policy).                                                                                                                                             | 2–3 word labels                                                            |
| 7   | **Cast your first Bestie** | Final CTA                        | A closing band with the ambient glow. The button follows the catalog state: "Share feedback" while empty, "Browse Besties" once it isn't.                                                                                                                                                                                                      | –                                                                          |
| 8   | **Footer**                 | Navigation and legal             | Logo and links (My Squad, Privacy, License, Refunds, Contact). One small, readable line stays visible: "Payments and delivery by Gumroad. Unaffiliated with and unendorsed by the tool provider." Do not hide legal text behind icons.                                                                                                         | –                                                                          |

Catalog behavior:

- 0 Besties: ghosts.
- 1 Bestie: a wide "spotlight" card, two columns, with art on the left and pack icons and price on the right.
- 2 Besties: two cards plus one ghost.
- 3 to 6 Besties: a plain grid.
- 7 or more Besties: add filter chips and "Load more".

**Card anatomy:**

- Image zone with the signature-tint glow.
- Top-left: "▶ Proof" badge. Top-right: "New".
- Name, then a 4-icon pack row, then a price pill with an arrow.
- The whole card is one link.

## C. Wordless storytelling: "The Pack Becomes a Video"

It is a 9-second loop, built from DOM elements and inline SVG (not one flattened image) so it can reflow.

| Beat                   | Time     | What happens                                                                                                                                                                                                                                                               | Easing / duration                  |
| ---------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| 1. Stage wakes         | 0.0–0.8s | The spotlight cone and floor ellipse fade in.                                                                                                                                                                                                                              | ease-out, 700ms                    |
| 2. Three views deal in | 0.6–2.0s | Cards rise 24px and fade, staggered 120ms. A mint scan line sweeps across each once.                                                                                                                                                                                       | `cubic-bezier(.22,1,.36,1)`, 500ms |
| 3. The rest joins      | 1.8–2.8s | Two prompt chips drop in with a 4% overshoot. The guide opens like a booklet (rotateY -80°→0°). The license seal stamps (scale 1.25→1, small rotation settle) with a ring pulse.                                                                                           | spring, ~450ms                     |
| 4. Pack closes         | 2.8–3.6s | The 6 items shrink into the ZIP tile. A zipper line runs down it, then a pop (1.06→1).                                                                                                                                                                                     | 400ms, then 200ms                  |
| 5. Travel              | 3.6–4.6s | A dotted arc draws (`stroke-dashoffset`). The ZIP rides the path (`offset-path`) to a generic video-tool window, which gets a mint border.                                                                                                                                 | in-out cubic, 700ms                |
| 6. Unzip into slots    | 4.6–5.8s | The lid lifts. Three cards fly into three upload slots, staggered 100ms, and each slot gets a mint check pop. A prompt chip slides into the prompt bar and shimmer bars "type" in.                                                                                         | easeOutBack, 350ms                 |
| 7. Generate            | 5.8–6.4s | The button presses (scale .96, 90ms), then a ripple and a progress ring sweep.                                                                                                                                                                                             | 450–500ms                          |
| 8. Reveal              | 6.4–8.2s | A 9:16 frame scales from .92 and fades in, and the Bestie clip plays. Then 3 scene thumbnails pop in (kitchen, city, space), staggered 120ms. Dotted mint connectors link the 3 reference cards to each thumbnail and pulse once. That pulse is the "same character" beat. | ease-out, 450ms                    |
| 9. Hold and reset      | 8.2–9.0s | Hold 0.5s, crossfade out over 300ms (never a hard cut), and restart.                                                                                                                                                                                                       | –                                  |

Loop behavior:

- Pause when off-screen (IntersectionObserver).
- Run 3 loops, then rest on the final frame until it re-enters the viewport.
- Add a visible pause/play button, since auto-playing motion over 5 seconds should be pausable (WCAG 2.2.2).
- With `prefers-reduced-motion`, show the static beat-8 frame and a "Play" button.

**Desktop (≥1024px):**

- A horizontal 4-zone stage: Pack → Download → Tool → Video.
- It plays when 40% visible, with no scroll-pinning. Scroll-jacking hurts conversion and phones, and this page is short.

**Mobile (≤430px):**

- The same DOM reflows to a vertical flow (pack, then tool, then video), and the travel path swaps to a vertical curve (two SVG paths toggled by a media query).
- Cards scale to .7 and the tool window shows only 3 slots.
- Show 2 scene thumbnails instead of 3, and play once with a "Replay" button instead of looping.

**Hero vs. story:**

- The hero shows only the result (cards → phone, one slow float).
- The full flow lives in sections 3 and 4.

## D. Animation technology

Two licensing notes before the table:

- **GSAP** is free for commercial use under its Standard "No Charge" license. The license FAQ says commercial use is covered, including plugins that used to be members-only, such as SplitText and MorphSVG. It is not MIT/Apache/BSD, though. It prohibits using GSAP in tools that let users build visual animations without code that compete with Webflow's visual animation tooling, which a marketplace isn't. Webflow also reserves the right to update the license at any time, with a promise that changes won't materially degrade your use. That is acceptable if you want it, but it is a proprietary, revisable license, so I'm not making it the core.
- Verify at gsap.com/standard-license. Other library sizes below are approximate, so check them on bundlephobia or pkg-size.dev.

| Option                                                | License                                                              | Size (≈ gzip)            | Transparency     | Mobile perf                            | Learning curve                 | Fit                                            |
| ----------------------------------------------------- | -------------------------------------------------------------------- | ------------------------ | ---------------- | -------------------------------------- | ------------------------------ | ---------------------------------------------- |
| **CSS + SVG + WAAPI**                                 | Platform (nothing to license)                                        | 0 KB                     | Native (DOM/SVG) | Excellent (use transform/opacity only) | Low–medium                     | **Core**                                       |
| **Motion** (`motion/mini` or `animate`)               | MIT                                                                  | ~2–18 KB                 | Native           | Excellent                              | Low                            | **Core: timeline choreography**                |
| GSAP + ScrollTrigger                                  | Standard "No Charge" (proprietary, free commercial)                  | ~25–30 KB + ~12 KB       | Native           | Excellent                              | Low if you already know it     | Optional swap                                  |
| anime.js v4                                           | MIT                                                                  | ~10 KB                   | Native           | Good                                   | Low                            | Alternative to Motion                          |
| lottie-web / dotLottie                                | MIT (verify each repo)                                               | ~50–80 KB / WASM 150 KB+ | Vector alpha ✓   | OK                                     | High (After Effects authoring) | Poor: free assets are generic and off-brand    |
| Rive                                                  | Runtimes MIT; editor free tier (verify commercial terms at rive.app) | WASM ~150–200 KB         | Canvas alpha ✓   | Good                                   | Medium (new editor)            | Skip: your characters are raster, not rigged   |
| Three.js / R3F                                        | MIT                                                                  | 150 KB+                  | WebGL alpha ✓    | Heavy on low-end phones                | High                           | Overkill unless the characters are 3D models   |
| Custom canvas/WebGL                                   | Your code                                                            | 0–5 KB                   | ✓                | OK                                     | High                           | Only for the stacked-alpha shader or particles |
| Alpha video (VP9 WebM + HEVC MOV)                     | Formats are free to use                                              | 0.5–3 MB                 | Native alpha     | Decent                                 | Medium                         | Works, but needs two files and a Mac to encode |
| Stacked-alpha MP4 + WebGL (`stacked-alpha-video` npm) | Check the repo's LICENSE yourself                                    | 0.3–1 MB + small JS      | ✓ everywhere     | Good                                   | Medium                         | **Best alpha-video route if you need one**     |
| Animated WebP / APNG                                  | Formats are free                                                     | 1–3 MB / larger          | ✓                | Heavy decode                           | Low                            | Only for under-1-second micro loops            |
| Animated AVIF                                         | Free                                                                 | Small                    | See below        | CPU-heavy                              | Low                            | **Avoid**                                      |

**Final recommendation:**

- Use CSS keyframes and `@property` for ambient and hover motion.
- Use Motion's `animate` sequences for the 9-second story timeline.
- Use IntersectionObserver for triggering.
- Use CSS scroll-driven animations (`animation-timeline: view()`) only as progressive enhancement, and check caniuse before relying on them.
- Skip Lottie, Rive and Three.js.

### Which alpha-video formats work where

- **Chrome, Edge, Firefox, Android:** VP9 WebM with alpha. Chrome has handled alpha in WebM (VP8 and VP9) since version 31.
- **Safari on macOS and all iOS browsers** (they use WebKit, so they behave like Safari): HEVC with alpha in `.mov` or `.mp4` (`hvc1`). That has worked since iOS 13 and macOS Catalina.
- Safari still doesn't support VP9 transparency, even though it plays regular VP9. A fix is in the Safari 27 beta, but don't depend on it yet.
- **Source order matters:** put the HEVC `<source>` first, because Safari will otherwise pick the VP9 file and show a black background.

  ```html
  <video autoplay muted loop playsinline>
    <source src="a.mov"  type='video/quicktime; codecs=hvc1.1.6.H120.b0'>
    <source src="a.webm" type="video/webm">
  </video>
  ```
- **Encoding caveat:** HEVC with alpha can only be encoded on macOS (Compressor or ffmpeg's VideoToolbox), and the results are large. That is a strong reason to prefer stacked alpha. It uses ordinary H.264, HEVC or AV1 files and works on any OS.
- **Animated AVIF:** Safari rendered it wrongly in a 2024 report, and Chrome and Firefox struggled with the CPU cost. That test is two years old, so re-test if you're curious, but I wouldn't ship it.
- **iOS autoplay:** it needs `muted playsinline autoplay`, and Low Power Mode can still block it. Always provide a poster image plus a play button fallback.

### Transparent-background strategy per asset type

| Asset                                        | Strategy                                                                                                                              |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Character stills                             | PNG masters, shipped as AVIF/WebP with alpha through `<picture>`. Both are fine for stills in all modern browsers.                    |
| UI vignettes (ZIP, chips, tool window, seal) | Inline SVG and CSS. They are transparent by nature and need no asset.                                                                 |
| Video inside a phone frame or card           | No alpha needed. Use ordinary H.264 MP4 plus WebM. This is the biggest simplification.                                                |
| Looping animated character with transparency | Do a 2.5D cut-out first: CSS float, tilt and pointer parallax on the transparent PNG. Use a stacked-alpha loop only as a later extra. |
| Ghost silhouettes                            | Trace the alpha channel of the character PNG to an SVG outline. Use vtracer (MIT) or Inkscape's Trace Bitmap.                         |

**Getting alpha out of AI-generated video:**

- Generate on a flat chroma background, key it out, then defringe.
- Tools: rembg (MIT), BiRefNet (MIT, verify) or U²-Net (Apache-2.0).
- Be careful with BRIA RMBG (the weights have a non-commercial license as far as I know, so verify before using) and RobustVideoMatting (GPL-3.0).
- Separately, check each AI generator's terms for commercial use of its outputs. That is part of your "free for commercial use" requirement.

## E. Micro-interactions

Keep everything restrained: durations 120–250ms for hovers and 400–700ms for reveals, a maximum 12–16px travel, and one moving focal point per component.

- **Card hover (pointer devices only):**
  - Lift 4px, and the border brightens to mint at ~40% opacity.
  - The art crossfades to the side view over 200ms (preload it).
  - A soft tinted glow appears.
  - Max tilt 4°, with a faint cursor-spotlight radial gradient via CSS variables.
  - Touch devices get no tilt and no hover swap; a tap goes straight through.
- **Scroll reveals:** fade plus 16px translateY, staggered 60–80ms, played once, never replayed on scroll-up.
- **Buttons:**
  - Press: scale .97 for 90ms.
  - Hover: the mint brightens slightly and the arrow slides 3px.
  - Focus-visible: a 2px mint ring with a 2px offset on the dark page.
- **Copy-prompt button:**
  - The clipboard icon morphs to a check over 180ms.
  - The label changes from "Copy" to "Copied", announced through an `aria-live="polite"` region.
  - A small mint ripple plays, the prompt chip flashes once, and the button resets after 1.6s.
  - Provide a fallback for when the clipboard API is blocked.
- **Loading and empty states:** skeleton cards reuse the ghost silhouette with a 2.4s shimmer sweep. The same shimmer drives the empty state, so the two states look related.
- **Ambient background:** two blurred radial gradients (mint and a muted violet, each at ≤12% opacity) drift on 40–60s loops. Add a 3% grain overlay (inline SVG `feTurbulence` or a 256px tile). Pause when the tab is hidden.
- **Keep subtle:**
  - Never animate text position or add parallax on text.
  - No glow brighter than ~12%.
  - Never loop more than one thing near the headline.
  - No bounce except the single stamp and spring moments in the story.

## F. Asset list

| #   | Asset                                                                        | Purpose                               | Format and size                                                                                | Alpha  | Loop             | Made with                                                             | Priority     |
| --- | ---------------------------------------------------------------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------- | ------ | ---------------- | --------------------------------------------------------------------- | ------------ |
| 1   | Hero Bestie 3-view set                                                       | Hero, cards, pack visual, silhouettes | Masters: PNG 2048×2560 ×3. Web: AVIF+WebP 1200×1500, ≤120 KB each                              | Yes    | –                | Image gen, then extract                                               | P0           |
| 2   | Hero proof clip                                                              | Phone frame in hero                   | 9:16, 720×1280, 6–8s, 24fps, no audio. H.264 MP4 ≤1.5 MB, WebM (VP9 or AV1) ≤1 MB, AVIF poster | No     | Seamless         | Kling with the pack's references                                      | P0           |
| 3   | SVG vignette kit (ZIP, chips, guide, seal, tool window, phone frame, arrows) | Pack, how-it-works, story             | Inline SVG, ≤3 KB each                                                                         | Native | –                | Hand-built in Figma or Inkscape (an AI draft is OK, then clean it up) | P0           |
| 4   | Icon set (~12)                                                               | Trust strip, pack ribbon              | Phosphor Duotone (MIT, verify), SVG                                                            | Native | –                | Library                                                               | P0           |
| 5   | Ghost silhouette SVG                                                         | Empty state                           | SVG ≤6 KB                                                                                      | Native | Scan line in CSS | Trace of #1's alpha                                                   | P0           |
| 6   | OG image and favicon set                                                     | Sharing                               | 1200×630 PNG ≤200 KB, SVG favicon                                                              | n/a    | –                | Composite of #1                                                       | P0           |
| 7   | Scene proof clips ×3                                                         | Proof section                         | 9:16, 720×1280, 5s, ≤1 MB each, MP4+WebM                                                       | No     | Play once        | Kling                                                                 | P1           |
| 8   | Ambient grain                                                                | Background                            | Inline SVG, or 256px PNG ≤20 KB                                                                | Yes    | –                | Code                                                                  | P1           |
| 9   | Gumroad cover template                                                       | Consistent product thumbnails         | 1:1 (check Gumroad's current spec)                                                             | No     | –                | Figma                                                                 | P1           |
| 10  | Alpha character loop                                                         | Hero accent                           | Stacked alpha (AV1 and HEVC MP4), 720×900 (stacked 720×1800), 3s, ≤500 KB                      | Yes    | Seamless         | Chroma-key, encode with ffmpeg                                        | P2           |
| 11  | Card hover loops                                                             | Catalog                               | 480×600 stacked alpha, 2s, ≤250 KB each                                                        | Yes    | 2s               | Same as #10                                                           | P2 (not MVP) |

**Consistency recipe (the "style lock"):**

- Write a one-page style bible. Use one camera (eye-level, ~50mm equivalent), one framing (centered full body, ~8% margin), and one lighting setup (soft key from upper left, a thin mint rim light on the right).
- Generate every character on the same flat chroma background. Use green unless the character is green, then magenta.
- Keep all three views at the same head-height line and scale.
- Keep your first Bestie's 3 views as the permanent style anchor.
- Run a squint test: at thumbnail size, a row of different Besties should still read as one family.
- Hold all hues to the six signature tints above.

**Generation prompts (adapt to your tool):**

1. _3-view sheet:_ "Character turnaround of {character description}: three separate full-body views (front, side, back), identical scale and neutral pose, soft studio key light from upper left with a subtle mint rim light, isolated on a pure flat #00FF00 background, no floor shadow, no gradient, no text."
2. _Hero clip (video tool, with the 3 references):_ "Keep the exact character from the references. Medium shot, {character} turns to camera and gives a small wave, then smiles. Deep navy backdrop (#0E1320) with a faint mint rim light. Locked camera with a subtle push-in. 9:16, no text, end pose matches start pose." Then add an 8–10 frame crossfade (ffmpeg `xfade`) to make the loop seamless.
3. _Scene variants:_ the same prompt with only the setting swapped ("in a sunny kitchen", "on a neon city street", "floating inside a space station"), keeping character, camera and lighting wording identical.

The proof clips must be real, unedited generations from the shipped pack. Faked proof would undermine the trust section.

## G. Responsive notes

**Layout basics:**

- Container max 1200px, with 24px side padding on mobile (instead of your current 20px).
- Section padding: `clamp(56px, 9vw, 112px)`.
- Replace the hairline dividers with subtle surface-tone shifts, which reads as more premium.

**Hero:**

- **Desktop:** 12-column grid, text in columns 1–5 and the stage in columns 6–12. Stage height: `clamp(420px, 52vw, 640px)`.
- **430px:** headline, one-line subtitle and CTA come first, then a 4:5 stage with the cards fanned at 0.8 scale and the phone frame overlapping the bottom right. On a 430×932 screen the stage's top edge is still visible above the fold.

**Fixing the empty gap under the mobile hero:**

- Most likely cause: a reserved column or `min-height` for a visual that doesn't exist yet, which collapses into the stack as blank space.
- Remove the fixed `min-height`.
- Size the visual with `aspect-ratio: 4/5` (and `max-height: 60svh` if needed).
- Use `svh`, not `vh`, so iOS Safari's toolbars don't distort it.
- Don't render the container until it has content.
- Check it on a real iPhone, not only the browser emulator.

**Grid:**

- 1200px and up: 4 columns. 768–1199px: 3 columns. 520–767px: 2 columns.
- Below 520px: a 2-column compact grid (name, price, proof badge). I prefer this over a carousel because it reads as a marketplace.
- The first or featured card spans both columns.

**Pack visual:**

- **Desktop:** an exploded fan about 1100×520px.
- **Mobile:** a 2×3 bento of tiles, each with a simple micro-animation. No fan.

**How it works:**

- **Desktop:** 4 columns with a connecting line. **Tablet:** 2×2.
- **Mobile:** a vertical timeline with the line at the left edge. Each step has an ~88px vignette on the left and a label on the right. Vignettes trigger at ~60% visibility, loop twice, then rest.

**Performance on mobile:**

- Drop pointer tilt and ambient layers, and cap DPR at 2.
- Videos use `preload="none"` plus a poster, with only one playing at a time.
- Use `content-visibility: auto` below the fold.
- Budget: hero LCP image ≤90 KB, first-load page weight ≤600 KB excluding videos, and hero-critical JS under ~60 KB gzip.

## H. Do and don't

**Do:**

- Use an 8pt spacing scale (4px only for micro-spacing).
- Use three radii: 16px for cards, 12px for buttons and chips, and pills for tags.
- Keep shadows minimal: a 1px border plus one soft tinted glow, with no heavy drop shadows.
- Use three motion durations (120 / 220 / 500ms), plus 700ms for entrances.
- Use two easings: out `cubic-bezier(.22,1,.36,1)`, and in-out `cubic-bezier(.65,0,.35,1)`.
- Use one icon family (Phosphor Duotone, 1.75px strokes) and one illustration style (flat solids plus a mint duotone accent).
- Keep body contrast comfortable, with the muted grey at roughly 9:1 on the page color.
- Give every character image alt text, e.g. "Front view of {Name}, a {description}".
- Make each card a single keyboard stop, with a visible focus ring.

**Don't:**

- Don't copy Kling's UI or logo. Draw a generic video-tool window and keep the name as plain text only.
- Don't put legal text behind icon-only tooltips.
- Don't stack more than two simultaneously playing videos, and never use audio.
- Don't use emoji as icons.
- Don't use text gradients beyond one accent word in the hero.
- Don't invent rarity, scarcity, ratings, or fake counts. The empty state must stay honest.
- Don't hold back accessibility for style: every animation needs a pause control and a reduced-motion fallback.

## 7-day build order

| Day | Work                                                                                                                                                             |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Design tokens, fonts, header, footer, ambient background, responsive grid skeleton. Fix the hero gap. Generate or finalize the hero Bestie's 3 views (asset #1). |
| 2   | Hero composition (cut-out cards, phone frame, proof clip #2, AVIF pipeline, LCP check).                                                                          |
| 3   | SVG vignette kit (#3), the "Inside every pack" exploded visual, and the copy-prompt component.                                                                   |
| 4   | "From pack to video" vignettes and the line that draws on scroll. Start the master story timeline if time allows.                                                |
| 5   | Besties card component with all catalog states (0, 1, 2, n), the ghost empty state, and hover micro-interactions.                                                |
| 6   | Trust strip, proof section (#7), final CTA, and footer. Reduced-motion, keyboard and contrast pass.                                                              |
| 7   | Real-device testing (iPhone Safari including Low Power Mode, Chrome Android), Lighthouse, OG image, ship. Stretch goal: the alpha character loop (#10).          |

If you want code later, the highest-value piece to build first is the 9-second story timeline as a Motion sequence with the two path variants.
