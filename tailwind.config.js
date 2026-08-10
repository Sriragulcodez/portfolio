/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#050505', 
        foreground: '#ffffff',
        accent: '#ff3333', // Kaelorian Red
        muted: '#737373',
        divider: '#1f1f1f' // Fixed: Renamed to avoid Tailwind conflicts
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      letterSpacing: {
        tighter: '-0.04em',
        widest: '0.1em',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      }
    },
  },
  plugins: [],
}