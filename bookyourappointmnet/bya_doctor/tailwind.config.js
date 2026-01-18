const defaultTheme = require('tailwindcss/defaultTheme');
const windmill = require('@windmill/react-ui/config');

module.exports = windmill({
  purge: ['src/**/*.js'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        primary: '#0A003D',
        secondary: '#F84171',
        white: '#FFFFFF',
        'r-book': '#BBBFC0',
        'r-run': '#FB3800',
        'r-ready': '#00BF62'
      },
    },
  },
});
