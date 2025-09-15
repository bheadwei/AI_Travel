/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          bg: '#111722',
          secondary: '#232f48',
          accent: '#0d40a5',
          text: '#ffffff',
          textSecondary: '#92a4c9',
        }
      },
      fontFamily: {
        'space-grotesk': ['Space Grotesk', 'Noto Sans', 'sans-serif'],
        'noto-sans': ['Noto Sans TC', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
