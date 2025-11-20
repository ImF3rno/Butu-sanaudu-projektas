/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#007AFF',
        success: '#16a34a',
        warning: '#f59e0b',
        danger:  '#ef4444',
        header:  '#111827',
        lightBg: '#f5f5f7',
        darkText:'#111827',
      },
      boxShadow: { glow: '0 0 20px rgba(0,122,255,0.25)' },
    },
  },
  plugins: [],
}
