# Design System — Editorial Paper-and-Ink Portfolio (Adapted for Raj Shrivas)

> **Reference inspected:** [https://khushm.netlify.app/](https://khushm.netlify.app/) (inspected live on 2026-12-26 via headless Chrome / Playwright + production CSS/JS bundle analysis).
>
> **Verification note:** All colors, font families, sizes, spacing, borders, shadows, rotations, and layout structures below are **verified directly** from the reference site's rendered DOM, computed styles, and production CSS/JS (`assets/index-*.css`, `assets/index-*.js`). Items marked `[TBD]` require **Raj Shrivas's resume** (not yet uploaded to this workspace) or personal assets before implementation.
>
> **Screenshot archive (reference inspection only — do NOT reuse owner's photos/copy):**
> - Desktop hero (1440×900): [01-home-desktop-top.png](file:///C:/Users/Raj/.gemini/antigravity/brain/13bb8b67-d112-4bfd-8bce-9a727293407b/khushm-screenshots/01-home-desktop-top.png)
> - Full desktop page (1440×8848): [02-home-desktop-full.png](file:///C:/Users/Raj/.gemini/antigravity/brain/13bb8b67-d112-4bfd-8bce-9a727293407b/khushm-screenshots/02-home-desktop-full.png)
> - Experience band: [03-home-scroll-02-y1500.png](file:///C:/Users/Raj/.gemini/antigravity/brain/13bb8b67-d112-4bfd-8bce-9a727293407b/khushm-screenshots/03-home-scroll-02-y1500.png)
> - Projects band: [03-home-scroll-06-y4500.png](file:///C:/Users/Raj/.gemini/antigravity/brain/13bb8b67-d112-4bfd-8bce-9a727293407b/khushm-screenshots/03-home-scroll-06-y4500.png)
> - Education & Skills bands: [03-home-scroll-08-y6000.png](file:///C:/Users/Raj/.gemini/antigravity/brain/13bb8b67-d112-4bfd-8bce-9a727293407b/khushm-screenshots/03-home-scroll-08-y6000.png)
> - Hobbies band: [03-home-scroll-10-y7500.png](file:///C:/Users/Raj/.gemini/antigravity/brain/13bb8b67-d112-4bfd-8bce-9a727293407b/khushm-screenshots/03-home-scroll-10-y7500.png)
> - Contact & Footer: [03-home-scroll-11-y8250.png](file:///C:/Users/Raj/.gemini/antigravity/brain/13bb8b67-d112-4bfd-8bce-9a727293407b/khushm-screenshots/03-home-scroll-11-y8250.png)
> - Intro video modal: [deep-01-intro-modal.png](file:///C:/Users/Raj/.gemini/antigravity/brain/13bb8b67-d112-4bfd-8bce-9a727293407b/khushm-screenshots/deep-01-intro-modal.png)

---

## 1. Visual Identity & Architectural Concept

The reference is a **single-page editorial SPA** built with **React 19.2.7 + Vite + Tailwind CSS v3 + Lucide React**. It intentionally has **no dark mode** and **no boxed outer page border** — instead it uses a tactile **warm stationery / paper-and-ink** aesthetic with alternating full-width cream and parchment bands, dotted notebook-grid hero & contact sections, rotated handwritten "stamp" eyebrows, Polaroid hobby cards, and subtle organic SVG strokes.

- **Single theme only:** Warm light mode (`#f7f2e9` base canvas, `#232526` charcoal ink). No `dark:` classes, no `localStorage`, no theme switcher exist in the reference.
- **No client-side subpage routes:** Every nav item smooth-scrolls to a section anchor on `/`. External/file links open PDFs or external profiles in new tabs.
- **Section rhythm:** Alternates between `bg-paper` (`#f7f2e9`), `dot-grid` on `bg-paper`, and `bg-paperDim/60` (`rgba(239, 232, 216, 0.6)`).

---

## 2. Verified Color Palette

All custom Tailwind theme tokens extracted directly from the compiled stylesheet:

| Token Name | Hex / Value | RGB | Usage |
| :--- | :--- | :--- | :--- |
| `paper` | `#f7f2e9` | `rgb(247, 242, 233)` | Global page background, base section surface |
| `paperDim` | `#efe8d8` | `rgb(239, 232, 216)` | Hover background for nav links/buttons, image fallbacks, scrollbar track, alternate section tint at 60% (`rgba(239, 232, 216, 0.6)`) |
| `cream` | `#fffdf8` | `rgb(255, 253, 248)` | Elevated cards, navbar (`bg-cream/90`), stamp badges (`bg-cream/70`), social pills, stat stickers, Polaroid frames, modal card, light button text |
| `ink` | `#232526` | `rgb(35, 37, 38)` | Primary headings, primary body emphasis, solid dark CTA fill, dark button borders, modal overlay (`bg-ink/80`), hairlines (`border-ink/10`, `border-ink/15`) |
| `inkSoft` | `#4a4b4c` | `rgb(74, 75, 76)` | Paragraphs, nav links (rest state), metadata, footer text, subtle labels |
| `marigold` | `#c9862b` | `rgb(201, 134, 43)` | Accent border (stamp badges), text selection highlight, scrollbar thumb, pill tint base (`bg-marigold/10`, `border-marigold/30`) |
| `marigold-dark` | `#9c6a1f` | `rgb(156, 106, 31)` | Role ticker text, hero metric values (left stack), company/school links, bullet markers in Experience, primary CTA hover fill, monogram hover |
| `marigold-light` | `#e8b85e` | `rgb(232, 184, 94)` | Dashed organic SVG halo behind hero portrait, avatar fallback circle tint (`bg-marigold-light/40`) |
| `moss` | `#4c6b52` | `rgb(76, 107, 82)` | Dashed intro CTA border, Education circular icon badges, focus-visible outline (`2px solid #4c6b52`), stamp border, skill pill tint (`bg-moss/10`, `border-moss/30`) |
| `moss-dark` | `#354b39` | `rgb(53, 75, 57)` | Hero kicker text, right-stack hero metric values, dashed CTA text, Education/About/Projects stamp text, project bullet triangles (`▸`) |
| `moss-light` | `#7c9a82` | `rgb(124, 154, 130)` | Secondary moss accent defined in Tailwind bundle |
| `coral` | `#c1554a` | `rgb(193, 85, 74)` | Hobbies & Skills stamp badges, coral skill pills (`bg-coral/10`, `border-coral/30`), Polaroid `#hashtag` text, template badge |
| `coral-light` | `#de8a7e` | `rgb(222, 138, 126)` | Secondary coral accent defined in Tailwind bundle |

### Transparency / Utility Color Variants (Verified)
- Borders: `border-ink/10` (`#2325261a`), `border-ink/15` (`#23252626`), `hover:border-ink/40` (`#23252666`), `border-marigold/30` (`#c9862b4d`), `border-moss/30` (`#4c6b524d`), `border-coral/30` (`#c1554a4d`)
- Overlays & glass: `bg-cream/90` (`#fffdf8e6` on navbar), `bg-cream/85` (`#fffdf8d9` over experience card photos), `bg-cream/70` (`#fffdf8b3` on stamp pills), `bg-ink/80` (`#232526cc` modal backdrop)
- Text selection: `::selection { color: #fffdf8; background: #c9862b; }`
- Custom scrollbar: `10px` wide, track `#efe8d8`, thumb `#c9862b` with `border-radius: 8px`
- Focus ring (a11y): `a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible { outline: 2px solid #4c6b52; outline-offset: 3px; border-radius: 4px; }`

---

## 3. Typography System

Four Google Fonts loaded via `<link>` in `index.html`:

```html
https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700;800&family=Caveat:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap
```

| Token / Class | Font Family | Verified Loaded Weights | Usage |
| :--- | :--- | :--- | :--- |
| `font-display` | `Instrument Serif, serif` | `400` normal, `400` italic | Navbar wordmark (italic), Hero H1, Section H2s, Card H3s (Experience, Projects, Education), Contact H2, Modal title |
| `font-body` | `Inter, sans-serif` | `400`, `500` (loaded; `400–800` requested) | Global body copy, nav links, buttons, descriptions, bullets, footer copyright |
| `font-hand` / `.stamp` | `Caveat, cursive` | `500` (loaded; `500–700` requested) | Eyebrow pill stamps, hero kicker, `scroll on`, `role 01` annotations, Skills category headings, Polaroid titles, Contact kicker |
| `font-mono` | `JetBrains Mono, monospace` | `400` (loaded; `400–600` requested) | Hero role ticker, metric labels (uppercase), dates/locations, GPA line, tech/skill pills, Polaroid `#tags`, footer tagline |

### Verified Type Scale (Desktop `1440px` → Tablet `768px` → Mobile `390px`)

| Element | Classes | Size (`1440px`) | Line Height | Color |
| :--- | :--- | :--- | :--- | :--- |
| Navbar monogram | `font-display italic text-2xl` | `24px` | `32px` | `#232526` |
| Navbar links | `font-body text-sm` | `14px` | `20px` | `#4a4b4c` |
| Hero kicker | `stamp text-2xl -rotate-1` | `24px` | `32px` | `#354b39` |
| Hero H1 | `font-display text-5xl sm:text-6xl md:text-7xl leading-[1.05]` | `72px` (`48px` mobile, `60px` sm, `72px` md+) | `72px` desktop (`50.4px` mobile) | `#232526` |
| Hero rotating role | `font-mono text-lg sm:text-xl` | `20px` (`18px` mobile) | `28px` | `#9c6a1f` |
| Hero tagline | `text-inkSoft text-lg leading-relaxed` | `18px` | `29.25px` | `#4a4b4c` |
| Section stamp badge | `stamp text-xl leading-none tracking-wide` | `20px` | `20px` | Tone-matched |
| Section H2 | `font-display text-4xl sm:text-5xl` | `48px` (`36px` mobile) | `48px` | `#232526` |
| Experience / Education H3 | `font-display text-2xl sm:text-3xl` | `30px` (`24px` mobile) | `36px` | `#232526` |
| Project H3 | `font-display text-2xl` | `24px` | `32px` | `#232526` |
| Skill card H3 | `stamp text-2xl -rotate-1` | `24px` | `32px` | `#232526` |
| Polaroid title | `font-hand text-2xl leading-none` | `24px` | `24px` | `#232526` |
| Stat value | `font-display text-2xl leading-none` | `24px` | `24px` | `#9c6a1f` (left) / `#354b39` (right) |
| Stat label | `font-mono text-[11px] uppercase tracking-wide` (`10px` mobile) | `11px` | — | `#4a4b4c` |
| Body / About paragraph | `text-lg leading-relaxed` | `18px` | `29.25px` | `#4a4b4c` |
| Card bullet (Project) | `text-sm leading-relaxed` | `14px` | `22.75px` | `#232526e6` |
| Tech / skill pill | `font-mono text-xs` | `12px` | `16px` | Tone-matched |
| Contact H2 | `font-display text-4xl sm:text-5xl leading-tight` | `48px` | `60px` | `#232526` |
| Footer copyright / tagline | `text-sm` / `font-mono text-xs` | `14px` / `12px` | `20px` / `16px` | `#4a4b4c` |

---

## 4. Shadows, Borders, Radii & Decorative Patterns

### Box Shadows (Verified Custom Tokens)
```css
/* Standard elevated card, navbar pill, dark CTA */
shadow-card:  0 10px 30px -12px #23252640; /* rgba(35,37,38,0.25) */

/* Hover-lifted project card, hero portrait, Polaroids, intro modal */
shadow-lift:  0 18px 40px -16px #23252659; /* rgba(35,37,38,0.35) */

/* Stamp eyebrow pills, Education floating circular badges */
shadow-stamp: 0 2px 0 #23252626;           /* rgba(35,37,38,0.15) */
```

### Decorative Background Textures
1. **Primary Dot Grid (`.dot-grid` — Hero & Contact):**
   ```css
   .dot-grid {
     background-image: radial-gradient(circle, #23252629 1px, transparent 1.4px);
     background-size: 20px 20px;
   }
   ```
2. **Fallback Dot Grid (`.bg-dot-grid .bg-dots` — missing experience/project image fallback):**
   ```css
   .bg-dot-grid { background-image: radial-gradient(circle, #23252624 1px, transparent 1px); }
   .bg-dots     { background-size: 18px 18px; }
   ```
3. **Hero Portrait Organic Dashed Halo (inline SVG behind portrait):**
   ```jsx
   <svg className="absolute -inset-4 -z-10 text-marigold-light" viewBox="0 0 300 300" fill="none">
     <path
       d="M40 150 C 40 70, 110 30, 150 30 C 230 30, 270 80, 260 150 C 250 230, 190 270, 140 265 C 60 258, 40 210, 40 150 Z"
       stroke="currentColor" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round"
     />
   </svg>
   ```
4. **Defined but Unused Utility (`.torn-edge`):** Exists in CSS bundle (`16px×16px` zig-zag sawtooth `linear-gradient(135deg/225deg)`) at `14px` height, not visibly applied to homepage sections in current build.

### Border Radii
- Polaroid frames: `rounded-sm` (`2px`)
- Nav hover pill / buttons: `rounded-lg` (`8px`)
- Primary / Secondary / Dashed CTAs & Modal close: `rounded-xl` (`12px`)
- Floating Navbar, Mobile Drawer, Stat Stickers, Skills Cards, Intro Modal: `rounded-2xl` (`16px`)
- Experience Cards, Project Cards, Education Cards: `rounded-3xl` (`24px`)
- Hero Portrait Frame: `rounded-[2rem]` (`32px`) with `border-4 border-cream`
- Eyebrow Stamp Badges, Social Chips, Skill Pills, Education Badge Circles: `rounded-full` (`9999px`)

### Deliberate Tactile Rotations (Tailwind Custom Stops)
Verified classes in compiled CSS: `-rotate-3` (`-3deg`), `-rotate-2.5` (`-2.5deg`), `-rotate-2` (`-2deg`), `-rotate-1.5` (`-1.5deg`), `-rotate-1` (`-1deg`), `rotate-1` (`1deg`), `rotate-1.5` (`1.5deg`), `rotate-2` (`2deg`), `rotate-2.5` (`2.5deg`), `rotate-3` (`3deg`), `hover:rotate-0` (`0deg`).

---

## 5. Complete Section-by-Section Architecture & Spacing

Container widths vary intentionally across sections to optimize reading measure and card rhythm. Every main content section uses `py-24` (`96px` top/bottom padding) except Hero (`pt-32 sm:pt-40 pb-20` → `160px` top / `80px` bottom on desktop) and Footer (`py-8` → `32px`).

| # | Section (`id`) | Max Width | Background | Reference Height (`1440px`) | Key Component Structure |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 0 | **Header / Navbar** (`fixed`) | `max-w-6xl` (`1152px`) | `bg-cream/90 backdrop-blur` inside `rounded-2xl border border-ink/10 shadow-card` | `90px` top (`74px` scrolled); inner nav `58px` | Italic serif monogram left (`Raj S.` — `[TBD]`), 7 anchor buttons right (`About`, `Experience`, `Projects`, `Education`, `Skills`, `Hobbies`, `Contact`). Hamburger `< 1024px`. |
| 1 | **Hero** (`#hero`) | `max-w-6xl` | `bg-paper dot-grid` | `826px` | 2-col grid `lg:grid-cols-[1.15fr_0.85fr] gap-14`. Left: `Caveat` kicker, `Instrument Serif` H1 (`Raj Shrivas`), rotating `JetBrains Mono` role ticker, tagline `[TBD]`, 3 CTAs (`Get in touch`, `Resume`, dashed `60-sec intro`), wrapped pill social links `[TBD]`. Right: `aspect-[4/5]` portrait card + dashed SVG halo + 4 tilted stat stickers straddling left (`-left-16 top-6`) & right (`-right-10 bottom-6`) edges `[TBD]`. Centered `scroll on` + bouncing down arrow below. |
| 2 | **About** (`#about`) | `max-w-4xl` (`896px`) | `bg-paper` | `830px` | `SectionHeader` (`about me`, moss stamp, index `0`) + stacked editorial prose paragraphs (`space-y-5 text-lg text-inkSoft leading-relaxed`) `[TBD from Raj's resume]`. |
| 3 | **Experience** (`#experience`) | `max-w-4xl` (`896px`) | `bg-paperDim/60` | `2598px` | `SectionHeader` (`on the job`, marigold stamp, index `1`) + `space-y-8` stack of rounded-3xl cards. Each card has full-bleed background photo (`opacity-[0.7]`) covered by `bg-cream/85` scrim (dot-grid fallback on error), top-right `role 0X` Caveat stamp (`-rotate-2.5` / `rotate-2.5`), title + linked company + right-aligned mono dates/location, blurb, moss skill pills, `▸` marigold-dark bullet list. `[TBD from Raj's resume]`. |
| 4 | **Projects** (`#projects`) | `max-w-6xl` (`1152px`) | `bg-paper` | `1431px` | `SectionHeader` (`the builds`, moss stamp, index `2`) + `grid md:grid-cols-2 gap-8`. Card: `rounded-3xl bg-cream border border-ink/10 shadow-card hover:shadow-lift`, top `aspect-[16/9]` screenshot (`group-hover:scale-105`), `p-6`, serif H3, mono period, marigold stack pills, summary, `▸` moss-dark bullets, bottom link row (`Demo ↗`, `GitHub ↗`, etc.). **Raj Shrivas's 3 projects:** (1) *Smart Civic Complaint System (Civis)*, (2) *Real-Time Hand Gesture to Text Translation System*, (3) *Smart Car Parking System with Route Guidance*. *(Note: with 3 items in a 2-col grid, card #3 sits in row 2 left unless spanned or balanced — preserve 2-col card design faithfully and decide final symmetry at approval time.)* |
| 5 | **Education** (`#education`) | `max-w-4xl` (`896px`) | `bg-paperDim/60` | `738px` | `SectionHeader` (`school notes`, moss stamp, index `3`) + `space-y-10`. Card: `rounded-3xl bg-cream p-6 sm:p-8 shadow-card` with **overlapping circular `w-14 h-14` moss icon badge** at `-top-5 -left-5` alternating `-rotate-2.5` / `rotate-2.5` (graduation cap / book icons), content offset `pl-6`, serif degree, marigold school link, mono date + GPA, moss coursework pills. `[TBD from Raj's resume]`. |
| 6 | **Skills** (`#skills`) | `max-w-5xl` (`1024px`) | `bg-paper` | `1076px` | `SectionHeader` (`the toolkit`, coral stamp, index `0`) + `grid sm:grid-cols-2 gap-6`. 6 cards (`rounded-2xl border border-ink/10 bg-cream p-6`), `Caveat` `text-2xl -rotate-1` category title, wrapped `font-mono text-xs px-3 py-1.5 rounded-full border` pills cycling tone per card: **Card 0/3 = marigold**, **Card 1/4 = moss**, **Card 2/5 = coral**. `[TBD from Raj's resume]`. |
| 7 | **Hobbies** (`#hobbies`) | `max-w-5xl` (`1024px`) | `bg-paperDim/60` | `744px` | `SectionHeader` (`off the clock`, coral stamp, index `3`) + `grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8`. Polaroid cards: `bg-cream p-3 pb-5 rounded-sm shadow-lift` cycling rotations `[-rotate-3, rotate-2, -rotate-2, rotate-3]` with `hover:rotate-0`. Inside: `aspect-square` photo, `font-hand text-2xl` title, short blurb, `font-mono text-xs text-coral` `#hashtag`. `[TBD — Raj's hobbies/photos]`. |
| 8 | **Contact** (`#contact`) | `max-w-3xl` (`768px`) | `bg-paper dot-grid` | `520px` | Centered layout: `stamp text-2xl text-marigold-dark -rotate-1` (`let's talk`), `font-display text-4xl sm:text-5xl` headline `[TBD target roles]`, subtitle, 2 centered CTAs (solid dark `Email me` + outlined `LinkedIn`). |
| 9 | **Footer** | `max-w-6xl` | `bg-paper` + `border-t border-ink/10` | `85px` | `flex flex-col sm:flex-row items-center justify-between gap-3`. Left: `© 2026 Raj Shrivas. All rights reserved.` Right: `font-mono text-xs` tagline (`always learning · always building` or Raj's preferred motto). |

---

## 6. Component Checklist to Recreate

1. `Navbar` (floating frosted pill, scroll-height transition, smooth-scroll links, mobile 2-col dropdown drawer)
2. `Hero` (dot-grid section, kicker, serif H1, `RoleTicker`, tagline, 3 CTA variants, social pill strip, portrait frame with SVG dashed halo & initials fallback, desktop floating stat stickers & mobile 2×2 stat grid, scroll-down prompt)
3. `IntroModal` (dark backdrop overlay, YouTube `<iframe>` embed or clean empty-state fallback, Close button + recommended `Escape` key handler)
4. `StampBadge` & `SectionHeader` (rotated Caveat pill eyebrow + display H2)
5. `useReveal` hook (`IntersectionObserver` one-shot scroll reveal)
6. `About` section
7. `ExperienceCard` & `Experience` section (photo scrim + dot-grid fallback + `role 0X` handwritten corner tag)
8. `ProjectCard` & `Projects` section (for Raj Shrivas's 3 projects with image hover zoom + lift shadow + optional link row)
9. `EducationCard` & `Education` section (overlapping tilted circular icon badge)
10. `SkillGroupCard` & `Skills` section (alternating marigold/moss/coral pill palette)
11. `PolaroidCard` & `Hobbies` section (4-column tilted photo frames straightening on hover)
12. `Contact` section & `Footer`

---

## 7. Content Replacement Mapping (Raj Shrivas)

| Field | Status | Target Value / Action |
| :--- | :--- | :--- |
| Full Name / Monogram | Verified from prompt | `Raj Shrivas` / `Raj S.` (confirm preferred short mark) |
| Target Roles (ticker) | `[TBD — resume]` | Array of 3–4 roles from Raj's resume |
| Hero Tagline & Bio | `[TBD — resume]` | Replace completely from Raj's resume |
| Email, Phone, Location, Social URLs | `[TBD — resume]` | Provide mailto, LinkedIn, GitHub, coding profiles |
| Hero 4 Metrics | `[TBD — resume]` | Provide 4 quantified highlights (e.g., projects, internships, CGPA, etc.) |
| Resume PDF | `[TBD — upload]` | Upload Raj's PDF resume |
| 60-sec Intro Video ID | Optional | Provide YouTube video ID or keep fallback / adjust CTA |
| Experience Entries | `[TBD — resume]` | Populate roles, companies, dates, stacks, impact bullets |
| Projects (3 required) | Names confirmed; details `[TBD]` | **1.** Smart Civic Complaint System (Civis)<br>**2.** Real-Time Hand Gesture to Text Translation System<br>**3.** Smart Car Parking System with Route Guidance |
| Education Entries | `[TBD — resume]` | Degree(s), university, dates, CGPA, coursework |
| Skills Categories | `[TBD — resume]` | Organize into 4–6 categories using alternating marigold/moss/coral pills |
| Hobbies (4 cards) | `[TBD]` | Optional personal cards + photos |
| **No original assets copied** | Enforced | Zero reuse of original owner's name, bio, photos, projects, links, or PDFs |

---

## 8. Recommended Frontend Stack

Matches the reference architecture directly with zero unnecessary bloat:
- **React 19** + **Vite** (fast SPA build matching reference)
- **Tailwind CSS v3** (or v4 with equivalent `@theme` tokens for exact custom colors, shadows, and fractional rotate stops `-2.5`, `1.5`, `2.5`)
- **Lucide React** (matches reference icon style & crisp 2px stroke weight)
- **Google Fonts** (`Instrument Serif`, `Inter`, `Caveat`, `JetBrains Mono`)
- **Native CSS transitions + `IntersectionObserver`** (no Framer Motion / GSAP needed — the reference itself achieves 100% of its motion with pure CSS + one ~10-line hook)
- **Static data module** (`src/data/content.ts` or `.js`) so Raj Shrivas can update projects, experience, and resume PDF cleanly
