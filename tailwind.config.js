/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#F6F3EE',
        forest: '#1F3D2B',
        gold: '#A67C52',
        charcoal: '#2C2C2C',
        muted: '#6B6B6B',
        beige: '#E8E2D9',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '28px',
      },
      boxShadow: {
        'luxury': '0 4px 30px rgba(0, 0, 0, 0.06)',
        'luxury-lg': '0 8px 50px rgba(0, 0, 0, 0.1)',
        'gold': '0 4px 20px rgba(166, 124, 82, 0.2)',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-in': 'slideIn 0.8s ease-out forwards',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(166, 124, 82, 0.1)' },
          '100%': { boxShadow: '0 0 20px rgba(166, 124, 82, 0.3)' },
        },
      },
    },
  },
  plugins: [],
}
