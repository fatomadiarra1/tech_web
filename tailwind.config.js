/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#070B14', 900: '#0D1525', 800: '#14233D' },
        electric: '#2563EB',
        cyan: { glow: '#06B6D4' },
        snow: '#F8FAFC',
        mist: '#94A3B8',
      },
      fontFamily: { sans: ['"Manrope Variable"', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
}
