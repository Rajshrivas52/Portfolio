/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f7f2e9',
        paperDim: '#efe8d8',
        cream: '#fffdf8',
        ink: '#232526',
        inkSoft: '#4a4b4c',
        marigold: {
          DEFAULT: '#c9862b',
          dark: '#9c6a1f',
          light: '#e8b85e',
        },
        moss: {
          DEFAULT: '#4c6b52',
          dark: '#354b39',
          light: '#7c9a82',
        },
        coral: {
          DEFAULT: '#c1554a',
          light: '#de8a7e',
        },
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'serif'],
        body: ['Inter', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 10px 30px -12px #23252640',
        lift: '0 18px 40px -16px #23252659',
        stamp: '0 2px 0 #23252626',
      },
      rotate: {
        1.5: '1.5deg',
        2.5: '2.5deg',
        '-1.5': '-1.5deg',
        '-2.5': '-2.5deg',
      },
    },
  },
  plugins: [],
};
