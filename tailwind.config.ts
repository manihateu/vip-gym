import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#08080A',
        'ink-soft': '#111114',
        'ink-card': '#16161A',
        paper: '#F5F2EB',
        'paper-soft': '#EBE6DC',
        gold: '#C9A24B',
        'gold-light': '#E7CB8B',
        'gold-dark': '#9C7A32',
      },
      fontFamily: {
        sans: ['var(--font-manrope)', 'sans-serif'],
        display: ['var(--font-oswald)', 'Impact', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },
      boxShadow: {
        levitate: '0 30px 80px -20px rgba(0,0,0,.75)',
        'gold-glow': '0 20px 60px -18px rgba(201,162,75,.38)',
      },
    },
  },
  plugins: [],
};

export default config;
