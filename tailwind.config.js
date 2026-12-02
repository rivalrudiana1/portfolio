/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: { 
        zinc: { 950: '#09090b' },
        ulbi: {
          orange: '#EA5329',
          // Shade of the accent that passes WCAG AA as small text on light surfaces (5.52:1 on white).
          'orange-ink': '#B8410F',
          blue: '#00277F',
          grey: '#EFEFEF',
          silver: '#D3D3D3',
        }
      }
    },
  },
  plugins: [],
}
