# Responsive Layout Specification — khushm.netlify.app

> **Reference inspected:** [https://khushm.netlify.app/](https://khushm.netlify.app/) across 5 live Playwright viewports (`1920×1080`, `1440×900`, `1280×800`, `768×1024`, `390×844`) plus compiled CSS `@media` queries.
>
> **Responsive screenshots (reference inspection only):**
> - Wide desktop (`1920×1080`): [resp-wide-1920-top.png](file:///C:/Users/Raj/.gemini/antigravity/brain/13bb8b67-d112-4bfd-8bce-9a727293407b/khushm-screenshots/resp-wide-1920-top.png)
> - Laptop (`1280×800`): [resp-laptop-1280-top.png](file:///C:/Users/Raj/.gemini/antigravity/brain/13bb8b67-d112-4bfd-8bce-9a727293407b/khushm-screenshots/resp-laptop-1280-top.png)
> - Tablet (`768×1024`): [resp-tablet-768-top.png](file:///C:/Users/Raj/.gemini/antigravity/brain/13bb8b67-d112-4bfd-8bce-9a727293407b/khushm-screenshots/resp-tablet-768-top.png)
> - Tablet menu open (`768×1024`): [deep-04-tablet-menu-open.png](file:///C:/Users/Raj/.gemini/antigravity/brain/13bb8b67-d112-4bfd-8bce-9a727293407b/khushm-screenshots/deep-04-tablet-menu-open.png)
> - Mobile (`390×844`): [resp-mobile-390-top.png](file:///C:/Users/Raj/.gemini/antigravity/brain/13bb8b67-d112-4bfd-8bce-9a727293407b/khushm-screenshots/resp-mobile-390-top.png)
> - Mobile menu open (`390×844`): [deep-02-mobile-menu-open.png](file:///C:/Users/Raj/.gemini/antigravity/brain/13bb8b67-d112-4bfd-8bce-9a727293407b/khushm-screenshots/deep-02-mobile-menu-open.png)
> - Mobile portrait & stickers (`390×844`): [deep-03-mobile-hero-portrait.png](file:///C:/Users/Raj/.gemini/antigravity/brain/13bb8b67-d112-4bfd-8bce-9a727293407b/khushm-screenshots/deep-03-mobile-hero-portrait.png)

---

## 1. Verified Tailwind Breakpoints

Extracted directly from `assets/index-*.css` `@media` rules:

| Prefix | Media Query | Primary Layout Shifts |
| :--- | :--- | :--- |
| Base | `< 640px` (mobile) | Single-column layouts everywhere except Hobbies (`grid-cols-2`) and Mobile Stat Grid (`grid-cols-2`); hamburger nav active; hero padding `pt-32`. |
| `sm:` | `>= 640px` | Hero padding `pt-40`; Navbar horizontal padding `px-6`; Hero floating stat stickers appear beside portrait (replacing 2×2 grid below); Skills becomes `2` columns; Education & Experience card padding `p-8`; Footer switches to horizontal row (`sm:flex-row`). |
| `md:` | `>= 768px` (tablet) | Hero H1 reaches `72px` (`md:text-7xl`); Projects becomes `2` columns (`md:grid-cols-2`); Hobbies becomes `4` columns (`md:grid-cols-4`). |
| `lg:` | `>= 1024px` (desktop) | Desktop navbar links appear (`hidden lg:flex`), hamburger button & drawer hide (`lg:hidden`); Hero becomes asymmetric 2-column grid (`lg:grid-cols-[1.15fr_0.85fr]`). |

> **No `xl:` (`1280px`) or `2xl:` (`1536px`) breakpoints exist** in the compiled CSS or JS. Containers are capped by `max-w-6xl` (`1152px`), `max-w-5xl` (`1024px`), `max-w-4xl` (`896px`), and `max-w-3xl` (`768px`) and simply center inside wider viewports with generous paper margins.

---

## 2. Live Measured Viewport Matrix

Verified directly in headless Chrome (zero horizontal overflow at every viewport!):

| Metric | `1920×1080` | `1440×900` | `1280×800` | `768×1024` | `390×844` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Horizontal Overflow | `false` | `false` | `false` | `false` | `false` |
| Document Height | `8848px` | `8848px` | `8848px` | `10233px` | `15366px` |
| Header Height (top) | `90px` | `90px` | `90px` | `92px` | `92px` |
| Nav Mode | Desktop inline (`7` links) | Desktop inline (`7` links) | Desktop inline (`7` links) | Hamburger + 2-col dropdown | Hamburger + 2-col dropdown |
| Hero Grid Columns | `1.15fr 0.85fr` (`612px / 452px`) | `1.15fr 0.85fr` (`612px / 452px`) | `1.15fr 0.85fr` (`612px / 452px`) | `1` col (`736px`) | `1` col (`358px`) |
| Hero Stat Stickers | Floating side stickers | Floating side stickers | Floating side stickers | Floating side stickers | `2×2` grid below portrait (`173px / 173px`) |
| Hero H1 Size / LH | `72px / 72px` | `72px / 72px` | `72px / 72px` | `72px / 72px` | `48px / 50.4px` |
| Section H2 Size | `48px` | `48px` | `48px` | `48px` | `36px` |
| Body Font Size | `16px` | `16px` | `16px` | `16px` | `16px` |
| Projects Grid | `2` cols (`560px / 560px`, gap `32px`) | `2` cols (`560px / 560px`, gap `32px`) | `2` cols (`560px / 560px`, gap `32px`) | `2` cols (`352px / 352px`, gap `32px`) | `1` col (`358px`) |
| Skills Grid | `2` cols (`500px / 500px`, gap `24px`) | `2` cols (`500px / 500px`, gap `24px`) | `2` cols (`500px / 500px`, gap `24px`) | `2` cols (`356px / 356px`, gap `24px`) | `1` col (`358px`) |
| Hobbies Polaroid Grid | `4` cols (`232px × 4`, gap `32px`) | `4` cols (`232px × 4`, gap `32px`) | `4` cols (`232px × 4`, gap `32px`) | `4` cols (`160px × 4`, gap `32px`) | `2` cols (`167px × 2`, gap `24px`) |

---

## 3. Section-by-Section Responsive Behavior

### Header / Navigation
- **Desktop (`>= 1024px`):** Floating pill (`max-w-6xl`, horizontal padding `px-4`, inner padding `px-6 py-2.5`). Left: italic monogram button. Right: 7 inline nav items in `<ul>` (`gap-1`).
- **Tablet & Mobile (`< 1024px`):** Inline list hidden; hamburger button (`Menu` icon, `22px`, `aria-label="Toggle navigation menu"`) appears on right. Tapping opens a **detached floating dropdown card** (`mt-2 rounded-2xl border border-ink/10 bg-cream shadow-card p-3 grid grid-cols-2 gap-1`) showing the 7 anchors across 2 columns (`Contact` sits alone on row 4 left). Icon swaps to `X`.
- **Minor visual observation on tablet (`768px`):** Because the hero stacks vertically at `< 1024px` and the floating portrait stickers extend `-left-16` / `-right-10`, the portrait stays centered (`mx-auto max-w-sm`) so stickers sit comfortably within the `768px` canvas without overflow.

### Hero Section
- **Desktop (`>= 1024px`):** Side-by-side (`1.15fr` copy / `0.85fr` portrait, `gap-14` = `56px`). Portrait container capped at `max-w-sm` (`384px`, `aspect-[4/5]`). Left stat stickers (`-left-16 top-6`) and right stat stickers (`-right-10 bottom-6`) overlap the portrait border intentionally.
- **Tablet (`640px–1023px`):** Stacks vertically (text → CTAs → social pills → centered portrait with floating stickers still visible on left/right).
- **Mobile (`< 640px`):** Stacks vertically. Side-floating stickers are hidden (`hidden sm:flex`) and replaced by a clean **2×2 grid below the portrait** (`sm:hidden grid grid-cols-2 gap-3 mt-6`) with centered text and `10px` uppercase mono labels. Role ticker `min-w` relaxes to `280px` (`sm:min-w-[360px]`). CTAs wrap cleanly into 2 rows (`Get in touch` + `Resume` on row 1, dashed `60-sec intro` on row 2). Social chips wrap naturally into 3 rows.

### About & Experience
- Both stay centered at `max-w-4xl` (`896px`).
- Experience card padding tightens from `p-8` (`sm:p-8`) to `p-6` on mobile.
- `role 0X` Caveat stamp shifts from `right-8` (`sm:right-8`) to `right-4` on mobile; top header wraps (`flex-wrap`) so date/location stacks gracefully under role/company on narrow screens.

### Projects
- **Desktop & Tablet (`>= 768px`):** `2` equal columns (`md:grid-cols-2 gap-8`). Images remain locked to `aspect-[16/9]` with `object-cover`.
- **Mobile (`< 768px`):** Collapses to `1` column (`358px` wide cards).
- **Adaptation note for Raj Shrivas (3 projects):** On `>= 768px`, a standard `md:grid-cols-2` grid shows 2 cards in row 1 and 1 card in row 2 left. At implementation approval, confirm whether to keep row 2 left-aligned, center card #3 (`md:col-span-2 md:max-w-[calc(50%-16px)] md:mx-auto`), or make card #3 a full-width featured horizontal card (`md:col-span-2`) — without changing the card's visual styling.

### Education
- Cards stay stacked (`max-w-4xl`, `space-y-10`).
- Circular tilted `w-14 h-14` moss icon badge sits at `-top-5 -left-5` across breakpoints; inner content has `pl-6` to avoid overlapping the badge.
- Padding adjusts `p-6 sm:p-8`. Keep outer horizontal padding (`px-4`) so `-left-5` badge does not touch the viewport edge on `390px` phones.

### Skills
- **Desktop & Tablet (`>= 640px`):** `2` columns (`sm:grid-cols-2 gap-6`), max width `max-w-5xl`.
- **Mobile (`< 640px`):** Single column stack (`1` card per row), pills wrap organically.

### Hobbies (Polaroid Grid)
- **Desktop & Tablet (`>= 768px`):** `4` columns (`md:grid-cols-4 gap-6 sm:gap-8`). Note that at `768px` each Polaroid narrows to `160px` wide (still clean, zero overflow).
- **Mobile (`< 640px`):** `2` columns (`grid-cols-2 gap-6`), `167px` wide each.

### Contact & Footer
- Contact CTAs wrap cleanly (`flex-wrap justify-center gap-4`).
- Footer switches from centered vertical stack (`flex-col`) on mobile to horizontal split (`sm:flex-row justify-between`) at `>= 640px`.

---

## 4. Recommended Implementation Safeguards

1. Keep `overflow-hidden` on `#hero` (as in reference) so tilted hero stat stickers and organic dashed SVG halo never cause horizontal scrollbars at `640px–768px`.
2. Verify `Education` badge offset (`-left-5`) at `360px`–`390px` mobile widths (add slight wrapper `px-2` or keep `-left-3 sm:-left-5` if needed so it never clips).
3. Test role ticker width (`min-w-[280px] sm:min-w-[360px]`) against **Raj Shrivas's actual role titles** so no long title wraps onto 2 lines inside the clipped `h-[1.3em]` box.
