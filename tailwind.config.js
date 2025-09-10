/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,tsx}', './components/**/*.{js,ts,tsx}'],

  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#004643',
        neutral: '#c4c4c4',
        accent: '#757575',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
        manrope: ['Manrope-Regular', 'sans-serif'],
        'manrope-semibold': ['Manrope-SemiBold', 'sans-serif'],
        'manrope-medium': ['Manrope-Medium', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
