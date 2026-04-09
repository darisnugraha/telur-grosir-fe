/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx,html}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef8f1',
          100: '#d4eedb',
          200: '#abdcbc',
          300: '#7ec89b',
          400: '#58b27f',
          500: '#2f9360',
          600: '#23744d',
          700: '#1d5d3f',
          800: '#1a4a34',
          900: '#163d2d',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
