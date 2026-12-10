import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-cinzel)', 'Georgia', 'serif'],
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
      },
      colors: {
        ink: {
          black:      '#080808',
          surface:    '#111111',
          lift:       '#161616',
          text:       '#e8e0d0',
          muted:      '#958a78',
          subtle:     '#4a4540',
          red:        '#c41e1e',
          'red-text': '#e0393a',
          border:     '#1f1d1b',
        },
      },
    },
  },
  plugins: [],
}

export default config
