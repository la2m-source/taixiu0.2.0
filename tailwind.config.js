/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx,html}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FAF9F5',
        primary: '#CC785C',
        surface: '#181715',
        'surface-card': '#2A2825',
        'surface-soft': '#3A3835',
        border: '#4A4743',
        ink: '#F0EDE7',
        muted: '#A09E9A',
        accent: '#D4A89A',
        error: '#C64545',
        success: '#5DB872',
      },
      fontFamily: {
        display: ['"Copernicus"', '"Tiempos Headline"', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'bowl-glow': 'bowl-glow 1s ease-in-out infinite',
        'pulse-slow': 'pulse-slow 2s ease-in-out infinite',
        'bounce-gentle': 'bounce-gentle 1.5s ease-in-out infinite',
        'flame': 'flame 0.5s ease-in-out infinite',
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-down': 'slide-down 0.3s ease-out',
        'slide-up': 'slide-up 0.4s ease-out',
        'number-count': 'number-count 0.5s ease-out',
        'shake': 'shake 0.5s ease-in-out',
        'dice-roll': 'dice-roll 1s ease-in-out',
      },
      boxShadow: {
        'glow-primary': '0 0 30px -5px rgba(204, 120, 92, 0.5)',
        'glow-surface': '0 0 20px -5px rgba(24, 23, 21, 0.4)',
        'glow-inset': 'inset 0 2px 4px rgba(0,0,0,0.3), 0 4px 12px rgba(0,0,0,0.4)',
        'card': '0 4px 20px rgba(0,0,0,0.4)',
      },
      borderRadius: {
        lg: '24px',
        md: '16px',
        sm: '8px',
      },
      keyframes: {
        'bowl-glow': {
          '0%, 100%': { boxShadow: '0 0 20px -5px rgba(204, 120, 92, 0.3)' },
          '50%': { boxShadow: '0 0 40px -5px rgba(204, 120, 92, 0.6)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.6' },
        },
        'bounce-gentle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'flame': {
          '0%, 100%': { transform: 'scale(1) rotate(-2deg)' },
          '50%': { transform: 'scale(1.1) rotate(2deg)' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-down': {
          from: { opacity: '0', transform: 'translateY(-10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'number-count': {
          '0%': { transform: 'scale(0.8)', opacity: '0.5' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'shake': {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px) rotate(-2deg)' },
          '75%': { transform: 'translateX(5px) rotate(2deg)' },
        },
        'dice-roll': {
          '0%': { transform: 'rotateX(0) rotateY(0)' },
          '25%': { transform: 'rotateX(90deg) rotateY(45deg)' },
          '50%': { transform: 'rotateX(180deg) rotateY(90deg)' },
          '75%': { transform: 'rotateX(270deg) rotateY(135deg)' },
          '100%': { transform: 'rotateX(360deg) rotateY(180deg)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};