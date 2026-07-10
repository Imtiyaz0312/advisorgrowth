/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#165D7D',
      },
      fontFamily: {
        fraunces: ['Fraunces', 'serif'],
        jaldi: ['Jaldi', 'sans-serif'],
        cormorant: ['Cormorant Garamond', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        instrument: ['Instrument Serif', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
