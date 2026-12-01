import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Checkout-flow theme: violet + white, orange accent.
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#f5f3ff',
        brand: { DEFAULT: '#7c3aed', light: '#a78bfa', dark: '#5b21b6' },
        navy: { DEFAULT: '#312e81', light: '#4338ca', deep: '#1e1b4b' },
        electric: { DEFAULT: '#7c3aed', light: '#a78bfa', dark: '#5b21b6' },
        accent: { DEFAULT: '#ffa51f', dark: '#e08e00' },
        violet: { DEFAULT: '#7c3aed' },
      },
      fontFamily: {
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
