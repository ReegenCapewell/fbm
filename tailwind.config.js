/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#8B6000',
          dark: '#3D2B00',
          pale: '#F5EDD6',
          mid: '#5C4200',
        },
        cream: {
          DEFAULT: '#FAF9F6',
          soft: '#F2EDE4',
          warm: '#E8DFD0',
        },
        espresso: '#3D2B00',
        ink: '#1E1A14',
        stone: '#7A7268',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['80px', { lineHeight: '0.92', letterSpacing: '-0.02em' }],
        'display-md': ['56px', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'display-sm': ['40px', { lineHeight: '1.05', letterSpacing: '-0.01em' }],
      },
      borderRadius: {
        'sm': '4px',
        DEFAULT: '8px',
      },
      maxWidth: {
        '8xl': '88rem',
      },

    },
  },
  plugins: [],
}
