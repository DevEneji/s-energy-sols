/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/js/**/*.js",
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        gold: {
          DEFAULT: '#D4AF37',
          light:   '#F5B041',
          pale:    '#F9E79F',
        },
        amber:    '#E8820C',
        navy: {
          DEFAULT: '#0A1128',
          mid:     '#0F172F',
          deep:    '#080E24',
          card:    '#111827',
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 2s ease-out infinite',
        'float-a':    'float-a 9s ease-in-out infinite',
        'float-b':    'float-b 11s ease-in-out infinite',
        'marquee':    'marquee 28s linear infinite',
        'blink':      'blink 0.75s step-end infinite',
        'shimmer':    'shimmer 2.5s ease infinite',
      },
      keyframes: {
        'pulse-ring': {
          '0%':   { boxShadow: '0 0 0 0 rgba(212,175,55,0.5)' },
          '70%':  { boxShadow: '0 0 0 12px rgba(212,175,55,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(212,175,55,0)' },
        },
        'float-a': {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '50%':     { transform: 'translate(30px,-40px) scale(1.08)' },
        },
        'float-b': {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '50%':     { transform: 'translate(-25px,35px) scale(1.05)' },
        },
        'marquee': {
          'from': { transform: 'translateX(0)' },
          'to':   { transform: 'translateX(-50%)' },
        },
        'blink': {
          '0%,100%': { opacity: '1' },
          '50%':     { opacity: '0' },
        },
        'shimmer': {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%':     { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
}