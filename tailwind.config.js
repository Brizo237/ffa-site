const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { ink: c('ink'), surf: c('surf'), surf2: c('surf2'), line: c('line'), fg: c('fg'), mute: c('mute'), accent: c('accent'), accent2: c('accent2'), gold: c('gold'), good: c('good'), bad: c('bad'), pink: c('pink'), navy: c('navy') },
      fontFamily: { display: ['"Manrope Variable"', 'Manrope', 'system-ui', 'sans-serif'], sans: ['"Manrope Variable"', 'Manrope', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};
