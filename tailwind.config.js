/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#183658',
        secondary: '#275B89',
        accent: '#C93B38',
        saffron: '#E3B63A',
        eco: '#255828',
        mountain: '#275B89',
        obsidian: '#0F2138',
        muted: '#51647A',
        heading: '#183658',
        bglite: '#F4F7FB',
        borderlite: '#D2DEE9',
        snow: '#FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 4px 30px rgba(0, 0, 0, 0.1)',
        'soft': '0 10px 40px -10px rgba(0,0,0,0.08)',
      }
    },
  },
  plugins: [],
}
