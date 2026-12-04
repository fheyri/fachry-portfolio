/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', '"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        bg: 'var(--bg)',
        fg: 'var(--fg)',
        dim: 'var(--dim)',
        dimmer: 'var(--dimmer)',
        line: 'var(--line)',
        mint: 'var(--mint)',
        iris: 'var(--iris)',
        rosy: 'var(--rosy)',
      },
    },
  },
  plugins: [],
}
