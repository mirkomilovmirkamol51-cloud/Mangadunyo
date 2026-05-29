# Implementation Order

A step-by-step guide for integrating the Manga Dunyo design system into your project. Follow this sequence to ensure proper CSS cascade, variable resolution, and specificity.

---

## Step 1: Foundation - `tokens.css`

**Import first. Everything else depends on this file.**

```css
@import './design-system/tokens.css';
```

### What it provides

- All CSS custom properties (color, spacing, radius, shadows, z-index, transitions)
- Dark theme values on `:root` (active by default)
- Light theme values on `[data-theme="light"]`

### Why it must come first

Every other file in the system uses `var(--token-name)` references. If tokens are not loaded first, all component styles will render with missing values and fall back to browser defaults. The cascade ensures `:root` variables are defined before any component selector tries to read them.

---

## Step 2: Typography - `typography.css`

**Import second. Establishes the type system.**

```css
@import './design-system/typography.css';
```

### What it provides

- `@import` declarations for Google Fonts (Space Grotesk + Inter)
- Font family variables (`--font-heading`, `--font-body`)
- Complete type scale classes (`.text-display` through `.text-overline`)
- Font weight utilities (`.font-light` through `.font-bold`)
- Responsive font sizing at key breakpoints
- Multilingual support for Uzbek and Russian

### Notes on font loading

Fonts are loaded from Google Fonts CDN via CSS `@import`. They will be available as soon as the CSS is parsed and the browser fetches the font files. During loading, the system falls back to `-apple-system, BlinkMacSystemFont, sans-serif`.

The `display=swap` parameter in the Google Fonts URL ensures text remains visible with fallback fonts while web fonts download.

---

## Step 3: Tailwind Config

**Merge with your existing Tailwind configuration.**

If your project uses Tailwind CSS, extend your config with the design system values:

```js
// tailwind.config.js
const mangaDunyoConfig = require('./design-system/tailwind.config.js');

module.exports = {
  content: ['./src/**/*.{html,js,vue,jsx,tsx}'],

  // Option A: Use as a preset (recommended)
  presets: [mangaDunyoConfig],

  // Option B: Spread into extend
  // theme: {
  //   extend: {
  //     ...mangaDunyoConfig.theme.extend,
  //   },
  // },

  plugins: [],
};
```

### What this enables

- Tailwind utility classes mapped to design tokens: `bg-primary`, `text-text-secondary`, `shadow-glow`, etc.
- Font family utilities: `font-heading`, `font-body`
- Type scale utilities: `text-h1`, `text-body-sm`, `text-display`
- Token-based spacing: `p-4` resolves to `var(--space-4)` (16px)
- Radius utilities: `rounded-lg` resolves to `var(--radius-lg)` (12px)

### If you do not use Tailwind

Skip this step entirely. The component CSS files and utilities work independently of Tailwind using plain CSS classes.

---

## Step 4: Components

**Import component CSS files after tokens. Order between component files does not matter.**

```css
@import './design-system/components/header.css';
@import './design-system/components/buttons.css';
@import './design-system/components/cards.css';
@import './design-system/components/search.css';
@import './design-system/components/modals.css';
@import './design-system/components/forms.css';
```

### What they provide

| File | Classes | Purpose |
|------|---------|---------|
| `header.css` | `.header`, `.header--sticky`, `.header--scrolled`, `.header__nav-link` | Glass-blur sticky header |
| `buttons.css` | `.btn`, `.btn--primary`, `.btn--secondary`, `.btn--ghost`, `.btn--accent` | Multi-variant buttons |
| `cards.css` | `.card`, `.card--manga`, `.card__badge--new`, `.card-grid` | Manga cards with effects |
| `search.css` | `.search`, `.search__input`, `.search-dropdown` | Search with suggestions |
| `modals.css` | `.modal`, `.modal__backdrop`, `.modal__content` | Dialogs with blur backdrop |
| `forms.css` | `.form-input`, `.form-select`, `.form-checkbox`, `.form-radio` | Form controls |

### Why order between components does not matter

Components are self-contained and do not override each other. They all reference the same tokens and never redefine shared class names. You can import only the components you need.

---

## Step 5: Utilities - `utilities.css`

**Import last. Utilities should have the highest specificity in the cascade.**

```css
@import './design-system/utilities.css';
```

### What it provides

- Glassmorphism: `.glass`
- Glow effects: `.glow-sm`, `.glow-md`, `.glow-lg`
- Animations: `.animate-fade-in`, `.animate-slide-up`, `.animate-slide-down`, `.animate-scale-in`
- Accessibility: `.sr-only`
- Text overflow: `.truncate`, `.line-clamp-2`, `.line-clamp-3`
- Layout: `.container`
- Scrollbar: `.scrollbar-thin`
- Aspect ratios: `.aspect-manga` (2/3), `.aspect-banner` (21/9)
- Focus: `.focus-ring`
- Transitions: `.transition-all`, `.transition-colors`, `.transition-transform`
- Reduced motion: `@media (prefers-reduced-motion: reduce)` overrides

### Why utilities come last

Utility classes are designed to override component styles when applied together (e.g., adding `.glow-md` to a `.card`). CSS cascade order ensures later imports win in specificity ties. Placing utilities last guarantees they can always override earlier declarations.

---

## Complete @import Block

Here is the full import order for your main CSS entry file:

```css
/* ============================================
   Manga Dunyo Design System - Import Order
   ============================================ */

/* 1. Foundation */
@import './design-system/tokens.css';

/* 2. Typography */
@import './design-system/typography.css';

/* 3. Components */
@import './design-system/components/header.css';
@import './design-system/components/buttons.css';
@import './design-system/components/cards.css';
@import './design-system/components/search.css';
@import './design-system/components/modals.css';
@import './design-system/components/forms.css';

/* 4. Utilities (last for highest specificity) */
@import './design-system/utilities.css';
```

---

## Tailwind @layer Usage

If using Tailwind, structure your CSS with layers for proper specificity management:

```css
/* Import design system tokens before Tailwind directives */
@import './design-system/tokens.css';
@import './design-system/typography.css';

/* Tailwind layers */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Base layer - default element styles */
@layer base {
  html {
    font-family: var(--font-body);
    color: var(--text-primary);
    background-color: var(--bg-primary);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-heading);
  }
}

/* Component layer - reusable patterns */
@layer components {
  .manga-card {
    @apply bg-surface rounded-lg shadow-md;
    border: 1px solid var(--border);
    transition: transform var(--transition-base),
                box-shadow var(--transition-base);
  }

  .manga-card:hover {
    @apply shadow-lg;
    transform: scale(1.02);
  }
}

/* Utility layer - one-off overrides */
@layer utilities {
  .text-gradient {
    background: linear-gradient(135deg, var(--primary), var(--primary-soft));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}
```

---

## Dark/Light Theme Toggle

Implement theme switching with a simple JavaScript snippet that toggles the `data-theme` attribute:

```js
// Theme toggle implementation
function initThemeToggle() {
  const STORAGE_KEY = 'mangadunyo-theme';
  const html = document.documentElement;

  // Load saved preference or default to dark
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme === 'light') {
    html.setAttribute('data-theme', 'light');
  }

  // Toggle function
  function toggleTheme() {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? null : 'light';

    if (newTheme) {
      html.setAttribute('data-theme', newTheme);
      localStorage.setItem(STORAGE_KEY, newTheme);
    } else {
      html.removeAttribute('data-theme');
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  // Attach to toggle button
  const toggleBtn = document.querySelector('[data-toggle-theme]');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleTheme);
  }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', initThemeToggle);
```

Usage in HTML:

```html
<button data-toggle-theme aria-label="Toggle theme">
  <!-- Sun/moon icon -->
</button>
```

### Respecting system preference

To auto-detect the user's OS preference on first visit:

```js
function getPreferredTheme() {
  const saved = localStorage.getItem('mangadunyo-theme');
  if (saved) return saved;

  // Check OS preference
  if (window.matchMedia('(prefers-color-scheme: light)').matches) {
    return 'light';
  }

  return 'dark'; // Default
}
```

---

## Font Loading Strategy

For optimal font loading performance, add preconnect hints in your HTML `<head>`:

```html
<head>
  <!-- Preconnect to Google Fonts for faster font loading -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

  <!-- Your main CSS file (which imports the design system) -->
  <link rel="stylesheet" href="./styles/main.css">
</head>
```

### How font-display: swap works

The Google Fonts URLs in `typography.css` include `display=swap`. This means:

1. Text renders immediately using fallback fonts (`-apple-system, BlinkMacSystemFont, sans-serif`)
2. When Space Grotesk and Inter finish downloading, text re-renders with the web fonts
3. Users see content instantly instead of a blank flash (FOIT)

### Alternative: Self-hosting fonts

If you prefer to avoid Google Fonts CDN dependency, download the font files and update the imports in `typography.css`:

```css
/* Replace the @import URLs with local @font-face declarations */
@font-face {
  font-family: 'Space Grotesk';
  src: url('../fonts/SpaceGrotesk-Variable.woff2') format('woff2');
  font-weight: 400 700;
  font-display: swap;
}

@font-face {
  font-family: 'Inter';
  src: url('../fonts/Inter-Variable.woff2') format('woff2');
  font-weight: 300 700;
  font-display: swap;
}
```

---

## CSS Specificity and Cascade Order

### Rules

1. **tokens.css** defines `:root` and `[data-theme]` custom properties (lowest specificity context)
2. **typography.css** defines class selectors (`.text-h1`, etc.) with specificity `0,1,0`
3. **Component CSS** uses class selectors and BEM modifiers (`.card--manga:hover`) with specificity `0,2,0` at most
4. **utilities.css** uses class selectors but loads last, winning cascade ties

### Overriding safely

To override a design system value for a specific context:

```css
/* Increasing specificity with a parent selector */
.manga-reader .card {
  border-radius: var(--radius-xl); /* Override the default --radius-lg */
}

/* Or use a more specific modifier class */
.card--reader-mode {
  background-color: var(--bg-primary);
  border: none;
}
```

Never use `!important` to override design system styles. If you need higher specificity, wrap with a parent class or create a new modifier.

---

## Migration Tips

### Gradual adoption

You do not need to adopt the entire system at once. Here is a recommended path:

1. **Start with tokens** - Import `tokens.css` and begin replacing hardcoded colors in your existing styles with `var(--token-name)` references. This alone delivers theme switching capability.

2. **Add typography** - Replace font declarations with the type scale classes. Start with headings, then move to body text.

3. **Adopt components one at a time** - Replace your existing header with `.header` classes. Then move to buttons, then cards. Each component is independent.

4. **Add utilities last** - Once components are in place, apply utilities for animations, glassmorphism, and layout helpers.

### Finding and replacing hardcoded values

Search your codebase for patterns like:

```
#020B2D  ->  var(--bg-primary)
#2D6BFF  ->  var(--primary)
#FFFFFF  ->  var(--text-primary)
```

### Coexistence with existing styles

The design system uses namespaced classes (`.btn--primary`, `.card--manga`, `.header--sticky`). These are unlikely to conflict with existing class names. If conflicts arise, wrap design system imports inside a scope:

```css
.design-system-scope {
  @import './design-system/tokens.css';
  /* Other imports... */
}
```

Or prefix classes in your build tool configuration.

### Testing theme switching

After importing tokens, test theme switching immediately:

```js
// In browser console
document.documentElement.setAttribute('data-theme', 'light');
// Verify colors change
document.documentElement.removeAttribute('data-theme');
// Verify dark theme returns
```

This confirms tokens are loaded correctly before moving to components.
