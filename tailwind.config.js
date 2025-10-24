/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'salon-pink': '#FFC0CB',
        'salon-rose': '#B76E79',
        'salon-beige': '#F5F5DC',
        'salon-gold': '#D4AF37',
        'salon-nude': '#E6BEAE',
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Montserrat', 'sans-serif'],
        'brand': ['Great Vibes', 'cursive'],
      },
    },
  },
  plugins: [],
}