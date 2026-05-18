/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0f',
        surface: '#111116',
        primary: '#3b82f6', // Glowing blue
        secondary: '#8b5cf6', // Pulse purple
        accent: '#10b981', // Success green
        error: '#ef4444', // Failure red
        text: '#f3f4f6',
        muted: '#9ca3af'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace']
      }
    },
  },
  plugins: [],
}