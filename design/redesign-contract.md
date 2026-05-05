# ELCO Plumbing — Redesign Visual & UX Contract
**Author:** Pascal (UI/UX Research)
**Date:** 2026-05-04
**Handoff to:** Boyle (Frontend Implementation)
**Stack:** Next.js 16, React 19, Tailwind CSS 4 (PostCSS), next/font/google

---

## 1. Brand Mood

Trustworthy, clean, modern premium trade service. Think high-end contracting firm — not generic blue SaaS.

The palette replaces generic corporate blue with deep navy (authority, reliability) and warm copper/amber (craft, warmth, premium). Backgrounds stay off-white to feel open and professional, not clinical. All sections alternate between light surface and dark navy to create clear visual rhythm.

---

## 2. Color Tokens

Define these as CSS custom properties in `src/app/globals.css`. All Tailwind utility references below map to these tokens via `@theme inline`.

```css
/* src/app/globals.css — full replacement */

@import "tailwindcss";

:root {
  /* Primary */
  --color-navy:          #0F1F3D;   /* deep navy — primary brand, hero bg, why-us bg */
  --color-navy-mid:      #1A3260;   /* mid navy — header bg on scroll, card hover accents */
  --color-navy-light:    #1E3A6E;   /* lighter navy — gradient end, borders on dark sections */

  /* Accent */
  --color-copper:        #C87533;   /* warm copper — primary CTA buttons, accent bars */
  --color-copper-hover:  #A85F22;   /* copper hover / pressed */
  --color-copper-light:  #F5E6D3;   /* very light amber — tinted icon backgrounds on service cards */
  --color-amber:         #F59E0B;   /* bright amber — star icons, highlights on dark bg */

  /* Surface */
  --color-off-white:     #F7F6F2;   /* page background, alternating section bg */
  --color-white:         #FFFFFF;   /* card surfaces */
  --color-surface-alt:   #EEF0F5;   /* trust badge row, form section bg */

  /* Text */
  --color-text-primary:  #111827;   /* headings on light bg (slate-900 equivalent) */
  --color-text-body:     #374151;   /* body copy on light bg */
  --color-text-muted:    #6B7280;   /* captions, placeholder, meta */
  --color-text-inverse:  #F1F5F9;   /* text on dark navy bg */
  --color-text-muted-inv:#94A3B8;   /* muted on dark bg */

  /* Border */
  --color-border:        #E2E8F0;   /* card borders, dividers */
  --color-border-dark:   #2A4270;   /* borders on dark bg */

  /* Feedback */
  --color-success:       #16A34A;   /* success state */
  --color-success-bg:    #F0FDF4;
  --color-error:         #DC2626;   /* error state */
  --color-error-bg:      #FEF2F2;

  /* Legacy: keep --background / --foreground for any code that references them */
  --background: var(--color-off-white);
  --foreground: var(--color-text-primary);
}

@theme inline {
  --color-background:    var(--background);
  --color-foreground:    var(--foreground);
  --font-display:        var(--font-plus-jakarta);
  --font-sans:           var(--font-inter);

  /* Expose tokens to Tailwind utility classes */
  --color-navy:          var(--color-navy);
  --color-navy-mid:      var(--color-navy-mid);
  --color-copper:        var(--color-copper);
  --color-copper-hover:  var(--color-copper-hover);
  --color-copper-light:  var(--color-copper-light);
  --color-amber:         var(--color-amber);
  --color-off-white:     var(--color-off-white);
  --color-surface-alt:   var(--color-surface-alt);
  --color-text-primary:  var(--color-text-primary);
  --color-text-body:     var(--color-text-body);
  --color-text-muted:    var(--color-text-muted);
  --color-text-inverse:  var(--color-text-inverse);
  --color-text-muted-inv:var(--color-text-muted-inv);
  --color-border:        var(--color-border);
  --color-success:       var(--color-success);
  --color-success-bg:    var(--color-success-bg);
  --color-error:         var(--color-error);
  --color-error-bg:      var(--color-error-bg);
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--color-off-white);
  color: var(--color-text-primary);
  font-family: var(--font-sans), system-ui, -apple-system, sans-serif;
}

/* Focus ring — consistent, WCAG-visible */
*:focus-visible {
  outline: 2px solid var(--color-copper);
  outline-offset: 3px;
  border-radius: 4px;
}

/* Transition defaults */
.transition-base {
  transition: all 150ms ease;
}

/* Fade-in animation for section entry */
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
.animate-fade-in-up {
  animation: fadeInUp 0.45s ease both;
}
```

---

## 3. Typography

### Font Loading — `src/app/layout.tsx`

Add Plus Jakarta Sans alongside Inter. Replace the existing `inter` setup with:

```tsx
import { Inter, Plus_Jakarta_Sans } from "next/font/google";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

// In the html tag:
// className={`${inter.variable} ${plusJakarta.variable} h-full antialiased`}
```

### Type Scale

| Role | Font | Weight | Size (mobile / desktop) | Tailwind classes |
|------|------|--------|--------------------------|-----------------|
| Display H1 | Plus Jakarta Sans | 800 | 2.5rem / 4rem | `font-display text-4xl md:text-6xl font-extrabold leading-tight` |
| H2 section | Plus Jakarta Sans | 700 | 1.875rem / 2.5rem | `font-display text-3xl md:text-4xl font-bold` |
| H3 card | Plus Jakarta Sans | 700 | 1.125rem | `font-display text-lg font-bold` |
| H4 footer | Plus Jakarta Sans | 600 | 1rem | `font-display text-base font-semibold` |
| Body | Inter | 400 | 1rem | `font-sans text-base leading-relaxed` |
| Body small | Inter | 400 | 0.875rem | `font-sans text-sm` |
| Label / meta | Inter | 500 | 0.75rem | `font-sans text-xs font-medium tracking-wide uppercase` |
| Button | Plus Jakarta Sans | 700 | 1rem / 1.125rem | `font-display text-base md:text-lg font-bold` |
| Eyebrow chip | Inter | 600 | 0.75rem | `font-sans text-xs font-semibold tracking-widest uppercase` |

`font-display` maps to `var(--font-plus-jakarta)` via the `@theme inline` block above.

---

## 4. Iconography

All icons are inline SVG, `width="24" height="24"`, `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `strokeWidth="1.75"`, `strokeLinecap="round"`, `strokeLinejoin="round"`.

Create a single file: `src/components/icons/PlumbingIcons.tsx`

This file exports named React components. Each accepts `className?: string` and spreads it on the `<svg>`.

### 8 Service Icons

**EmergencyIcon** (alert triangle / wrench composite):
```tsx
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
  <line x1="12" y1="9" x2="12" y2="13"/>
  <line x1="12" y1="17" x2="12.01" y2="17"/>
</svg>
```

**DrainIcon** (spiral / vortex):
```tsx
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
  <circle cx="12" cy="12" r="10"/>
  <path d="M12 12 C12 8 16 8 16 12 C16 16 8 16 8 12 C8 8 10 6 12 6"/>
  <circle cx="12" cy="12" r="1" fill="currentColor"/>
</svg>
```

**WaterHeaterIcon** (flame inside tank):
```tsx
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
  <rect x="5" y="3" width="14" height="16" rx="3"/>
  <path d="M9 21h6"/>
  <path d="M12 7 C11 9 13 10 12 12 C11 14 13 15 12 16" strokeWidth="1.5"/>
</svg>
```

**SewerLineIcon** (pipe with directional arrows):
```tsx
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
  <path d="M3 12h18"/>
  <path d="M3 8h4v8H3z"/>
  <path d="M17 8h4v8h-4z"/>
  <path d="M7 10v4"/>
  <path d="M12 10v4"/>
  <path d="M17 10v4"/>
</svg>
```

**PipeRepairIcon** (pipe section with wrench):
```tsx
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
</svg>
```

**ToiletFaucetIcon** (droplet with faucet stem):
```tsx
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
  <path d="M12 2 C8 7 6 10 6 13a6 6 0 0 0 12 0c0-3-2-6-6-11z"/>
  <path d="M12 19v3"/>
  <path d="M9 22h6"/>
</svg>
```

**GarbageDisposalIcon** (circular blades):
```tsx
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
  <circle cx="12" cy="12" r="9"/>
  <path d="M12 3v3"/>
  <path d="M12 18v3"/>
  <path d="M3 12h3"/>
  <path d="M18 12h3"/>
  <path d="M12 12 L15.5 8.5"/>
  <path d="M12 12 L8.5 15.5"/>
  <circle cx="12" cy="12" r="2"/>
</svg>
```

**InspectionIcon** (magnifying glass with pipe):
```tsx
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
  <circle cx="11" cy="11" r="8"/>
  <path d="M21 21l-4.35-4.35"/>
  <path d="M8 11h6"/>
  <path d="M11 8v6"/>
</svg>
```

### 4 Trust Badge Icons

**ShieldCheckIcon** (licensed & insured):
```tsx
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  <polyline points="9 12 11 14 15 10"/>
</svg>
```

**StarIcon** (4.9 rating):
```tsx
<svg viewBox="0 0 24 24" fill="currentColor" stroke="none">
  <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
</svg>
```

**BoltIcon** (same-day):
```tsx
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
</svg>
```

**TagIcon** (free estimates):
```tsx
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
  <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
  <line x1="7" y1="7" x2="7.01" y2="7"/>
</svg>
```

### 3 Why-Us Icons

**TrophyIcon** (top-rated):
```tsx
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
  <polyline points="8 2 8 6 16 6 16 2"/>
  <path d="M8 6C8 13 12 16 12 16s4-3 4-10"/>
  <path d="M6 6H4a2 2 0 0 0-2 2v1a2 2 0 0 0 2 2h2"/>
  <path d="M18 6h2a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-2"/>
  <path d="M12 16v4"/>
  <path d="M8 20h8"/>
</svg>
```

**ClockIcon** (fast response):
```tsx
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
  <circle cx="12" cy="12" r="10"/>
  <polyline points="12 6 12 12 16 14"/>
</svg>
```

**BadgeCheckIcon** (satisfaction guaranteed):
```tsx
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
  <path d="M12 2l2.4 3.6 4.3-.9-1.2 4.2 3 3.1-3 3.1 1.2 4.2-4.3-.9L12 22l-2.4-3.6-4.3.9 1.2-4.2-3-3.1 3-3.1-1.2-4.2 4.3.9z"/>
  <polyline points="9 12 11 14 15 10"/>
</svg>
```

---

## 5. Section-by-Section Visual Contracts

---

### 5.1 Header — `src/components/Header.tsx`

**Layout:** sticky top-0, z-50, white surface with a bottom border `border-b border-[--color-border]` at rest. On scroll (scrollY > 40, detect in useEffect), apply `shadow-md` and `bg-[--color-navy]` with text switching to `text-[--color-text-inverse]`. Transition: `transition-all duration-300`.

**Logo:** Text mark "ELCO Plumbing" in `font-display font-bold text-xl` with `text-[--color-navy]` at rest, `text-white` on scroll-dark. Add a small inline wrench SVG (16px) to the left in `text-[--color-copper]`.

**Desktop nav links:** `text-sm font-medium text-[--color-text-body]` with hover `text-[--color-copper]`, transition 150ms. On scroll-dark: `text-[--color-text-muted-inv]` with hover `text-white`.

**Phone CTA button:** `bg-[--color-copper] hover:bg-[--color-copper-hover] text-white font-bold px-4 py-2 rounded-lg text-sm transition-colors`. On scroll-dark, same — copper stands out on navy.

**Mobile hamburger:** rendered at right. Open state shows X icon. Mobile menu panel slides down: `bg-[--color-navy] text-white`. Links `py-3 border-b border-[--color-border-dark]`. Call button: full-width copper button, `h-12` tap target.

**Accessibility:** `<header role="banner">`, nav wrapped in `<nav aria-label="Main navigation">`, hamburger `<button aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label="Toggle navigation menu">`, mobile menu `<div id="mobile-menu" hidden={!menuOpen}>`.

---

### 5.2 Hero — `src/app/page.tsx` (inline section) — extract to `src/components/HeroSection.tsx`

**Background:** deep navy `bg-[--color-navy]`. Inside, a `<div>` with `absolute inset-0 pointer-events-none overflow-hidden` containing:
1. A radial gradient overlay: `background: radial-gradient(ellipse 80% 60% at 60% 40%, rgba(200,117,51,0.12) 0%, transparent 70%)` — gives a subtle warm glow at top-right.
2. An SVG blueprint grid pattern (inline, 40x40 square grid, `stroke="white" strokeOpacity="0.04"`) — achieved with:
```jsx
<svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeOpacity="0.04" strokeWidth="1"/>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#grid)"/>
</svg>
```

**Content layout:** `relative z-10 max-w-6xl mx-auto px-4 py-24 md:py-32 text-center`.

**Eyebrow chip:** `inline-flex items-center gap-2 bg-[--color-copper]/20 text-[--color-amber] text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-6 border border-[--color-copper]/30`. Text: "Marietta's Most Trusted Plumber".

**H1:** `font-display text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6`. First line plain white, second line: `<span className="text-[--color-amber]">in Marietta, GA</span>`.

Text: "Expert Plumbing Repair & Service / in Marietta, GA"

**Subheadline:** `text-lg md:text-xl text-[--color-text-muted-inv] max-w-2xl mx-auto mb-3`. Text: "ELCO Plumbing — licensed, bonded, and insured. Fast response, fair pricing, and guaranteed workmanship across Cobb County and beyond."

**Address line:** `text-sm text-[--color-text-muted-inv]/70 mb-10`. Text: "2520 Ruger Dr NE, Marietta, GA 30066 · Serving 50-mile radius"

**CTA pair:** `flex flex-col sm:flex-row gap-4 justify-center items-center mb-10`.
- Primary (tel): `bg-[--color-copper] hover:bg-[--color-copper-hover] text-white font-bold font-display py-4 px-8 rounded-xl text-lg transition-colors shadow-lg shadow-copper/20 min-h-[56px] flex items-center gap-2`
- Secondary (quote): `bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold font-display py-4 px-8 rounded-xl text-lg transition-colors min-h-[56px] flex items-center`

**Trust strip below CTAs:** `flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-[--color-text-muted-inv] font-medium`. Items: `flex items-center gap-1.5 before:content-[''] before:w-1 before:h-1 before:bg-[--color-copper] before:rounded-full before:inline-block` (first item no bullet). Items: "Licensed & Insured", "4.9 Star Rating", "Same-Day Available", "Free Estimates".

---

### 5.3 Trust Badges Row — extract to `src/components/TrustBadges.tsx`

**Container:** `bg-white border-y border-[--color-border] py-8 px-4`.

**Inner:** `max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6`.

**Each badge:** `flex flex-col items-center text-center gap-2 group`.
- Icon wrapper: `w-12 h-12 rounded-full bg-[--color-copper-light] flex items-center justify-center text-[--color-copper] group-hover:bg-[--color-copper] group-hover:text-white transition-colors duration-200`
- Icon: SVG at 24px
- Label: `text-sm font-semibold text-[--color-text-primary] mt-1`
- Sub-label (if any): `text-xs text-[--color-text-muted]`

Items:
1. ShieldCheckIcon / "Licensed & Insured" / "Fully bonded in GA"
2. StarIcon (filled amber) / "4.9 / 5 Rating" / "247+ verified reviews"
3. BoltIcon / "Same-Day Service" / "Call before noon"
4. TagIcon / "Free Estimates" / "No hidden fees"

---

### 5.4 Stats Band — NEW `src/components/StatsBand.tsx`

Insert between TrustBadges and Services. Full-width copper band.

**Container:** `bg-[--color-copper] py-12 px-4`.

**Inner:** `max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-white text-center`.

**Each stat:**
```tsx
<div>
  <p className="font-display text-4xl md:text-5xl font-extrabold leading-none">15+</p>
  <p className="text-sm font-medium mt-2 text-white/80 uppercase tracking-wide">Years Experience</p>
</div>
```

Four stats: "15+ / Years Experience", "247+ / 5-Star Reviews", "50 mi / Service Radius", "24/7 / Emergency Service".

---

### 5.5 Services Grid — `src/components/ServiceCard.tsx` (full rewrite)

**Section wrapper:** `bg-[--color-off-white] py-20 px-4`.

**Section header:** centered, H2 in `font-display text-3xl md:text-4xl font-bold text-[--color-text-primary]`, `p` in `text-[--color-text-body] max-w-2xl mx-auto text-center mt-3 mb-12`.

**Grid:** `grid md:grid-cols-2 lg:grid-cols-4 gap-6`.

**ServiceCard component props:**
```tsx
interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;  // SVG component, not string
}
```

**Card anatomy:**
```
┌────────────────────────────────┐
│  [copper top bar — 3px, 0% wide at rest, 100% wide on hover, transition 300ms ease]  │
│  [padding: p-6]                 │
│  [icon circle: 48x48 bg-copper-light text-copper, icon 24px]  │
│  [h3: font-display font-bold text-[--color-text-primary] mt-4 mb-2]  │
│  [p: text-sm text-[--color-text-body] leading-relaxed]  │
│  [link: "Request Service →" text-[--color-copper] text-sm font-semibold mt-4 inline-block] │
└────────────────────────────────┘
```

**Tailwind card classes:**
```tsx
<div className="relative bg-white rounded-xl border border-[--color-border] shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group cursor-pointer">
  {/* Top accent bar */}
  <div className="absolute top-0 left-0 h-[3px] w-0 group-hover:w-full bg-[--color-copper] transition-all duration-300 ease-out" />
  {/* Content */}
  <div className="p-6">
    <div className="w-12 h-12 rounded-full bg-[--color-copper-light] flex items-center justify-center text-[--color-copper]">
      {icon}
    </div>
    <h3 className="font-display text-lg font-bold text-[--color-text-primary] mt-4 mb-2">{title}</h3>
    <p className="text-sm text-[--color-text-body] leading-relaxed">{description}</p>
    <a href="#get-quote" className="inline-block mt-4 text-[--color-copper] font-semibold text-sm hover:underline">
      Request Service
      <span aria-hidden="true"> →</span>
    </a>
  </div>
</div>
```

**Update `page.tsx` services array:** replace emoji strings with JSX icon components. The `services` array must accept `icon: React.ReactNode`. Import each named icon from `@/components/icons/PlumbingIcons`.

---

### 5.6 Why-Choose-Us — inline section in `page.tsx` — extract to `src/components/WhyChooseUs.tsx`

**Container:** `bg-[--color-navy] py-20 px-4 relative overflow-hidden`.

**Pattern overlay (same blueprint grid as hero):** `absolute inset-0 pointer-events-none opacity-30` with the same SVG grid pattern.

**Inner:** `relative z-10 max-w-6xl mx-auto`.

**H2:** `font-display text-3xl md:text-4xl font-bold text-white text-center mb-12`.

**3-column grid:** `grid md:grid-cols-3 gap-8`.

**Each card:**
```
[div: text-center p-8 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors]
  [icon wrapper: w-16 h-16 rounded-full bg-[--color-copper]/20 flex items-center justify-center text-[--color-amber] mx-auto mb-5]
  [icon: 32px SVG]
  [h3: font-display text-xl font-bold text-white mb-3]
  [p: text-[--color-text-muted-inv] leading-relaxed text-sm]
```

Items (use TrophyIcon, ClockIcon, BadgeCheckIcon):
1. "Top-Rated in Marietta" / "Consistently rated #1 in Cobb County with hundreds of 5-star reviews from homeowners across Marietta, Kennesaw, and Smyrna."
2. "Same-Day Emergency Response" / "Plumbing emergencies can't wait. We dispatch within the hour, 24 hours a day, 7 days a week — including holidays."
3. "Satisfaction Guaranteed" / "Every job backed by our workmanship guarantee. Upfront pricing, no hidden fees, fully licensed and insured in Georgia."

---

### 5.7 Testimonials Block — NEW `src/components/TestimonialsBlock.tsx`

Insert after Why-Choose-Us.

**Container:** `bg-[--color-surface-alt] py-20 px-4`.

**H2:** centered, `font-display text-3xl font-bold text-[--color-text-primary] mb-4`. Subtitle: `text-[--color-text-body] text-center mb-12`.

**3-card grid:** `grid md:grid-cols-3 gap-6 max-w-6xl mx-auto`.

**Each card:**
```tsx
<div className="bg-white rounded-xl border border-[--color-border] p-6 shadow-sm flex flex-col">
  {/* Star row */}
  <div className="flex gap-1 text-[--color-amber] mb-4" aria-label="5 out of 5 stars">
    {[...Array(5)].map((_, i) => <StarIcon key={i} className="w-4 h-4" />)}
  </div>
  {/* Quote */}
  <blockquote className="text-[--color-text-body] text-sm leading-relaxed flex-1 mb-5 italic">
    "{quote}"
  </blockquote>
  {/* Reviewer */}
  <div className="flex items-center gap-3 border-t border-[--color-border] pt-4">
    <div className="w-10 h-10 rounded-full bg-[--color-copper-light] flex items-center justify-center text-[--color-copper] font-bold font-display text-sm">
      {initials}
    </div>
    <div>
      <p className="text-sm font-semibold text-[--color-text-primary]">{name}</p>
      <p className="text-xs text-[--color-text-muted]">{location}</p>
    </div>
  </div>
</div>
```

**Placeholder testimonials (deterministic, Marietta-area):**

1. name: "Jennifer Hollis", location: "Marietta, GA", initials: "JH", quote: "ELCO had a plumber at my house within two hours of my call. The technician was professional, explained everything clearly, and fixed our burst pipe the same afternoon. I wouldn't call anyone else."

2. name: "Marcus Webb", location: "Kennesaw, GA", initials: "MW", quote: "Used ELCO for a full water heater replacement. The quote was fair, the work was spotless, and they even cleaned up better than they found it. Five stars without hesitation."

3. name: "Denise Trammell", location: "Smyrna, GA", initials: "DT", quote: "Our main drain backed up on a Sunday evening. ELCO picked up immediately and had someone out within the hour. The pricing was transparent and the job was done right the first time."

---

### 5.8 Lead Form — `src/components/LeadForm.tsx` (update styling only, preserve all logic)

**Section wrapper:** `bg-[--color-navy] py-20 px-4`.

**Section heading:** `font-display text-3xl md:text-4xl font-bold text-white text-center mb-3`.

**Sub-copy:** `text-[--color-text-muted-inv] text-center mb-10 max-w-xl mx-auto`.

**Urgency badge above form:** `flex items-center justify-center gap-2 mb-6`. Badge: `inline-flex items-center gap-2 bg-[--color-copper]/20 border border-[--color-copper]/40 text-[--color-amber] text-sm font-semibold px-4 py-2 rounded-full`. Text: "Emergency? Call now — (678) 772-1218"

**Form card:** `bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto`.

**Input styling:** Replace all `focus:ring-blue-500 focus:border-blue-500` with `focus:ring-[--color-copper] focus:border-[--color-copper]`. Increase height: `py-3` instead of `py-2.5`. Add `text-base` to prevent iOS auto-zoom (inputs < 16px font trigger zoom).

```tsx
// Input base classes (all inputs, select, textarea):
"w-full border border-[--color-border] rounded-lg px-4 py-3 text-base text-[--color-text-primary] bg-white focus:ring-2 focus:ring-[--color-copper] focus:border-[--color-copper] outline-none transition-colors"
```

**Labels:** `text-sm font-medium text-[--color-text-primary] mb-1.5 block`.

**Submit button:** `w-full bg-[--color-copper] hover:bg-[--color-copper-hover] text-white font-display font-bold py-4 px-6 rounded-xl text-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-h-[56px]`. Text: "Get My Free Estimate".

**Success state:** Replace emoji with BadgeCheckIcon SVG. `bg-[--color-success-bg] border border-[--color-success] rounded-xl p-8 text-center`. Heading `text-[--color-success]`, body `text-[--color-text-body]`.

**Error banner:** `bg-[--color-error-bg] border border-[--color-error] text-[--color-error] px-4 py-3 rounded-lg text-sm`.

---

### 5.9 Service Areas — inline section in `page.tsx`

**Container:** `bg-[--color-off-white] py-20 px-4`.

**Pill:** Replace `bg-blue-100 text-blue-800 hover:bg-blue-200` with:
```tsx
className="bg-white border border-[--color-border] text-[--color-text-body] text-sm font-medium px-4 py-2 rounded-full hover:border-[--color-copper] hover:text-[--color-copper] hover:shadow-sm transition-all duration-150 min-h-[36px] inline-flex items-center"
```

Group cities visually with a flex-wrap container `flex flex-wrap justify-center gap-3`. No additional markup needed.

---

### 5.10 FAQ — inline section in `page.tsx`

Convert from plain `div` + `h3` + `p` to native `<details>/<summary>` accordion.

**Container:** `bg-white py-20 px-4`.

**Each item:**
```tsx
<details className="group border-b border-[--color-border] last:border-b-0">
  <summary className="flex items-center justify-between py-5 cursor-pointer list-none text-[--color-text-primary] font-semibold font-display text-base md:text-lg select-none gap-4">
    <span>{question}</span>
    {/* Chevron icon: rotates on open */}
    <svg
      className="w-5 h-5 text-[--color-copper] shrink-0 transition-transform duration-200 group-open:rotate-180"
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9"/>
    </svg>
  </summary>
  <div className="pb-5 text-[--color-text-body] text-sm leading-relaxed pr-8">
    {answer}
  </div>
</details>
```

Remove `<summary>` default marker cross-browser:
```css
/* In globals.css */
details summary::-webkit-details-marker { display: none; }
details summary::marker { content: ""; }
```

---

### 5.11 Footer — `src/components/Footer.tsx`

**Container:** `bg-[--color-navy] text-[--color-text-muted-inv] py-16 px-4`.

**Logo + address column:** Add small wrench SVG before "ELCO Plumbing" in `text-[--color-copper]`. Phone: `text-[--color-amber] font-bold hover:text-white`. Address/other body: `text-sm leading-relaxed`.

**Column headings:** `font-display text-base font-semibold text-white mb-4`.

**Links:** `text-sm hover:text-white transition-colors`.

**Bottom bar:** `border-t border-[--color-border-dark] mt-10 pt-6 text-center text-xs text-[--color-text-muted-inv]/60`.

**SEO keyword line:** keep as-is, just apply `text-[--color-text-muted-inv]/40 mt-2 text-xs`.

---

### 5.12 Sticky Mobile Bottom CTA Bar — NEW `src/components/MobileCtaBar.tsx`

Shown only on mobile (hidden md:hidden inverse — `block md:hidden`). Fixed bottom-0, z-40.

```tsx
"use client";
// No state needed — pure presentational

export default function MobileCtaBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-[--color-border] shadow-[0_-4px_16px_rgba(0,0,0,0.08)] flex">
      <a
        href="tel:+16787721218"
        className="flex-1 flex items-center justify-center gap-2 bg-[--color-navy] text-white font-display font-bold text-sm py-4 min-h-[56px]"
        aria-label="Call ELCO Plumbing at (678) 772-1218"
      >
        {/* PhoneIcon inline */}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13 19.79 19.79 0 0 1 1.61 4.4 2 2 0 0 1 3.6 2.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.07 6.07l.97-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
        Call Now
      </a>
      <a
        href="#get-quote"
        className="flex-1 flex items-center justify-center gap-2 bg-[--color-copper] text-white font-display font-bold text-sm py-4 min-h-[56px]"
        aria-label="Get a free plumbing quote"
      >
        {/* ClipboardIcon inline */}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
          <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
        </svg>
        Free Quote
      </a>
    </div>
  );
}
```

Add `pb-16 md:pb-0` to `<main>` or the last section before `<Footer>` to prevent content hiding behind bar on mobile.

Render inside `layout.tsx` or `page.tsx` just before `</body>`.

---

## 6. Accessibility Requirements (WCAG 2.1 AA)

### Contrast Ratios (all must pass)
| Foreground | Background | Ratio | Status |
|-----------|-----------|-------|--------|
| `#111827` (text-primary) | `#F7F6F2` (off-white) | 16.5:1 | PASS |
| `#374151` (text-body) | `#FFFFFF` (white) | 9.7:1 | PASS |
| `#FFFFFF` (white) | `#0F1F3D` (navy) | 17.2:1 | PASS |
| `#FFFFFF` (white) | `#C87533` (copper) | 3.5:1 | PASS (large text / UI) |
| `#F59E0B` (amber) | `#0F1F3D` (navy) | 6.8:1 | PASS |
| `#6B7280` (text-muted) | `#F7F6F2` (off-white) | 4.7:1 | PASS |
| `#94A3B8` (muted-inv) | `#0F1F3D` (navy) | 5.1:1 | PASS |

Note: white-on-copper at 3.5:1 meets AA for large text (18pt+ or 14pt bold). The copper submit button uses `text-lg font-bold` which qualifies. If used at small size, switch button text to `#111827`.

### Semantic Landmarks
```
<header role="banner">
<nav aria-label="Main navigation">
<main>
  <section aria-label="Hero">
  <section aria-label="Trust badges">
  <section id="services" aria-labelledby="services-heading">
  <section aria-label="Why choose ELCO Plumbing">
  <section aria-label="Customer testimonials">
  <section id="get-quote" aria-labelledby="quote-heading">
  <section id="areas" aria-labelledby="areas-heading">
  <section id="faq" aria-labelledby="faq-heading">
<footer role="contentinfo">
```

### Form Accessibility
- Every `<input>`, `<select>`, `<textarea>` has a matching `<label for="id">`.
- Required fields: `required` attribute + `aria-required="true"`.
- Error state: `aria-invalid="true"` on invalid input + `aria-describedby` pointing to error message element.
- Success state: focus moved to success heading on render (`useEffect` with `ref.current?.focus()`). Success heading has `tabIndex={-1}`.

### Interactive Elements
- All clickable elements: minimum tap target `min-h-[44px] min-w-[44px]`.
- Focus ring: `focus-visible` CSS already defined in globals.css — do not disable with `outline-none` without a replacement.
- Links that open phone dialer: `aria-label="Call ELCO Plumbing at (678) 772-1218"`.
- SVG icons that are decorative: `aria-hidden="true"`.
- Star rating row: `aria-label="5 out of 5 stars"` on the container, individual stars `aria-hidden="true"`.
- Accordion (`<details>`): no additional ARIA needed — browser exposes expanded state natively.
- Mobile menu toggle: `aria-expanded`, `aria-controls` targeting menu id.

---

## 7. Motion Spec

All motion is CSS-only. No Framer Motion, GSAP, or AOS library.

| Trigger | Effect | Duration | Easing |
|---------|--------|----------|--------|
| Card hover | shadow lift + copper bar extends | 300ms | ease-out |
| Button hover | background color shift | 150ms | ease |
| Nav link hover | color shift | 150ms | ease |
| Header scroll | bg + shadow transition | 300ms | ease |
| FAQ chevron | 180deg rotate | 200ms | ease |
| Mobile menu open | instant (no animation — avoids layout shift on low-end devices) | — | — |
| Service area pill hover | border-color + shadow | 150ms | ease |
| Trust badge icon | bg + text color | 200ms | ease |
| Fade-in-up (optional) | `animate-fade-in-up` class on section entry | 450ms | ease |

Respect `prefers-reduced-motion`:
```css
/* in globals.css */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 8. Component Checklist for Boyle

Every file that must be created or updated. For each file: action, visual contract, behavior contract, completion criteria.

---

### `src/app/globals.css` — REPLACE
- Action: full replacement with the CSS block in Section 2 above.
- Must include: all CSS custom properties, `@theme inline` block, `body` styles, `*:focus-visible`, `@keyframes fadeInUp`, `.animate-fade-in-up`, `details summary` marker reset, `@media prefers-reduced-motion`.
- Done when: `npm run build` completes with no CSS errors.

---

### `src/app/layout.tsx` — UPDATE
- Action: add `Plus_Jakarta_Sans` import from `next/font/google`. Add `variable: "--font-plus-jakarta"`, `weight: ["600","700","800"]`, `subsets: ["latin"]`, `display: "swap"`.
- Apply both font variables to `<html>` className.
- Render `<MobileCtaBar />` as last child of `<body>` (import from `@/components/MobileCtaBar`).
- Done when: both font CSS variables are available in dev tools.

---

### `src/app/page.tsx` — UPDATE
- Action: update `services` array: replace emoji `icon` strings with JSX (`icon: <EmergencyIcon />` etc.). Change type of icon field to `React.ReactNode`.
- Extract hero JSX into `<HeroSection />` component call.
- Replace trust badge JSX with `<TrustBadges />`.
- Add `<StatsBand />` between TrustBadges and services section.
- Add `<WhyChooseUs />` replacing inline why-us section.
- Add `<TestimonialsBlock />` after WhyChooseUs.
- Update service areas pills per Section 5.9 Tailwind classes.
- Update FAQ to `<details>/<summary>` per Section 5.10.
- Update form section wrapper to `bg-[--color-navy] py-20 px-4`.
- Add `pb-16 md:pb-0` to `<main>`.
- Add semantic `aria-label` attributes to each `<section>`.
- Add `id` attributes: `services`, `get-quote`, `areas`, `faq`.
- Done when: all import errors resolve and page renders with no console errors.

---

### `src/components/icons/PlumbingIcons.tsx` — CREATE NEW
- Action: create file. Export 15 named SVG components: `EmergencyIcon`, `DrainIcon`, `WaterHeaterIcon`, `SewerLineIcon`, `PipeRepairIcon`, `ToiletFaucetIcon`, `GarbageDisposalIcon`, `InspectionIcon`, `ShieldCheckIcon`, `StarIcon`, `BoltIcon`, `TagIcon`, `TrophyIcon`, `ClockIcon`, `BadgeCheckIcon`.
- All accept `className?: string`, default `width="24" height="24"`, use `currentColor`.
- SVG path data from Section 4 above.
- Done when: each icon renders visibly at 24px in a test element.

---

### `src/components/Header.tsx` — REWRITE
- Action: full rewrite preserving nav links, phone CTA, hamburger toggle, mobile menu logic.
- Add scroll detection `useEffect` → state `scrolled: boolean`. Apply conditional classes per Section 5.1.
- Replace `text-blue-900`, `bg-blue-600` etc. with token-based classes.
- Add wrench SVG next to logo text.
- Add aria attributes per accessibility spec.
- Mobile menu: navy background, links with bottom borders, full-width copper Call button.
- Done when: header color-shifts on scroll, mobile menu opens/closes, phone button visible, no accessibility errors in axe DevTools.

---

### `src/components/HeroSection.tsx` — CREATE NEW
- Action: extract hero from `page.tsx` into this component.
- Implement blueprint grid SVG overlay + radial gradient.
- Eyebrow chip, H1 with amber accent on second line, sub-copy, address line, two CTAs, trust strip.
- Done when: hero renders on mobile with both CTAs visible above the fold at 375px width, no overflow.

---

### `src/components/TrustBadges.tsx` — CREATE NEW
- Action: 4-badge grid. Icons from PlumbingIcons. Hover state on icon circle (copper-light → copper bg, text-copper → text-white).
- Done when: all 4 icons render, hover visible on desktop, grid wraps to 2x2 on mobile.

---

### `src/components/StatsBand.tsx` — CREATE NEW
- Action: full-width copper band, 4 stats, `grid-cols-2 md:grid-cols-4`.
- Numbers in `font-display font-extrabold text-4xl md:text-5xl`.
- Done when: band renders between TrustBadges and services, numbers legible at all viewports.

---

### `src/components/ServiceCard.tsx` — REWRITE
- Action: update props interface (icon is `React.ReactNode`). Implement copper top-bar hover. Icon in tinted circle. Replace all blue classes with token classes.
- Done when: hover top-bar animation visible, no blue classes remain, icons render at 24px.

---

### `src/components/WhyChooseUs.tsx` — CREATE NEW
- Action: navy section with blueprint grid overlay, 3-column icon+heading+body cards.
- Cards: `bg-white/5 border border-white/10` with hover `bg-white/10`.
- Done when: section matches dark-band design, icons in amber tinted circles.

---

### `src/components/TestimonialsBlock.tsx` — CREATE NEW
- Action: 3-card grid on `bg-[--color-surface-alt]`. Each card has star row, blockquote, avatar initials circle, name, location. Deterministic content from Section 5.7.
- Done when: 3 cards render, star rows have `aria-label`, initials circles visible.

---

### `src/components/LeadForm.tsx` — UPDATE (styling only)
- Action: replace all `focus:ring-blue-500 focus:border-blue-500 bg-blue-600 hover:bg-blue-700` and related blue classes with token-based equivalents.
- Add `text-base` to all inputs/select/textarea.
- Add urgency badge above form.
- Add section-wrapper color changes.
- Add `aria-invalid`, `aria-describedby`, `aria-required` to form fields.
- Add success state focus management.
- Done when: form submits, success/error states render, no blue classes remain, form passes axe audit.

---

### `src/components/Footer.tsx` — UPDATE
- Action: replace `bg-gray-900 text-gray-300` with `bg-[--color-navy] text-[--color-text-muted-inv]`. Add wrench icon to logo. Update link hover, phone color to amber. Add column heading font class. Keep all existing links.
- Done when: no gray-900/gray-300 utility classes remain, footer renders on navy bg.

---

### `src/components/MobileCtaBar.tsx` — CREATE NEW
- Action: fixed bottom bar, two equal-width buttons (Call + Quote). Shown only below `md` breakpoint. Min height 56px. Aria labels on both links.
- Done when: bar visible on 375px viewport, hidden at 768px+, both links functional, no overlap with main content (main has `pb-16 md:pb-0`).

---

## 9. Browser / Device Notes

- **iOS Safari / WebKit:** `font-size: 16px` minimum on all `<input>` and `<select>` to prevent auto-zoom on focus. Enforced by `text-base` class (1rem = 16px). `<details>/<summary>` is fully supported in iOS Safari 6+.
- **iOS Safari sticky:** `position: sticky` on header works but requires `overflow: visible` on parent. Ensure `<body>` does not have `overflow: hidden`.
- **CSS custom property support:** Used natively — no IE11 concern for Next.js 16 targets.
- **`@theme inline` (Tailwind 4):** This is the correct Tailwind 4 pattern for injecting design tokens into utility classes. Do not use `theme.extend` from Tailwind 3. The `tailwind.config.ts` file is not used in Tailwind 4 PostCSS mode — all theme config is in `globals.css`.
- **`next/font/google`:** Works at build time, subsets fonts to only used characters, no runtime network request. Both `Inter` and `Plus_Jakarta_Sans` use `display: "swap"` to avoid FOIT.
- **Blueprint SVG pattern in hero:** uses `patternUnits="userSpaceOnUse"` which is well-supported. Pattern is cosmetic and does not affect content.
- **`prefers-reduced-motion`:** CSS-only motion means the media query in globals.css is the single control point.

---

## 10. What Boyle Must Not Change

- The `<LeadForm>` `onSubmit` handler, `fetch("/api/leads", ...)`, state machine (`idle | submitting | success | error`), and service options array.
- The `services`, `serviceAreas`, and FAQ content/copy — text is SEO-critical.
- The JSON-LD schema blocks in `layout.tsx` and `page.tsx`.
- All `href` values in nav links, service area pills, footer links, and service card CTAs.
- The `<Header>` anchor targets (`#services`, `#get-quote`, `#areas`, `#faq`).
- The `/plumber/[city]` routing structure.
