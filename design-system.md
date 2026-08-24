# Arkiolabs Design System & Style Guide

Welcome to the official **Arkiolabs Design System & Style Guide**. This document defines the brand values, design guidelines, typography, color palette, responsive grids, and UI component specifications used across all Arkiolabs web platforms. 

Use this document to maintain visual consistency, implement new pages, or design features aligned with Arkiolabs' premium, high-impact, minimalist aesthetic.

---

## 1. Core Design Philosophy
Arkiolabs is an elite, mobile-only app development studio. The design identity reflects **precision, transparency, and top-tier execution**.
- **Minimalist & Clean:** Heavy reliance on white space, precise borders, and elegant layout structure.
- **Premium Glassmorphism:** Subtle gradients, backdrop-blur components, and thin light borders (`rgba(0, 0, 0, 0.05)`) mimicking modern physical hardware.
- **Typography-Driven:** Large, expressive headings combined with clean, readable sans-serif body text.

---

## 2. Typography System

The typography configuration leverages Google Fonts in tandem with custom web-fonts to create a distinctive typographic hierarchy.

### Fonts & Font Families
1. **Primary & Display Sans:** `Neue Montreal`
   - *Import Method:* Injected as a local custom `@font-face` sourced from Framer CDN assets.
   - *Weights Used:* Light (`300`), Regular (`400`), Medium (`500`), Semibold (`600`).
   - *Fallback:* `Inter`, `sans-serif`.
2. **Body Text:** `Inter`
   - *Import Method:* Loaded via Google Fonts.
   - *Weights Used:* `300`, `400`, `500`, `600`, `700`, `800`, `900`.
3. **Accent Cursive (Logo only):** `My Soul`
   - *Import Method:* Loaded via Google Fonts.
   - *Usage:* Strictly reserved for the navbar and footer brand signature logo (`Arkiolabs.`).

### Code Snippets
#### Font Imports (`<head>`)
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=My+Soul&display=swap" rel="stylesheet">
```

#### CSS Font Face Definitions (`<style>`)
```css
@font-face {
  font-family: 'Neue Montreal';
  src: url('https://framerusercontent.com/assets/EN0wrjjcgDdG3SMgxfEI19PNHRs.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Neue Montreal';
  src: url('https://framerusercontent.com/assets/vEydk8LUwvYV3ZJtsQhKLqsza0.woff2') format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
```

#### Tailwind Configuration Mapping
```javascript
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Neue Montreal"', 'Inter', 'sans-serif'],
        display: ['"Neue Montreal"', 'Inter', 'sans-serif'],
      }
    }
  }
}
```

---

## 3. Color System

Arkiolabs utilizes a highly controlled, sophisticated palette that emphasizes a clean, white environment punctuated by vibrant, high-intent blue and pink highlights.

| Token Name | Hex/RGBA Value | Semantic Usage / UI Placement |
| :--- | :--- | :--- |
| **White Background** | `#FFFFFF` | Core page backgrounds, primary components, form focus, and card hovers. |
| **Charcoal Primary** | `#171717` | Primary text, navigation links, primary buttons, and heavy borders. |
| **Brand Blue** | `#256de8` | Brand signature dot, glowing badge dots, links, button hovers, and input focus outlines. |
| **Brand Pink** | `#EC4899` | Accent text highlight (e.g. "days, not quarters"), interactive timeline details. |
| **Muted Text / Gray** | `#6B7280` or `rgba(23, 23, 23, 0.6)` | Secondary labels, descriptions, metadata tags, and footer info. |
| **Card Background** | `rgba(0, 0, 0, 0.01)` or `#f8f8f8` | Default static cards, inactive FAQs, sidebar container blocks. |
| **Brand Border** | `rgba(0, 0, 0, 0.05)` or `rgba(0, 0, 0, 0.06)` | Thin divider borders, navigation bar borders, card borders. |
| **Dark Theme Bg** | `#080a0d` | Deep sections (e.g., brand-guide hero background, dark footer block). |

### Tailwind Color Extension
```javascript
colors: {
  brandBg: '#FFFFFF',
  brandPurple: '#256de8', // Core Brand Blue
  brandPink: '#EC4899',   // Accent Pink
  brandMuted: '#6B7280',
  brandCard: 'rgba(0, 0, 0, 0.01)',
  brandBorder: 'rgba(0, 0, 0, 0.05)',
}
```

---

## 4. Spacing, Layout & Grid Structure

Arkiolabs maintains absolute structural alignment using max-width caps, modular grid frameworks, and uniform section margins.

### Key Layout Metrics
- **Container Max-Width:** `max-w-7xl` (`1280px` maximum viewport width)
- **Container Padding:** `px-6` (`24px` horizontal padding gutters)
- **Vertical Section Spacing:** `py-24 md:py-32` (`96px` to `128px` vertical spacing)
- **Navbar Height:** `h-20` (`80px` fixed top element)

### Common Grid Configurations
1. **Three-Column Feature Grid:** Used for capabilities and feature listings.
   - *Tailwind classes:* `grid sm:grid-cols-2 lg:grid-cols-3 gap-6`
2. **Two-Column Split Layout:** Used for side indexes, FAQs, and two-column messaging flows.
   - *Tailwind classes:* `grid md:grid-cols-[1fr_1.8fr] gap-12 md:gap-16` or `grid md:grid-cols-[1fr_2.5fr] gap-12 md:gap-16`
3. **Asymmetric Case Studies Layout:** Combined quotes and metrics.
   - *Tailwind classes:* `grid lg:grid-cols-12 gap-8 items-stretch` (Left card spanning `lg:col-span-7`, right metric card spanning `lg:col-span-5`).

---

## 5. UI Component Library

### A. Navigation Bar (Navbar)
Fixed navigation element with subtle shadow and border. Always white backdrop on standard pages.

```html
<nav id="navbar" class="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-white border-b border-black/[0.06] shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
  <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
    <!-- Brand Logo -->
    <a href="index.html" id="nav-logo" class="text-3xl font-semibold tracking-tight flex items-center gap-0.5 text-[#171717]" style="font-family: 'My Soul', cursive;">
      Arkiolabs<span class="text-[#256de8] font-bold text-4xl">.</span>
    </a>
    <!-- Links -->
    <div id="nav-links" class="hidden md:flex items-center gap-6">
      <a href="about.html" class="text-[14px] font-medium text-[#171717]/60 hover:text-[#171717] transition-colors duration-300">About us</a>
      <a href="features.html" class="text-[14px] font-medium text-[#171717]/60 hover:text-[#171717] transition-colors duration-300">Capabilities</a>
      <a href="contact.html" class="group inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#171717] text-white text-[13px] font-medium hover:bg-black hover:scale-[1.02] active:scale-[0.98] transition-all shadow-sm">
        Start a Project
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" class="w-2.5 h-2.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <path d="M1.5 10.5L10.5 1.5M10.5 1.5H3M10.5 1.5V9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </a>
    </div>
  </div>
</nav>
```

---

### B. Buttons & Call-to-Actions (CTAs)
Buttons feature rounded-pill styles (`rounded-full`), smooth scaling effects on active clicks, and micro-translations of inner arrow vectors.

#### Primary CTA (Charcoal Button)
- *Visual Style:* High contrast, scale transition.
- *Classes:* `group inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#171717] text-white text-[13px] font-medium hover:bg-black hover:scale-[1.02] active:scale-[0.98] transition-all shadow-sm`

#### Secondary CTA (Outline Button)
- *Visual Style:* Muted border, light hover fill.
- *Classes:* `inline-flex items-center justify-center px-8 py-3.5 rounded-full border border-black/15 text-sm font-medium text-[#171717] hover:bg-black/5 active:scale-[0.98] transition-all`

---

### C. Eyebrows & Pill Badges
Visual signposts used before main header topics.

#### Glowing Eyebrow Pill
Features a glowing green/blue dot indicating live platform status.
- *Structure:*
  ```html
  <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/5 border border-black/10 mb-6">
    <span class="w-1.5 h-1.5 rounded-full bg-[#256de8]"></span>
    <span class="text-[11px] font-medium tracking-[0.08em] text-[#171717]/60 uppercase">Platform Overview</span>
  </div>
  ```

#### Accent Status Badge
- *Structure:*
  ```html
  <span class="badge bg-blue-500/10 text-blue-600 mb-4">For Brands</span>
  ```
- *Associated CSS:*
  ```css
  .badge {
    display: inline-flex;
    align-items: center;
    padding: 3px 12px;
    border-radius: 999px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: .06em;
    text-transform: uppercase;
  }
  ```

---

### D. Cards & Grid Panels

#### 1. Interactive Feature Card (Default & Hover state)
A transparent, thin-bordered card that highlights when hovered.
- *Tailwind Classes:* `bg-black/[0.01] border border-black/5 hover:border-black/10 hover:bg-black/[0.03] rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between`
- *Hover Elevation Class (`.fc` alternative):*
  ```css
  .fc {
    transition: transform .2s, box-shadow .2s;
  }
  .fc:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(0,0,0,.07);
  }
  ```

#### 2. Testimonial & Case Study Quote Card
Generous padding and built-in vector slots.
- *Tailwind Classes:* `bg-black/[0.01] border border-black/5 rounded-2xl p-8 md:p-12 flex flex-col justify-between relative overflow-hidden`
- *Tip:* Includes an inner glow circle backdrop styled as:
  ```html
  <div class="absolute -right-20 -bottom-20 w-80 h-80 bg-[#256de8]/3 rounded-full filter blur-[60px] pointer-events-none"></div>
  ```

#### 3. FAQ Accordion Card
A light gray card container that expands smooth drawer panels on toggle.
- *HTML Structure:*
  ```html
  <div class="faq-item bg-[#f8f8f8] rounded-2xl p-6 transition-all duration-300">
    <button class="faq-toggle w-full flex items-center justify-between text-left focus:outline-none">
      <span class="text-[15px] font-normal text-black pr-4">What tech stack does Arkiolabs use?</span>
      <i data-lucide="plus" class="w-5 h-5 text-black/60 transition-transform duration-200"></i>
    </button>
    <div class="faq-content">
      <p class="text-[13px] text-[#171717]/60 leading-relaxed pt-4 font-normal">
        We build natively in Swift and Kotlin for maximum performance.
      </p>
    </div>
  </div>
  ```

---

### E. Forms & Inputs
Form controls are responsive, soft grey by default, and grow sharp blue rings on focus.

```css
.form-input {
  transition: all .2s;
  border: 1px solid rgba(0, 0, 0, 0.06);
  background: #f8f8f8;
}
.form-input:focus {
  border-color: #256de8;
  background: #fff;
  box-shadow: 0 0 0 4px rgba(37, 109, 232, 0.08);
  outline: none;
}
```

---

### F. Backdrop Glassmorphism (`.glass`)
Used for sticky bars, floating menus, or modal drop panels.
```css
.glass {
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(0, 0, 0, 0.05);
}
.glass-hover:hover {
  border-color: rgba(0, 0, 0, 0.08);
  background: rgba(255, 255, 255, 0.8);
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.03);
}
```

---

## 6. SEO & Semantic Standards

To maintain top-tier SEO rankings, every page must adhere strictly to structured headings and schema validation.

### Meta Specifications
- **Heading Hierarchy:** Maximize semantic `<header>`, `<main>`, `<section>`, `<footer>` usage. Never include more than one `<h1>` per page.
- **Headings Case:** Headers should employ clean, non-bold display weight structures (`font-normal` or `font-medium` with letter-spacing `tracking-[-0.02em]`).

### JSON-LD Structured Data Schema Examples
Use schema definitions to support platform crawlers.

#### 1. Software Application Schema
```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Arkiolabs",
  "applicationCategory": "BusinessApplication, DeveloperApplication",
  "operatingSystem": "Android, iOS, Web",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "INR"
  }
}
```

#### 2. FAQ Page Schema
Matches accordion question states dynamically to support Google rich search results.
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is Arkiolabs?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Arkiolabs is a premium mobile app development studio building native and cross-platform mobile apps."
      }
    }
  ]
}
```

---

*This document serves as the single source of truth for the Arkiolabs web application design implementation. Please ensure all future layouts, features, or visual adjustments conform strictly to these design system properties.*
