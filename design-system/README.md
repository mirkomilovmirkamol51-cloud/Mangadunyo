# Manga Dunyo Design System

A comprehensive, token-based design system for [mangadunyo.uz](https://mangadunyo.uz) that delivers a premium manga reading experience with proper dual-theme support, consistent visual language, and scalable component architecture.

---

## Table of Contents

1. [Design Audit](#1-design-audit)
2. [Problems Found](#2-problems-found)
3. [Design System Proposal](#3-design-system-proposal)
4. [Color Tokens](#4-color-tokens)
5. [Typography System](#5-typography-system)
6. [Component Improvements](#6-component-improvements)
7. [Dark Mode Philosophy](#7-dark-mode-philosophy)
8. [Light Mode Philosophy](#8-light-mode-philosophy)
9. [Tailwind Integration](#9-tailwind-integration)
10. [How to Apply CSS Variables](#10-how-to-apply-css-variables)
11. [Implementation Order](#11-implementation-order)

---

## 1. Design Audit

The current mangadunyo.uz site has the following design issues that this system aims to resolve:

| # | Issue | Severity |
|---|-------|----------|
| 1 | **Inconsistent blue palette** - Too many unrelated shades of blue used across the site without a clear relationship or hierarchy | High |
| 2 | **Weak visual hierarchy** - Elements compete for attention without clear priority; users cannot quickly determine what to focus on | High |
| 3 | **Typography lacks premium quality** - Generic system fonts with no clear scale create a bland, unpolished appearance | Medium |
| 4 | **Cards feel generic** - Standard box-shadow with default border-radius; nothing visually distinguishes them as manga content | Medium |
| 5 | **Insufficient anime/manga personality** - The site could be any generic content platform; no cultural or genre-specific visual identity | High |
| 6 | **Dark and light themes feel disconnected** - Light mode appears like an afterthought rather than a deliberately designed experience | Medium |
| 7 | **Insufficient design-system discipline** - Ad-hoc styling leads to inconsistency, making maintenance difficult and updates error-prone | High |

---

## 2. Problems Found

### Inconsistent Blue Palette

The site uses blues ranging from near-black navy to bright sky blue without a defined relationship. Header backgrounds, button fills, link colors, and card borders each use different blue values that do not belong to the same color family. This creates visual noise and a lack of cohesion.

### Weak Visual Hierarchy

Manga titles, chapter numbers, genre tags, and navigation links all share similar font sizes and weights. When a user lands on the homepage, nothing guides the eye - the featured manga section has no more visual weight than the sidebar navigation. Call-to-action buttons blend into surrounding content rather than standing out.

### Typography Lacks Premium Quality

Body text uses default sans-serif stacks. Headings and body copy share the same font family with minimal size differentiation. There is no modular scale, no tracking adjustments for large type, and no deliberate line-height control. The result is a flat reading experience that feels amateur.

### Cards Feel Generic

Manga cards use a uniform box-shadow and 4px border-radius that could belong to any e-commerce product listing. There are no hover micro-interactions, no image zoom effects, no visual badges for status (new, ongoing, completed), and no gradient overlays to ensure text readability over cover images.

### Insufficient Anime/Manga Personality

The color scheme, typography, and layout could belong to a news site or generic blog. There are no glow effects, no animated transitions that reference manga energy, no accent colors that evoke Japanese pop culture, and no deliberate use of high-contrast dramatic layouts.

### Dark and Light Themes Feel Disconnected

Dark mode uses deep colors that were clearly the starting point, while light mode simply inverts values without considering contrast ratios, shadow behavior, or surface separation. Light mode shadows are too harsh, borders are too prominent, and the overall feel is clinical rather than welcoming.

### Insufficient Design-System Discipline

Colors are hardcoded as hex values throughout the stylesheet. When a designer wants to adjust the primary blue, dozens of files need manual updates. Components duplicate styling rather than referencing shared tokens. There is no single source of truth for spacing, shadows, or transitions.

---

## 3. Design System Proposal

### Architecture Overview

This design system uses a **token-based approach** where all visual decisions are encoded as CSS custom properties (design tokens). Components reference tokens rather than hardcoded values, enabling:

- **Theme switching** via a single `data-theme` attribute
- **Consistent updates** by changing token values in one file
- **Predictable spacing** through a 4px-based scale
- **Scalable components** built on shared foundations

### File Structure

```
design-system/
├── tokens.css              # Foundation - all CSS custom properties
├── typography.css          # Type scale, font imports, weight utilities
├── tailwind.config.js      # Tailwind extension mapping tokens to utilities
├── components/
│   ├── header.css          # Glass-blur sticky header
│   ├── buttons.css         # Multi-variant button system
│   ├── cards.css           # Manga cards with hover effects and badges
│   ├── search.css          # Search input with dropdown suggestions
│   ├── modals.css          # Dialog with backdrop blur
│   └── forms.css           # Inputs, selects, checkboxes, radios
├── utilities.css           # Glass, glow, animations, layout helpers
├── README.md               # This file
└── IMPLEMENTATION-ORDER.md # Step-by-step integration guide
```

### Design Principles

1. **Dark-first, light-ready** - Dark theme is the default, reflecting manga culture and reducing eye strain during long reading sessions
2. **Token-driven** - No hardcoded colors in components; everything flows from `tokens.css`
3. **Layered surfaces** - Background depth is communicated through subtle lightness differences, not just shadows
4. **Interactive feedback** - Every clickable element has hover, focus, and active states with smooth transitions
5. **Accessibility** - Focus rings, reduced-motion support, screen-reader utilities, proper contrast ratios

---

## 4. Color Tokens

### Dark Theme (Default)

Applied on `:root` - active when no `data-theme` attribute is set.

| Token | Variable | Value | Purpose |
|-------|----------|-------|---------|
| Background Primary | `--bg-primary` | `#020B2D` | Page background, deepest layer |
| Background Secondary | `--bg-secondary` | `#06144A` | Secondary sections, sidebars |
| Surface | `--surface` | `#081850` | Cards, inputs, elevated elements |
| Surface Hover | `--surface-hover` | `#0B1F66` | Hover state for surfaces |
| Primary | `--primary` | `#2D6BFF` | Buttons, links, active states |
| Primary Hover | `--primary-hover` | `#3D7BFF` | Hover for primary elements |
| Primary Soft | `--primary-soft` | `#6FA9FF` | Focus rings, subtle highlights |
| Accent | `--accent` | `#F7B500` | Badges, notifications, CTAs |
| Accent Hover | `--accent-hover` | `#FFC933` | Hover for accent elements |
| Text Primary | `--text-primary` | `#FFFFFF` | Main body text, headings |
| Text Secondary | `--text-secondary` | `#DDE4FF` | Descriptions, secondary info |
| Text Muted | `--text-muted` | `#8894C6` | Captions, timestamps, metadata |
| Border | `--border` | `rgba(255,255,255,0.08)` | Subtle dividers, card borders |

### Light Theme

Activated by setting `data-theme="light"` on any ancestor element.

| Token | Variable | Value | Purpose |
|-------|----------|-------|---------|
| Background Primary | `--bg-primary` | `#F6F8FF` | Page background with subtle blue tint |
| Background Secondary | `--bg-secondary` | `#FFFFFF` | Clean white sections |
| Surface | `--surface` | `#FFFFFF` | Cards, inputs on light bg |
| Surface Hover | `--surface-hover` | `#F8FAFC` | Hover state for surfaces |
| Primary | `--primary` | `#2D6BFF` | Same brand blue across themes |
| Primary Hover | `--primary-hover` | `#3D7BFF` | Hover for primary elements |
| Accent | `--accent` | `#F7B500` | Same accent across themes |
| Text Primary | `--text-primary` | `#111827` | Deep charcoal for readability |
| Text Secondary | `--text-secondary` | `#475569` | Muted but readable |
| Text Muted | `--text-muted` | `#64748B` | Placeholder, timestamps |
| Border | `--border` | `#E2E8F0` | Light gray borders |

### Additional Token Scales

**Spacing** (4px base unit): `--space-1` (4px) through `--space-32` (128px)

**Border Radius**: `--radius-sm` (4px), `--radius-md` (8px), `--radius-lg` (12px), `--radius-xl` (16px), `--radius-2xl` (24px), `--radius-full` (9999px)

**Shadows**: `--shadow-sm`, `--shadow-md`, `--shadow-lg`, `--shadow-xl`, `--shadow-glow` (blue-tinted glow for interactive elements)

**Z-Index**: `--z-base` (0), `--z-dropdown` (100), `--z-sticky` (200), `--z-modal-backdrop` (300), `--z-modal` (400), `--z-popover` (500), `--z-tooltip` (600)

**Transitions**: `--transition-fast` (150ms), `--transition-base` (250ms), `--transition-slow` (400ms), `--transition-bounce` (500ms cubic-bezier)

---

## 5. Typography System

### Font Choices

| Font | Role | Rationale |
|------|------|-----------|
| **Space Grotesk** | Headings (h1-h6, display) | Modern geometric sans-serif with a premium, tech-forward feel. Its slightly condensed letterforms and distinctive character shapes give headings personality without sacrificing readability. |
| **Inter** | Body text | Designed specifically for screens with excellent readability at small sizes. Wide language support including Latin (Uzbek) and Cyrillic (Russian) character sets. Highly legible at the 14-16px range used for reading content. |

### Type Scale

Built on an approximate 1.25 ratio for visual harmony. All headings use `clamp()` for fluid responsive sizing.

| Class | Size | Weight | Line Height | Letter Spacing | Font |
|-------|------|--------|-------------|----------------|------|
| `.text-display` | clamp(2.5rem, 5vw, 4rem) | 700 | 1.1 | -0.025em | Space Grotesk |
| `.text-h1` | clamp(2rem, 4vw, 3rem) | 700 | 1.15 | -0.02em | Space Grotesk |
| `.text-h2` | clamp(1.5rem, 3vw, 2.25rem) | 600 | 1.2 | -0.015em | Space Grotesk |
| `.text-h3` | clamp(1.25rem, 2.5vw, 1.75rem) | 600 | 1.25 | -0.01em | Space Grotesk |
| `.text-h4` | clamp(1.125rem, 2vw, 1.5rem) | 600 | 1.3 | -0.005em | Space Grotesk |
| `.text-h5` | clamp(1rem, 1.5vw, 1.25rem) | 500 | 1.35 | 0 | Space Grotesk |
| `.text-h6` | clamp(0.875rem, 1.25vw, 1.125rem) | 500 | 1.4 | 0 | Space Grotesk |
| `.text-body-lg` | 1.125rem | 400 | 1.6 | 0 | Inter |
| `.text-body` | 1rem | 400 | 1.6 | 0 | Inter |
| `.text-body-sm` | 0.875rem | 400 | 1.5 | 0.005em | Inter |
| `.text-caption` | 0.75rem | 400 | 1.5 | 0.01em | Inter |
| `.text-overline` | 0.6875rem | 600 | 1.5 | 0.08em | Inter |

### Font Weight Utilities

`.font-light` (300), `.font-regular` (400), `.font-medium` (500), `.font-semibold` (600), `.font-bold` (700)

### Multilingual Support

Both fonts are loaded with `latin`, `latin-ext`, and `cyrillic` subsets, covering Uzbek (Latin script) and Russian (Cyrillic script) without additional configuration.

---

## 6. Component Improvements

### Header (`header.css`)

**What makes it better:** Glass-morphism blur effect creates depth and premium feel. The header sits above content with `backdrop-filter: blur(12px)` creating a frosted-glass look. A scrolled state (`header--scrolled`) increases opacity and adds shadow for clearer separation. Light theme variant adjusts the glass tint to match.

Key features:
- Sticky positioning with `z-index: var(--z-sticky)`
- Semi-transparent background transitions as user scrolls
- Navigation links with subtle hover backgrounds and active indicator bar
- BEM structure: `.header`, `.header--sticky`, `.header--scrolled`, `.header__nav-link--active`

### Buttons (`buttons.css`)

**What makes it better:** Four distinct variants (primary, secondary, ghost, accent) each with clear visual identity. Active state uses `scale(0.97)` for tactile press feedback. Focus state uses a `3px` primary-soft ring for accessibility.

Key features:
- Three sizes: `.btn--sm`, `.btn--md`, `.btn--lg`
- Press animation with `transform: scale(0.97)` on `:active`
- Disabled state with `opacity: 0.5` and `pointer-events: none`
- Button group support for joined button sets
- All transitions use token durations for consistency

### Cards (`cards.css`)

**What makes it better:** Manga-specific card design with `scale(1.03)` hover transform, image zoom on hover, gradient overlay for text readability over cover art, and status badges (new/ongoing/completed) with distinct colors.

Key features:
- `.card--manga` variant with cursor pointer and hover lift effect
- `.card--featured` with glow shadow on hover
- `.card__overlay` gradient from transparent to `--bg-primary` for text over images
- `.card__image` scales to `1.05` on parent hover for subtle zoom
- Badge system: `.card__badge--new` (accent), `.card__badge--ongoing` (primary), `.card__badge--completed` (surface)
- Responsive grid: `.card-grid` with `auto-fill, minmax(180px, 1fr)`

### Search (`search.css`)

**What makes it better:** Focus state with a visible ring draws attention to active search. Dropdown panel with proper z-indexing, shadow elevation, and smooth item highlighting creates a polished autocomplete experience.

Key features:
- Wrapper with `focus-within` state for ring effect
- Icon positioned absolutely with `pointer-events: none`
- Clear button appears only when search has a value (`.search--has-value`)
- Dropdown with `max-height: 320px` and overflow scroll
- Items highlight with `--surface-hover` on hover/active

### Modals (`modals.css`)

**What makes it better:** Backdrop uses `backdrop-filter: blur(4px)` creating depth separation. Content scales from `0.95` to `1` on open for smooth entry animation. Proper z-index layering ensures backdrop sits below content.

Key features:
- Hidden by default with `opacity: 0` and `visibility: hidden`
- Open state (`.modal--open`) transitions both opacity and transform
- Backdrop with dark overlay and blur for both themes
- Size variants: `.modal--sm` (24rem), default (32rem), `.modal--lg` (42rem)
- Header/body/footer structure with border separators

### Forms (`forms.css`)

**What makes it better:** Validation states (error, success, warning) use component-level CSS custom properties with fallbacks, allowing easy theming. Custom-styled checkboxes and radios with proper focus states replace browser defaults while maintaining accessibility.

Key features:
- Focus ring on all inputs using `--primary-soft`
- Three validation states: `--error`, `--success`, `--warning`
- Custom `.form-select` with SVG arrow indicator
- Custom `.form-checkbox` with checkmark SVG on checked state
- Custom `.form-radio` with inset box-shadow dot on checked state
- `.form-textarea` with vertical resize

---

## 7. Dark Mode Philosophy

The dark theme is built on a **deep navy foundation**, not pure black. Pure black (`#000000`) creates excessive contrast that causes eye fatigue during extended reading sessions. Our approach:

### Layered Surfaces

Depth is communicated through progressively lighter navy values:

```
#020B2D (--bg-primary)      Page background, deepest layer
    ↓ +lightness
#06144A (--bg-secondary)    Secondary areas, sidebars
    ↓ +lightness
#081850 (--surface)         Cards, dropdowns, elevated panels
    ↓ +lightness
#0B1F66 (--surface-hover)   Hover states, active surfaces
```

This layering lets users perceive depth without relying solely on shadows.

### Subtle Glow on Interactive Elements

Interactive elements use a blue glow (`--shadow-glow: 0 0 20px rgba(45, 107, 255, 0.3)`) on focus and hover. This references the luminous quality of backlit manga panels and creates an energetic, genre-appropriate feel.

### Readability First

- Primary text (#FFFFFF) on bg-primary (#020B2D) achieves a contrast ratio above 18:1
- Secondary text (#DDE4FF) maintains 12:1+ contrast
- Muted text (#8894C6) stays above 4.5:1 for WCAG AA compliance
- Borders use 8% white opacity - visible enough to define edges without creating visual clutter

---

## 8. Light Mode Philosophy

The light theme is a **dedicated design**, not an inverted dark theme. Key principles:

### Clean Modern Feel with Subtle Blue Tint

The page background uses `#F6F8FF` instead of pure white. This subtle blue tint:
- Reduces harshness of white screens
- Creates visual continuity with the blue brand color
- Feels warmer and more inviting than clinical white

### Strong Separation Between Surfaces

In light mode, depth comes from **shadows rather than color differences**:

| Shadow Level | Use Case | Values |
|---|---|---|
| `--shadow-sm` | Subtle elevation (inputs) | `0 1px 2px rgba(0,0,0,0.05)` |
| `--shadow-md` | Cards, dropdowns | `0 4px 6px -1px rgba(0,0,0,0.08)` |
| `--shadow-lg` | Popovers, elevated panels | `0 10px 15px -3px rgba(0,0,0,0.1)` |
| `--shadow-xl` | Modals, dialogs | `0 20px 25px -5px rgba(0,0,0,0.12)` |

Shadow opacity is kept low (5-12%) to feel natural rather than heavy.

### Proper Shadow Hierarchy Instead of Borders

While dark mode relies on surface color differences for depth, light mode uses layered shadows. This avoids the "wireframe" look that comes from depending solely on borders. Borders (`--border: #E2E8F0`) still exist for explicit separation but are not the primary depth indicator.

### Text Hierarchy

- `--text-primary: #111827` - Deep charcoal, not pure black, for comfortable reading
- `--text-secondary: #475569` - Clearly subordinate but easily readable
- `--text-muted: #64748B` - For metadata and timestamps, still passing WCAG AA

---

## 9. Tailwind Integration

The design system provides a Tailwind configuration that maps all CSS custom properties to Tailwind utility classes. This allows using the design system with Tailwind's utility-first workflow.

### Merging with Your Existing Config

```js
// tailwind.config.js (your project's config)
const mangaDunyoConfig = require('./design-system/tailwind.config.js');

module.exports = {
  // Your existing content paths
  content: ['./src/**/*.{html,js,vue,jsx,tsx}'],

  // Use as a preset (recommended - cleanest approach)
  presets: [mangaDunyoConfig],

  theme: {
    extend: {
      // Your project-specific overrides go here
      // They will take priority over the design system values
    },
  },

  plugins: [
    // Your plugins
  ],
};
```

### Alternative: Manual Spread

If you prefer more control over what gets included:

```js
const mangaDunyoConfig = require('./design-system/tailwind.config.js');

module.exports = {
  content: ['./src/**/*.{html,js,vue,jsx,tsx}'],
  theme: {
    extend: {
      ...mangaDunyoConfig.theme.extend,
      // Override specific sections if needed:
      colors: {
        ...mangaDunyoConfig.theme.extend.colors,
        // Add your own colors here
      },
    },
  },
};
```

### Available Utility Classes After Integration

Once integrated, you can use classes like:

```html
<!-- Colors -->
<div class="bg-bg-primary text-text-primary">
<button class="bg-primary hover:bg-primary-hover text-text-primary">

<!-- Typography -->
<h1 class="font-heading text-h1">Title</h1>
<p class="font-body text-body">Paragraph</p>

<!-- Spacing -->
<div class="p-6 m-4 gap-3">

<!-- Shadows and Radius -->
<div class="shadow-md rounded-lg">

<!-- Z-Index -->
<header class="z-sticky">
```

---

## 10. How to Apply CSS Variables

### Importing Token Files

In your main CSS entry file, import the foundation files:

```css
/* Import order matters - tokens must come first */
@import './design-system/tokens.css';
@import './design-system/typography.css';
```

### Theme Switching with `data-theme`

The theme is controlled by a `data-theme` attribute on any ancestor element (typically `<html>`):

```html
<!-- Dark theme (default - no attribute needed) -->
<html>

<!-- Light theme -->
<html data-theme="light">
```

All child elements automatically inherit the correct token values.

### Using Variables in Custom CSS

```css
/* Your custom component using design tokens */
.manga-reader {
  background-color: var(--bg-primary);
  padding: var(--space-6);
  border-radius: var(--radius-lg);
}

.manga-reader__page {
  border: 1px solid var(--border);
  box-shadow: var(--shadow-md);
  transition: transform var(--transition-base);
}

.manga-reader__page:hover {
  transform: scale(1.01);
  box-shadow: var(--shadow-lg);
}

/* Token values automatically change with theme */
.chapter-title {
  font-family: var(--font-heading);
  color: var(--text-primary);
  /* In dark: #FFFFFF, in light: #111827 */
}
```

### Using with Tailwind @layer

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    font-family: var(--font-body);
    color: var(--text-primary);
    background-color: var(--bg-primary);
  }
}

@layer components {
  .custom-card {
    @apply bg-surface rounded-lg shadow-md;
    border: 1px solid var(--border);
  }
}
```

---

## 11. Implementation Order

For a detailed step-by-step integration guide, see **[IMPLEMENTATION-ORDER.md](./IMPLEMENTATION-ORDER.md)**.

Summary of the integration sequence:

1. **tokens.css** - Foundation layer (must be first)
2. **typography.css** - Type system and font loading
3. **tailwind.config.js** - Extend your Tailwind setup
4. **Component CSS files** - Import after tokens (order between components does not matter)
5. **utilities.css** - Import last for highest specificity

Each step builds on the previous one. Tokens must load before anything else since all other files reference `var(--token-name)` values.
