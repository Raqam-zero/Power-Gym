# StrongX Fitness — Design System, Motion Inventory & Asset Specification

Reference URL: `https://strongx.framer.website/`
Extraction Date: 2026-12-23
Measured Reference Viewport Metrics (Headless Chrome CDP):
- **Desktop (`1440x900`)**: `scrollHeight: 11361px`, `overflowX: 0`
- **Tablet (`768x1024`)**: `scrollHeight: 16520px`, `overflowX: 0`
- **Mobile (`390x844`)**: `scrollHeight: 13828px`, `overflowX: 0`

---

## 1. Design Tokens

### 1.1 Color Palette (`:root`)
| Token Name | Hex | RGB | Role |
| :--- | :--- | :--- | :--- |
| `--color-bg-black` | `#000000` | `rgb(0, 0, 0)` | Canvas background, header, footer |
| `--color-surface-dark` | `#121212` | `rgb(18, 18, 18)` | Card fills, dropdowns, testimonials base (`--token-cd2abb60`) |
| `--color-surface-elevated` | `#1a1a1a` | `rgb(26, 26, 26)` | Pricing selects, form inputs, secondary panels (`--token-004a887d`) |
| `--color-accent-yellow` | `#efd915` | `rgb(239, 217, 21)` | Brand primary yellow: display accents, CTAs, featured pricing card (`--token-017e909d`) |
| `--color-accent-yellow-bright` | `#f0dd35` | `rgb(240, 221, 53)` | Full-bleed FAQ background (`--token-d2c656dc`) |
| `--color-accent-yellow-hover` | `#dec912` | `rgb(222, 201, 18)` | CTA hover, billing toggle track (`--token-27cd4795`) |
| `--color-accent-yellow-muted` | `#bfad0d` | `rgb(191, 173, 13)` | Muted yellow borders & highlights (`--token-7c0e88f0`) |
| `--color-accent-olive-tint` | `#363105` | `rgb(54, 49, 5)` | Active branch tint, feature icon tiles, dark card CTA fill (`--token-c33221b8`) |
| `--color-text-white` | `#ffffff` | `rgb(255, 255, 255)` | High-contrast white headings & active nav (`--token-32d8ca55`) |
| `--color-text-primary` | `#efefef` | `rgb(239, 239, 239)` | Primary body copy & light ticker ribbon (`--token-fd0eba5c`) |
| `--color-text-light` | `#dcdcdc` | `rgb(220, 220, 220)` | Section subtitles & descriptions (`--token-337fce8b`) |
| `--color-text-silver` | `#bdbdbd` | `rgb(189, 189, 189)` | Secondary nav links, footer copy (`--token-195de5cc`) |
| `--color-text-muted` | `#989898` | `rgb(152, 152, 152)` | Captions, table headers, subdued labels (`--token-f287ace4`) |
| `--color-text-dim` | `#7c7c7c` | `rgb(124, 124, 124)` | Input placeholders (`--token-d8d8b136`) |
| `--color-border-muted` | `#656565` | `rgb(101, 101, 101)` | Dividers & hairlines (`--token-ab88c76b`) |
| `--color-tag-exercise` | `#d9383a` | `rgb(217, 56, 58)` | Blog category pill (`Excersice`) |
| `--color-tag-weightloss` | `#e66a1f` | `rgb(230, 106, 31)` | Blog category pill (`Weight loss`) |
| `--color-tag-nutrition` | `#3fa637` | `rgb(63, 166, 55)` | Blog category pill (`Nutrition`) |

### 1.2 Typography & Self-Hosted Fonts (`public/fonts/`)
Loaded locally with `next/font/local` (zero external font requests):
- **Display**: `Orbitron` (`500`, `800`, `900`) — geometric uppercase headings, stats, logo wordmark (`StrongX`, mixed case in brand lockup).
- **Body / UI**: `Space Grotesk` (`400`, `700`).
- **Editorial / UI Accents**: `Plus Jakarta Sans` (`500`) & `Inter` (`400`, `600`, `700`, `900`).

| Preset | Font | Desktop (`>=1200px`) | Tablet (`810–1199px`) | Mobile (`<=809px`) | Weight | Line Height | Tracking | Transform |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Hero `h1` (`laqdr6`) | Orbitron | `100px` | `84px` | `37px` | `900` | `100%` (mob `115%`) | `0px` (mob `-0.1px`) | `uppercase` |
| Section `h2` (`1iu8ivl`) | Orbitron | `48px` | `48px` | `32px` | `900` | `120%` | `0px` | `uppercase` |
| Subheading `h3` (`1vyy6oe`) | Orbitron | `36px` | `36px` | `28px` | `900` | `130%` | `0px` | `uppercase` |
| Card Title `h4` (`perucc`) | Orbitron | `28px` | `28px` | `22px` | `900` | `120%` | `0px` | `uppercase` |
| Large UI `h5` (`1o642d9`) | Space Grotesk | `32px` | `32px` | `24px` | `700` | `120%` | `0em` | `none` |
| Ticker / Plan `h6` (`1nw1yf5`) | Orbitron | `24px` | `24px` | `20px` | `900` | `140%` | `0em` | `uppercase` |
| Small Heading `h6` (`v0qeok`) | Orbitron | `16px` | `16px` | `16px` | `900` | `140%` | `0em` | `uppercase` |
| Lead Subtitle (`vj460o`) | Space Grotesk | `20px` | `18px` | `16px` | `400` | `160%` | `0em` | `none` |
| Pricing Unit (`s5dt0r`) | Space Grotesk | `20px` | `20px` | `18px` | `700` | `160%` | `0em` | `none` |
| Body Large (`1aii666`) | Space Grotesk | `18px` | `18px` | `16px` | `400` | `160%` | `0em` | `none` |
| Nav / CTA Bold (`19q2a3f`) | Space Grotesk | `16px` | `16px` | `16px` | `700` | `180%` | `0em` | `none` |
| Body Regular (`lcwvc7`) | Space Grotesk | `16px` | `16px` | `15px` | `400` | `180%` | `0em` | `none` |
| Small Bold (`r3skd8`) | Space Grotesk | `14px` | `14px` | `14px` | `700` | `180%` | `0em` | `none` |
| Small Regular (`1bs7zyd`) | Space Grotesk | `14px` | `14px` | `14px` | `400` | `180%` | `0em` | `none` |
| Caption (`1nducdz`) | Space Grotesk | `12px` | `12px` | `12px` | `400` | `160%` | `0em` | `none` |

### 1.3 Breakpoints, Spacing & Radii
- **Breakpoints**: Desktop `>= 1200px`, Tablet `810px–1199px`, Mobile `<= 809px`.
- **Container Max Widths**: Full-bleed `1440px`, Blog bento `1360px`, Branches & Feature 2 `1280px`, Pricing `1200px`, Expert Trainers `1120px`, Stats `1080px`, Signup card `1000px`, FAQ stack `696px`.
- **Radii**: Primary buttons & selects `8px`, FAQ & blog cards `12px`, Pricing outer shell `18px` (`2px` gradient rim) / inner `16px`, Map & signup container `16px`, Badge pill & carousel dots `9999px`.

---

## 2. Section-by-Section Structure (Top to Bottom)

1. **Header (`110px` initial + `60px` sticky scroll bar)**
   - Desktop initial (`110px`): Left black zone with yellow StrongX emblem + mixed-case `StrongX` wordmark, separated by a `24deg` diagonal line from the right 2-tier stack (`50px` utility bar with hours `6 a.m - 9 p.m (Mon - Sun)`, phone `+259 (0) 256 215`, email `contact@strongx.com`; `60px` primary nav with `Home`, `About us`, `Services ⌄` dropdown, `Blog`, `Contact us`, and yellow `Try for FREE` button).
   - Desktop sticky (`60px`): Appears fixed at `top: 0` when `scrollY > 110px`.
   - Tablet / Mobile (`< 1200px`): `60px` header with `StrongX` lockup and two-bar hamburger menu opening a full-screen dark drawer.
2. **Hero Section (`#hero-section`, `790px` below header / `900px` total first viewport)**
   - Full-bleed gym cable-pull background (`mQQvrq8NMRY7rWMxsKhWbEmR8dM.jpg`, `3028x2010`) with dark vignette gradient.
   - Left vertical social rail: vertical hairlines + vertical `Follow us:` text + X, Instagram, LinkedIn, YouTube icons.
   - Centered stack: frosted white `Trusted by 100k+ clients` pill with thin outer glow ring, 3-line `100px` Orbitron `h1` (`TRANSFORM` / `BODY AND MIND` in `#efd915` / `AT STRONGX`), 20px subtitle, yellow `See more →` button.
3. **Double Diagonal Ticker (`#double-ticker`, `216px` height)**
   - Two crossed infinite ribbons (`-4.5deg` white `#efefef` strip + `+4.5deg` yellow `#efd915` strip) scrolling in opposite directions with `GYM`, `YOGA`, `KICKFIT`, `GROUP-X`, `SWIMMING` separated by dark StrongX emblems.
4. **Our Services (`#our-services`, `924px` height)**
   - Centered `OUR SERVICES` (`#efd915`) + subtitle.
   - 5 edge-to-edge vertical portrait cards (`285x627` on desktop, flush row once settled after staggered vertical reveal): `GYM`, `YOGA`, `KICKFIT`, `GROUP-X`, `SWIMMING`, linking to `/gym`, `/yoga`, `/kickfit`, `/group-x`, `/swimming`.
5. **Feature 1 — Fitness Journey (`#feature-1`, `1131px` height)**
   - Centered `LET’S US TRANSFORM YOUR` / `FITNESS JOURNEY`, description, 4 counters (`+100K` Clients, `80` Expert trainers, `8` Branchs, `10` Year of experience), and wide `864x486` peeking carousel with left/right arrows & 3 dots.
6. **Feature 2 — 5-Star Premium Fitness Center (`#feature-2`, `578px` height)**
   - Subtle dark athlete backdrop (`2AmDHmcEtUuynT8pV9nsBLAMYeU.png`), `1280px` 2-column split: left `5-STAR PREMIUM FITNESS CENTER` + 3 olive-tinted icon feature rows; right vertical peeking facility photo carousel.
7. **Body Transformation (`#body-transform-desktop`, `793px` height)**
   - Centered `LET’S SEE OUR STUDENTS` / `HAVE TRANSFORMED`.
   - 3-slide carousel (`David`, `Johnathan`, `Jimmy`): left stats column (yellow vertical bar, `Name:`/`Age:`, duration badge, `Before`/`After` Weight & Body fast table over faint yellow StrongX watermark) + right paired `BEFORE` and `AFTER` portrait photos with continuously rotating circular `TRAINED BY STRONGX · TRAINED BY STRONGX` SVG stamp overlapping top-right.
8. **Expert Trainers (`#expert-trainers`, `1699px` height)**
   - Dark full-bleed athlete backdrop (`A1Yi2CbcmDfGLrAKZpFKVI8A4.jpg`), centered `EXPERT TRAINERS` header, staggered 2-column grid (`1120px` wide) of 4 trainers (`Liam Daniel`, `Amelia Rose`, `William Garcia`, `Evelyn Clarke`). Each card features top-left white social icon buttons, right-edge vertical rotated label (yellow horizontal bar above yellow name + white role), and spring-animated yellow bio overlay card on hover/tap.
9. **All Branches (`#all-branchs`, `999px` height)**
   - `ALL BRANCHS` header + `1280px` 2-column layout: left scrollable list of 8 US branches (`192x144` thumbnail + phone + address, active `#efd915` border & `#363105` tint); right `656px`-tall interactive vector district map with animated pin, zoom `+`/`-`, coordinates, and external Google Maps link.
10. **Testimonials (`#testimonials`, `559px` height)**
    - Full-bleed athlete background (`yttWCBVmkuYjgs1AdJTHGUhN1Ho.png`), centered `WHAT PEOPLE SAY`, infinite horizontal marquee (pauses on hover) of `640x296` split cards (`Angelia Jolie`, `Michael Field`, `David Leo`) with 5 yellow stars and faint `“` watermark.
11. **Pricing (`#pricing`, `915px` height)**
    - Giant faint `$` background watermarks, `PRICING` title, `Choose service:` dropdown (`Gym`, `Yoga`, `Kickfit`, `Group-X`, `Swimming`), `Monthly billing` / `Annual Billing` toggle switch + `Save 20%` pill.
    - 3 `352x632` cards (`18px` radius): dark service tier card (`2px` subtle yellow gradient border rim), featured solid `#efd915` `FULL SERVICES` card (`$48/month` annual / `$64/month` monthly), and dark `PERSONAL TRAINER` card (`$20+/session` etc.).
12. **Our Latest Blogs (`#blog`, `897px` height)**
    - `OUR LATEST BLOGS` + `1360px` asymmetric 1+2 bento grid (`Conquering Consistency` large left card; `Weight Loss` and `Fuel Your Fitness` stacked right cards) with category pills, dates, and author avatars.
13. **FAQ (`#faq`, `678px` height, `#f0dd35` background)**
    - Full-bleed yellow band with darker yellow StrongX emblem watermarks, `FREQUENTLY ASKED QUESTIONS` heading, and 5 `696px`-wide spring accordions.
14. **Free 7-Day Trial Signup (`#sign-up`, `663px` height)**
    - Full-bleed gym photo (`kmAvjr5zErm9krQKCtONNEZmxI4.png`), centered frosted `#121212/90` 2-column card with trial headline + StrongX logo on left and interactive 5-field form (`Name`, `Phone number`, `Email`, `Sevices`, `Branch`, `Submit`) with confirmation state on right.
15. **Footer (`423px` height)**
    - 4-column top row (`StrongX` bio, `Support` links, `Contact` info, `Social media` white icon squares) + bottom copyright bar.

### Linked Subpages Built
- `/gym`, `/yoga`, `/kickfit`, `/group-x`, `/swimming`
- `/about-us`, `/contact-us`, `/blog`, `/blog/[slug]`, `/support/[slug]`

---

## 3. Motion Inventory

| Component | Trigger | Effect / Properties | Physics / Easing | Timing / Stagger |
| :--- | :--- | :--- | :--- | :--- |
| Sticky Header | `scrollY > 110px` | `y: -64 -> 0`, `opacity: 0 -> 1` | `spring(stiffness: 400, damping: 40)` | Immediate |
| Nav Services Dropdown | Hover / Click | `opacity: 0 -> 1`, `scale: 0.96 -> 1`, `y: -6 -> 0` | `cubic-bezier(0.44, 0, 0.56, 1)` | `150ms` |
| Hero Badge & Lines | Mount | Slide in (`x: ±90 -> 0` / `y: 24..36 -> 0`), `opacity: 0 -> 1` | `spring(stiffness: 100, damping: 30)` | Stagger `0.1s`–`0.55s` |
| Double Diagonal Ticker | Continuous | Opposing infinite horizontal `translate3d(±50%)` | `linear` infinite | `26s` loop |
| Service Cards (5x) | In-view (`once`) + Hover | Scroll: `y: 104 -> 0, opacity: 0 -> 1`; Hover: image `scale(1.06)`, title `#efd915` | `spring(100, 30)` / `500ms ease-out` | Stagger `0.1s` per card |
| Carousels (Feature 1, 2, Transform) | Arrow / Dot Click | Slide transition + crossfade | `spring(stiffness: 500, damping: 60)` | Immediate |
| Circular Stamp Badge | Continuous | `rotate(0deg -> 360deg)` | `linear` infinite | `6s` loop |
| Trainer Bio Overlay | Card Hover / Tap | `opacity: 0 -> 1`, `scale: 0.9 -> 1`, `y: 12 -> 0` | `spring(stiffness: 400, damping: 30)` | `0ms` delay |
| Testimonials Marquee | Continuous (hover pause) | `translate3d(0 -> -50%)` | `linear` infinite | `34s` loop |
| Pricing Billing Switch | Toggle Click | Thumb layout spring + instant tier price update | `spring(stiffness: 700, damping: 60)` | Immediate |
| FAQ Accordion | Row Click | Height `0 <-> auto`, opacity `0 <-> 1`, `+` rotates `45deg` | `spring(stiffness: 500, damping: 55)` | Immediate |

---

## 4. Downloaded Local Assets & Intrinsic Dimensions

All 148 image/SVG assets are stored in `public/images/` and all 13 `.woff2` fonts in `public/fonts/`. Core home assets:

| Asset (`public/images/...`) | Intrinsic Dimensions | Role |
| :--- | :--- | :--- |
| `mQQvrq8NMRY7rWMxsKhWbEmR8dM.jpg` | `3028 x 2010` | Hero background athlete |
| `QCoTSMtHpimr9lp2CmaQOtriXU.png` | `2000 x 1334` | Service Card 1 (Gym) & Feature 1 slide 1 |
| `LqURARtPkDasnz8xNZRw6V7LVc.png` | `989 x 1033` | Service Card 2 (Yoga) |
| `ZiSz1ONCwWlZSSTVgpW4sZm1hI.png` | `714 x 1200` | Service Card 3 (Kickfit) |
| `H2mFADPlDeJZEZVhsqozg6Yc0.jpg` | `836 x 865` | Service Card 4 (Group-X) |
| `JrDw3jtgKjcQOYfgKW5tggM5U.jpg` | `1902 x 3000` | Service Card 5 (Swimming) |
| `xi1UY2Vgw6DC8jegvqw9EfQio.png` | `3876 x 2792` | Feature 1 carousel slide 2 |
| `jkmyDBHwY4QKHAcbt9zzaXIFQA.png` | `2000 x 1333` | Feature 1 carousel slide 3 |
| `2AmDHmcEtUuynT8pV9nsBLAMYeU.png` | `4000 x 1854` | Feature 2 subtle background |
| `ZRkgdTk7bfC1Hb0kDHPt7vPLqOk.png` | `1280 x 853` | Feature 2 facility photo 1 |
| `LBvpiw960P7eEQsfPGn4gM6p5s.png` | `1440 x 1080` | Feature 2 facility photo 2 |
| `hhJrVbRqcHPwU6qm1bxtCr1NuXY.png` | `3000 x 2250` | Feature 2 facility photo 3 |
| `C1L73jv5kSygRY7CLsvDz5CD8.png` | `1536 x 1536` | Body Transform: David Before |
| `6SCzegXOUU039IxoWekc8Npd0A.png` | `1536 x 1536` | Body Transform: David After |
| `62A7xQmdViJaqb0zdQf0alCGBgE.png` | `1453 x 1536` | Body Transform: Johnathan Before |
| `DfZVAWUharKP1TLVdrdGLWV1Y.png` | `1536 x 1536` | Body Transform: Johnathan After |
| `1Qo2J0STBFnLSCmgXzgjSyQTF4.png` | `1384 x 1536` | Body Transform: Jimmy Before |
| `BmR2bK2QlcPCdG2Y7zi5uwQweIo.png` | `1424 x 1536` | Body Transform: Jimmy After |
| `A1Yi2CbcmDfGLrAKZpFKVI8A4.jpg` | `1707 x 2560` | Expert Trainers subtle background |
| `0cLxYA4WrWZauEbVxzvhnZnEeMA.jpg` | `2000 x 3000` | Trainer: Liam Daniel |
| `BkUA7IDTw1F9XeejipAbrAOqMU.jpg` | `928 x 1111` | Trainer: Amelia Rose |
| `CjTKhc1hqRGghfDwFauIOmxorlk.jpg` | `2000 x 3000` | Trainer: William Garcia |
| `jzrHysSekMuteP7XfXiBXwbPvBI.png` | `1652 x 1500` | Trainer: Evelyn Clarke |
| `W1L5fI4RpqurtydbmGY5crv0ItM.jpg` | `2500 x 1666` | Branch: New York |
| `LsEJrnNgbBAk08pLHwNcDRF4oLo.jpeg` | `2000 x 1334` | Branch: Washington |
| `LMf0H8b1MNKO0RwpkoYqfCtUaOg.jpeg` | `2750 x 1833` | Branch: California |
| `64IsefqJykeOf5kk2ETV1gkGQ.jpg` | `1000 x 667` | Branch: Montana |
| `LCCMMGLq0ltGKumFa9u0MHb5o.jpg` | `2121 x 1414` | Branch: Arizona |
| `PGAbUTA6vfEEZzEnxTdQDESoOU.png` | `1500 x 1000` | Branch: New Mexico |
| `DOzktr1SJvtZ2JWlN1robGanA.jpg` | `2121 x 1414` | Branch: Colorado |
| `HJRDzDi84uefoHHZYsokhFiak.png` | `1920 x 1170` | Branch: Texas |
| `yttWCBVmkuYjgs1AdJTHGUhN1Ho.png` | `2560 x 1704` | Testimonials section background |
| `MtoElK2exgWNp9dzR0JkQYBjE.png` | `256 x 296` | Testimonial: Angelia Jolie |
| `JeJN77ttZoOUDbe5pEfbUU9Vsi0.png` | `255 x 274` | Testimonial: Michael Field |
| `YLe9Kg9K38qGqirQAuXQXBV6Xs.png` | `980 x 1233` | Testimonial: David Leo |
| `M5XUWRiN6b0DnOOtZSIYrDN5TQ.jpg` | `3000 x 2088` | Blog 1 cover: Conquering Consistency |
| `HH8KrojyxZx6X20z1r13CSwiiWE.jpg` | `24 x 24` | Blog 1 avatar: Benjamin |
| `1truMc5QP39C9H84qQJEuMaH3M.jpg` | `2048 x 1152` | Blog 2 cover: Weight Loss |
| `5P0eN6qtSxQg8Lrk6rw2GR9e7eI.jpg` | `20 x 30` | Blog 2 avatar: Jessica |
| `AwxeZHpMMezuJ65PAsOHYslnNg.jpg` | `2048 x 1536` | Blog 3 cover: Fuel Your Fitness |
| `G1bC6MQnKLl8c7ZyjwpJlVGuw.jpg` | `20 x 20` | Blog 3 avatar: David |
| `kmAvjr5zErm9krQKCtONNEZmxI4.png` | `2000 x 1333` | Free 7-Day Trial Signup background |
| `6tTbkXggWgQCAJ4DO2QEdXXmgM.svg` | `40 x 40` | Carousel Previous Arrow SVG |
| `11KSGbIZoRSg4pjdnUoif6MKHI.svg` | `40 x 40` | Carousel Next Arrow SVG |
