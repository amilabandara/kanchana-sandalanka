# Design System — Reference Extraction (`https://ranomi.nl/`)

> **Source:** Live DOM + compiled stylesheet (`app-DQboTHIc.css`) extracted from `https://ranomi.nl/` on 2026-12-22 at desktop (`1280×800`) and mobile (`390×844`).
> **Stack Alignment:** The reference site runs **Lenis** (`<html class="lenis">`) + **GSAP + ScrollTrigger** + **Splide.js**, matching our local Astro + GSAP + Lenis setup.
> **Strict Rule:** No hardcoded hex colors, font names, or spacing values inside section components. All components MUST consume the CSS custom properties defined below.

---

## 1. Ready-to-Use CSS Design Tokens (`:root`)

The reference stylesheet defines values directly across rules (using only `--vh` for mobile viewport height). For our Astro / WordPress-ready architecture, every extracted value is mapped below into semantic CSS tokens:

```css
:root {
  /* === Core Surfaces & Text === */
  --color-bg: #000000;
  --color-surface-dark: #121212;
  --color-surface-elevated: #0d0d0d;
  --color-surface-light: #ffffff;
  --color-surface-input: #f7f8f8;

  --color-fg: #ffffff;
  --color-fg-inverse: #000000;
  --color-fg-muted: #a0a0a0;
  --color-fg-dim: #333333;
  --color-fg-reveal-mid: rgba(255, 255, 255, 0.5);

  /* === Brand & Interactive Accents === */
  --color-accent: #19e0e3;
  --color-accent-soft: rgba(25, 224, 227, 0.231);
  --color-accent-blue: #0d60fd;
  --color-accent-aqua: #9bd4d7;

  /* === Medal / Status Accents === */
  --color-medal-gold: #ffbb00;
  --color-medal-bronze: #9d5820;
  --color-error: #d00000;
  --color-error-bg: #ffefef;
  --color-success: #16c100;

  /* === Borders & Overlays === */
  --color-border: #333333;
  --color-border-light: #d5d5d5;
  --color-hover-surface: rgba(51, 51, 51, 0.702);
  --color-backdrop: rgba(0, 0, 0, 0.702);
  --color-shadow: rgba(0, 0, 0, 0.102);

  /* === Typography Families (Zero Substitution) === */
  --font-body: 'roc-grotesk', sans-serif;
  --font-display: 'roc-grotesk-bold', sans-serif;
  --font-serif-quote: 'Times', serif;

  /* === Container & Grid === */
  --container-max: 1520px;
  --container-pad-xl: 160px;     /* >= 1520px */
  --container-pad-fluid: 10vw;   /* 835px - 1519px */
  --container-pad-mobile: 24px;  /* <= 834px */
  --grid-gutter: 16px;
  --row-gap-xl: 80px;
  --row-gap-fluid: 5.26vw;
  --row-gap-mobile: 40px;

  /* === Section Rhythm === */
  --section-first-top-xl: 220px;
  --section-first-top-fluid: 14.4vw;
  --section-first-top-tablet: 160px;
  --section-first-top-mobile: 140px;

  --section-gap-xl: 200px;
  --section-gap-fluid: 13.15vw;
  --section-gap-mobile: 80px;

  --section-colored-pad-xl: 190px;
  --section-colored-pad-fluid: 12.5vw;
  --section-colored-pad-tablet: 60px;

  --section-compact-top: 33px;
  --section-compact-bottom: 64px;

  /* === Border Radii === */
  --radius-card-xl: 24px;
  --radius-card-fluid: 1.5789vw;
  --radius-card-tablet: 18px;
  --radius-card-mobile: 14px;
  --radius-button: 50px;
  --radius-pill: 100px;
  --radius-circle: 100%;
  --radius-sm: 5px;
  --radius-xs: 3px;

  /* === Borders & Shadows === */
  --border-hairline: 1px solid var(--color-border);
  --border-light: 1px solid var(--color-border-light);
  --shadow-modal: 0 10px 10px var(--color-shadow);

  /* === Motion & Easing === */
  --ease-ui: cubic-bezier(0.25, 0.8, 0.25, 1);
  --dur-fast: 0.3s;
  --dur-wave: 1s;
  --dur-reveal: 0.8s;
  --dur-hamburger: 0.25s;

  /* === Z-Index Layers === */
  --z-header: 999;
  --z-loader: 9999;
}
```

---

## 2. Typography System

### Exact `@font-face` Declarations
Extracted verbatim from `app-DQboTHIc.css`:

```css
@font-face {
  font-family: 'roc-grotesk';
  src: url('/fonts/rocgrotesk.otf') format('opentype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'roc-grotesk-bold';
  src: url('/fonts/rocgrotesk-bold.otf') format('opentype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
```

- **Important:** All headings (`h1`–`h6`) and body text declare `font-weight: 400`; visual weight comes from switching between `roc-grotesk` (regular) and `roc-grotesk-bold` (display/bold).
- **Note on `Heebo`:** `ranomi.nl` loads `Heebo` via Google Fonts in `<head>`, but **zero** rules in `app-DQboTHIc.css` actually use it. Do not load unused Google Fonts.
- **Font Sourcing Note:** `roc-grotesk` and `roc-grotesk-bold` are commercial fonts (Kostic Type Foundry / Adobe Fonts). Source valid local font files (`.woff2`/`.otf`) under `public/fonts/` rather than substituting generic Google Fonts.

### Responsive Type Scale

| Role / Selector | Family | `>1520px` | `<=1520px` | `<=834px` | `<=576px` | Weight | Line Height | Letter Spacing | Transform |
|---|---|---|---|---|---|---|---|---|---|
| `body`, `p`, prose | `roc-grotesk` | `20px` | `1.31vw` | `18px` | `16px` | `400` | `1.4` | normal | none |
| `p.-small` | `roc-grotesk` | `16px` | `1.0526vw` | `14px` | `12px` | `400` | `1.4` | normal | none |
| `h1`, `.heading-1` | `roc-grotesk-bold` | `80px` | `5.26vw` | `56px` | `10vw` | `400` | `1.1` | normal | `uppercase` |
| `h1.-large` | `roc-grotesk-bold` | `80px` | `5.26vw` | `40px` | `40px` | `400` | `1.1` | normal | `uppercase` |
| Hero display (`.words__text`) | `roc-grotesk-bold` | `80px` | `5.26vw` | `56px` | `5.5vw` | `400` | `1.1` | normal | uppercase (HTML) |
| `h2`, `.heading-2` | `roc-grotesk-bold` | `60px` | `40px` | `40px` | `36px` | `400` | `1.1` | normal | none |
| `h3`, `.heading-3` | `roc-grotesk-bold` | `48px` | `3.15vw` | `32px` | `30px` | `400` | `1.2` | normal | none |
| Carousel card `h3` (`.more h3`) | `roc-grotesk-bold` | `48px` | `3.15vw` | `32px` | `24px` | `400` | `1.2` | normal | none |
| `h4`, `.heading-4` | `roc-grotesk` | `32px` | `2.1vw` | `28px` | `26px` | `400` | `1.15` | normal | none |
| `h5`, `.heading-5` | `roc-grotesk-bold` | `20px` | `1.31vw` | `18px` | `18px` | `400` | `1.4` | normal | none |
| `h6`, `.heading-6` | `roc-grotesk-bold` | `16px` | `1.05vw` | `16px` | `16px` | `400` | `1.25` | normal | none |
| Desktop Nav (`.header__item`) | `roc-grotesk` | `18px` | `1.1842vw` | `16px` | `14px` | `400` | `1.4` | normal | none |
| Mobile Drawer Nav | `roc-grotesk` | `40px` | `40px` | `40px` | `40px` | `400` | `1.4` | normal | none |
| Mobile Drawer Secondary | `roc-grotesk` | `20px` | `20px` | `20px` | `20px` | `400` | `1.4` | normal | none |
| Button (`.button`) | `roc-grotesk` | `18px` | `1.31vw` | `18px` | `16px` | `400` | `1` | normal | none |
| Card Button (`.more__inner .button`) | `roc-grotesk` | `18px` | `1.31vw` | `18px` | `12px` | `400` | `1` | normal | none |
| Footer links & copy | `roc-grotesk` | `16px` | `1.0526vw` | `16px` | `14px` | `400` | `1.4` | normal | none |
| Image caption (`.image__description`) | `roc-grotesk` | `16px` | `1.0526vw` | `12px` | `12px` | `400` | `1.4` | normal | none |
| Eyebrow (`.swipe__text`) | `roc-grotesk` | `12px` | `12px` | `12px` | `12px` | `800` | `19px` | `4px` | uppercase |
| Scroll Cue (`.scroll`) | `roc-grotesk` | `12px` | `0.7895vw` | `12px` | `10px` | `700` | `1.4` | `0.4em` (`0.3em` @576) | uppercase, `vertical-rl` |
| Serif Quote (`.quote`) | `Times` | `46px` | `42px` | `38px` | `34px` | `400` | `1.2` | normal | none |

---

## 3. Color Palette & Usage

| Swatch / Hex | RGBA | Role |
|---|---|---|
| `#000000` | `rgba(0, 0, 0, 1)` | Primary page canvas, section backgrounds, mobile drawer, primary button text, active nav text |
| `#ffffff` | `rgba(255, 255, 255, 1)` | Primary copy & headings, hover primary button text, secondary button text, scroll cue, custom cursor, modal surface |
| `#19e0e3` | `rgba(25, 224, 227, 1)` | Primary brand accent — primary CTA fill, secondary CTA & nav hover wave, `h* strong` highlight, inline links, `::selection` bg, swipe indicator, active mobile nav item |
| `#333333` | `rgba(51, 51, 51, 1)` | `1px` section & footer dividers, secondary button bg, primary button hover wave, unrevealed quote letters, muted Partners heading |
| `#a0a0a0` | `rgba(160, 160, 160, 1)` | Muted secondary copy, image descriptions, form placeholders/optional labels |
| `#d5d5d5` | `rgba(213, 213, 213, 1)` | Circular arrow button border/stroke (`1px solid`), form inputs & selects |
| `#ffffff80` | `rgba(255, 255, 255, 0.5)` | Mid-state scroll-reveal letter color (`.quote__letter.-light + span`) |
| `#121212` | `rgba(18, 18, 18, 1)` | Dark surface accent / quote base |
| `#ffbb00` / `#9d5820` | — | Gold & bronze medal indicators (`.summing__circle`) |
| `#0d60fd` / `#9bd4d7` | — | Submenu blue / soft aqua badge accent |
| `#f7f8f8` / `#d00000` / `#ffefef` / `#16c100` | — | Form input bg, error border/bg, success border/text |

---

## 4. Layout, Grid & Spacing

### Breakpoints
- **Desktop XL:** `min-width: 1520px` (fixed pixel tokens)
- **Desktop Fluid:** `max-width: 1520px` (fluid `vw` scaling)
- **Nav Collapse:** `max-width: 1070px` (switches desktop nav to hamburger + drawer)
- **Tablet:** `max-width: 834px` (`.part-m-*`)
- **Mobile:** `max-width: 576px` (`.part-s-*`)
- **Small Mobile:** `max-width: 375px` (`.part-xs-*`)

### Container & 12-Column Flex Grid
- `.container`: `display: flex; flex-wrap: wrap; justify-content: space-between; align-items: stretch; width: 100%; max-width: 1520px; margin: 0 auto;`
- Horizontal padding: `160px` (`>=1520px`), `10vw` (`835px–1519px`), `24px` (`<=834px`).
- 12-column formula (`16px` gutter):
  `width: calc((100% - 16px * 11) / 12 * N + 16px * (N - 1))`
- Vertical row spacing inside `.section .container`: items carry `margin-bottom: 80px` (`5.26vw` @`<=1520px`, `40px` @`<=576px`) offset by container `margin-bottom: -80px`.

### Section Spacing Rules
- First section top padding: `220px` → `14.4vw` → `160px` (`<=834px`) → `140px` (`<=576px`).
- Adjacent sections (`.section + .section`): `margin-top: 200px` → `13.15vw` → `80px` (`<=576px`).
- Section directly after Hero: `padding-top: 200px; margin-top: 0; background-color: #000`.
- Bordered/colored sections (`.section.--colored`): `padding: 190px 0` (`12.5vw` @`<=1520px`, `60px` @`<=834px`), `border-top: 1px solid #333333; border-bottom: 1px solid #333333`.
- Compact bordered band (`.--colored.-less-space`): `padding: 33px 0 64px` (`2.171vw 0 4.211vw` @`<=1520px`, `40px 0` @`<=834px`).
- Final section bottom margin: `120px` → `7.895vw` → `80px` (`<=834px`) → `60px` (`<=576px`).

---

## 5. Interactive Components & Motion

### Header & Mobile Navigation Drawer
- **Fixed transparent bar:** `position: fixed; top: 0; left: 0; width: 100%; z-index: 999; background: transparent;`
- **Padding:** `35px 40px` desktop (`~100px` total height at `1280px`), `20px 24px` mobile (`~68px` total height at `390px`).
- **Structure (12-col):** Left `part-3` logo (`~185×28px`), center `part-6` nav pill links, right `part-3` Contact pill link + mobile hamburger.
- **Nav Pill (`.header__item`):** `padding: 6px 24px 5px`, `border-radius: 100px`, `18px` (`1.1842vw`), `30px` horizontal spacing. Hover triggers rising `#19e0e3` wave (`1s cubic-bezier(.25,.8,.25,1)`) flipping text to `#000`.
- **Scroll Behavior:** `.header.-scrolled .header__nav` translates `translateY(-20px)` and fades to `opacity: 0`.
- **Mobile Drawer (`<=1070px`):**
  - Hamburger: `32×12px` with two visible `3px` `#fff` bars that rotate `±45deg` into an `X` (`0.25s ease-in-out`).
  - Full-screen `#000` overlay sliding from `left: 100%` to `0`.
  - Primary links stacked vertically at `40px` (`15px` gap); active link tinted `#19e0e3` with `40×40px` right arrow.
  - Bottom utility links (email + socials) at `20px` (`10px` gap).

### Buttons & Links
- **Primary CTA (`.button`):**
  - `background: #19e0e3; color: #000; border: none; border-radius: 50px; padding: 12px 20px` (`0.789vw 1.316vw` @1520, `9px 20px` @576); `height: ~37px` desktop / `34px` mobile; `font: 18px/1 roc-grotesk`.
  - **Signature Wave Hover:** `:before` pseudo-element (`#333333`) rises from `top: 110%` (`border-radius: 100%`) to `top: -99%` (`border-radius: 50%`) over `1s cubic-bezier(.25,.8,.25,1)`, while text transitions to `#ffffff` (`0.3s`).
- **Secondary CTA (`.button.-secondary`):**
  - `background: #333333; color: #ffffff; border-radius: 50px;`
  - Hover wave fills `#19e0e3` (`1s`), flipping text to `#000000` (`0.3s`).
- **Circular Arrow Button (`.button.-arrow`):**
  - `48×48px` (`3.158vw` @1520, `40×40px` @834), `border: 1px solid #d5d5d5`, `border-radius: 100%`, transparent bg; hover fills `#333333` with `#ffffff` icon.
- **Button Group (`.buttons`):** `display: flex; flex-wrap: wrap; gap: 15px;` (`.buttons.-center` for centered pairs).
- **Text & Footer Links:** `1px` animated bottom underline (`background-size: 0 1px` → `100% 1px` over `1s cubic-bezier(.25,.8,.25,1)`).

### Custom Cursor (Desktop Pointer Only)
- Hidden on `@media (hover: none)`.
- `14×14px` solid `#ffffff` circle with `mix-blend-mode: difference`; scales to `30px` on links/buttons and `scale(4)` over draggable carousel slides.

---

## 6. Reference Homepage Section Blueprint

Sections in top-to-bottom order on `ranomi.nl` (and how our Kanchana Sandalanka site maps onto this exact visual grammar):

1. **Hero (`#hero`):**
   - *Reference:* Full-height `#000` stage with subtle animated ambient gradient blobs, centered display typography, CTA pair, and vertical `SCROLL` indicator (`1×48px` animated `#fff` line).
   - *Our Adaptation:* Replaced with our **GSAP + ScrollTrigger scroll-driven frame-by-frame foil lunge `<canvas>` hero** (`HeroSequence.astro`) — keeping the `#000` canvas, `roc-grotesk-bold` typography, `#19e0e3` / `#ffffff` accents, and vertical `SCROLL` cue.
2. **Scroll-Reveal Quote (`#quote`):**
   - Full-width centered uppercase `h1` (`80px` → `5.26vw` → `56px` → `10vw`) where each character transitions from `#333333` → `rgba(255,255,255,0.5)` → `#ffffff` on scroll, finished with a tilted signature (`rotate(-5deg)`).
3. **Sticky Scroll-Scaling Media (`.section.--image`):**
   - `300vh` runway with sticky `100vh` (`60vh` @tablet) media container scaling smoothly with scroll and animated `border-radius` (`24px` → `0` → `24px`).
4. **Asymmetric 12-Col Editorial Bio (`.section.--columns`):**
   - Row 1: `part-9` (`part-m-10`, `part-s-12`) large `h3` (`48px` → `3.15vw`) with `#19e0e3` `<strong class="-color-1">` keyword accent.
   - Row 2: `part-6` empty left offset + `part-6` right-aligned body copy + Primary & Secondary CTA pair.
5. **Bordered Logos / Credentials Band (`.section.--colored.-less-space`):**
   - Bounded by `1px solid #333333` top & bottom, centered `#333333` `h4` label, horizontal flex row (`120px` gap desktop, stacked on `<=834px`) of monochrome white logos (`70px` → `40px` tall).
6. **Discovery Carousel / Archive Showcase (`.section.more.splide.--colored`):**
   - Dark section with subtle animated ambient gradient backdrop, `1px solid #333333` borders.
   - Asymmetric 2-column split: `part-5` left (`SWIPE` eyebrow in `#19e0e3` + `h3`) + `part-6` right draggable card track (`830×530px` desktop, `400×300px` tablet, `75vw×50vw` mobile, `border-radius: 24px`, `padding: 70px`, bottom-aligned `h3` + `.button`, parallax card image).
7. **Footer (`footer.footer`):**
   - `border-top: 1px solid #333333`, `padding-top: 120px`.
   - Top 12-col link grid (`part-2` × 3 link groups, `part-4` spacer, `part-2` copyright; `part-m-3` tablet, `part-s-6` 2-col mobile).
   - Bottom (`margin-top: 200px` → `80px` mobile): full-width giant wordmark SVG above 4 animated `scaleY(0 → 1)` teal-blue gradient strips (`80px` tall).
