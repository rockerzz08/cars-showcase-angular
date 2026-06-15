/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'glacier-black': '#0a0a0a',
        'glacier-ice': '#00d9ff',
        'glacier-lime': '#00ff00',
        'glacier-charcoal-dark': '#1a1a1a',
        'glacier-charcoal': '#2d2d2d',
      },
      fontFamily: {
        'display': ['Bebas Neue', 'sans-serif'],
        'mono-spec': ['JetBrains Mono', 'monospace'],
        'sans': ['Inter', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['2.5rem', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'display-md': ['1.5rem', { lineHeight: '1.3' }],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.23, 1, 0.32, 1) forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.23, 1, 0.32, 1) forwards',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(0.5rem)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { textShadow: '0 0 10px rgba(0, 255, 0, 0.5)' },
          '50%': { textShadow: '0 0 20px rgba(0, 255, 0, 0.8)' },
        },
      },
      backgroundImage: {
        'dotted': 'radial-gradient(circle, rgba(255, 255, 255, 0.08) 1px, transparent 1px)',
      },
      backgroundSize: {
        'dotted': '16px 16px',
      },
    },
  },
  plugins: [],
}
