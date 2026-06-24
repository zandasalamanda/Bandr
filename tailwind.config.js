/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette — modern teen fintech
        ink: {
          900: '#0b0a1f', // deepest navy/purple background
          800: '#141233',
          700: '#1d1a47',
          600: '#272153',
        },
        grape: {
          500: '#7c5cff',
          400: '#9a80ff',
          300: '#b9a6ff',
        },
        lime: {
          // money / success highlight
          500: '#28e07a',
          400: '#4dee93',
          300: '#86f5b6',
          ink: '#0a3d22',
        },
        sun: {
          // energy accent
          500: '#ffb020',
          400: '#ffc24d',
          300: '#ffd585',
        },
        cream: '#f7f7fb',
        paper: '#ffffff',
      },
      fontFamily: {
        sans: [
          'Plus Jakarta Sans',
          'Inter',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      borderRadius: {
        xl2: '1.25rem',
        xl3: '1.75rem',
        pill: '999px',
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(11, 10, 31, 0.25)',
        soft: '0 6px 20px -8px rgba(11, 10, 31, 0.18)',
        glow: '0 12px 40px -10px rgba(124, 92, 255, 0.55)',
        limeglow: '0 12px 36px -12px rgba(40, 224, 122, 0.55)',
      },
      backgroundImage: {
        'brand-grad': 'linear-gradient(135deg, #7c5cff 0%, #5b3df0 45%, #28e07a 130%)',
        'grape-grad': 'linear-gradient(135deg, #7c5cff 0%, #5b3df0 100%)',
        'lime-grad': 'linear-gradient(135deg, #28e07a 0%, #16b85f 100%)',
        'sun-grad': 'linear-gradient(135deg, #ffc24d 0%, #ffb020 100%)',
        'night-grad': 'linear-gradient(180deg, #141233 0%, #0b0a1f 100%)',
      },
      keyframes: {
        'pop-in': {
          '0%': { opacity: '0', transform: 'translateY(10px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        'bar-fill': {
          '0%': { width: '0%' },
        },
      },
      animation: {
        'pop-in': 'pop-in 0.35s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slide-up': 'slide-up 0.4s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.3s ease both',
      },
    },
  },
  plugins: [],
}
