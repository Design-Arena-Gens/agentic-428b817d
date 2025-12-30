import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef6e7',
          100: '#fde8c0',
          200: '#fcd896',
          300: '#fac96b',
          400: '#f9bd4c',
          500: '#f8b12d',
          600: '#f0a028',
          700: '#e68b22',
          800: '#dc771d',
          900: '#ce5413',
        },
        dark: {
          50: '#f5f5f5',
          100: '#e0e0e0',
          200: '#c2c2c2',
          300: '#a3a3a3',
          400: '#8a8a8a',
          500: '#717171',
          600: '#5c5c5c',
          700: '#404040',
          800: '#2e2e2e',
          900: '#1a1a1a',
          950: '#0a0a0a',
        },
      },
    },
  },
  plugins: [],
};
export default config;
