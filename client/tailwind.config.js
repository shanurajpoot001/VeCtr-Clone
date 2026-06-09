/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        vectr: {
          bg: '#f0efeb',
          dark: '#0a0f1a',
          navy: '#0d1526',
          accent: '#2563eb',
          muted: '#6b7280',
          card: '#e8e7e3',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
