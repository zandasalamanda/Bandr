/** @type {import('tailwindcss').Config} */

/**
 * Bandr design tokens.
 *
 * One brand hue (green) + a real neutral ink ramp + two semantic signals.
 * Every text tone below is chosen to clear WCAG AA on its intended surface,
 * so components never need to reach for opacity to make a colour "lighter" —
 * that was the root cause of the old contrast failures.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // --- surfaces ---------------------------------------------------
        paper: '#FAF9F6', // app background (warm off-white)
        surface: '#FFFFFF', // cards
        sunken: '#F1F0EC', // inset wells, track backgrounds

        // --- ink ramp (text + dark surfaces) ----------------------------
        // ink-500 is the lightest tone permitted for body text on paper (4.9:1)
        // ink-400 is for non-text decoration only.
        ink: {
          900: '#0E1412',
          800: '#18211D',
          700: '#2B3A34',
          600: '#3F524A',
          500: '#5A6E65',
          400: '#8A9992',
          300: '#C3CCC7',
          200: '#E3E8E5',
          100: '#F0F3F1',
        },

        // --- brand (the single accent) ----------------------------------
        // brand-700 = text on light surfaces · brand-200/300 = text on ink
        brand: {
          900: '#04331F',
          700: '#076A44',
          600: '#0A8A57',
          500: '#0FA968',
          400: '#3DC489',
          300: '#6FDCAA',
          200: '#A8ECCB',
          100: '#DFF5EA',
          50: '#F0FAF5',
        },

        // --- semantic signals -------------------------------------------
        // amber is reserved for "parent needed" / parent-help ONLY.
        signal: {
          800: '#7A4A00',
          700: '#9A5B00',
          500: '#D08700',
          200: '#FBE3B4',
          100: '#FFF4E0',
        },
        danger: {
          700: '#9B1C15',
          600: '#B3261E',
          200: '#F6D2CF',
          100: '#FDECEA',
        },
      },

      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
      },

      // One type scale. Every size/leading/tracking pair lives here so screens
      // never hand-roll a `text-[15px]`.
      fontSize: {
        micro: ['0.6875rem', { lineHeight: '1.2', letterSpacing: '0.08em' }], // 11 — uppercase labels
        label: ['0.78125rem', { lineHeight: '1.4' }], // 12.5
        sm: ['0.84375rem', { lineHeight: '1.5' }], // 13.5
        base: ['0.9375rem', { lineHeight: '1.55' }], // 15
        subtitle: ['1rem', { lineHeight: '1.35', letterSpacing: '-0.005em' }], // 16
        title: ['1.25rem', { lineHeight: '1.25', letterSpacing: '-0.01em' }], // 20
        display: ['1.6875rem', { lineHeight: '1.12', letterSpacing: '-0.018em' }], // 27
        'display-lg': ['2.125rem', { lineHeight: '1.05', letterSpacing: '-0.022em' }], // 34
        score: ['2rem', { lineHeight: '1', letterSpacing: '-0.03em' }], // 32 — list cards
        'score-lg': ['3.25rem', { lineHeight: '1', letterSpacing: '-0.035em' }], // 52 — heroes
      },

      // 4px base. No more 2.5/3.5 one-offs.
      spacing: {
        1.5: '0.375rem',
        4.5: '1.125rem',
        13: '3.25rem',
        18: '4.5rem',
      },

      borderRadius: {
        sm: '0.5rem', // 8
        md: '0.75rem', // 12
        lg: '1rem', // 16
        xl: '1.25rem', // 20
        pill: '999px',
      },

      // One elevation scale — three steps, no coloured glows.
      boxShadow: {
        e1: '0 1px 2px rgba(14,20,18,0.04), 0 2px 8px -2px rgba(14,20,18,0.06)',
        e2: '0 2px 4px rgba(14,20,18,0.05), 0 8px 20px -6px rgba(14,20,18,0.10)',
        e3: '0 8px 16px rgba(14,20,18,0.08), 0 24px 48px -12px rgba(14,20,18,0.18)',
      },

      keyframes: {
        'rise-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'gauge-in': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
      },
      animation: {
        'rise-in': 'rise-in 0.32s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.24s ease both',
      },

      transitionDuration: {
        fast: '150ms',
        DEFAULT: '200ms',
      },
    },
  },
  plugins: [],
}
