import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#000000',
        'background-alt': '#0a0a0a',
        foreground: '#ffffff',
        'foreground-secondary': '#a1a1a1',
        border: '#333333',
      },
      fontFamily: {
        sans: ['var(--font-cinzel)', 'Cinzel', 'serif'],
        display: ['var(--font-cinzel)', 'Cinzel', 'serif'],
        body: ['var(--font-cinzel)', 'Cinzel', 'serif'],
        montserrat: ['var(--font-montserrat)', 'Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
