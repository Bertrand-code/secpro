/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gray: {
          950: '#0b1220',
          900: '#0f172a',
          800: '#111c30',
          700: '#1f2a44',
          600: '#2f3b56',
          500: '#64748b',
          400: '#94a3b8',
          300: '#cbd5e1',
          200: '#e2e8f0',
          100: '#f1f5f9',
          50: '#f8fafc'
        }
      }
    }
  },
  plugins: []
};
