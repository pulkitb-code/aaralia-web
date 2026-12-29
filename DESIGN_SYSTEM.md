# Aaralia Design System

A concise reference for the visual language, tokens, components, and motion rules used across the **Aaralia** Next.js marketing & product site (`src/app/globals.css`, `src/app/layout.tsx`, and `src/components/*`).

---

## 1. Brand Personality & Principles

- **Warm editorial, not cold SaaS:** Cream and stone surfaces replace sterile pure white; deep olive-charcoal replaces stark black.
- **Human-first clarity:** Generous whitespace, tight display headlines, and quiet muted body copy keep the page calm and scannable.
- **Tactile micro-interactions:** Pill buttons, directional arrow badges, subtle card elevation, and spring-based navigation give every interaction physical weight without visual noise.
- **Motion with restraint:** GPU-composited animations with full `prefers-reduced-motion` support.

---

## 2. Color Tokens (`src/app/globals.css`)

### Surfaces & Backgrounds
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-cream` | `#f7f7ef` | Primary page canvas (`html`, `body`, navbar tint) |
| `--bg-stone` | `#eaece1` | Alternating soft section backgrounds |
| `--bg-card` | `#f9f9f3` | Light elevated cards, mobile menu trigger, glass pills |
| `--bg-dark` | `#292d26` | Dark feature/contrast sections |
| `--bg-dark-bar` | `#272820` | Top announcement bar |
| `--bg-dark-card` | `#373d32` | Cards placed on dark surfaces |
| `--bg-dark-hover` | `#4a5142` | Hover state on dark surfaces |

### Ink & Text
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--ink-primary` | `#282b21` | Primary headings, active nav, dark buttons |
| `--ink-muted` | `#5c5f58` | Body copy, inactive nav links, eyebrows |
| `--ink-on-dark` | `#f7f6e9` | Primary text on dark surfaces |
| `--ink-on-dark-muted` | `#b8bbb0` | Secondary text on dark surfaces |

### Brand Accents
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--accent-coral` | `#e74b27` | Brand mark, eyebrow dots, text selection, scroll-progress bar |
| `--accent-sage` | `#e5eacb` | `CtaBanner` container background |
| `--accent-lime` | `#dfefb1` | Highlight pills (e.g., `"We're hiring"` badge) |
| `--accent-peach` | `#f6d7b9` | Warm decorative accent / highlight surface |
| `--accent-blush` | `#f6bdab` | Soft coral tint accent |

### Soft Section & Card Tints
| Token | Hex |
| :--- | :--- |
| `--tint-sand` | `#eee1d5` |
| `--tint-cream` | `#eee9d6` |
| `--tint-mist` | `#e1e6ed` |
| `--tint-rose` | `#f0dfd4` |
| `--tint-gold` | `#f1e8c9` |
| `--tint-lavender` | `#e4e6ef` |

### Borders
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--border-light` | `#dedfd4` | Pill nav wrapper, buttons, cards on light backgrounds |
| `--border-dark` | `#42463e` | Hairlines and borders on dark backgrounds |

---

## 3. Typography

- **Font Family:** `Plus Jakarta Sans` loaded via `next/font/google` in `src/app/layout.tsx` (`--font-jakarta`).
- **Weights:** `400` (Regular), `500` (Medium), `600` (SemiBold), `700` (Bold).
- **Fallback Stack:** `system-ui, -apple-system, sans-serif`.
- **Rendering:** Antialiased with `overflow-x: hidden` on `body`.

### Type Classes (`src/app/globals.css`)
| Class / Role | Rules | Typical Usage |
| :--- | :--- | :--- |
| `.display-hero` | `letter-spacing: -0.04em; line-height: 0.96;` | Page hero `<h1>` headlines |
| `.display-section` | `letter-spacing: -0.035em; line-height: 1.02;` | Section `<h2>` headings (e.g., `4xl`–`62px` in `CtaBanner`) |
| `.eyebrow` | `font-size: 0.72rem; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase;` | Category kickers with optional `6px` status dot |
| Navigation link | `13px`, `font-medium` | Top pill nav items |
| CTA button | `13px–14px`, `font-medium` | Primary dark pill buttons |
| Wordmark (`aralia`) | `20px` (`sm`) / `23px` (`md`), `font-bold`, `tracking-[-0.03em]`, `#171918` | `BrandLogo` |

---

## 4. Layout, Spacing & Shape

- **Max Content Width:** `max-w-[1320px]` centered (`mx-auto`).
- **Horizontal Gutters:** `px-4 sm:px-6 lg:px-10`.
- **Header Height:** `74px` floating nav bar below the compact top announcement bar.
- **Border Radius Scale:**
  - `6px`: `.arrow-badge` icon container (`22px × 22px`)
  - `24px`: `.clip-reveal` media/section frames
  - `28px` / `34px`: Large editorial banner containers (`CtaBanner`)
  - `9999px` (`rounded-full`): Nav container, active nav pill, CTA buttons, announcement badges, scrollbar thumb
- **Elevation & Effects:**
  - `.hero-dashboard-frame`: layered shadow `0 28px 60px -18px rgba(40, 43, 33, 0.22), 0 10px 24px -10px rgba(40, 43, 33, 0.12)` with `transform-style: preserve-3d`.
  - `.glass-pill`: `rgba(249, 249, 243, 0.88)` with `backdrop-filter: blur(14px)`.
  - Navbar backdrop: `bg-[#f7f7ef]/88 backdrop-blur-md border-b border-[#e8e8dd]/70`.
  - `.aaralia-card:hover`: lifts `-4px` with `0 20px 40px -18px rgba(40, 43, 33, 0.16)`.
- **Scrollbar:** `8px` wide, `--bg-cream` track, `#c9cbc0` rounded thumb (`#9fa396` on hover).

---

## 5. Core Components

| Component | File | Purpose & Key Variants |
| :--- | :--- | :--- |
| `BrandLogo` | `src/components/BrandLogo.tsx` | Tilted coral pill + droplet `a` SVG mark + `aralia` wordmark. Props: `showSubtext` (`"powered by Aaura Softwares"`), `size` (`"sm" \| "md"`). |
| `ArrowSquare` | `src/components/BrandLogo.tsx` | `22px × 22px` directional icon badge inside buttons. Variants: `"glass" \| "dark" \| "muted" \| "blue"`; Directions: `"up-right" \| "down"`. |
| `Eyebrow` | `src/components/BrandLogo.tsx` | Uppercase section kicker with `6px` dot. Props: `dark`, `dotColor` (default `#e74b27`). |
| `Navbar` | `src/components/Navbar.tsx` | Sticky announcement bar + floating pill nav with Framer Motion `layoutId="activeNavPill"` + `2px` coral scroll-progress bar + `"Book a demo"` CTA + mobile menu. |
| `CtaBanner` | `src/components/CtaBanner.tsx` | Full-width sage rounded banner (`#e5eacb`) with eyebrow, two-line `.display-section` heading, subtitle, and dark pill button triggering `openDemoModal`. |
| `Footer` | `src/components/Footer.tsx` | Site navigation, brand lockup, modal contact triggers, and legal links. |
| `DemoModal` | `src/components/DemoModal.tsx` | Interactive demo booking modal managed via `SmoothScrollProvider` (`useUiModal`). |
| `PageAnimator` | `src/components/PageAnimator.tsx` | Orchestrates GSAP + ScrollTrigger entrance, bar, orbit, parallax, clip-reveal, and tilt animations. |

### Interactive Utility Classes
- `.aaralia-btn`: GPU-composited hover lift (`-1px`) and active press (`scale(0.985)`). Also nudges child `.arrow-badge` by `(1.5px, -1.5px)` on hover.
- `.aaralia-card`: Tactile card elevation (`-4px`) and soft shadow on hover.

---

## 6. Motion System

- **Easing Curve:** `cubic-bezier(0.22, 1, 0.36, 1)` (CSS) / `"power3.out"` (GSAP).
- **Navbar Springs (Framer Motion):**
  - Scroll progress bar: `{ stiffness: 240, damping: 32, restDelta: 0.001 }`
  - Active nav pill (`layoutId="activeNavPill"`): `{ type: "spring", stiffness: 380, damping: 32 }`
- **GSAP `data-gsap` Attributes (`src/components/PageAnimator.tsx`):**
  - `hero-stagger`: Staggered hero child entrance (`y: 24`, `opacity: 0`, `duration: 0.75`, `stagger: 0.08`).
  - `hero-showcase`: Hero frame entrance (`y: 30`, `scale: 0.94`, `duration: 0.9`, `delay: 0.14`).
  - `bar-grow`: Chart bars scaling from `bottom center` (`duration: 0.65`, `delay: 0.45`, `stagger: 0.05`).
  - `orbit-pulse`: Ambient infinite loop (`scale: 1.07`, `duration: 4.2`, `sine.inOut`).
  - `fade-up`, `stagger-grid` (children use `data-gsap-item`), `clip-reveal`, `count-up`: Below-the-fold scroll reveals.
- **Accessibility:** Both `globals.css` (`@media (prefers-reduced-motion: reduce)`) and `PageAnimator.tsx` check reduced motion and disable transitions/animations when requested.

---

## 7. Do's & Don'ts

- **Do** use CSS variables (`var(--bg-cream)`, `var(--ink-primary)`, `var(--accent-coral)`) for any new surfaces or text so light/dark contrast stays consistent.
- **Do** pair primary buttons with `.aaralia-btn` and `<ArrowSquare />` to preserve the signature interaction pattern.
- **Do** wrap interactive media frames and below-the-fold sections in `data-gsap` attributes rather than duplicating inline animation code.
- **Don't** introduce pure `#ffffff` page backgrounds or pure `#000000` body text—use `--bg-cream` (`#f7f7ef`) and `--ink-primary` (`#282b21`).
- **Don't** overuse `#e74b27` (coral); reserve it for brand marks, small indicators, text selection, and the scroll-progress bar.
- **Don't** bypass `prefers-reduced-motion` when adding new CSS or JS animations.
