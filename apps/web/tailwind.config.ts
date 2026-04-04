import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        surface: '#1a1a23',
        elevated: '#22222e',
        brand: '#7c5cfc',
        border: '#2e2e3d',
      },
    },
  },
  plugins: [],
};

export default config;
