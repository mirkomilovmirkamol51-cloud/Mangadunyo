/* ==========================================================================
   Tailwind CSS Configuration - Mangadunyo Design System
   ==========================================================================
   Extends the default Tailwind theme with custom design tokens defined as
   CSS custom properties. Import tokens.css and typography.css alongside
   this config to activate all custom utilities.

   Usage in a Tailwind project:
     const mangadunyo = require('./design-system/tailwind.config.js');
     module.exports = { presets: [mangadunyo] };
   ========================================================================== */

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [],
  theme: {
    extend: {
      /* --------------------------------------------------------------------
         Colors
         Mapped from CSS custom properties for seamless theme switching.
         -------------------------------------------------------------------- */
      colors: {
        bg: {
          primary: 'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
        },
        surface: {
          DEFAULT: 'var(--surface)',
          hover: 'var(--surface-hover)',
        },
        primary: {
          DEFAULT: 'var(--primary)',
          hover: 'var(--primary-hover)',
          soft: 'var(--primary-soft)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          hover: 'var(--accent-hover)',
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        border: {
          DEFAULT: 'var(--border)',
        },
        error: {
          DEFAULT: 'var(--color-error)',
          soft: 'var(--color-error-soft)',
        },
        success: {
          DEFAULT: 'var(--color-success)',
          soft: 'var(--color-success-soft)',
        },
        warning: {
          DEFAULT: 'var(--color-warning)',
          soft: 'var(--color-warning-soft)',
        },
      },

      /* --------------------------------------------------------------------
         Font Families
         -------------------------------------------------------------------- */
      fontFamily: {
        heading: ['Space Grotesk', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        body: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },

      /* --------------------------------------------------------------------
         Spacing Scale
         Based on a 4px unit grid, mapped from token variables.
         -------------------------------------------------------------------- */
      spacing: {
        '1': 'var(--space-1)',    /* 4px */
        '2': 'var(--space-2)',    /* 8px */
        '3': 'var(--space-3)',    /* 12px */
        '4': 'var(--space-4)',    /* 16px */
        '5': 'var(--space-5)',    /* 20px */
        '6': 'var(--space-6)',    /* 24px */
        '8': 'var(--space-8)',    /* 32px */
        '10': 'var(--space-10)', /* 40px */
        '12': 'var(--space-12)', /* 48px */
        '16': 'var(--space-16)', /* 64px */
        '20': 'var(--space-20)', /* 80px */
        '24': 'var(--space-24)', /* 96px */
        '32': 'var(--space-32)', /* 128px */
      },

      /* --------------------------------------------------------------------
         Border Radius
         -------------------------------------------------------------------- */
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
        full: 'var(--radius-full)',
      },

      /* --------------------------------------------------------------------
         Box Shadows
         -------------------------------------------------------------------- */
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        xl: 'var(--shadow-xl)',
        glow: 'var(--shadow-glow)',
      },

      /* --------------------------------------------------------------------
         Z-Index Scale
         -------------------------------------------------------------------- */
      zIndex: {
        base: 'var(--z-base)',
        dropdown: 'var(--z-dropdown)',
        sticky: 'var(--z-sticky)',
        'modal-backdrop': 'var(--z-modal-backdrop)',
        modal: 'var(--z-modal)',
        popover: 'var(--z-popover)',
        tooltip: 'var(--z-tooltip)',
      },

      /* --------------------------------------------------------------------
         Transition Duration
         References the split duration tokens from tokens.css.
         -------------------------------------------------------------------- */
      transitionDuration: {
        fast: 'var(--duration-fast)',
        base: 'var(--duration-base)',
        slow: 'var(--duration-slow)',
        bounce: 'var(--duration-bounce)',
      },

      /* --------------------------------------------------------------------
         Transition Timing Function
         References the split easing tokens from tokens.css.
         -------------------------------------------------------------------- */
      transitionTimingFunction: {
        DEFAULT: 'var(--easing-default)',
        bounce: 'var(--easing-bounce)',
      },

      /* --------------------------------------------------------------------
         Font Size Scale
         Matches the type scale defined in typography.css.
         Format: [fontSize, { lineHeight, letterSpacing, fontWeight }]
         -------------------------------------------------------------------- */
      fontSize: {
        display: ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.1', letterSpacing: '-0.025em', fontWeight: '700' }],
        h1: ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '700' }],
        h2: ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.2', letterSpacing: '-0.015em', fontWeight: '600' }],
        h3: ['clamp(1.25rem, 2.5vw, 1.75rem)', { lineHeight: '1.25', letterSpacing: '-0.01em', fontWeight: '600' }],
        h4: ['clamp(1.125rem, 2vw, 1.5rem)', { lineHeight: '1.3', letterSpacing: '-0.005em', fontWeight: '600' }],
        h5: ['clamp(1rem, 1.5vw, 1.25rem)', { lineHeight: '1.35', letterSpacing: '0', fontWeight: '500' }],
        h6: ['clamp(0.875rem, 1.25vw, 1.125rem)', { lineHeight: '1.4', letterSpacing: '0', fontWeight: '500' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6', letterSpacing: '0', fontWeight: '400' }],
        body: ['1rem', { lineHeight: '1.6', letterSpacing: '0', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.005em', fontWeight: '400' }],
        caption: ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.01em', fontWeight: '400' }],
        overline: ['0.6875rem', { lineHeight: '1.5', letterSpacing: '0.08em', fontWeight: '600' }],
      },
    },
  },
  plugins: [],
};
