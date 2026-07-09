/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Custom luxury palette
        brand: {
          bg: '#0F0F0F',           // Graphite Black
          bgSecondary: '#161616',   // Deep Charcoal
          card: '#1D1D1D',          // Card Background
          text: '#F5F2EA',          // Main Text
          textMuted: '#B8B8B8',     // Secondary Text
          textFaint: '#7A7A7A',     // Muted Text
          gold: '#A89968',          // Muted Gold
          champagne: '#D6C9A3',     // Champagne
          silver: '#C8C8C8',        // Soft Silver
          border: 'rgba(255,255,255,0.10)',
          glow: 'rgba(168, 153, 104, 0.15)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1rem' }],
        sm: ['0.875rem', { lineHeight: '1.25rem' }],
        base: ['1rem', { lineHeight: '1.5rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem' }],
        xl: ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        card: '0 4px 6px rgba(0, 0, 0, 0.3)',
        glow: '0 0 20px rgba(168, 153, 104, 0.15)',
        'glow-lg': '0 0 40px rgba(168, 153, 104, 0.2)',
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-in-out',
        slideUp: 'slideUp 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
