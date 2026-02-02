/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#1C1C1C',
        secondary: '#6B7280', // muted gray
        accent: '#4CAF50', // Soft Green
        background: '#FAFAFA',
      },
      maxWidth: {
        'mobile': '390px',
      }
    },
  },
  plugins: [],
}
