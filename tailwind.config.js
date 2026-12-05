/** Brand colours extracted from the official Trans-Atlantic Energies logo.
 *  blue  #0A5FD8  (chevron, outer)
 *  red   #E31F29  (chevron, inner)
 *  grey  #7B7F88  (base arc)
 *  The navy shades are darker tones of the logo blue, used for depth and text contrast. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0A5FD8',
          'blue-dark': '#0847A6',
          red: '#E31F29',
          'red-dark': '#B9141D',
          grey: '#7B7F88',
          navy: '#0A2A66',
          'navy-deep': '#061A42',
          ink: '#0B1630',
          mist: '#F3F6FB',
          night: '#04122F',
          card: '#E9ECF1',
          sky: '#E7F0FD',
        },
      },
      fontFamily: {
        display: ['Oswald', '"Arial Narrow"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        script: ['"Kaushan Script"', 'cursive'],
        body: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        ping2: { '0%': { transform: 'scale(1)', opacity: '0.45' }, '80%,100%': { transform: 'scale(1.7)', opacity: '0' } },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        ping2: 'ping2 2.6s cubic-bezier(0,0,0.2,1) infinite',
      },
      boxShadow: {
        card: '0 1px 2px rgba(10,42,102,.06), 0 12px 32px -12px rgba(10,42,102,.18)',
        lift: '0 2px 4px rgba(10,42,102,.08), 0 30px 60px -20px rgba(10,42,102,.35)',
      },
    },
  },
  plugins: [],
}
