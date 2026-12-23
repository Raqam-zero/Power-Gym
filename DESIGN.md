# StrongX Reference Design System & Architecture (`DESIGN.md`)

Extracted directly from `https://strongx.framer.website/` (HTML, inline CSS tokens, 25 component `.mjs` bundles, and Headless Chrome CDP inspection at `1440×900`, `768×1024`, and `390×844`).

---

## 1. Design Tokens

### Colors (`:root`)
| Token | Hex | Semantic Role |
|---|---|---|
| `--color-accent-yellow-bright` | `#f0dd35` | Hover yellow CTA, FAQ background |
| `--color-accent-yellow` | `#efd915` | Primary brand yellow, headings, badges, icons |
| `--color-accent-yellow-hover` | `#dec912` | Toggle track, muted button hover |
| `--color-accent-yellow-muted` | `#bfad0d` | Subtle yellow borders |
| `--color-accent-olive-tint` | `#363105` | Olive tint icon box / dark CTA fill |
| `--color-bg-black` | `#000000` | Primary page background |
| `--color-surface-dark` | `#121212` | Card surfaces, dropdowns, dark ink on yellow |
| `--color-surface-elevated` | `#1a1a1a` | Hairline dividers, elevated controls |
| `--color-text-white` | `#ffffff` | Primary display white, hover states |
| `--color-text-primary` | `#efefef` | Primary body copy |
| `--color-text-light` | `#dcdcdc` | Secondary copy, top contact bar |
| `--color-text-silver` | `#bdbdbd` | Nav links default, muted metadata |
| `--color-text-muted` | `#989898` | Subtle labels, table headers, copyright |
| `--color-text-dim` | `#7c7c7c` | Form placeholders |
| `--color-border-muted` | `#656565` | Muted borders |
| Blog Tag: Exercise | `#d9383a` | Blog pill badge |
| Blog Tag: Weight loss | `#e66a1f` | Blog pill badge |
| Blog Tag: Nutrition | `#3fa637` | Blog pill badge |

### Typography
Local `.woff2` fonts in `public/fonts/`:
- **Display**: `Orbitron` (`500`, `800`, `900`) — uppercase headings, logo, stat numbers, ticker labels, service titles.
- **Body**: `Space Grotesk` (`400`, `700`) with `Inter` (`400`, `600`, `700`) fallback — nav, paragraphs, buttons, forms, FAQ.
- **Testimonials Quote**: `Plus Jakarta Sans` (`500`).

Type scale (Desktop `>= 1200px`):
- Hero `h1`: `100px` (`line-height: 100px`, weight `900`, uppercase)
- Section `h2`: `48px` (`line-height: 57.6px`, weight `900`, uppercase) / `42px` on Testimonials, Pricing, Blogs, FAQ
- Stat Numbers: `48px` (`line-height: 57.6px`, weight `900`, `#efd915`)
- Subtitle (`Hero`): `20px` (`line-height: 32px`, weight `400`, `#efefef`)
- Section Subtitle: `18px` (`line-height: 160%`, `#dcdcdc`)
- Nav / CTA Button: `16px` (`line-height: 28.8px`, weight `700`)
- Top Contact Bar / Dropdown / Form: `14px` (`line-height: 25.2px`)

### Breakpoints (from Framer CSS)
- **Desktop**: `>= 1200px` (`xl:`)
- **Tablet**: `810px – 1199px`
- **Mobile**: `<= 809px`

---

## 2. Section-by-Section Inventory (Home Page Only)

Total Desktop Height (`1440×900`): `~11,361px`.

1. **Header (`110px` top / `60px` fixed on scroll)**
   - **Top state (`110px`)**: Two-tier right column (`49px` contact bar: hours `6 a.m - 9 p.m (Mon - Sun)`, phone `+259 (0) 256 215`, email `contact@strongx.com`; `1px` `#1a1a1a` divider; `60px` nav bar: `Home`, `About us`, `Services` hover dropdown, `Blog`, `Contact us` + `Try for FREE` button). Diagonal `1px` `#1a1a1a` separator on left of right column.
   - **Hover states**: Contact phone/email `#dcdcdc` → `#ffffff`; Nav links `#bdbdbd` → `#ffffff`; `Services` dropdown (`bg-[#121212] border-[#222222] rounded-[8px]`, items `Gym`, `Yoga`, `Kickfit`, `Group-X`, `Swimming` at `16px` normal `#efefef` with `hover:bg-white/5`, no yellow hover); `Try for FREE` (`128×36px`, `#efd915` → `#f0dd35`).
   - **Scrolled state (`60px` fixed, no slide-in delay)**: Single row (`Logo` left, centered `Nav`, `Try for FREE` right, wide `px-6` container per user preference).

2. **Hero Section (`#hero-section`, `100vh` with Header = `calc(100vh - 110px)` on desktop)**
   - Full-bleed athlete background (`mQQvrq8NMRY7rWMxsKhWbEmR8dM.jpg`, `1440×955`+) with dark gradient vignette.
   - Left vertical social rail: top/bottom `1px` `white/30` lines, rotated `"Follow us:"` (`writing-mode: vertical-rl`), 4 icons (`X`, `Instagram`, `LinkedIn`, `YouTube`) with upward slide-swap hover (`translate-y-full` → `0`, white). Mobile/tablet: 4 icons bottom-left.
   - Centered copy:
     - Rotating spotlight border pill (`Trusted by 100k+ clients`, `#ffffff`/`#efefef` fill, `#121212` text, 4s linear rotating highlight).
     - `h1`: `TRANSFORM` (white) / `BODY AND MIND` (`#efd915`) / `AT STRONGX` (white).
     - Subtitle (`540px` max-width).
     - `See more` CTA (`152×48px`, `#efd915` → `#f0dd35`, arrow glides right & fades on hover).

3. **Double Ticker (`#double-ticker`, `216px` height)**
   - Two crossed full-width diagonal ribbons forming an X (`-3deg` white `#ffffff` scrolling left, `+3deg` yellow `#efd915` scrolling right).
   - Text: `GYM  •  YOGA  •  KICKFIT  •  GROUP-X  •  SWIMMING  •` in `Orbitron` `900` `#121212` separated by circular dots (`•`). Note: must keep translate centering separate from `rotate()` so CSS transform does not clobber centering.

4. **Our Services (`#our-services`, `padding: 48px 0 64px`)**
   - Heading `OUR SERVICES` (`#efd915`, `48px` Orbitron `900`) + subtitle (`#dcdcdc`).
   - 5 edge-to-edge vertical cards (`grid-cols-1 lg:grid-cols-5`, `gap-0`, `h-[627px]` on desktop, stacked edge-to-edge on mobile) for `GYM`, `YOGA`, `KICKFIT`, `GROUP-X`, `SWIMMING` with hover brighten + subtle zoom + yellow title highlight. Staggered upward reveal (`y: 104 → 0`, `delay: idx * 0.1`).

5. **Feature 1 (`#feature-1`, `padding: 24px 0 88px`)**
   - Both heading lines `LET'S US TRANSFORM YOUR` / `FITNESS JOURNEY` in **`#efd915`**, subtitle `#dcdcdc`.
   - 4 stats (`+100K` Clients, `80` Expert trainers, `8` Branchs, `10` Year of experience) in `Orbitron` `48px` `#efd915`.
   - Wide peeking carousel: active center slide **`1080×608px`** (`aspect-[16/9] max-w-[1080px]`) with left/right peeking slides (`opacity-30`), `<` `>` arrow buttons inside the slide, and **3 pagination dots overlaid inside the bottom of the active slide**.

6. **Feature 2 (`#feature-2`, `padding: 96px 40px`)**
   - Full-bleed dim background (`2AmDHmcEtUuynT8pV9nsBLAMYeU.png`) + `bg-black/85`.
   - Left column: Both heading lines `5-STAR PREMIUM` / `FITNESS CENTER` in **`#efd915`**, 3 facility rows with the exact extracted StrongX yellow SVGs (`28×28`, `30×27`, `22×30`) inside `#363105` boxes.
   - Right column: Vertical peeking carousel (`512×286px` top/bottom peeks + `640×358px` active center slide with controls).

7. **Body Transform (`#body-transform-desktop`, `padding: 72px 40px`)**
   - Both heading lines `LET'S SEE OUR STUDENTS` / `HAVE TRANSFORMED` in **`#efd915`**.
   - Left info: StrongX glyph watermark (`opacity-[0.07]`), yellow vertical accent bar + `Name` / `Age`, `9 weeks` / `Before` / `After` table (`Weight`, `Body fast`).
   - Right photos: `BEFORE` & `AFTER` (`296×394px` each), rotating `TRAINED BY STRONGX ·` SVG `textPath` stamp (`4s linear infinite`) overlapping top-right corner of `AFTER`.

8. **Expert Trainers (`#expert-trainers`, `padding: 64px 0 56px`)**
   - Background (`A1Yi2CbcmDfGLrAKZpFKVI8A4.jpg`) + dark fade.
   - Heading `EXPERT TRAINERS` (`#efd915`).
   - Staggered 2-column grid of 4 trainers (`417×600px`), top-left white square social buttons (`32×32px`), vertical rotated name (`#efd915`, `24px`) & role (`#ffffff`, `14px`) under a yellow top bar, and yellow bio card popup on hover.

9. **All Branches (`#all-branchs`, `padding: 48px 40px 112px`)**
   - Heading `ALL BRANCHS` (`#efd915`).
   - Unified `max-w-[1280px] h-[656px]` container splitting Left scrollable branch list (`640px` / 50%, `#121212` cards & `#363105` active card with `#efd915` border) and Right **real embedded Google Maps iframe** (`https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`) directly flush against the scrollbar!

10. **Testimonials (`#testimonials`, `padding: 72px 0 96px`)**
    - Background (`yttWCBVmkuYjgs1AdJTHGUhN1Ho.png`) + dark overlay.
    - Heading `WHAT PEOPLE SAY` (`#ffffff`, `42px`).
    - Infinite horizontal marquee of `640×296px` cards (`256px` portrait left, quote + 5 yellow stars + `“` watermark + name/role right).

11. **Pricing (`#pricing`, `padding: 64px 40px 48px`)**
    - Faint `$` watermarks, `PRICING` (`#efd915`), `"Choose service:"` dropdown (`Gym`, `Yoga`, `Kickfit`, `Group-X`, `Swimming`), Monthly/Annual toggle (`Save 20%`).
    - 3 tier cards (highlighted center card `#efd915` fill with `#121212` text, side cards `#121212` with subtle yellow rim). Internal CTAs scroll smoothly to `#sign-up`.

12. **Latest Blogs (`#blog`, `padding: 80px 40px 88px`)**
    - Heading `OUR LATEST BLOGS` (`#efd915`).
    - Asymmetric 12-col layout: 1 large featured post (`842×618px` / `625px`) left + 2 stacked posts (`471×293px`) right. Clicking opens an in-page article reader modal (no broken secondary routes).

13. **FAQ (`#faq`, `padding: 64px 0 80px`, `bg-[#f0dd35]`)**
    - StrongX glyph watermarks (`#e5d12a`), `FREQUENTLY ASKED QUESTIONS` (`#121212`), 4 expandable items (`max-w-[696px]`), `+` rotates `45°` with spring `stiffness: 400, damping: 40`.

14. **Sign Up (`#sign-up`, `padding: 80px 0`)**
    - Background (`kmAvjr5zErm9krQKCtONNEZmxI4.png`).
    - `max-w-[1024px]` dark card (`bg-black/85 p-8 md:p-12`), both lines of `FREE 7-DAY TRIAL` / `SIGNUP` in **`#efd915`**, left logo divider, right 5-field form (`Name`, `Phone number`, `Email`, `Sevices`, `Branch`, `Submit`).

15. **Footer (`padding: 64px 40px`, `bg-black`)**
    - 4-column grid (`StrongXLogo` + bio, `Support`, `Contact`, `Social media` 4 white squares). Support links open an in-page modal (no 404 routes).

---

## 3. Motion Inventory
- **Scroll-into-view reveals**: `type: "spring", stiffness: 100, damping: 30, mass: 1`, `viewport={{ once: true, amount: 0.2..0.3 }}`, staggered by `0.1s`.
- **Interactive UI transitions**: `type: "spring", stiffness: 400..700, damping: 40..60`.
- **Carousels**: `type: "spring", stiffness: 200..450, damping: 40..55`.
- **Continuous loops**: Hero badge spotlight (`4s linear infinite`), BodyTransform stamp (`4s linear infinite`), DoubleTicker (`26s linear infinite` opposite directions), Testimonials marquee (`34s linear infinite`, pause on hover).

---

## 4. Assets Verified in `public/`
All 55 reference image files exist locally in `public/images/` and all 13 `.woff2` font files exist in `public/fonts/`. Intrinsic dimensions are recorded in `src/data/strongx.ts`.
