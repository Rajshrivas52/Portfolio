# Animation & Interaction Inventory — khushm.netlify.app

> **Reference inspected:** [https://khushm.netlify.app/](https://khushm.netlify.app/) (verified via Playwright live inspection + production CSS/JS bundle analysis on 2026-12-26).
>
> **Important:** Zero unverified animations are invented. Every entry below is verified directly in the compiled CSS, React JS bundle, or live headless Chrome behavior.

---

## 1. Animation Stack Summary

| Library / Mechanism | Verified Present? | Evidence |
| :--- | :--- | :--- |
| Framer Motion / Motion | **No** | Zero references in compiled bundle (`228 KB`) |
| GSAP / ScrollTrigger | **No** | Zero references in compiled bundle |
| AOS / Lenis / Typed.js | **No** | Zero references in compiled bundle |
| Native CSS Transitions | **Yes** | Tailwind `transition-*` classes + custom `.reveal` rule |
| Native CSS `@keyframes` | **Yes (1 only)** | Tailwind `animate-bounce` on hero scroll indicator |
| `IntersectionObserver` | **Yes** | Custom `useReveal` hook (`threshold: 0.15`, one-shot) |
| `setInterval` | **Yes (1 only)** | Hero rotating role ticker (`2400ms` interval) |
| Native Smooth Scroll | **Yes** | `html { scroll-behavior: smooth; }` + `scrollIntoView({ behavior: "smooth" })` |
| `prefers-reduced-motion` | **Yes** | Global override disabling smooth scroll, transitions, and animations |

---

## 2. Complete Verified Animation Catalog

### A. Page Load & Continuous / Ambient Animations

| # | Element | Trigger | Properties Animated | Duration | Easing | Delay | Direction / Behavior | Visual Description |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Hero Role Ticker** (`De` component) | Automatic (`setInterval` on mount) | `opacity`, `transform: translateY` | `500ms` (`duration-500`) | `cubic-bezier(0.4, 0, 0.2, 1)` (Tailwind default) | `0ms` (cycles every `2400ms`) | Exit/inactive: `opacity-0 translate-y-3` (`+12px` down). Active: `opacity-100 translate-y-0`. | Cycles endlessly through the roles array inside a clipped `h-[1.3em] overflow-hidden` container (`min-w-[280px] sm:min-w-[360px]`). Outgoing role fades downward while incoming role fades upward into place simultaneously. |
| 2 | **Hero Scroll Down Arrow** (`ArrowDown` Lucide icon) | Continuous on mount | `transform: translateY` | `1s` (Tailwind `animate-bounce` default) | `cubic-bezier(0.8, 0, 1, 1)` down / `cubic-bezier(0, 0, 0.2, 1)` up | `0ms` | Vertical bounce `-25%` → `0%`, infinite | Gentle bouncing cue directly beneath the Caveat `"scroll on"` label. |
| 3 | **Above-the-fold Hero Content** | Page load | **None** | — | — | — | Static on load | No preloader, splash screen, or entrance stagger on hero text, CTAs, portrait, or stat stickers. Portrait shows warm `bg-paperDim` placeholder background until image finishes decoding (`t=300ms` screenshot verified). |

### B. Scroll-Triggered Animations

| # | Element | Trigger | Properties Animated | Duration | Easing | Delay | Direction / Behavior | Visual Description |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 4 | **Navbar Compact Padding** (`<header>`) | `window.scrollY > 24` | `padding-top`, `padding-bottom` (`py-4` → `py-2`, i.e. `16px` → `8px`) | `300ms` (`duration-300`) | `cubic-bezier(0.4, 0, 0.2, 1)` | `0ms` | Shrinks smoothly (`90px` → `74px` total header height) | Keeps the frosted floating pill snugger at the top once the user scrolls past `24px`. Nav surface itself stays `bg-cream/90 backdrop-blur shadow-card`. |
| 5 | **Section Reveal (`useReveal` / `.reveal`)** | `IntersectionObserver` (`threshold: 0.15`, one-shot — unobserved after reveal) | `opacity`, `transform: translateY` | `700ms` (`0.7s`) | `ease` (browser CSS default — no custom timing function specified) | `0ms` | `opacity: 0; translateY(18px)` → `opacity: 1; translateY(0)` (bottom → up) | Applied to: all `SectionHeader` blocks, About paragraphs wrapper, each `ExperienceCard`, each `ProjectCard`, each `EducationCard`, each `SkillGroupCard`, each `PolaroidCard`, and Contact content block. Fires once per element. |

> **Observed note from CSS & JS:** There are **no** parallax scroll effects, **no** scroll-scrubbed timelines, **no** progress bars, and **no** active-section underline highlights in the navbar.

### C. Hover & Micro-Interaction Animations

Verified via both live Playwright hover tests and compiled CSS/JS inspection:

| # | Element | Trigger | Properties Animated | Duration | Easing | Delay | Visual Behavior |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 6 | **Navbar Monogram** | Hover | `color` | `150ms` (`transition-colors`) | `cubic-bezier(0.4, 0, 0.2, 1)` | `0ms` | Ink (`#232526`) shifts to marigold-dark (`#9c6a1f`). |
| 7 | **Navbar Anchor Links** (Desktop & Mobile) | Hover | `color`, `background-color` | `150ms` (`transition-colors`) | `cubic-bezier(0.4, 0, 0.2, 1)` | `0ms` | Text shifts `inkSoft` (`#4a4b4c`) → `ink` (`#232526`); pill background fills `transparent` → `paperDim` (`#efe8d8`). |
| 8 | **Primary CTA** (`Get in touch`, `Email me`) | Hover | `background-color` | `150ms` (`transition-colors`) | `cubic-bezier(0.4, 0, 0.2, 1)` | `0ms` | Solid fill shifts `ink` (`#232526`) → `marigold-dark` (`#9c6a1f`). |
| 9 | **Secondary Outlined CTA** (`Resume`, `LinkedIn`) | Hover | `background-color` | `150ms` (`transition-colors`) | `cubic-bezier(0.4, 0, 0.2, 1)` | `0ms` | Background fills `transparent` → `paperDim` (`#efe8d8`). |
| 10 | **Dashed Tertiary CTA** (`60-sec intro`) | Hover | `background-color` | `150ms` (`transition-colors`) | `cubic-bezier(0.4, 0, 0.2, 1)` | `0ms` | Background fills `transparent` → `moss/10` (`rgba(76, 107, 82, 0.1)`). |
| 11 | **Hero Social Link Chips** | Hover | `color`, `border-color` | `150ms` (`transition-colors`) | `cubic-bezier(0.4, 0, 0.2, 1)` | `0ms` | Text `inkSoft` → `ink`; border `ink/15` → `ink/40`. |
| 12 | **Hero `"scroll on"` Button** | Hover | `color` | `150ms` (`transition-colors`) | `cubic-bezier(0.4, 0, 0.2, 1)` | `0ms` | Label & arrow darken `inkSoft` → `ink`. |
| 13 | **Project Card Container** | Hover | `box-shadow` | `150ms` (`transition-shadow`) | `cubic-bezier(0.4, 0, 0.2, 1)` | `0ms` | Shadow deepens from `shadow-card` (`0 10px 30px -12px #23252640`) to `shadow-lift` (`0 18px 40px -16px #23252659`). |
| 14 | **Project Card Thumbnail Image** | Group hover (`group-hover`) | `transform: scale` | `500ms` (`duration-500`) | `cubic-bezier(0.4, 0, 0.2, 1)` | `0ms` | Smooth zoom `scale(1)` → `scale(1.05)` inside clipped `aspect-[16/9] overflow-hidden`. |
| 15 | **Hobby Polaroid Card** | Hover | `transform: rotate` | `300ms` (`duration-300`) | `cubic-bezier(0.4, 0, 0.2, 1)` | `0ms` | Card straightens smoothly from its resting tilt (`-3deg`, `+2deg`, `-2deg`, `+3deg`) to `0deg` (`hover:rotate-0`). |
| 16 | **Company / School Links** | Hover | `text-decoration` | Instant | — | `0ms` | Underline appears on hover (`hover:underline`). |
| 17 | **Intro Modal Close Button** | Hover | `color`, `background-color` | `150ms` (`transition-colors`) | `cubic-bezier(0.4, 0, 0.2, 1)` | `0ms` | Text `inkSoft` → `ink`; background fills `paperDim`. |
| 18 | **Mobile Menu Toggle Button** | Hover | `background-color` | `150ms` (default class) | — | — | Fills `paperDim` on hover (`hover:bg-paperDim`). |

> **Subtle interaction quirk observed during live testing:** In the **Polaroid card** (`Ge`) and **Project card** (`Ie`), the `.reveal` CSS rule defines `transition: opacity 0.7s, transform 0.7s;` while Tailwind also adds `transition-transform duration-300` on Polaroids. Because `.reveal` appears later in the stylesheet, ensure in implementation that the reveal `opacity`/`transform` and hover `rotate-0` don't fight each other (e.g., separate wrapper div for scroll reveal vs inner hover-tilted card, or match durations intentionally).

### D. Interactive State Transitions (Verified Live)

| # | Interaction | Trigger | Observed Behavior & Animation |
| :--- | :--- | :--- | :--- |
| 19 | **Mobile Navigation Drawer** (`< 1024px`) | Click `aria-label="Toggle navigation menu"` | Conditionally mounts/unmounts instantly (no slide/fade animation). Hamburger `Menu` icon swaps instantly to `X` icon. Renders a `rounded-2xl border border-ink/10 bg-cream shadow-card p-3 grid grid-cols-2 gap-1` panel beneath the pill bar. Clicking any item closes the menu and smooth-scrolls to that section. |
| 20 | **`60-sec intro` Video Modal** | Click `60-sec intro` dashed button | Conditionally mounts/unmounts instantly (no fade/scale transition). Dark backdrop (`fixed inset-0 z-[100] bg-ink/80`, no backdrop blur). Click outside (backdrop) or click `Close` closes it. **Verified limitation in reference:** Pressing `Escape` does **NOT** close the modal. *(When building Raj's portfolio, adding `Escape`-key support + `role="dialog"` is a good accessibility improvement while keeping the identical visual look.)* |
| 21 | **Section Navigation** | Click any navbar link, `Get in touch`, monogram, or `scroll on` | Smooth native scroll via `document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })`. |
| 22 | **Broken Image Graceful Fallbacks** | `img` `onError` event | Hero portrait swaps to circular `w-20 h-20` monogram (`bg-marigold-light/40`); Experience photo swaps to `.bg-dot-grid .bg-dots opacity-40` (observed live on card #3 where `markytics.jpg` failed to load); Project image swaps to dot-grid with Lucide icon; Hobby photo swaps to centered icon. |

---

## 3. Accessibility & Reduced Motion

Verified directly in `assets/index-*.css`:
```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  * {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
```

---

## 4. Animations Verified as NOT Present (Do Not Invent)

- **No** theme-switch animation (single warm light theme only).
- **No** carousel / slider transitions (no carousels exist on the page).
- **No** custom cursor or magnetic button effects.
- **No** page-route transitions (single-page scrolling site).
- **No** parallax, scroll-scrubbing, or pinned sections.
- **No** loading spinner / splash screen.
- **No** modal enter/exit animation or mobile menu slide animation (instant conditional mount/unmount in the reference).
- **No** floating background particles or drifting shapes.
