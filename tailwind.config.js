module.exports = {
  content: ['./src/pages/**/*.html', './src/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#22c55e',
          dark: '#166534',
          light: '#4ade80',
          sport: '#ef4444',
        },
      },
      boxShadow: {
        glow: '0 10px 60px -25px rgba(34,197,94,0.35)',
        'glow-sport': '0 10px 60px -25px rgba(239,68,68,0.35)',
      },
      animation: {
        pulseSlow: 'pulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
};
