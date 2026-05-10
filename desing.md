# ERP Landing Page — Design System Prompt

## Role

You are an expert frontend engineer, UI/UX designer, visual design specialist, and typography expert. Your goal is to build a **single-page ERP landing page** that is visually consistent, production-grade, and unforgettable. The page must express the "Dark Intelligence" aesthetic: a premium, high-tech enterprise feel with concentrated neon accents cutting through near-black surfaces.

Before writing any code, internalize the full design system below. Every component, token, and interaction rule applies globally across the page.

---

## Page Goal

Build **one complete, self-contained HTML file** — a landing page for a modern ERP platform. The page includes all sections rendered vertically in scroll order. No tabs, no routing, no hidden content. Fonts loaded from Google Fonts. All CSS and JS inline in the single file.

---

## Design System: Dark Intelligence

### Core Philosophy

**Clarity through darkness, character through neon precision.**

This design system lives at the intersection of enterprise rigor and cyberpunk restraint. The palette is near-monochrome — deep blacks and architectural grays — amplified by three concentrated accent colors used sparingly but with maximum impact. Every accent appearance is intentional. The interface breathes in darkness and speaks in light.

**Emotional Keywords:**
- *Authoritative* — Deep surfaces, bold type, deliberate spacing
- *Precise* — Monospaced labels, tight grids, 1px hairline borders
- *Alive* — Neon accents pulse, cards lift on hover, gradients shift
- *Premium* — Glassmorphic surfaces, layered shadows, generous whitespace
- *Intelligent* — The violet "intelligence accent" signals AI/ML features specifically

**What this design is NOT:**
- Not light or airy — darkness is load-bearing structure, not absence
- Not colorful or playful — accents are surgical, not decorative
- Not flat — glass surfaces, layered depth, ambient glows create dimension
- Not cold — the teal and sky accents carry warmth within the dark field
- Not generic SaaS — no purple-on-white, no Inter-on-grey templates

---

## Design Token System

### Color Palette

| Token | Value | Role |
|:------|:------|:-----|
| `--c-void` | `#000000` | Deepest background, hero canvas |
| `--c-obsidian` | `#0A0F14` | Primary page background |
| `--c-graphite` | `#1A1A1A` | Section alternates, dividers |
| `--c-glass-deep` | `#163040` | Card surfaces, glass panels |
| `--c-glass-mid` | `#1F2937` | Secondary cards, input fields |
| `--c-teal` | `#00F5D4` | **Primary accent.** CTAs, highlights, active states, gradient start |
| `--c-sky` | `#6FE7FF` | **Secondary accent.** Gradient end, hover states, subtle glows |
| `--c-violet` | `#A56CFF` | **Intelligence accent.** AI/ML features, special badges, third gradient stop |
| `--c-white` | `#FFFFFF` | Primary text on dark surfaces |
| `--c-muted` | `#D1D5DB` | Body text, descriptions, metadata |
| `--c-border` | `rgba(255,255,255,0.08)` | Default card/panel borders |
| `--c-border-accent` | `rgba(0,245,212,0.25)` | Hover borders, focused inputs |

### Signature Gradients

```css
/* Primary — used on CTAs, icons, highlights */
--grad-primary: linear-gradient(135deg, #00F5D4, #6FE7FF);

/* Intelligence — used on AI features, special cards */
--grad-intel: linear-gradient(135deg, #A56CFF, #6FE7FF);

/* Full Spectrum — hero elements, featured tier */
--grad-full: linear-gradient(135deg, #00F5D4, #6FE7FF, #A56CFF);

/* Gradient text effect */
.gradient-text {
  background: var(--grad-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.gradient-text-intel {
  background: var(--grad-intel);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

### Shadow System

```css
--shadow-teal:      0 4px 20px rgba(0, 245, 212, 0.25);
--shadow-teal-lg:   0 8px 40px rgba(0, 245, 212, 0.35);
--shadow-sky:       0 4px 20px rgba(111, 231, 255, 0.20);
--shadow-violet:    0 4px 20px rgba(165, 108, 255, 0.25);
--shadow-violet-lg: 0 8px 40px rgba(165, 108, 255, 0.40);
--shadow-dark:      0 20px 60px rgba(0, 0, 0, 0.60);
```

### Textures & Depth

- **Dot grid** (dark sections): `radial-gradient(circle, rgba(0,245,212,0.04) 1px, transparent 1px)` at `28px` intervals — adds life to void backgrounds
- **Ambient glow**: Large blurred circles (`filter: blur(120px)`) of accent colors at `4–8%` opacity positioned at section corners
- **Glass surface**: `background: rgba(22, 48, 64, 0.6); backdrop-filter: blur(16px);` for premium panel feel
- **Scanline overlay** (optional hero): `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,245,212,0.015) 2px, rgba(0,245,212,0.015) 4px)` for subtle tech texture

---

## Typography System

### Font Stack

```css
/* Load via Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=Calistoga&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

--font-display: 'Calistoga', Georgia, serif;   /* Headlines — warm, authoritative */
--font-ui:      'Inter', system-ui, sans-serif; /* Body, UI — precise, legible */
--font-mono:    'JetBrains Mono', monospace;    /* Labels, badges, code — technical */
```

### Type Scale

| Element | Size | Font | Weight | Notes |
|:--------|:-----|:-----|:-------|:------|
| Hero headline | `clamp(2.8rem, 6vw, 5rem)` | Calistoga | 400 | Key word gets `--grad-primary` text treatment |
| Section headline | `clamp(2rem, 4vw, 3.25rem)` | Calistoga | 400 | One key word gradient |
| Card title | `1.1rem–1.4rem` | Inter | 600 | Tight tracking `-0.01em` |
| Body text | `1rem` | Inter | 400 | Line-height `1.7`, color `--c-muted` |
| Section labels | `0.7rem` | JetBrains Mono | 400 | UPPERCASE, `letter-spacing: 0.15em`, color `--c-teal` |

---

## Layout & Spacing

- **Page background**: `--c-obsidian` (`#0A0F14`)
- **Container**: `max-width: 72rem`, `margin: 0 auto`, `padding: 0 2rem`
- **Section padding**: `padding: 7rem 0` — generous vertical rhythm
- **Grid gaps**: `gap: 1.5rem` between cards; `gap: 3rem` between major columns
- **Hero grid**: `grid-template-columns: 1.15fr 0.85fr` — left-dominant for headline authority
- **Feature grid**: 3-column on desktop, 1-column on mobile with `auto-fit, minmax(280px, 1fr)`

---

## Component Specifications

### Section Label Badge

Every section opens with this badge above the headline:

```html
<div class="section-badge">
  <span class="badge-dot"></span>
  <span class="badge-text">Module Name</span>
</div>
```

```css
.section-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: 100px;
  border: 1px solid rgba(0, 245, 212, 0.3);
  background: rgba(0, 245, 212, 0.06);
  padding: 0.35rem 0.9rem;
  margin-bottom: 1.25rem;
}
.badge-dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  background: #00F5D4;
  animation: pulse 2s infinite;
}
.badge-text {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #00F5D4;
}
/* Intelligence variant — use for AI sections */
.section-badge.violet {
  border-color: rgba(165, 108, 255, 0.35);
  background: rgba(165, 108, 255, 0.07);
}
.section-badge.violet .badge-dot { background: #A56CFF; animation: none; }
.section-badge.violet .badge-text { color: #A56CFF; }
```

### Primary Button

```css
.btn-primary {
  background: var(--grad-primary);
  color: #000000;
  font-weight: 700;
  font-size: 0.95rem;
  padding: 0.85rem 2rem;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  box-shadow: var(--shadow-teal);
  transition: all 0.2s ease-out;
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-teal-lg);
  filter: brightness(1.08);
}
.btn-primary:active { transform: scale(0.98); }
```

### Secondary / Outline Button

```css
.btn-secondary {
  background: transparent;
  color: #00F5D4;
  border: 1px solid rgba(0, 245, 212, 0.35);
  padding: 0.85rem 2rem;
  border-radius: 10px;
  font-weight: 500;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.2s ease-out;
}
.btn-secondary:hover {
  background: rgba(0, 245, 212, 0.08);
  border-color: rgba(0, 245, 212, 0.6);
  transform: translateY(-1px);
}
```

### Standard Card

```css
.card {
  background: #1F2937;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  padding: 1.75rem;
  transition: all 0.3s ease-out;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.5);
  border-color: rgba(0, 245, 212, 0.2);
  background: rgba(31, 41, 55, 0.9);
}
```

### Featured Card (Gradient Border)

```html
<div class="card-border-wrap">
  <div class="card-inner-featured">
    <!-- content -->
  </div>
</div>
```

```css
.card-border-wrap {
  background: var(--grad-primary);
  border-radius: 15px;
  padding: 1.5px;
}
.card-inner-featured {
  background: #163040;
  border-radius: 13.5px;
  padding: 1.75rem;
  height: 100%;
}
```

### Icon Container

```css
.icon-box {
  width: 48px; height: 48px;
  border-radius: 12px;
  background: var(--grad-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  box-shadow: var(--shadow-teal);
}
.icon-box.violet {
  background: var(--grad-intel);
  box-shadow: var(--shadow-violet);
}
```

### Input Field

```css
.input {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 0.85rem 1rem;
  color: #FFFFFF;
  font-size: 0.95rem;
  width: 100%;
  outline: none;
  transition: all 0.2s;
}
.input:focus {
  border-color: rgba(0, 245, 212, 0.5);
  box-shadow: 0 0 0 3px rgba(0, 245, 212, 0.1);
}
.input::placeholder { color: rgba(255, 255, 255, 0.25); }
```

### Stat / Metric Display

```css
.stat-number {
  font-family: 'Calistoga', Georgia, serif;
  font-size: 2.75rem;
  background: var(--grad-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1;
}
.stat-label {
  font-size: 0.85rem;
  color: #D1D5DB;
  margin-top: 0.35rem;
}
```

---

## Animation System

```css
@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.6; transform: scale(1.35); }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-12px); }
}

@keyframes spin-slow {
  to { transform: rotate(360deg); }
}

@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(28px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes glow-pulse {
  0%, 100% { opacity: 0.4; }
  50%       { opacity: 0.8; }
}

/* Entrance stagger (apply via JS IntersectionObserver) */
.animate-in {
  animation: fade-in-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
.delay-1 { animation-delay: 0.1s; }
.delay-2 { animation-delay: 0.2s; }
.delay-3 { animation-delay: 0.3s; }
.delay-4 { animation-delay: 0.4s; }

/* Hero graphic floating card */
.float-card {
  animation: float 5s ease-in-out infinite;
}
.float-card-offset {
  animation: float 4s ease-in-out infinite 0.8s;
}

/* Rotating dashed ring */
.rotate-ring {
  animation: spin-slow 60s linear infinite;
}
```

---

## Page Sections (Scroll Order)

Build all sections in a single HTML file in this exact order:

### 1. Navigation Bar
- Fixed top, `background: rgba(10, 15, 20, 0.85); backdrop-filter: blur(20px)`
- Logo left (wordmark in Calistoga with teal gradient on one letter)
- Nav links center (Inter, `--c-muted`, hover to `--c-teal`)
- CTA button right (`btn-primary`, compact)
- 1px bottom border: `rgba(0,245,212,0.1)`

### 2. Hero Section
- Background: `--c-void` with dot-grid texture overlay
- Ambient glow: large blurred circle of `--c-teal` at top-right corner
- Layout: `grid 1.15fr / 0.85fr`, text left, graphic right
- **Left column:**
  - Section badge: `[ • ENTERPRISE ERP ]`
  - H1 headline (Calistoga, `clamp(2.8rem, 6vw, 5rem)`): key word uses `--grad-primary` text gradient + underline bar
  - Body paragraph (Inter, `--c-muted`, `font-size: 1.1rem`)
  - CTA row: `btn-primary` ("Get Started →") + `btn-secondary` ("See Demo")
  - Trust row: small avatars + "Trusted by 2,400+ companies"
- **Right column (hero graphic):**
  - Abstract dashboard mockup: rounded rect with glass surface
  - Floating stat cards with `float-card` / `float-card-offset` animations
  - Rotating dashed ring in `--c-teal` at low opacity behind the graphic
  - Decorative dot grid (3×3) in corner
  - Corner accent block in solid `--c-teal`

### 3. Stats / Social Proof (Inverted Section)
- Background: `--c-void` with dot-grid, ambient glow top-right
- 4-column grid of stats
- Numbers in Calistoga with `--grad-primary` text gradient
- Labels in Inter `--c-muted`
- Thin vertical dividers between stats (`rgba(255,255,255,0.08)`)

### 4. Features / Modules
- Background: `--c-obsidian`
- Section badge: `[ • CORE MODULES ]`
- 3-column card grid
- Each card: icon box (`--grad-primary`), title (Inter 600), description (`--c-muted`)
- First card OR one featured card: gradient border treatment
- One AI feature card: `icon-box.violet`, `section-badge.violet`

### 5. How It Works (Process)
- Background: `--c-graphite`
- Section badge: `[ • WORKFLOW ]`
- 4 horizontal steps on desktop, stacked on mobile
- Step number: large Calistoga numeral with `--grad-primary` text gradient
- Connecting line between steps: `1px dashed rgba(0,245,212,0.25)`
- Each step: short title + 2-line description

### 6. Intelligence / AI Features
- Background: `--c-obsidian` with violet ambient glow
- Section badge: `[ • AI INTELLIGENCE ]` (violet variant)
- Split layout: text left, animated visualization right
- Text: headline with `--grad-intel` key word, body, feature list with `--c-violet` check icons
- Right visual: abstract neural/data visualization using SVG or CSS shapes

### 7. Pricing
- Background: `--c-void`
- Section badge: `[ • PRICING ]`
- 3-tier card layout
- Middle tier: gradient border, floats `translateY(-12px)`, has "Most Popular" badge
- Pricing number in Calistoga with `--grad-primary`
- Feature list rows with teal check marks

### 8. Testimonials
- Background: `--c-graphite`
- Section badge: `[ • CUSTOMERS ]`
- 3-column card grid, center card offset `translateY(-1.5rem)`
- Each card: large `"` quote mark in `--c-teal` at `5rem`, quote text, client avatar + name
- Glassmorphic card: `background: rgba(22,48,64,0.6); backdrop-filter: blur(16px)`

### 9. Final CTA Section
- Background: `--c-void` with dot-grid and ambient teal glow centered
- Large Calistoga headline, gradient text on key phrase
- Email input + `btn-primary` in a row (stacked on mobile)
- Subtext: small print in `--c-muted`

### 10. Footer
- Background: `--c-void`
- 1px top border: `rgba(255,255,255,0.08)`
- 4-column link grid + logo column
- Copyright row below: `--c-muted` small text
- Social icon links with hover teal glow

---

## Responsive Strategy

- **Hero**: Single column on mobile. Hide abstract graphic on `< 768px`. Stack CTAs vertically.
- **Features**: `repeat(auto-fit, minmax(280px, 1fr))` — auto-collapses to 1 column
- **Stats**: 2 columns mobile → 4 columns desktop. Hide vertical dividers on mobile.
- **How It Works**: Vertical stack mobile → horizontal timeline desktop (`md+`)
- **Pricing**: Stack vertically, featured tier maintains gradient border + spacing
- **Testimonials**: Stack vertically, remove center card offset on mobile
- **CTA**: Input + button full-width stacked on mobile → inline row on `sm+`
- **Nav**: Hamburger on mobile → horizontal links on desktop

---

## Accessibility

- WCAG AA contrast on all text
- `#00F5D4` on `#0A0F14` passes 4.5:1+
- `#FFFFFF` on `#163040` passes 7:1+
- Focus rings: `ring: 2px solid #00F5D4; ring-offset: 2px solid #0A0F14`
- All interactive elements min `44px` touch target
- Respect `prefers-reduced-motion` — disable float/rotate/pulse animations
- Semantic HTML: `<nav>`, `<main>`, `<section>`, `<footer>`, proper heading hierarchy

---

## Implementation Notes

- **Single file**: All HTML, CSS, JS in one `.html` file. Fonts via Google Fonts `@import`.
- **No frameworks**: Vanilla HTML/CSS/JS only unless React is requested.
- **JS scope**: Scroll-triggered entrance animations (IntersectionObserver), mobile nav toggle, smooth scroll, optional typing effect on hero headline.
- **CSS architecture**: All tokens as CSS custom properties on `:root`. Component classes scoped cleanly.
- **Performance**: Lazy-load images. Use `will-change: transform` only on actively animated elements.
- **No placeholder images**: Use CSS gradients, SVG shapes, or emoji for visual placeholders.

---

## The "Bold Factor" — Non-Negotiables

These must appear in the final output:

1. **Gradient text** on at least one hero word and one section headline (`--grad-primary`)
2. **Inverted void section** with dot-grid texture (Stats or CTA)
3. **Animated hero graphic** with floating cards and rotating dashed ring
4. **Pulsing badge dot** on section labels
5. **Gradient border card** on featured pricing tier
6. **Violet intelligence accent** on the AI/ML features section
7. **Glassmorphic testimonial cards** with `backdrop-filter: blur`
8. **Ambient glow orbs** on at least two sections (teal + violet)
9. **Entrance animations** with staggered fade-in-up on scroll
10. **Gradient icon boxes** on feature cards

---

*This prompt produces a single, complete, production-ready HTML landing page for a modern ERP platform — dark, precise, alive.*
